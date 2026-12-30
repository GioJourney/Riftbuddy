import { ChangeDetectionStrategy, Component, inject, input, model, output } from '@angular/core';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonFooter,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import {
  CardFilters,
  FilterGroup,
  FilterKey,
  NO_FILTERS,
  SORTS,
  SortBy,
  toggleFilter,
} from '../catalog/card-search';
import { I18n } from '../i18n/i18n';
import { RuneIcon } from '../shared/rune-icon';
import { Chip } from './chip';

/** Il contenuto della finestra dei filtri. Ogni scelta si applica subito alla griglia. */
@Component({
  selector: 'app-filter-panel',
  imports: [
    Chip,
    IonButton,
    IonButtons,
    IonContent,
    IonFooter,
    IonHeader,
    IonTitle,
    IonToolbar,
    RuneIcon,
  ],
  templateUrl: './filter-panel.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // La finestra di Ionic dispone barra, contenuto e pulsante come se questo elemento non ci fosse.
  host: { class: 'contents' },
})
export class FilterPanel {
  protected readonly t = inject(I18n).messages;
  protected readonly sorts = SORTS;

  readonly groups = input.required<FilterGroup[]>();
  /** Quante carte si vedono con i filtri attuali. */
  readonly cardCount = input.required<number>();
  readonly filters = model.required<CardFilters>();
  readonly sort = model.required<SortBy>();
  readonly done = output<void>();

  protected toggle(key: FilterKey, value: string): void {
    this.filters.update((filters) => toggleFilter(filters, key, value));
  }

  protected reset(): void {
    this.filters.set(NO_FILTERS);
    this.sort.set('number');
  }
}
