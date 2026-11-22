import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mini-word',
  imports: [FormsModule],
  templateUrl: './mini-word.component.html',
})
export class MiniWordComponent {
  readonly couleur = signal('#2e7d32');
  readonly taille = signal(30);
  readonly police = signal('arial');
  readonly polices = ['arial', 'verdana', 'georgia', 'times new roman', 'courier new', 'comic sans ms'];
}
