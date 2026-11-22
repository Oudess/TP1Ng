import { Component, effect, inject, signal } from '@angular/core';
import { Cv } from '../models/cv.model';
import { CvService } from '../services/cv.service';
import { CvListComponent } from './cv-list/cv-list.component';
import { CvDetailComponent } from './cv-detail/cv-detail.component';
import { EmbaucheComponent } from '../embauche/embauche.component';

@Component({
  selector: 'app-cv',
  imports: [CvListComponent, CvDetailComponent, EmbaucheComponent],
  templateUrl: './cv.component.html',
})
export class CvComponent {
  readonly cvs = inject(CvService).cvs;
  readonly selectedCv = signal<Cv | null>(null);

  constructor() {
    // effect : log du cv sélectionné à chaque changement du signal selectedCv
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
