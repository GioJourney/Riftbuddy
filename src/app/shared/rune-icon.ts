import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { CardImage } from './card-image';

/** Il simbolo di una runa in un cerchio, ritagliato dall'immagine della carta runa. */
@Component({
  selector: 'app-rune-icon',
  imports: [CardImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block size-7 shrink-0 overflow-hidden rounded-full' },
  template: `
    <app-card-image
      class="absolute top-[-11.7%] left-[-14%] w-[128%]"
      [imageId]="imageId()"
      sizes="2.25rem"
    />
  `,
})
export class RuneIcon {
  readonly imageId = input.required<string>();
}
