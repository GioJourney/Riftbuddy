import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { Params, Router, RouterLink } from '@angular/router';
import {
  InfiniteScrollCustomEvent,
  IonButton,
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonInput,
  IonModal,
  IonRouterLinkWithHref,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { arrowUpOutline, optionsOutline, searchOutline } from 'ionicons/icons';

import { CardList } from '../catalog/card-list';
import {
  CardFilters,
  FilterKey,
  NO_FILTERS,
  SORTS,
  SortBy,
  searchCards,
  toggleFilter,
} from '../catalog/card-search';
import { CatalogService } from '../catalog/catalog-service';
import { ALL_EXPANSIONS, latestExpansion } from '../catalog/expansions';
import { I18n } from '../i18n/i18n';
import { LanguageSwitch } from '../i18n/language-switch';
import { CatalogError } from '../shared/catalog-error';
import { Credits } from '../shared/credits';
import { PageFocus } from '../shared/page-focus';
import { PageTitle } from '../shared/page-title';
import { CardTile } from './card-tile';
import { FilterPanel } from './filter-panel';
import { RuneFilter } from './rune-filter';

/** Quante carte si aggiungono alla griglia ogni volta che si arriva in fondo. */
const CARDS_PER_STEP = 60;

/** Le carte di un'espansione, da cercare, filtrare e ordinare. */
@Component({
  selector: 'app-cards-page',
  imports: [
    CardTile,
    CatalogError,
    Credits,
    FilterPanel,
    IonButton,
    IonContent,
    IonFab,
    IonFabButton,
    IonHeader,
    IonIcon,
    IonInfiniteScroll,
    IonInfiniteScrollContent,
    IonInput,
    IonModal,
    IonRouterLinkWithHref,
    IonSelect,
    IonSelectOption,
    IonTitle,
    IonToolbar,
    LanguageSwitch,
    RouterLink,
    RuneFilter,
  ],
  hostDirectives: [PageFocus],
  templateUrl: './cards-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardsPage {
  private readonly router = inject(Router);
  protected readonly catalog = inject(CatalogService);
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.messages;
  private readonly pageTitle = inject(PageTitle);
  protected readonly content = viewChild.required(IonContent);

  protected readonly allExpansions = ALL_EXPANSIONS;
  protected readonly filterIcon = optionsOutline;
  protected readonly searchIcon = searchOutline;
  protected readonly upIcon = arrowUpOutline;

  /**
   * Le scelte dell'utente stanno nell'indirizzo, così si ritrovano ricaricando la pagina e si
   * possono condividere: `/?set=OGN&q=poro&domains=fury,calm&finishes=foil&sort=name`.
   */
  readonly set = input<string>();
  readonly q = input<string>();
  readonly sort = input<string>();
  readonly domains = input<string>();
  readonly types = input<string>();
  readonly rarities = input<string>();
  readonly finishes = input<string>();
  readonly variants = input<string>();

  protected readonly selected = computed(() => {
    const expansions = this.catalog.expansions();
    const slug = this.set()?.toUpperCase();
    return expansions.find((expansion) => expansion.slug === slug) ?? latestExpansion(expansions);
  });

  protected readonly filters = computed<CardFilters>(() => ({
    domains: splitValues(this.domains()),
    types: splitValues(this.types()),
    rarities: splitValues(this.rarities()),
    finishes: splitValues(this.finishes()),
    variants: splitValues(this.variants()),
  }));

  protected readonly sortBy = computed(
    () => SORTS.find((sort) => sort === this.sort()) ?? 'number',
  );

  protected readonly filtersOpen = signal(false);
  /** Vero quando la lista è scesa abbastanza da far comodo il pulsante "Torna su". */
  protected readonly scrolledDown = signal(false);

  protected readonly filterCount = computed(() => Object.values(this.filters()).flat().length);

  protected readonly cards = computed(() =>
    searchCards(this.selected()?.printings ?? [], this.q() ?? '', this.filters(), this.sortBy()),
  );

  /** Quando una scelta cambia, l'elenco si vede di nuovo dall'inizio. */
  private readonly choices = computed(() => [this.set(), this.q(), this.filters(), this.sortBy()]);

  /** Quante carte sono nella griglia. */
  protected readonly limit = linkedSignal({
    source: this.choices,
    computation: () => CARDS_PER_STEP,
  });

  constructor() {
    effect(() => {
      this.choices();
      this.content().scrollToTop();
    });

    const cardList = inject(CardList);
    effect(() => cardList.cards.set(this.cards()));
  }

  ionViewWillEnter(): void {
    this.pageTitle.show(() => this.t().cardsTitle);
  }

  /** Resta nella cronologia: con Indietro si ritrova l'espansione precedente. */
  protected openExpansion(set: string): void {
    this.router.navigate([], { queryParams: { set }, queryParamsHandling: 'merge' });
  }

  protected search(query: string): void {
    this.updateUrl({ q: query || null });
  }

  protected sortCards(sort: SortBy): void {
    this.updateUrl({ sort: sort === 'number' ? null : sort });
  }

  protected filterCards(filters: CardFilters): void {
    this.updateUrl(filterParams(filters));
  }

  protected toggle(key: FilterKey, value: string): void {
    this.filterCards(toggleFilter(this.filters(), key, value));
  }

  protected clearSearch(): void {
    this.updateUrl({ q: null, ...filterParams(NO_FILTERS) });
  }

  protected async updateScrolledDown(): Promise<void> {
    const { scrollTop, clientHeight } = await this.content().getScrollElement();
    this.scrolledDown.set(scrollTop > clientHeight * 2);
  }

  protected showMore(event: InfiniteScrollCustomEvent): void {
    this.limit.update((limit) => limit + CARDS_PER_STEP);
    event.target.complete();
  }

  /** Cambia solo i parametri indicati, senza aggiungere una pagina alla cronologia. */
  private updateUrl(queryParams: Params): void {
    this.router.navigate([], { queryParams, queryParamsHandling: 'merge', replaceUrl: true });
  }
}

function splitValues(value: string | undefined): string[] {
  return value ? value.split(',') : [];
}

/** I filtri come parametri dell'indirizzo. Con `null` il parametro sparisce. */
function filterParams(filters: CardFilters): Params {
  return Object.fromEntries(
    Object.entries(filters).map(([key, values]) => [key, values.join(',') || null]),
  );
}
