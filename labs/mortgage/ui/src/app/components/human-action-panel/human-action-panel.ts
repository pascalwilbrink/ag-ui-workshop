import { Component, inject, Input, signal } from '@angular/core';
import { HitlService, HitlResult } from '../../hitl.service';

@Component({
  selector: 'gf-human-action-panel',
  standalone: true,
  templateUrl: './human-action-panel.html',
  styleUrl: './human-action-panel.scss',
})
export class HumanActionPanel {
  @Input({ required: true }) message!: string;

  private readonly hitlService = inject(HitlService);

  selected = signal<HitlResult['action'] | null>(null);

  select(action: HitlResult['action']): void {
    if (this.selected()) return;
    this.selected.set(action);
    this.hitlService.resolve({ action });
  }
}
