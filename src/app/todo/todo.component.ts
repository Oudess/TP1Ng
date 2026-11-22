import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../models/todo.model';
import { TodoService } from '../services/todo.service';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  // DI hiérarchique : une instance de TodoService par TodoComponent
  // (chaque jour du WeekTodo a donc sa propre liste de todos)
  providers: [TodoService],
  templateUrl: './todo.component.html',
})
export class TodoComponent {
  /** Affichage compact (une colonne par jour dans WeekTodo). */
  readonly compact = input(false);

  private readonly todoService = inject(TodoService);
  readonly todos = this.todoService.todos;

  readonly name = signal('');
  readonly content = signal('');

  addTodo(): void {
    if (!this.name().trim()) return;
    this.todoService.addTodo(new Todo(this.name(), this.content()));
    console.log('Todo added:', this.name(), this.content());
    this.name.set('');
    this.content.set('');
  }

  deleteTodo(todo: Todo): void {
    this.todoService.deleteTodo(todo);
    console.log('Todo deleted:', todo.name, todo.content);
  }
}
