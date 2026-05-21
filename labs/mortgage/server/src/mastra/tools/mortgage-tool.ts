import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

export const calculateMonthlyPaymentTool = createTool({
  id: 'calculate-monthly-payment',
  description: 'Calculate the monthly mortgage payment given a loan amount, annual interest rate, and loan term in years',
  inputSchema: z.object({
    loanAmount: z.number().describe('Total loan amount in euros'),
    annualInterestRate: z.number().describe('Annual interest rate as a percentage (e.g. 4.5 for 4.5%)'),
    termYears: z.number().describe('Loan term in years (e.g. 30)'),
  }),
  outputSchema: z.object({
    monthlyPayment: z.number(),
    totalPayment: z.number(),
    totalInterest: z.number(),
    loanAmount: z.number(),
    annualInterestRate: z.number(),
    termYears: z.number(),
  }),
  execute: async ({ loanAmount, annualInterestRate, termYears }) => {
    const monthlyRate = annualInterestRate / 100 / 12;
    const numPayments = termYears * 12;

    let monthlyPayment: number;
    if (monthlyRate === 0) {
      monthlyPayment = loanAmount / numPayments;
    } else {
      monthlyPayment =
        (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
        (Math.pow(1 + monthlyRate, numPayments) - 1);
    }

    const totalPayment = monthlyPayment * numPayments;
    const totalInterest = totalPayment - loanAmount;

    return {
      monthlyPayment: Math.round(monthlyPayment * 100) / 100,
      totalPayment: Math.round(totalPayment * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      loanAmount,
      annualInterestRate,
      termYears,
    };
  },
});

export const calculateAffordabilityTool = createTool({
  id: 'calculate-affordability',
  description: 'Estimate the maximum mortgage amount a borrower can afford based on gross annual income and monthly obligations',
  inputSchema: z.object({
    grossAnnualIncome: z.number().describe('Gross annual income in euros'),
    monthlyDebts: z.number().describe('Total existing monthly debt obligations in euros (car loans, student loans, etc.)'),
    annualInterestRate: z.number().describe('Annual interest rate as a percentage (e.g. 4.5 for 4.5%)'),
    termYears: z.number().describe('Desired loan term in years'),
    downPayment: z.number().describe('Available down payment in euros'),
  }),
  outputSchema: z.object({
    maxLoanAmount: z.number(),
    maxHomePrice: z.number(),
    maxMonthlyPayment: z.number(),
    debtToIncomeRatio: z.number(),
    downPayment: z.number(),
  }),
  execute: async ({ grossAnnualIncome, monthlyDebts, annualInterestRate, termYears, downPayment }) => {
    // Dutch mortgage guideline: max ~28% of gross monthly income on housing (NIBUD)
    const grossMonthlyIncome = grossAnnualIncome / 12;
    const maxHousingExpense = grossMonthlyIncome * 0.28;
    const maxMonthlyPayment = Math.max(0, maxHousingExpense - monthlyDebts);

    const monthlyRate = annualInterestRate / 100 / 12;
    const numPayments = termYears * 12;

    let maxLoanAmount: number;
    if (monthlyRate === 0) {
      maxLoanAmount = maxMonthlyPayment * numPayments;
    } else {
      maxLoanAmount =
        (maxMonthlyPayment * (Math.pow(1 + monthlyRate, numPayments) - 1)) /
        (monthlyRate * Math.pow(1 + monthlyRate, numPayments));
    }

    const maxHomePrice = maxLoanAmount + downPayment;
    const debtToIncomeRatio = Math.round((monthlyDebts / grossMonthlyIncome) * 100 * 10) / 10;

    return {
      maxLoanAmount: Math.round(maxLoanAmount),
      maxHomePrice: Math.round(maxHomePrice),
      maxMonthlyPayment: Math.round(maxMonthlyPayment * 100) / 100,
      debtToIncomeRatio,
      downPayment,
    };
  },
});
