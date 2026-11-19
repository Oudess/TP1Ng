import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RainbowDirective } from '../directives/rainbow.directive';

@Component({
  selector: 'app-rainbow-demo',
  imports: [RainbowDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `<input type="text" appRainbow class="form-control w-50" />`,
})
export class RainbowDemoComponent {}
