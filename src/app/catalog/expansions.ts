import { Messages } from '../i18n/messages';
import { ListedCard, normalizeText } from './card-search';
import { CardFace, Catalog, CatalogSet, SetRelease } from './catalog.model';
import { cardNames, imageFinder, printedSides, versionKey } from './localized-cards';
import { shineOf } from './printings';

export interface Expansion {
  slug: string;
  name: string;
  /** I set speciali contengono poche carte, quasi sempre ristampe. */
  special: boolean;
  release: SetRelease | null;
  /** Tutte le stampe in ordine di numero: una carta può averne più di una. */
  printings: ListedCard[];
  cardCount: number;
}

/** Codice della voce "Tutte le espansioni". */
export const ALL_EXPANSIONS = 'ALL';

/**
 * Le espansioni del catalogo: prima la voce che le contiene tutte, poi quelle principali e infine
 * i set speciali, dalla più recente alla più vecchia. L'elenco segue sempre le stampe inglesi, le
 * più complete: nelle altre lingue cambiano nomi e immagini.
 */
export function buildExpansions(catalog: Catalog, messages: Messages): Expansion[] {
  const language = messages.cardLanguage;
  const english = printedSides(catalog, 'EN').map(({ face }) => face);
  const imageOf = imageFinder(catalog, language);
  const nameOf = cardNames(catalog, language);

  const expansions = [...catalog.sets].sort(mainThenNewest).map((set) => {
    const printings = english
      .filter((face) => face.setId === set.id)
      .map((face) => describeCard(catalog, face, nameOf(face.cardId), imageOf(face)));
    return {
      slug: set.slug,
      name: set.name,
      special: set.setType !== 'main',
      release: set.releases[language] ?? set.releases['EN'] ?? null,
      printings,
      cardCount: countCards(printings),
    };
  });

  const printings = expansions.flatMap((expansion) => expansion.printings);
  const all = {
    slug: ALL_EXPANSIONS,
    name: messages.allExpansions,
    special: false,
    release: null,
    printings,
    cardCount: countCards(printings),
  };
  return [all, ...expansions];
}

/** L'espansione principale più recente tra quelle che hanno già carte. */
export function latestExpansion(expansions: Expansion[]): Expansion | undefined {
  return expansions.find(({ slug, cardCount }) => slug !== ALL_EXPANSIONS && cardCount > 0);
}

function describeCard(
  catalog: Catalog,
  face: CardFace,
  name: string,
  imageId: string | null,
): ListedCard {
  const card = catalog.cards[face.cardId];
  return {
    slug: card.slug,
    version: versionKey(face),
    name,
    code: face.shortCode,
    imageId,
    landscape: card.types.includes('battlefield'),
    energy: card.energy,
    searchText: normalizeText([name, card.name, face.shortCode, ...card.tags].join(' ')),
    traits: {
      domains: card.domains,
      types: card.types,
      rarities: [face.rarity],
      finishes: [shineOf(face.finish) ?? 'normal'],
      variants: variantsOf(face),
    },
  };
}

function variantsOf(face: CardFace): string[] {
  const variants: string[] = [];
  if (face.artVariant !== 'normal') variants.push('altart');
  if (face.isOvernumbered) variants.push('overnumbered');
  if (face.isSigned) variants.push('signed');
  if (face.markers.includes('promo')) variants.push('promo');
  return variants;
}

function countCards(printings: ListedCard[]): number {
  return new Set(printings.map(({ slug }) => slug)).size;
}

function mainThenNewest(a: CatalogSet, b: CatalogSet): number {
  const byType = Number(b.setType === 'main') - Number(a.setType === 'main');
  return byType || releaseDate(b).localeCompare(releaseDate(a));
}

function releaseDate(set: CatalogSet): string {
  return set.releases['EN']?.releasedAt ?? '';
}
