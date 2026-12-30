import { httpResource } from '@angular/common/http';
import { Injectable, computed, inject } from '@angular/core';

import { I18n } from '../i18n/i18n';
import { buildFilterGroups } from './card-search';
import { Catalog } from './catalog.model';
import { buildExpansions } from './expansions';

/** Scarica il catalogo delle carte e lo tiene pronto per tutte le pagine. */
@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly i18n = inject(I18n);
  private readonly cardLanguage = computed(() => this.i18n.messages().cardLanguage);

  private readonly english = httpResource<Catalog>(() => 'data/catalog.json');

  /** Stampe in francese, scaricate solo se servono. */
  private readonly french = httpResource<Pick<Catalog, 'printings'>>(() =>
    this.cardLanguage() === 'FR' ? 'data/catalog.fr.json' : undefined,
  );

  /** `true` se manca il catalogo, oppure solo il francese: in quel caso le carte restano in inglese. */
  readonly failed = computed(
    () => this.english.status() === 'error' || this.french.status() === 'error',
  );

  /** Il catalogo, oppure `undefined` finché non è caricato. Il francese si aggiunge appena arriva. */
  readonly data = computed<Catalog | undefined>(() => {
    if (!this.english.hasValue()) return undefined;
    const catalog = this.english.value();
    if (!this.french.hasValue()) return catalog;
    return { ...catalog, printings: { ...catalog.printings, ...this.french.value().printings } };
  });

  readonly expansions = computed(() => {
    const catalog = this.data();
    return catalog ? buildExpansions(catalog, this.i18n.messages()) : [];
  });

  readonly filterGroups = computed(() => {
    const catalog = this.data();
    return catalog ? buildFilterGroups(catalog, this.i18n.messages()) : [];
  });

  reload(): void {
    for (const resource of [this.english, this.french]) {
      if (resource.status() === 'error') resource.reload();
    }
  }
}
