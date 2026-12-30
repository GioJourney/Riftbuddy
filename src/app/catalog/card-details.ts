import { Messages } from '../i18n/messages';
import { termLabel } from './card-terms';
import { Card, Catalog } from './catalog.model';
import { CardDomain, describeDomains } from './domains';
import { cardNames, printedSides, versionKey } from './localized-cards';
import { CardPrinting, buildPrintings } from './printings';
import { CardErratum, CardText, currentRules, findText, translateKeyword } from './texts';

/** Tutto quello che la pagina di una carta mostra, con le etichette già tradotte. */
export interface CardDetails {
  name: string;
  /** I campi di battaglia sono stampati in orizzontale. */
  landscape: boolean;
  /** Le rune hanno solo il simbolo, che è già nello sfondo della pagina. */
  isRune: boolean;
  typeLine: string;
  domains: CardDomain[];
  stats: CardStat[];
  tags: string[];
  keywords: string[];
  rules: CardText | null;
  effect: CardText | null;
  erratum: CardErratum | null;
  bans: CardBan[];
  tokens: { slug: string; name: string }[];
  printings: CardPrinting[];
}

export interface CardStat {
  label: string;
  value: number | string | null;
}

export interface CardBan {
  formats: string[];
  circuit: string | null;
  from: string | null;
  to: string | null;
  reason: string | null;
}

/** I dettagli di una carta, oppure `null` se il catalogo non la contiene. */
export function buildCardDetails(
  catalog: Catalog,
  slug: string,
  messages: Messages,
): CardDetails | null {
  const cardId = Object.keys(catalog.cards).find((id) => catalog.cards[id].slug === slug);
  if (!cardId) return null;

  const card = catalog.cards[cardId];
  const { language, cardLanguage } = messages;
  const nameOf = cardNames(catalog, cardLanguage);

  const english = printedSides(catalog, 'EN').filter(({ face }) => face.cardId === cardId);
  const local = printedSides(catalog, cardLanguage).filter(({ face }) => face.cardId === cardId);

  // Le stampe nella lingua scelta, più quelle che esistono solo in inglese.
  const localVersions = new Set(local.map(({ face }) => versionKey(face)));
  const englishOnly = english.filter(({ face }) => !localVersions.has(versionKey(face)));
  const sides = [...local, ...englishOnly];

  // I testi si cercano prima nella lingua scelta e poi in inglese.
  const localFirst = [...local, ...english];

  const superTypes = card.superTypes.map((type) =>
    termLabel(type, language, catalog.enums.superTypes),
  );
  const types = card.types.map((type) => termLabel(type, language, catalog.enums.cardTypes));

  return {
    name: nameOf(cardId),
    landscape: card.types.includes('battlefield'),
    isRune: card.types.includes('rune'),
    typeLine: (language === 'en' ? [...superTypes, ...types] : [...types, ...superTypes]).join(' '),
    domains: describeDomains(catalog, card.domains, language),
    stats: describeStats(card, messages),
    tags: card.tags,
    keywords: card.keywords.map((keyword) => translateKeyword(catalog, keyword, cardLanguage)),
    ...currentRules(catalog, card, localFirst),
    effect: findText(catalog, localFirst, 'printedEffectText'),
    bans: describeBans(card, messages),
    tokens: card.tokenCardIds.map((id) => ({ slug: catalog.cards[id].slug, name: nameOf(id) })),
    printings: buildPrintings(catalog, sides, nameOf, messages),
  };
}

/** Solo le caratteristiche che la carta possiede: le altre nel catalogo sono `null`. */
function describeStats(card: Card, messages: Messages): CardStat[] {
  const stats: CardStat[] = [
    { label: messages.energy, value: card.energy },
    { label: messages.power, value: card.power },
    { label: messages.might, value: card.might },
    {
      label: messages.mightBonus,
      value: card.mightBonus === null ? null : `+${card.mightBonus}`,
    },
    { label: messages.maxCopies, value: card.maxCopiesOverride },
    { label: messages.additionalLegends, value: card.additionalLegendCount },
  ];
  return stats.filter(({ value }) => value !== null);
}

/** I ban della carta. Quelli che cambiano solo per formato (Constructed, 2v2) diventano uno. */
function describeBans({ bans, circuitBans = [] }: Card, messages: Messages): CardBan[] {
  const everywhere = bans.map((ban) => ({ ...ban, circuit: null, unbannedAt: null }));
  const inCircuits = circuitBans
    .filter((ban) => ban.bannedAt)
    .map((ban) => ({ ...ban, circuit: messages.circuits[ban.circuit] ?? ban.circuit }));

  const groups: CardBan[] = [];
  for (const { formatName, circuit, bannedAt, unbannedAt, reason } of [
    ...everywhere,
    ...inCircuits,
  ]) {
    const group = groups.find(
      (other) =>
        other.circuit === circuit &&
        other.from === bannedAt &&
        other.to === unbannedAt &&
        other.reason === reason,
    );
    if (group) {
      group.formats.push(formatName);
    } else {
      groups.push({ formats: [formatName], circuit, from: bannedAt, to: unbannedAt, reason });
    }
  }
  return groups;
}
