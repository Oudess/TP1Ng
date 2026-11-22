import { Directive, signal } from '@angular/core';

@Directive({
  // La directive ne s'instancie que sur les champs de saisie de texte
  selector: 'input[type=text][appRainbow], textarea[appRainbow]',
  // Angular 22 : propriété host au lieu de @HostBinding / @HostListener
  host: {
    '[style.color]': 'color()',
    '[style.borderColor]': 'borderColor()',
    '(keyup)': 'onKeyUp()',
  },
})
export class RainbowDirective {
  readonly color = signal('black');
  readonly borderColor = signal('black');

  onKeyUp(): void {
    this.color.set(this.randomColor());
    this.borderColor.set(this.randomColor());
  }

  private randomColor(): string {
    const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
    return '#' + hex;
  }
}
