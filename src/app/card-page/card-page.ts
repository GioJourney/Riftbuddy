import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonRouterLinkWithHref,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { buildCardDetails } from '../catalog/card-details';
import { CatalogService } from '../catalog/catalog-service';
import { ALL_EXPANSIONS } from '../catalog/expansions';
import { I18n } from '../i18n/i18n';
import { LanguageSwitch } from '../i18n/language-switch';
import { CatalogError } from '../shared/catalog-error';
import { Credits } from '../shared/credits';
import { PageFocus } from '../shared/page-focus';
import { PageTitle } from '../shared/page-title';
import { CardArt } from './card-art';
import { CardBans } from './card-bans';
import { CardPager } from './card-pager';
import { CardPrintings } from './card-printings';
import { CardRules } from './card-rules';
import { CardShowcase } from './card-showcase';
import { DomainBadge } from './domain-badge';
import { RuneBackground } from './rune-background';

/** Tutte le informazioni su una carta e le sue stampe. */
@Component({
  selector: 'app-card-page',
  imports: [
    CardArt,
    CardBans,
    CardPager,
    CardPrintings,
    CardRules,
    CardShowcase,
    CatalogError,
    Credits,
    DomainBadge,
    IonBackButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonRouterLinkWithHref,
    IonTitle,
    IonToolbar,
    LanguageSwitch,
    RouterLink,
    RuneBackground,
  ],
  hostDirectives: [PageFocus],
  templateUrl: './card-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardPage {
  protected readonly catalog = inject(CatalogService);
  protected readonly t = inject(I18n).messages;
  protected readonly allExpansions = ALL_EXPANSIONS;
  private readonly pageTitle = inject(PageTitle);
  private readonly content = viewChild.required(IonContent);

  /** Preso dall'indirizzo: `/cards/:slug`. */
  readonly slug = input.required<string>();
  /** Preso dai parametri dell'indirizzo: `?version=ven-189-foil`. */
  readonly version = input<string>();

  /** `undefined` durante il caricamento, `null` se la carta non esiste. */
  protected readonly card = computed(() => {
    const catalog = this.catalog.data();
    return catalog && buildCardDetails(catalog, this.slug(), this.t());
  });

  /** La stampa mostrata in grande: quella scelta, altrimenti la prima con un'immagine. */
  protected readonly printing = computed(() => {
    const printings = this.card()?.printings ?? [];
    return (
      printings.find(({ version }) => version === this.version()) ??
      printings.find(({ imageId }) => imageId) ??
      printings[0]
    );
  });

  constructor() {
    // Scegliendo una stampa dall'elenco si torna su, dove la si vede in grande.
    effect(() => {
      this.version();
      this.content().scrollToTop();
    });
  }

  ionViewWillEnter(): void {
    this.pageTitle.show(() => {
      const card = this.card();
      return card === null ? this.t().cardNotFound : (card?.name ?? this.t().card);
    });
  }
}
