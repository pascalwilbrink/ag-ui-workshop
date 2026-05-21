import { Component, Input, OnInit, signal } from '@angular/core';

export interface RateEntry {
  term: 10 | 20 | 30;
  type: 'annuity' | 'linear';
  rate: number;
}

@Component({
  selector: 'gf-rate-comparison',
  standalone: true,
  templateUrl: './rate-comparison.html',
  styleUrl: './rate-comparison.scss',
})
export class RateComparison implements OnInit {
  @Input({ required: true }) rates!: RateEntry[];
  @Input() currentTerm: number | null = null;
  @Input() currentType: string | null = null;

  // Group rows by term for the table
  rows = signal<{ term: number; annuityRate: number | null; linearRate: number | null }[]>([]);

  ngOnInit(): void {
    const terms = [10, 20, 30] as const;
    this.rows.set(
      terms.map((term) => ({
        term,
        annuityRate: this.rates.find((r) => r.term === term && r.type === 'annuity')?.rate ?? null,
        linearRate: this.rates.find((r) => r.term === term && r.type === 'linear')?.rate ?? null,
      })),
    );
  }

  isCurrent(term: number, type: 'annuity' | 'linear'): boolean {
    return term === this.currentTerm && type === this.currentType;
  }

  monthlyPayment(rate: number, term: number): string {
    const P = 350_000;
    const r = rate / 100 / 12;
    const n = term * 12;
    const M = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(M).toLocaleString('nl-NL');
  }
}
