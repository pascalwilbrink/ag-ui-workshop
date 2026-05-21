import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { JsonPipe } from '@angular/common';
import { TabGroup } from '../../components/tabs/tab-group';
import { Tab } from '../../components/tabs/tab';
import { EventLog } from '../../components/event-log/event-log';
import { AgUiAgent } from '../../ag-ui-agent';
import { EventLogService } from '../../event-log.service';
import { Message } from '@ag-ui/core';

@Component({
  selector: 'app-debug-page',
  standalone: true,
  imports: [TabGroup, Tab, EventLog, JsonPipe],
  templateUrl: './debug-page.html',
  styleUrl: './debug-page.scss',
})
export class DebugPage {
  private readonly router = inject(Router);
  readonly agUiAgent = inject(AgUiAgent);
  private readonly eventLogService = inject(EventLogService);

  // Re-reads the agent's message array whenever an AG-UI event arrives.
  readonly messages = computed<ReadonlyArray<Readonly<Message>>>(() => {
    this.eventLogService.events();
    return this.agUiAgent.agent.messages ?? [];
  });

  closeEventLog(): void {
    this.router.navigate(['/']);
  }
}
