import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { EventLog } from '../../components/event-log/event-log';

@Component({
  selector: 'app-event-log-page',
  standalone: true,
  imports: [EventLog],
  templateUrl: './event-log-page.html',
  styleUrl: './event-log-page.scss',
})
export class EventLogPage {
  private readonly router = inject(Router);

  goBack(): void {
    this.router.navigate(['/']);
  }
}
