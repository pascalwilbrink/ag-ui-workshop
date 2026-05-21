import { Component, inject, output } from '@angular/core';
import { DatePipe, JsonPipe, LowerCasePipe, SlicePipe } from '@angular/common';
import { EventLogService } from '../../event-log.service';

@Component({
  selector: 'gf-event-log',
  standalone: true,
  imports: [DatePipe, JsonPipe, SlicePipe, LowerCasePipe],
  templateUrl: './event-log.html',
  styleUrl: './event-log.scss',
})
export class EventLog {
  readonly close = output<void>();

  readonly eventLogService = inject(EventLogService);

  trackById(_: number, item: { id: number }) {
    return item.id;
  }
}
