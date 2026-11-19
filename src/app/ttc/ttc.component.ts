import { Component, computed, signal, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ttc',
  imports: [FormsModule, CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <h3 class="mb-2">TTC Calculator</h3>
    <div class="row g-2 mb-3">
      <div class="col">
        <input type="number" class="form-control" min="0" [(ngModel)]="prixHT" />
        <small class="text-muted">Prix HT</small>
      </div>
      <div class="col">
        <input type="number" class="form-control" min="0" [(ngModel)]="quantite" />
        <small class="text-muted">Quantité</small>
      </div>
      <div class="col">
        <input type="number" class="form-control" min="0" [(ngModel)]="tva" />
        <small class="text-muted">TVA</small>
      </div>
    </div>
    <div class="row g-0 small">
      <div class="col">
        <div class="alert alert-info py-2 mb-0">
          Prix unitaire TTC : {{ prixUnitaireTTC() | currency: 'USD' }}
        </div>
      </div>
      <div class="col">
        <div class="alert alert-success py-2 mb-0">
          Prix total TTC : {{ totalTTC() | currency: 'USD' }}
        </div>
      </div>
      <div class="col">
        <div class="alert alert-danger py-2 mb-0">Discount : {{ remise() | currency: 'USD' }}</div>
      </div>
    </div>
  `,
})
export class TtcComponent {
  readonly prixHT = signal(0);
  readonly quantite = signal(1);
  readonly tva = signal(18);

  readonly prixUnitaireTTC = computed(() => this.prixHT() * (1 + this.tva() / 100));

  readonly tauxRemise = computed(() => {
    if (this.quantite() > 15) return 0.3;
    if (this.quantite() > 10) return 0.2;
    return 0;
  });

  readonly remise = computed(() => this.prixUnitaireTTC() * this.quantite() * this.tauxRemise());

  readonly totalTTC = computed(() => this.prixUnitaireTTC() * this.quantite() - this.remise());
}
