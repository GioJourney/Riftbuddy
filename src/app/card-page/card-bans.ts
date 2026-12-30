import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';

import { CardBan } from '../catalog/card-details';
import { I18n } from '../i18n/i18n';

/** I formati in cui la carta è vietata, con date e motivo. */
@Component({
  selector: 'app-card-bans',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <h2 class="text-lg font-semibold">{{ t().restrictions }}</h2>
    <ul class="mt-2 max-w-prose space-y-2">
      @for (ban of bans(); track $index) {
        <li>
          {{ t().bannedIn(list().format(ban.formats)) }}
          @if (ban.circuit) {
            {{ t().circuit(ban.circuit) }}
          }
          @if (ban.from) {
            {{ t().from }} {{ i18n.formatDate(ban.from) }}
          }
          @if (ban.to) {
            {{ t().to }} {{ i18n.formatDate(ban.to) }}
          }
          @if (ban.reason) {
            <span lang="en" class="block text-sm text-ink-muted">{{ ban.reason }}</span>
          }
        </li>
      }
    </ul>
  `,
})
export class CardBans {
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.messages;

  readonly bans = input.required<CardBan[]>();

  /** Unisce i formati nella lingua scelta: "Constructed e 2v2". */
  protected readonly list = computed(() => new Intl.ListFormat(this.i18n.language()));
}
