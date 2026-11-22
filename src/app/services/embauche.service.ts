import { Service, computed, inject, signal } from '@angular/core';
import { Cv } from '../models/cv.model';
import { ToastService } from './toast.service';

@Service()
export class EmbaucheService {
  private readonly toast = inject(ToastService);
  private readonly budget = 3;

  readonly #embauches = signal<Cv[]>([]);
  /** Liste des cvs embauchés, en lecture seule pour les composants. */
  readonly embauches = this.#embauches.asReadonly();
  readonly budgetDepasse = computed(() => this.#embauches().length > this.budget);

  getEmbauches(): Cv[] {
    return this.#embauches();
  }

  embaucher(cv: Cv): void {
    const fullName = `${cv.firstname} ${cv.name}`;
    if (this.#embauches().some((c) => c.id === cv.id)) {
      this.toast.warning(`${fullName} est déjà pré embauché`);
      return;
    }
    this.#embauches.update((list) => [...list, cv]);
    this.toast.success(`${fullName} a été pré embauché avec succès`);
    if (this.budgetDepasse()) {
      this.toast.error('Attention : le budget a été dépassé !');
    }
  }
}
