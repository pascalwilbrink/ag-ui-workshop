import { Injectable, inject, signal, Type } from '@angular/core';
import { MastraAgent } from '@ag-ui/mastra';
import { AbstractAgent, AgentSubscriber, Middleware, RunAgentParameters, RunAgentResult, Tool } from '@ag-ui/client';
import { BaseEvent, RunAgentInput, ToolMessage } from '@ag-ui/core';
import { MastraClient } from '@mastra/client-js';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../environments/environment';
import { EventLogService } from './event-log.service';

class EventLogMiddleware extends Middleware {
  constructor(private readonly eventLogService: EventLogService) {
    super();
  }

  override run(input: RunAgentInput, next: AbstractAgent): Observable<BaseEvent> {
    return this.runNext(input, next).pipe(
      tap(event => this.eventLogService.push(event)),
    );
  }
}

export type ToolHandlerFn = (args: Record<string, unknown>) => Promise<unknown>;

export interface UiTool<T = Record<string, unknown>> {
  tool: Tool;
  component: Type<T>;
  handler?: ToolHandlerFn;
  requiresContinuation?: boolean;
}

export interface AppState {
  interestRate: number;
}

@Injectable({
  providedIn: 'root',
})
export class AgUiAgent {
  private readonly client = new MastraClient({
    baseUrl: environment.apiUrl,
  });

  private readonly eventLogService = inject(EventLogService);

  readonly agent = new MastraAgent({
    agentId: 'mortgage-agent',
    agent: this.client.getAgent('mortgage-agent'),
    resourceId: 'mortgage',
  });

  constructor() {
    this.agent.use(new EventLogMiddleware(this.eventLogService));
  }

  // AG-UI shared state — seeded from environment, kept in sync via STATE_SNAPSHOT events
  readonly appState = signal<AppState>({
    interestRate: environment.interestRate,
  });

  updateState(partial: Partial<AppState>): void {
    this.appState.update((prev) => ({ ...prev, ...partial }));
  }

  private readonly toolHandlers = new Map<string, ToolHandlerFn>();
  private readonly toolsContinuation = new Set<string>();
  private readonly tools: Tool[] = [];
  private uiMessageCallback?: (component: Type<unknown>, args: Record<string, unknown>) => void;

  onUiMessage(cb: (component: Type<unknown>, args: Record<string, unknown>) => void): void {
    this.uiMessageCallback = cb;
  }

  addTool(tool: Tool, handler: ToolHandlerFn): void {
    this.tools.push(tool);
    this.toolHandlers.set(tool.name, handler);
    this.toolsContinuation.add(tool.name);
  }

  addUiTool<T>(uiTool: UiTool<T>): void {
    this.tools.push(uiTool.tool);
    if (uiTool.requiresContinuation) {
      this.toolsContinuation.add(uiTool.tool.name);
    }
    this.toolHandlers.set(uiTool.tool.name, async (args) => {
      this.uiMessageCallback?.(uiTool.component as Type<unknown>, args);
      if (uiTool.handler) return uiTool.handler(args);
      return { success: true };
    });
  }

  async run(
    parameters?: RunAgentParameters,
    subscriber?: AgentSubscriber,
  ): Promise<RunAgentResult> {
    const tools = [...this.tools, ...(parameters?.tools ?? [])];

    const pendingCalls = new Map<string, { name: string; argsJson: string }>();
    const toolCallPromises = new Map<string, Promise<unknown>>();

    const wrappedSubscriber: AgentSubscriber = {
      ...subscriber,

      onToolCallStartEvent: (ctx) => {
        pendingCalls.set(ctx.event.toolCallId, {
          name: ctx.event.toolCallName,
          argsJson: '',
        });
        subscriber?.onToolCallStartEvent?.(ctx);
      },

      onToolCallArgsEvent: (ctx) => {
        const call = pendingCalls.get(ctx.event.toolCallId);
        if (call) call.argsJson += ctx.event.delta;
        subscriber?.onToolCallArgsEvent?.(ctx);
      },

      onToolCallEndEvent: (ctx) => {
        subscriber?.onToolCallEndEvent?.(ctx);

        const call = pendingCalls.get(ctx.event.toolCallId);
        if (!call) return;

        const handler = this.toolHandlers.get(call.name);
        if (!handler) return;

        const args = JSON.parse(call.argsJson || '{}');
        toolCallPromises.set(ctx.event.toolCallId, handler(args));
      },

      // Sync AG-UI state back into the appState signal
      onStateSnapshotEvent: (ctx) => {
        const snapshot = ctx.event.snapshot as Partial<AppState>;
        if (typeof snapshot?.interestRate === 'number') {
          this.appState.update((prev) => ({ ...prev, interestRate: snapshot.interestRate! }));
        }
        subscriber?.onStateSnapshotEvent?.(ctx);
      },
    };

    // Sync app state into the agent's own state property so prepareRunAgentInput picks it up
    this.agent.setState({ ...this.agent.state, ...this.appState() });

    const runResult = await this.agent.runAgent(
      { ...parameters, tools },
      wrappedSubscriber,
    );

    if (toolCallPromises.size > 0) {
      const settled = await Promise.allSettled(
        Array.from(toolCallPromises.entries()).map(async ([toolCallId, promise]) => {
          const result = await promise;
          return { toolCallId, result };
        })
      );

      for (const outcome of settled) {
        console.log('outcome: ', outcome);
        if (outcome.status === 'fulfilled') {
          const { toolCallId, result } = outcome.value;
          const toolMessage: ToolMessage = {
            id: crypto.randomUUID(),
            role: 'tool',
            toolCallId,
            content: JSON.stringify(result),
          };
          this.agent.addMessage(toolMessage);
        } else {
          const toolCallId = Array.from(toolCallPromises.keys())[settled.indexOf(outcome)];
          const toolMessage: ToolMessage = {
            id: crypto.randomUUID(),
            role: 'tool',
            toolCallId,
            content: JSON.stringify({ error: outcome.reason?.message ?? 'Tool execution failed' }),
          };
          this.agent.addMessage(toolMessage);
        }
      }

      const needsContinuation = Array.from(toolCallPromises.keys()).some(
        (id) => this.toolsContinuation.has(pendingCalls.get(id)?.name ?? ''),
      );

      if (needsContinuation) {
        return this.run(parameters, subscriber);
      }
    }

    return runResult;
  }
}
