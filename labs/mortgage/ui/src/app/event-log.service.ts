import { Injectable, signal } from '@angular/core';
import { BaseEvent } from '@ag-ui/core';

export interface LoggedEvent {
  id: number;
  event: BaseEvent;
  timestamp: Date;
  expanded: boolean;
}

let seq = 0;

@Injectable({ providedIn: 'root' })
export class EventLogService {
  readonly events = signal<LoggedEvent[]>([]);

  push(event: BaseEvent): void {
    this.events.update(prev => [
      ...prev,
      { id: seq++, event, timestamp: new Date(), expanded: false },
    ]);
  }

  toggle(id: number): void {
    this.events.update(prev =>
      prev.map(e => e.id === id ? { ...e, expanded: !e.expanded } : e),
    );
  }

  clear(): void {
    this.events.set([]);
  }
}
