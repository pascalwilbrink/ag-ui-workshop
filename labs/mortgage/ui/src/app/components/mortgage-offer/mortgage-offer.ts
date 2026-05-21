import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { MortgageCalculator, MortgageCalculatorInput, MortgageType, TermYears } from '../../mortgage-calculator';
import { AgUiAgent } from '../../ag-ui-agent';

@Component({
  selector: 'gf-mortgage-offer',
  standalone: true,
  imports: [CurrencyPipe, TitleCasePipe],
  templateUrl: './mortgage-offer.html',
  styleUrl: './mortgage-offer.scss',
})
export class MortgageOffer implements OnInit {
  @Input({ required: true }) buyingTogether!: boolean;
  @Input({ required: true }) incomeA!: number;
  @Input({ required: true }) incomeB!: number;
  @Input({ required: true }) termYears!: TermYears;
  @Input({ required: true }) mortgageType!: MortgageType;

  private readonly calculator = inject(MortgageCalculator);
  private readonly agUiAgent = inject(AgUiAgent);

  maxMortgage = signal(0);
  monthlyPayment = signal(0);
  interestRate = 0;

  ngOnInit(): void {
    this.interestRate = this.agUiAgent.appState().interestRate;
    const input: MortgageCalculatorInput = {
      buyingTogether: this.buyingTogether,
      incomeA: this.incomeA,
      incomeB: this.incomeB,
      termYears: this.termYears,
      mortgageType: this.mortgageType,
    };

    const max = this.calculator.calculateMaxMortgage(input);
    this.maxMortgage.set(max);

    // Derive a simple indicative monthly payment
    const monthlyRate = this.agUiAgent.appState().interestRate / 12;
    const n = this.termYears * 12;
    const monthly = this.mortgageType === 'annuity'
      ? (max * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1)
      : max / n + max * monthlyRate; // first month for linear
    this.monthlyPayment.set(Math.round(monthly));
  }
}