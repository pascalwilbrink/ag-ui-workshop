import { Component, inject, Input, OnInit } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import {
  Chart,
  ChartData,
  ChartOptions,
  LinearScale,
  CategoryScale,
  BarController,
  BarElement,
  Tooltip,
} from 'chart.js';
import { resolveColor, withAlpha } from '../chart-utils';
import { AgUiAgent } from '../../ag-ui-agent';

Chart.register(LinearScale, CategoryScale, BarController, BarElement, Tooltip);

@Component({
  selector: 'gf-mortgage-installment',
  standalone: true,
  imports: [BaseChartDirective, TitleCasePipe],
  templateUrl: './mortgage-installment.html',
  styleUrl: './mortgage-installment.scss',
})
export class MortgageInstallment implements OnInit {
  @Input({ required: true }) mortgageAmount!: number;
  @Input({ required: true }) termYears!: number;
  @Input({ required: true }) mortgageType!: 'annuity' | 'linear';

  private readonly agUiAgent = inject(AgUiAgent);
  interestRate = 0;

  chartData!: ChartData<'bar'>;
  chartOptions!: ChartOptions<'bar'>;

  accentColor = '';
  alertColor = '';

  // Total interest paid over the full term
  totalInterest = 0;
  // First month payment and last month payment (linear differs)
  firstMonthPayment = 0;
  lastMonthPayment = 0;

  ngOnInit(): void {
    this.interestRate = this.agUiAgent.appState().interestRate;
    const accent = resolveColor('var(--accent)');
    const alert = resolveColor('var(--gf-alert)');
    const lineColor = withAlpha(resolveColor('var(--line)'), 0.5);
    const inkMuted = resolveColor('var(--ink-muted)');
    const bgElev1 = resolveColor('var(--bg-elev-1)');
    const lineResolved = resolveColor('var(--line)');

    this.accentColor = accent;
    this.alertColor = alert;

    const { labels, principalData, interestData } = this.computeInstallments();

    this.totalInterest = interestData.reduce((a, b) => a + b, 0);
    this.firstMonthPayment = principalData[0] + interestData[0];
    this.lastMonthPayment = principalData[principalData.length - 1] + interestData[interestData.length - 1];

    this.chartData = {
      labels,
      datasets: [
        {
          label: 'Principal',
          data: principalData,
          backgroundColor: withAlpha(accent, 0.85),
          hoverBackgroundColor: accent,
          borderRadius: 3,
          borderSkipped: false,
        },
        {
          label: 'Interest',
          data: interestData,
          backgroundColor: withAlpha(alert, 0.75),
          hoverBackgroundColor: alert,
          borderRadius: 3,
          borderSkipped: false,
        },
      ],
    };

    this.chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: bgElev1,
          borderColor: lineResolved,
          borderWidth: 1,
          titleColor: inkMuted,
          bodyColor: inkMuted,
          bodyFont: { size: 12 },
          titleFont: { size: 11 },
          padding: 10,
          callbacks: {
            title: (items) => `Year ${items[0].label}`,
            labelColor: (ctx) => {
              const color = ctx.datasetIndex === 0 ? accent : alert;
              return { borderColor: color, backgroundColor: color, borderWidth: 2, borderRadius: 2 };
            },
            label: (ctx) =>
              ` ${ctx.dataset.label}: € ${Math.round(ctx.raw as number).toLocaleString('nl-NL')}`,
            footer: (items) => {
              const total = items.reduce((sum, i) => sum + (i.raw as number), 0);
              return `Total: € ${Math.round(total).toLocaleString('nl-NL')} / mo`;
            },
          },
        },
      },
      scales: {
        x: {
          stacked: true,
          border: { display: false },
          grid: { display: false },
          ticks: {
            color: inkMuted,
            font: { size: 10 },
            maxTicksLimit: 11,
            padding: 4,
          },
        },
        y: {
          stacked: true,
          border: { display: false },
          grid: { color: lineColor, drawTicks: false },
          ticks: {
            color: inkMuted,
            font: { size: 10 },
            padding: 8,
            callback: (value) => `€${Math.round(value as number).toLocaleString('nl-NL')}`,
          },
        },
      },
    };
  }

  private computeInstallments(): { labels: string[]; principalData: number[]; interestData: number[] } {
    const P = this.mortgageAmount;
    const n = this.termYears * 12;
    const r = this.interestRate / 12;
    const labels: string[] = [];
    const principalData: number[] = [];
    const interestData: number[] = [];

    if (this.mortgageType === 'annuity') {
      const M = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      for (let year = 1; year <= this.termYears; year++) {
        const k = (year - 1) * 12; // months elapsed before this year
        const balance = P * Math.pow(1 + r, k) - (M * (Math.pow(1 + r, k) - 1)) / r;
        const interestPortion = Math.round(balance * r);
        const principalPortion = Math.round(M - balance * r);
        labels.push(`${year}`);
        principalData.push(principalPortion);
        interestData.push(interestPortion);
      }
    } else {
      const principalPerMonth = P / n;
      for (let year = 1; year <= this.termYears; year++) {
        const k = (year - 1) * 12;
        const balance = P - principalPerMonth * k;
        const interestPortion = Math.round(balance * r);
        const principalPortion = Math.round(principalPerMonth);
        labels.push(`${year}`);
        principalData.push(principalPortion);
        interestData.push(interestPortion);
      }
    }

    return { labels, principalData, interestData };
  }
}
