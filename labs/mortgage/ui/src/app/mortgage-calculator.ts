import { Injectable } from '@angular/core';

export type TermYears = 10 | 20 | 30;
export type MortgageType = 'linear' | 'annuity';

export interface MortgageCalculatorInput {
  buyingTogether: boolean;
  incomeA: number;
  incomeB: number;
  termYears: TermYears;
  mortgageType: MortgageType;
}

@Injectable({
  providedIn: 'root',
})
export class MortgageCalculator {

  calculateMaxMortgage(input: MortgageCalculatorInput): number {
    const totalIncome = input.buyingTogether
      ? input.incomeA + input.incomeB
      : input.incomeA;
    const baseMultiplier = 4.5;

    const termFactor = {
      30: 1.0,
      20: 0.9,
      10: 0.75,
    }[input.termYears];

    const typeFactor = {
      annuity: 1.0,
      linear: 1.05,
    }[input.mortgageType];

    return totalIncome * baseMultiplier * termFactor * typeFactor;
  }
}