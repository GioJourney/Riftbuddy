import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

import { CardShine } from '../catalog/printings';
import { CardImage } from '../shared/card-image';

/**
 * La carta in grande. Nel catalogo una foil ha spesso la stessa foto della versione normale: il
 * riflesso si aggiunge qui e segue il puntatore, come una carta vera inclinata sotto la luce.
 */
@Component({
  selector: 'app-card-showcase',
  imports: [CardImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.landscape]': 'landscape()',
    '[class.shiny]': 'imageId() && shine()',
    '[style.--x]': 'light().x',
    '[style.--y]': 'light().y',
    '(pointermove)': 'follow($event)',
    '(pointerleave)': 'light.set(center)',
  },
  template: `
    <app-card-image
      [imageId]="imageId()"
      [landscape]="landscape()"
      [sizes]="landscape() ? '(min-width: 30rem) 28rem, 92vw' : '20rem'"
      [priority]="true"
    />
    @if (imageId() && shine(); as shine) {
      <div aria-hidden="true" class="shine {{ shine }}"></div>
    }
  `,
  styleUrl: './card-showcase.css',
})
export class CardShowcase {
  readonly imageId = input.required<string | null>();
  readonly landscape = input(false);
  readonly shine = input<CardShine | null>(null);

  protected readonly center = { x: 0.5, y: 0.5 };
  /** Punto in cui cade la luce, da 0 a 1 sui due lati della carta. */
  protected readonly light = signal(this.center);

  protected follow({ currentTarget, clientX, clientY }: PointerEvent): void {
    if (!this.shine() || !(currentTarget instanceof HTMLElement)) return;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    this.light.set({ x: (clientX - left) / width, y: (clientY - top) / height });
  }
}
