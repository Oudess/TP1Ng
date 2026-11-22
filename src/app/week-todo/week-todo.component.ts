import { Component } from '@angular/core';
import { TodoComponent } from '../todo/todo.component';

@Component({
  selector: 'app-week-todo',
  // standalone vaut true par défaut depuis Angular 19 : inutile de l'écrire
  imports: [TodoComponent],
  templateUrl: './week-todo.component.html',
})
export class WeekTodoComponent {
  readonly jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
}
