import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { CardDomain } from '../catalog/domains';
import { domainColor } from '../shared/domain-colors';
import { RuneIcon } from '../shared/rune-icon';

/** Il nome di un dominio con l'icona della sua runa. */
@Component({
  selector: 'app-domain-badge',
  imports: [RuneIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex h-8 items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold text-mat',
    '[class]': 'color()',
  },
  template: `
    @if (domain().runeImageId; as imageId) {
      <app-rune-icon class="-ml-2" [imageId]="imageId" />
    }
    {{ domain().label }}
  `,
})
export class DomainBadge {
  readonly domain = input.required<CardDomain>();

  protected readonly color = computed(() => domainColor(this.domain().slug));
}
