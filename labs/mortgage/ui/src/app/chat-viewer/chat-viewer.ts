import { Component, signal, computed, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { randomUUID } from '@ag-ui/client';
import { ChatWindow } from '../components/chat-window/chat-window';
import { AgUiAgent } from '../ag-ui-agent';
import { Type } from '@angular/core';

export type ChatMessage =
  | { kind: 'text'; role: 'user' | 'assistant'; text: string; timestamp: Date }
  | { kind: 'ui'; role: 'assistant'; timestamp: Date; component: Type<unknown>; args: Record<string, unknown> };

@Component({
  selector: 'app-chat-viewer',
  standalone: true,
  imports: [FormsModule, ChatWindow],
  templateUrl: './chat-viewer.html',
  styleUrl: './chat-viewer.scss',
})
export class ChatViewer implements OnInit {
  private readonly agUiAgent = inject(AgUiAgent);

  messages = signal<ChatMessage[]>([
    {
      kind: 'text',
      role: 'assistant',
      text: 'Hi! I can help you understand your mortgage options. What would you like to know?',
      timestamp: new Date(),
    },
  ]);

  draft = signal('');
  isLoading = signal(false);

  hasInput = computed(() => this.draft().trim().length > 0 && !this.isLoading());

  ngOnInit(): void {
    // Bridge: when the agent appends a UI message, merge it into our list
    this.agUiAgent.onUiMessage((component, args) => {
      this.messages.update(msgs => [
        ...msgs,
        { kind: 'ui', role: 'assistant', timestamp: new Date(), component, args },
      ]);
    });
  }

  send(): void {
    const text = this.draft().trim();
    if (!text || this.isLoading()) return;

    this.draft.set('');
    this.messages.update(msgs => [
      ...msgs,
      { kind: 'text', role: 'user', text, timestamp: new Date() },
    ]);
    this.agUiAgent.agent.addMessage({ id: randomUUID(), role: 'user', content: text });

    this.isLoading.set(true);
    let assistantMessageAdded = false;

    this.agUiAgent
      .run(undefined, {
        onTextMessageContentEvent: ({ textMessageBuffer }) => {
          if (!assistantMessageAdded) {
            assistantMessageAdded = true;
            this.messages.update(msgs => [
              ...msgs,
              { kind: 'text', role: 'assistant', text: textMessageBuffer, timestamp: new Date() },
            ]);
          } else {
            this.messages.update(msgs => {
              const copy = [...msgs];
              const last = copy[copy.length - 1];
              if (last.kind === 'text') {
                copy[copy.length - 1] = { ...last, text: textMessageBuffer };
              }
              return copy;
            });
          }
        },
        onRunFinishedEvent: () => this.isLoading.set(false),
      })
      .catch((error) => {
        console.error('[AgUiAgent] run failed:', error);
        this.isLoading.set(false);
      });
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.send();
    }
  }
}