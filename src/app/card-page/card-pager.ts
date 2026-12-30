import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonIcon, IonRouterLinkWithHref } from '@ionic/angular';
import { chevronBackOutline, chevronForwardOutline } from 'ionicons/icons';

import { CardList } from '../catalog/card-list';
import { I18n } from '../i18n/i18n';

/**
 * Passa alla carta precedente o successiva dell'elenco da cui si è partiti, con gli stessi filtri.
 * Non compare aprendo la carta da un link diretto.
 */
@Component({
  selector: 'app-card-pager',
  imports: [IonIcon, IonRouterLinkWithHref, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (index() >= 0) {
      <nav [attr.aria-label]="t().browseCards" class="flex items-center gap-1 text-sm">
        <span class="text-ink-muted tabular-nums">
          {{ t().position(index() + 1, list.cards().length) }}
        </span>
        @for (step of steps(); track step.label) {
          @if (step.card; as card) {
            <a
              [routerLink]="['/cards', card.slug]"
              [queryParams]="{ version: card.version }"
              replaceUrl
              class="grid size-11 place-items-center rounded-full text-xl hover:bg-mat-raised"
            >
              <ion-icon aria-hidden="true" [icon]="step.icon" />
              <span class="sr-only">{{ step.label }}: {{ card.name }}</span>
            </a>
          } @else {
            <span class="size-11"></span>
          }
        }
      </nav>
    }
  `,
})
export class CardPager {
  protected readonly t = inject(I18n).messages;
  protected readonly list = inject(CardList);

  readonly slug = input.required<string>();

  protected readonly index = computed(() =>
    this.list.cards().findIndex((card) => card.slug === this.slug()),
  );

  protected readonly steps = computed(() => {
    const cards = this.list.cards();
    return [
      { label: this.t().previousCard, icon: chevronBackOutline, card: cards[this.index() - 1] },
      { label: this.t().nextCard, icon: chevronForwardOutline, card: cards[this.index() + 1] },
    ];
  });
}
