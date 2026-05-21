import { Component, signal } from '@angular/core';
import { Accordion } from '../components/accordion/accordion';
import { Calculator } from '../components/calculator/calculator';
import { Card } from '../components/card/card';

@Component({
  selector: 'app-calculator-section',
  standalone: true,
  imports: [Accordion, Calculator, Card],
  templateUrl: './calculator-section.html',
  styleUrl: './calculator-section.scss',
})
export class CalculatorSection {
  result = signal<string | null>(null);
}
