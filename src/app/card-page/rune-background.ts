import { IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { CardDomain } from '../catalog/domains';
import { cardImageLoader } from '../shared/card-image-loader';

/**
 * Sfondo della pagina di una carta: il simbolo di ogni sua runa in filigrana, con una luce del
 * suo colore che parte dal simbolo e si perde nel buio. Con due rune le luci si fondono.
 */
@Component({
  selector: 'app-rune-background',
  imports: [NgOptimizedImage],
  providers: [{ provide: IMAGE_LOADER, useValue: cardImageLoader }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[class.empty]': '!runes().length',
    '[class.pair]': 'runes().length > 1',
    '[style.--first]': 'glows()[0]',
    '[style.--last]': 'glows()[glows().length - 1]',
  },
  template: `
    @for (rune of runes(); track rune.slug) {
      <div
        class="rune"
        [style.--glow]="glows()[$index]"
        [style.--symbol]="'var(--color-' + rune.slug + ')'"
      >
        <div class="glow"></div>
        <div #emblem class="emblem">
          <img
            [ngSrc]="rune.runeImageId!"
            width="744"
            height="1039"
            alt=""
            priority
            (load)="emblem.classList.add('ready')"
          />
        </div>
      </div>
    }
  `,
  styleUrl: './rune-background.css',
})
export class RuneBackground {
  readonly domains = input.required<CardDomain[]>();

  /** Solo i domini che hanno una runa. */
  protected readonly runes = computed(() =>
    this.domains().filter(({ runeImageId }) => runeImageId !== null),
  );

  protected readonly glows = computed(() => this.runes().map(({ slug }) => `var(--rune-${slug})`));
}
