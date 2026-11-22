import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-color',
  templateUrl: './color.component.html',
})
export class ColorComponent {
  readonly defaultColor = 'lightblue';
  readonly color = signal(this.defaultColor);

  reset(): void {
    this.color.set(this.defaultColor);
  }
}
