import { Directive, HostBinding, Input } from '@angular/core';

export type InputSize = 'sm' | 'md' | 'lg';

@Directive({
  selector: 'input[gfInput], textarea[gfInput]',
  standalone: true,
})
export class InputDirective {
  @Input() size: InputSize = 'md';

  @HostBinding('class') get classes(): string {
    return `gf-input gf-input--${this.size}`;
  }
}
