import { IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';

import { I18n } from '../i18n/i18n';
import { cardImageLoader } from './card-image-loader';

/** L'immagine di una carta. È decorativa: il nome della carta è sempre scritto accanto. */
@Component({
  selector: 'app-card-image',
  imports: [NgOptimizedImage],
  providers: [{ provide: IMAGE_LOADER, useValue: cardImageLoader }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block',
    '[class]': "landscape() ? 'rounded-[3.2%/4.5%]' : 'rounded-[4.5%/3.2%]'",
  },
  template: `
    @if (!imageId()) {
      <div
        class="grid place-items-center rounded-lg border border-mat-line bg-mat-raised p-2 text-center text-xs text-ink-muted"
        [style.aspect-ratio]="landscape() ? '1039 / 744' : '744 / 1039'"
      >
        {{ i18n.messages().imageMissing }}
      </div>
    } @else if (landscape()) {
      <!-- Due immagini distinte: NgOptimizedImage non permette di cambiare le dimensioni dopo. -->
      <img
        [ngSrc]="imageId()!"
        ngSrcset="120w, 240w, 400w, 744w"
        [sizes]="sizes()"
        width="1039"
        height="744"
        [priority]="priority()"
        alt=""
        class="h-auto w-full rounded-[inherit] bg-mat-raised"
      />
    } @else {
      <img
        [ngSrc]="imageId()!"
        ngSrcset="120w, 240w, 400w, 744w"
        [sizes]="sizes()"
        width="744"
        height="1039"
        [priority]="priority()"
        alt=""
        class="h-auto w-full rounded-[inherit] bg-mat-raised"
      />
    }
  `,
})
export class CardImage {
  protected readonly i18n = inject(I18n);

  readonly imageId = input.required<string | null>();
  readonly landscape = input(false);
  readonly sizes = input.required<string>();
  readonly priority = input(false);
}
