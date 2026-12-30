/** Lingue delle carte usate dall'app. */
export type CardLanguage = 'EN' | 'FR';

/** Struttura di `public/data/catalog.json`, scaricato da https://openrift.app/api/v1/catalog. */
export interface Catalog {
  sets: CatalogSet[];
  cards: Record<string, Card>;
  printings: Record<string, Printing>;
  markers: Labelled[];
  distributionChannels: DistributionChannel[];
  enums: Record<
    'cardTypes' | 'superTypes' | 'domains' | 'rarities' | 'finishes' | 'artVariants' | 'cardSizes',
    Labelled[]
  >;
  /** Traduzioni ufficiali delle parole chiave, per codice lingua. */
  keywords: Partial<Record<string, { translations: Partial<Record<string, string>> }>>;
}

export interface Labelled {
  slug: string;
  label: string;
}

export interface DistributionChannel extends Labelled {
  id: string;
  parentId: string | null;
}

export interface CatalogSet {
  id: string;
  slug: string;
  name: string;
  setType: 'main' | 'supplemental';
  /** Date di uscita per codice lingua (EN, FR, KR, SC, TC). */
  releases: Partial<Record<string, SetRelease>>;
}

export interface SetRelease {
  releasedAt: string | null;
  precision: 'day' | 'month' | 'year' | null;
}

export interface Card {
  slug: string;
  name: string;
  types: string[];
  superTypes: string[];
  domains: string[];
  keywords: string[];
  tags: string[];
  tokenCardIds: string[];
  might: number | null;
  energy: number | null;
  power: number | null;
  mightBonus: number | null;
  maxCopiesOverride: number | null;
  additionalLegendCount: number | null;
  errata: Erratum[];
  bans: Ban[];
  circuitBans?: CircuitBan[];
}

/** Correzione ufficiale al testo di una carta. */
export interface Erratum {
  language: string;
  correctedRulesText: string;
  source: string;
  sourceUrl: string | null;
  effectiveDate: string | null;
}

export interface Ban {
  formatName: string;
  bannedAt: string | null;
  reason: string | null;
}

/** Ban che vale solo in un circuito, per esempio quello coreano. */
export interface CircuitBan extends Ban {
  circuit: string;
  unbannedAt: string | null;
}

/** Una faccia stampata: il fronte di una stampa oppure il suo retro. */
export interface CardFace {
  cardId: string;
  setId: string;
  shortCode: string;
  publicCode: string;
  /** Spesso manca nelle stampe non inglesi. */
  printedName: string | null;
  printedRulesText: string | null;
  printedEffectText: string | null;
  flavorText: string | null;
  printedYear: number | null;
  language: CardLanguage;
  rarity: string;
  artVariant: string;
  finish: string;
  artist: string;
  isSigned: boolean;
  isOvernumbered: boolean;
  markers: string[];
  images: CardImage[];
  /** Ordine di collezione: più è basso, più la stampa è quella "base". */
  canonicalRank: number;
}

export interface Printing extends CardFace {
  size: string;
  comment: string | null;
  distributionChannels: { channel: string }[];
  citations?: { id: string; label: string; sourceUrl: string | null }[];
  /** Retro delle carte double-face. Diversi token esistono solo qui. */
  side2?: CardFace;
}

export interface CardImage {
  imageId: string;
}
