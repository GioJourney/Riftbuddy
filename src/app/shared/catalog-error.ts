import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IonButton } from '@ionic/angular';

import { CatalogService } from '../catalog/catalog-service';
import { I18n } from '../i18n/i18n';

/** Avviso per un catalogo non caricato, con il pulsante per riprovare. */
@Component({
  selector: 'app-catalog-error',
  imports: [IonButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'alert', class: 'my-6 block' },
  template: `
    <p>{{ catalog.data() ? t().translationFailed : t().catalogFailed }}</p>
    <ion-button class="mt-4" (click)="catalog.reload()">{{ t().retry }}</ion-button>
  `,
})
export class CatalogError {
  protected readonly catalog = inject(CatalogService);
  protected readonly t = inject(I18n).messages;
}
