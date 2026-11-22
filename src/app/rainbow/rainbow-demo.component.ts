import { Component } from '@angular/core';
import { RainbowDirective } from '../directives/rainbow.directive';

@Component({
  selector: 'app-rainbow-demo',
  imports: [RainbowDirective],
  templateUrl: './rainbow-demo.component.html',
})
export class RainbowDemoComponent {}
