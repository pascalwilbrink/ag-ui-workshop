import { Component, TemplateRef, input, viewChild } from '@angular/core';

@Component({
  selector: 'gf-tab',
  standalone: true,
  template: `<ng-template><ng-content /></ng-template>`,
})
export class Tab {
  readonly label = input.required<string>();
  readonly templateRef = viewChild.required(TemplateRef);
}
