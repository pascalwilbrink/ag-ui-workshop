import type { Preview } from '@storybook/angular';
import { applicationConfig } from '@storybook/angular';
import { LOCALE_ID } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeNl from '@angular/common/locales/nl';

registerLocaleData(localeNl);

const preview: Preview = {
  decorators: [
    applicationConfig({
      providers: [{ provide: LOCALE_ID, useValue: 'nl' }],
    }),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
