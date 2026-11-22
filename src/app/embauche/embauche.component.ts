import { Component, inject } from '@angular/core';
import { EmbaucheService } from '../services/embauche.service';
import { DefaultImagePipe } from '../pipes/default-image.pipe';

@Component({
  selector: 'app-embauche',
  imports: [DefaultImagePipe],
  templateUrl: './embauche.component.html',
  styleUrl: './embauche.component.css',
})
export class EmbaucheComponent {
  readonly embauches = inject(EmbaucheService).embauches;
}
