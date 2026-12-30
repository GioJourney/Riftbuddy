import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ListedCard } from '../catalog/card-search';
import { CardImage } from '../shared/card-image';

/** Una carta nella griglia: porta alla sua pagina. */
@Component({
  selector: 'app-card-tile',
  imports: [CardImage, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    @let item = card();
    <a
      [routerLink]="['/cards', item.slug]"
      [queryParams]="{ version: item.version }"
      class="group block"
    >
      <app-card-image
        [imageId]="item.imageId"
        [landscape]="item.landscape"
        [sizes]="
          item.landscape ? '(min-width: 40rem) 25rem, 92vw' : '(min-width: 40rem) 12rem, 45vw'
        "
      />
      <span
        class="mt-2 block text-sm leading-snug font-medium underline-offset-4 group-hover:underline"
        >{{ item.name }}</span
      >
      <span class="block text-xs text-ink-muted tabular-nums">{{ item.code }}</span>
    </a>
  `,
})
export class CardTile {
  readonly card = input.required<ListedCard>();
}
