import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly dark = signal(false);

  constructor() {
    const stored = localStorage.getItem('gf-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = stored ? stored === 'dark' : prefersDark;
    this.dark.set(isDark);
    this.apply(isDark);
  }

  toggle(): void {
    const next = !this.dark();
    this.dark.set(next);
    this.apply(next);
    localStorage.setItem('gf-theme', next ? 'dark' : 'light');
  }

  private apply(dark: boolean): void {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }
}
