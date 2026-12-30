import { Messages } from '../i18n/messages';
import { termLabel } from './card-terms';
import { Catalog, Labelled } from './catalog.model';
import { describeDomains } from './domains';

/** Una carta nella griglia, con quello che serve per cercarla, filtrarla e ordinarla. */
export interface ListedCard {
  slug: string;
  /** La stampa mostrata, da aprire nella pagina della carta. */
  version: string;
  name: string;
  code: string;
  imageId: string | null;
  /** I campi di battaglia sono stampati in orizzontale. */
  landscape: boolean;
  energy: number | null;
  /** Nome, codice e tag, già passati da `normalizeText`. */
  searchText: string;
  traits: CardFilters;
}

export type FilterKey = 'domains' | 'types' | 'rarities' | 'finishes' | 'variants';

/** I valori scelti per ogni filtro. Un elenco vuoto non esclude niente. */
export type CardFilters = Record<FilterKey, string[]>;

export const NO_FILTERS: CardFilters = {
  domains: [],
  types: [],
  rarities: [],
  finishes: [],
  variants: [],
};

export const SORTS = ['number', 'domain', 'name', 'energy', 'rarity'] as const;
export type SortBy = (typeof SORTS)[number];

export interface FilterGroup {
  key: FilterKey;
  label: string;
  options: (Labelled & { runeImageId?: string | null })[];
}

/**
 * Le carte che corrispondono alla ricerca e ai filtri, una volta sola ciascuna. Di ogni carta si
 * mostra la prima stampa trovata: con il filtro "Foil", per esempio, la sua versione foil.
 */
export function searchCards(
  printings: ListedCard[],
  query: string,
  filters: CardFilters,
  sort: SortBy,
): ListedCard[] {
  const matchesQuery = textMatcher(query);
  const keys = Object.keys(filters) as FilterKey[];

  const found = printings.filter(
    ({ searchText, traits }) =>
      matchesQuery(searchText) && keys.every((key) => matches(traits[key], filters[key])),
  );
  return onePerCard(found).sort(COMPARE[sort]);
}

/** Aggiunge un valore ai filtri, oppure lo toglie se c'era già. */
export function toggleFilter(filters: CardFilters, key: FilterKey, value: string): CardFilters {
  const others = filters[key].filter((other) => other !== value);
  const wasChosen = others.length < filters[key].length;
  return { ...filters, [key]: wasChosen ? others : [...others, value] };
}

/** Toglie accenti, apostrofi e punteggiatura: "Kha'Zix" si trova anche scrivendo "khazix". */
export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\p{Diacritic}'’]/gu, '')
    .replace(/[^\p{Letter}\p{Number}]+/gu, ' ')
    .trim()
    .toLowerCase();
}

/** I filtri da mostrare, con le etichette già tradotte. */
export function buildFilterGroups(catalog: Catalog, messages: Messages): FilterGroup[] {
  const { enums, markers } = catalog;
  const { language } = messages;
  const options = (slugs: string[], terms: Labelled[]) =>
    slugs.map((slug) => ({ slug, label: termLabel(slug, language, terms) }));
  const slugs = (terms: Labelled[]) => terms.map(({ slug }) => slug);

  return [
    {
      key: 'domains',
      label: messages.domain,
      options: describeDomains(catalog, slugs(enums.domains), language),
    },
    {
      key: 'types',
      label: messages.type,
      options: options(slugs(enums.cardTypes), enums.cardTypes),
    },
    {
      key: 'rarities',
      label: messages.rarity,
      options: options(slugs(enums.rarities), enums.rarities),
    },
    {
      key: 'finishes',
      label: messages.finish,
      options: options(['normal', 'foil', 'metal'], enums.finishes),
    },
    {
      key: 'variants',
      label: messages.version,
      options: [
        ...options(['altart'], enums.artVariants),
        { slug: 'overnumbered', label: messages.overnumbered },
        { slug: 'signed', label: messages.signed },
        ...options(['promo'], markers),
      ],
    },
  ];
}

/** Cerca ogni parola, anche solo in parte. Tra virgolette cerca il testo esatto: `"vi"`, non Viktor. */
function textMatcher(query: string): (searchText: string) => boolean {
  const text = normalizeText(query);
  if (/^".+"$/.test(query.trim())) return (searchText) => ` ${searchText} `.includes(` ${text} `);

  const words = text.split(' ');
  return (searchText) => words.every((word) => searchText.includes(word));
}

function matches(values: string[], chosen: string[]): boolean {
  return !chosen.length || chosen.some((value) => values.includes(value));
}

/** Per ogni carta la prima stampa che ha un'immagine, altrimenti la prima. */
function onePerCard(printings: ListedCard[]): ListedCard[] {
  const cards = new Map<string, ListedCard>();
  for (const printing of printings) {
    const current = cards.get(printing.slug);
    if (!current || (!current.imageId && printing.imageId)) cards.set(printing.slug, printing);
  }
  return [...cards.values()];
}

const DOMAINS = ['fury', 'calm', 'mind', 'body', 'chaos', 'order', 'neutral', 'colorless'];
/** Leggende, rune e campi di battaglia non hanno un costo: vanno in fondo. */
const NO_ENERGY = 100;
const RARITIES = ['common', 'uncommon', 'rare', 'epic', 'showcase'];

/** A parità di valore le carte restano in ordine di numero. */
const COMPARE: Record<SortBy, (a: ListedCard, b: ListedCard) => number> = {
  number: () => 0,
  domain: (a, b) => domainRank(a) - domainRank(b),
  name: (a, b) => a.name.localeCompare(b.name),
  energy: (a, b) => (a.energy ?? NO_ENERGY) - (b.energy ?? NO_ENERGY),
  rarity: (a, b) => rarityRank(a) - rarityRank(b),
};

/** Per ogni Domain prima le carte che hanno solo quello, poi quelle che ne hanno anche un altro. */
function domainRank({ traits }: ListedCard): number {
  const [first, second = -1] = traits.domains
    .map((domain) => DOMAINS.indexOf(domain))
    .sort((a, b) => a - b);
  return first * 10 + second + 1;
}

function rarityRank({ traits }: ListedCard): number {
  return RARITIES.indexOf(traits.rarities[0]);
}
