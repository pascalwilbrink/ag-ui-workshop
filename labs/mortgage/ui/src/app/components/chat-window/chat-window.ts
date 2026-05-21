import { Component, ElementRef, Input, OnChanges, ViewChild } from '@angular/core';
import { ChatBubble } from '../chat-bubble/chat-bubble';
import { ChatMessage } from '../../chat-viewer/chat-viewer';
import { NgComponentOutlet } from '@angular/common';

@Component({
  selector: 'gf-chat-window',
  standalone: true,
  imports: [ChatBubble, NgComponentOutlet],
  templateUrl: './chat-window.html',
  styleUrl: './chat-window.scss',
})
export class ChatWindow implements OnChanges {
  @Input({ required: true }) messages: ChatMessage[] = [];
  @Input() isLoading = false;

  @ViewChild('scroll') private scrollRef!: ElementRef<HTMLDivElement>;

  ngOnChanges(): void {
    setTimeout(() => {
      const el = this.scrollRef?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }
}
