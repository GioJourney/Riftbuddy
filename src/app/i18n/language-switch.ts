import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IonSelect, IonSelectOption } from '@ionic/angular';

import { I18n } from './i18n';
import { LANGUAGES } from './messages';

@Component({
  selector: 'app-language-switch',
  imports: [IonSelect, IonSelectOption],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // L'etichetta è in tutte le lingue: serve proprio a chi non capisce quella attuale.
  template: `
    <ion-select
      aria-label="Lingua / Language / Langue"
      interface="action-sheet"
      [interfaceOptions]="{ header: 'Lingua / Language / Langue' }"
      [cancelText]="i18n.messages().cancel"
      class="text-sm"
      [value]="i18n.language()"
      (ionChange)="i18n.use($event.detail.value)"
    >
      @for (option of languages; track option.code) {
        <ion-select-option [value]="option.code">{{ option.name }}</ion-select-option>
      }
    </ion-select>
  `,
})
export class LanguageSwitch {
  protected readonly i18n = inject(I18n);
  protected readonly languages = LANGUAGES;
}
