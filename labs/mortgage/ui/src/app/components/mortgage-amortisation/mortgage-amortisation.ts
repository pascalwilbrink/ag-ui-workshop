import { Component, inject, Input, OnInit } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { AgUiAgent } from '../../ag-ui-agent';
import {
  Chart,
  ChartData,
  ChartOptions,
  LinearScale,
  CategoryScale,
  LineController,
  LineElement,
  PointElement,
  Filler,
  Tooltip,
  Plugin,
} from 'chart.js';
import { environment } from '../../../environments/environment';

Chart.register(LinearScale, CategoryScale, LineController, LineElement, PointElement, Filler, Tooltip);

import { resolveColor, withAlpha } from '../chart-utils';

const gradientFillPlugin: Plugin<'line'> = {
  id: 'gradientFill',
  beforeRender(chart) {
    const { ctx, chartArea } = chart;
    if (!chartArea) return;
    for (const dataset of chart.data.datasets) {
      const color = (dataset.borderColor as string) || 'rgb(0,0,0)';
      const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
      gradient.addColorStop(0, withAlpha(color, 0.22));
      gradient.addColorStop(0.65, withAlpha(color, 0.05));
      gradient.addColorStop(1, withAlpha(color, 0));
      (dataset as any).backgroundColor = gradient;
    }
  },
};

@Component({
  selector: 'gf-mortgage-amortisation',
  standalone: true,
  imports: [BaseChartDirective, TitleCasePipe],
  templateUrl: './mortgage-amortisation.html',
  styleUrl: './mortgage-amortisation.scss',
})
export class MortgageAmortisation implements OnInit {
  @Input({ required: true }) mortgageAmount!: number;
  @Input({ required: true }) termYears!: number;
  @Input({ required: true }) mortgageType!: 'annuity' | 'linear';

  private readonly agUiAgent = inject(AgUiAgent);
  interestRate = environment.interestRate;
  readonly chartPlugins: Plugin<'line'>[] = [gradientFillPlugin];

  chartData!: ChartData<'line'>;
  chartOptions!: ChartOptions<'line'>;

  accentColor = '';
  alertColor = '';

  ngOnInit(): void {
    this.interestRate = this.agUiAgent.appState().interestRate;
    const accent = resolveColor('var(--accent)');
    const alert = resolveColor('var(--gf-alert)');
    const lineColor = withAlpha(resolveColor('var(--line)'), 0.6);
    const inkMuted = resolveColor('var(--ink-muted)');
    const bgElev1 = resolveColor('var(--bg-elev-1)');
    const lineResolved = resolveColor('var(--line)');

    this.accentColor = accent;
    this.alertColor = alert;

    const { balances, cumulativeInterest } = this.computeAmortisation();
    const labels = Array.from({ length: this.termYears + 1 }, (_, i) =>
      i === 0 ? 'Start' : `Yr ${i}`,
    );

    this.chartData = {
      labels,
      datasets: [
        {
          label: 'Remaining principal',
          data: balances,
          borderColor: accent,
          backgroundColor: 'transparent',
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointHoverBackgroundColor: accent,
          pointHoverBorderColor: accent,
          borderWidth: 2,
        },
        {
          label: 'Cumulative interest paid',
          data: cumulativeInterest,
          borderColor: alert,
          backgroundColor: 'transparent',
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointHoverBackgroundColor: alert,
          pointHoverBorderColor: alert,
          borderWidth: 2,
          borderDash: [5, 4],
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
            labelColor: (ctx) => {
              const color = ctx.datasetIndex === 0 ? accent : alert;
              return { borderColor: color, backgroundColor: color, borderWidth: 2, borderRadius: 2 };
            },
            label: (ctx) =>
              ` ${ctx.dataset.label}: € ${Math.round(ctx.raw as number).toLocaleString('nl-NL')}`,
          },
        },
      },
      scales: {
        x: {
          border: { display: false },
          grid: { color: lineColor, drawTicks: false },
          ticks: { color: inkMuted, font: { size: 10 }, maxTicksLimit: 8, padding: 6 },
        },
        y: {
          border: { display: false },
          min: 0,
          grid: { color: lineColor, drawTicks: false },
          ticks: {
            color: inkMuted,
            font: { size: 10 },
            padding: 8,
            callback: (value) => `€${((value as number) / 1000).toFixed(0)}k`,
          },
        },
      },
    };
  }

  private computeAmortisation(): { balances: number[]; cumulativeInterest: number[] } {
    const P = this.mortgageAmount;
    const n = this.termYears * 12;
    const r = this.interestRate / 12;
    const balances: number[] = [];
    const cumulativeInterest: number[] = [];

    if (this.mortgageType === 'annuity') {
      const M = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      for (let year = 0; year <= this.termYears; year++) {
        const k = year * 12;
        const balance = Math.max(0, Math.round(
          P * Math.pow(1 + r, k) - (M * (Math.pow(1 + r, k) - 1)) / r,
        ));
        // Total paid minus principal repaid = cumulative interest
        const interest = Math.max(0, Math.round(k * M - (P - balance)));
        balances.push(balance);
        cumulativeInterest.push(interest);
      }
    } else {
      const principalPerMonth = P / n;
      for (let year = 0; year <= this.termYears; year++) {
        const k = year * 12;
        const balance = Math.max(0, Math.round(P - principalPerMonth * k));
        // Sum of interest payments: P*r * k * (1 - (k-1)/(2n))
        const interest = k === 0 ? 0 : Math.max(0, Math.round(
          P * r * k * (1 - (k - 1) / (2 * n)),
        ));
        balances.push(balance);
        cumulativeInterest.push(interest);
      }
    }

    return { balances, cumulativeInterest };
  }
}
