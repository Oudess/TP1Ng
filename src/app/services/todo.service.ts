import { Service, signal } from '@angular/core';
import { Todo } from '../models/todo.model';

/**
 * autoProvided: false -> le service n'est PAS un singleton racine.
 * Il est fourni au niveau de TodoComponent (providers: [TodoService]),
 * donc chaque instance de TodoComponent (chaque jour du WeekTodo) a sa propre liste
 * grâce à la DI hiérarchique.
 */
@Service({ autoProvided: false })
export class TodoService {
  readonly #todos = signal<Todo[]>([]);
  readonly todos = this.#todos.asReadonly();

  logTodos(): void {
    console.log(this.#todos());
  }

  addTodo(todo: Todo): void {
    this.#todos.update((list) => [...list, todo]);
    this.logTodos();
  }

  getTodos(): Todo[] {
    return this.#todos();
  }

  deleteTodo(todo: Todo): void {
    this.#todos.update((list) => list.filter((t) => t !== todo));
    this.logTodos();
  }
}
