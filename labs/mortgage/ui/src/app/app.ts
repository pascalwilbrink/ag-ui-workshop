import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { AgUiAgent } from './ag-ui-agent';
import { ThemeService } from './theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private readonly agUiAgent = inject(AgUiAgent);
  private readonly themeService = inject(ThemeService);

  ngOnInit(): void {
    this.agUiAgent.addTool(
      {
        name: 'set_theme',
        description: 'Switch the application UI theme. Call this when the user asks to switch to dark mode, light mode, or toggle the theme.',
        parameters: {
          type: 'object',
          properties: {
            theme: {
              type: 'string',
              enum: ['light', 'dark'],
              description: 'The theme to apply.',
            },
          },
          required: ['theme'],
        },
      },
      async (args) => {
        const theme = args['theme'] as 'light' | 'dark';
        const isDark = this.themeService.dark();
        if (theme === 'dark' && !isDark) this.themeService.toggle();
        if (theme === 'light' && isDark) this.themeService.toggle();
        return { success: true, theme };
      },
    );
  }
}
