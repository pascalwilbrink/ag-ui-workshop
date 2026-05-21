import { Component, Input, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'gf-accordion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './accordion.html',
  styleUrl: './accordion.scss',
})
export class Accordion {
  @Input() title = '';
  @Input() meta = '';

  open = signal(false);

  ariaExpanded = computed(() => this.open().toString() as 'true' | 'false');

  toggle(): void {
    this.open.update(v => !v);
  }
}
