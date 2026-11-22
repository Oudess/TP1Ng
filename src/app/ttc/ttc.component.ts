import { Component, computed, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ttc',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './ttc.component.html',
})
export class TtcComponent {
  readonly prixHT = signal(0);
  readonly quantite = signal(1);
  readonly tva = signal(18);

  readonly prixUnitaireTTC = computed(() => this.prixHT() * (1 + this.tva() / 100));

  readonly tauxRemise = computed(() => {
    // > 15 pièces : 30% ; entre 10 et 15 pièces : 20%
    if (this.quantite() > 15) return 0.3;
    if (this.quantite() >= 10) return 0.2;
    return 0;
  });

  readonly remise = computed(() => this.prixUnitaireTTC() * this.quantite() * this.tauxRemise());

  readonly totalTTC = computed(() => this.prixUnitaireTTC() * this.quantite() - this.remise());
}
