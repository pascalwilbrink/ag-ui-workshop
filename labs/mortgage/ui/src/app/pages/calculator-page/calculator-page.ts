import { Component } from '@angular/core';
import { ChatViewer } from '../../chat-viewer/chat-viewer';
import { CalculatorSection } from '../../calculator-section/calculator-section';

@Component({
  selector: 'app-calculator-page',
  standalone: true,
  imports: [ChatViewer, CalculatorSection],
  templateUrl: './calculator-page.html',
  styleUrl: './calculator-page.scss',
})
export class CalculatorPage {}
