import { Component, Input } from '@angular/core';

export type CardElevation = 0 | 1 | 2 | 3 | 4;

@Component({
  selector: 'gf-card',
  standalone: true,
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class Card {
  @Input() elevation: CardElevation = 1;
  @Input() padding = true;
}
