import { Directive } from '@angular/core';

@Directive({
  selector: 'input[appRainbow]',
  host: {
    '[style.color]': 'color',
    '[style.borderColor]': 'borderColor',
    '(keyup)': 'onKeyUp()',
  },
})
export class RainbowDirective {
  color = 'black';
  borderColor = 'black';

  onKeyUp(): void {
    this.color = this.randomColor();
    this.borderColor = this.randomColor();
  }

  private randomColor(): string {
    const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
    return '#' + hex;
  }
}
