import { IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { cardImageLoader } from '../shared/card-image-loader';

/**
 * L'illustrazione della carta dietro alla sua scheda, fusa con la luce delle rune. Esiste solo
 * l'immagine della carta intera, quindi cornice, costi e testo si ritagliano con il CSS.
 */
@Component({
  selector: 'app-card-art',
  imports: [NgOptimizedImage],
  providers: [{ provide: IMAGE_LOADER, useValue: cardImageLoader }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[class.landscape]': 'landscape()' },
  template: `
    <div #art class="art">
      <img
        [ngSrc]="imageId()"
        width="744"
        height="1039"
        alt=""
        priority
        (load)="art.classList.add('ready')"
      />
    </div>
  `,
  styleUrl: './card-art.css',
})
export class CardArt {
  readonly imageId = input.required<string>();
  readonly landscape = input(false);
}
