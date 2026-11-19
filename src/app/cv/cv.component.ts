import { Component, effect, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { Cv } from '../models/cv.model';
import { CvService } from '../services/cv.service';
import { CvListComponent } from './cv-list.component';
import { CvDetailComponent } from './cv-detail.component';
import { EmbaucheComponent } from '../embauche/embauche.component';

@Component({
  selector: 'app-cv',
  imports: [CvListComponent, CvDetailComponent, EmbaucheComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="row g-3">
      <div class="col-md-6">
        <app-cv-list [cvs]="cvs" (selectCv)="selectedCv.set($event)"></app-cv-list>
      </div>
      <div class="col-md-6">
        <app-cv-detail [cv]="selectedCv()"></app-cv-detail>
      </div>
    </div>
    <app-embauche></app-embauche>
  `,
})
export class CvComponent {
  cvs: Cv[] = inject(CvService).getCvs();
  readonly selectedCv = signal<Cv | null>(null);

  constructor() {
    // shouf el console log mta3 el cv li t5tar 
    effect(() => {
      const cv = this.selectedCv();
      if (cv) {
        console.log('CV sélectionné :', cv.firstname, cv.name);
      } else {
        console.log('Aucun CV sélectionné');
      }
    });
  }
}
