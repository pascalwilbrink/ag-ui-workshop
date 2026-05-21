import { Component, contentChildren, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Tab } from './tab';

@Component({
  selector: 'gf-tab-group',
  standalone: true,
  imports: [NgTemplateOutlet, Tab],
  templateUrl: './tab-group.html',
  styleUrl: './tab-group.scss',
})
export class TabGroup {
  readonly tabs = contentChildren(Tab);
  readonly activeIndex = signal(0);
}
