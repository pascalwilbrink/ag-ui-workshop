import { Component, Input } from '@angular/core';
import { DatePipe } from '@angular/common';

export type ChatRole = 'user' | 'assistant';

@Component({
  selector: 'gf-chat-bubble',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './chat-bubble.html',
  styleUrl: './chat-bubble.scss',
})
export class ChatBubble {
  @Input({ required: true }) role!: ChatRole;
  @Input({ required: true }) text!: string;
  @Input() timestamp: Date = new Date();
}
