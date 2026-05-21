import { Component, computed, effect, EventEmitter, inject, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MortgageCalculator, MortgageType, TermYears } from '../../mortgage-calculator';
import { Card } from '../card/card';
import { InputDirective } from '../input/input.directive';
import { Switch } from '../switch/switch';

@Component({
  selector: 'gf-calculator',
  standalone: true,
  imports: [FormsModule, Card, InputDirective, Switch],
  templateUrl: './calculator.html',
  styleUrl: './calculator.scss',
})
export class Calculator {
  private svc = inject(MortgageCalculator);

  @Output() resultChange = new EventEmitter<string | null>();

  buyingTogether = signal(false);

  incomeA = signal<number | null>(null);
  incomeB = signal<number | null>(null);

  termYears = signal<TermYears>(30);
  mortgageType = signal<MortgageType>('annuity');

  readonly termOptions: TermYears[] = [10, 20, 30];
  readonly typeOptions: { value: MortgageType; label: string }[] = [
    { value: 'annuity', label: 'Annuity' },
    { value: 'linear', label: 'Linear' },
  ];

  maxMortgage = computed(() => {
    const a = this.incomeA();
    if (!a || a <= 0) return null;
    return this.svc.calculateMaxMortgage({
      buyingTogether: this.buyingTogether(),
      incomeA: a,
      incomeB: this.incomeB() ?? 0,
      termYears: this.termYears(),
      mortgageType: this.mortgageType(),
    });
  });

  formattedMax = computed(() => {
    const val = this.maxMortgage();
    if (val === null) return null;
    return new Intl.NumberFormat('nl-NL', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(val);
  });

  constructor() {
    effect(() => this.resultChange.emit(this.formattedMax()));
  }
}
