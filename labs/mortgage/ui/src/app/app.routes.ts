import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/calculator-page/calculator-page').then(m => m.CalculatorPage),
  },
  {
    path: 'debug',
    loadComponent: () =>
      import('./pages/debug-page/debug-page').then(m => m.DebugPage),
  },
];
