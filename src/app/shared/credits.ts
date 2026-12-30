import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { I18n } from '../i18n/i18n';

/** Da dove vengono i dati delle carte, in fondo a ogni pagina. */
@Component({
  selector: 'app-credits',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'mt-16 block border-t border-mat-line py-6 text-sm text-ink-muted' },
  template: `
    {{ t().credits }}
    <a href="https://openrift.app" class="text-ink underline underline-offset-4">OpenRift</a>.
  `,
})
export class Credits {
  protected readonly t = inject(I18n).messages;
}
