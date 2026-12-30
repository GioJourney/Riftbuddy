import { Messages } from '../i18n/messages';
import { termLabel } from './card-terms';
import { CardLanguage, Catalog } from './catalog.model';
import { PrintedSide, imageFinder, versionKey } from './localized-cards';
import { CardText, readText } from './texts';

/** Come riflette la luce una finitura speciale. */
export type CardShine = 'foil' | 'metal';

/** Una versione stampata della carta: normale, foil, alt art, overnumbered, promo... */
export interface CardPrinting {
  id: string;
  /** Identifica la versione nell'indirizzo della pagina: `?version=ven-189-foil`. */
  version: string;
  setSlug: string;
  setName: string;
  code: string;
  language: CardLanguage;
  imageId: string | null;
  rarity: string;
  finish: string;
  shine: CardShine | null;
  /** Particolarità della stampa: alt art, firmata, promo... */
  traits: string[];
  /** Finitura e particolarità insieme: "Foil, Overnumbered". */
  summary: string;
  artist: string;
  year: number | null;
  /** Il testo stampato, che può essere diverso da quello in vigore. */
  text: CardText | null;
  flavor: CardText | null;
  comment: string | null;
  channels: string[];
  citations: { id: string; label: string; sourceUrl: string | null }[];
  /** L'altra faccia delle carte double-face. */
  otherSide: { label: string; slug: string; name: string } | null;
}

/** Descrive le stampe di una carta. */
export function buildPrintings(
  catalog: Catalog,
  sides: PrintedSide[],
  nameOf: (cardId: string) => string,
  messages: Messages,
): CardPrinting[] {
  const { enums } = catalog;
  const { language } = messages;
  const imageOf = imageFinder(catalog, messages.cardLanguage);
  const versions = numberDuplicates(sides.map(({ face }) => versionKey(face)));

  return sides.map((side, index) => {
    const { id, printing, face } = side;
    const set = catalog.sets.find((item) => item.id === face.setId);
    const finish = termLabel(face.finish, language, enums.finishes);
    const traits = describeTraits(catalog, side, messages);
    return {
      id,
      version: versions[index],
      setSlug: set?.slug ?? '',
      setName: set?.name ?? '',
      code: face.publicCode || face.shortCode,
      language: face.language,
      imageId: imageOf(face),
      rarity: termLabel(face.rarity, language, enums.rarities),
      finish,
      shine: shineOf(face.finish),
      traits,
      summary: [finish, ...traits].join(', '),
      artist: face.artist,
      year: face.printedYear,
      text: readText(catalog, face, 'printedRulesText'),
      flavor: readText(catalog, face, 'flavorText'),
      comment: printing.comment,
      channels: printing.distributionChannels.map(({ channel }) => channelPath(catalog, channel)),
      citations: printing.citations ?? [],
      otherSide: describeOtherSide(catalog, side, nameOf, messages),
    };
  });
}

/** `['a', 'b', 'a']` diventa `['a', 'b', 'a-2']`. */
function numberDuplicates(keys: string[]): string[] {
  return keys.map((key, index) => {
    const previous = keys.slice(0, index).filter((other) => other === key).length;
    return previous ? `${key}-${previous + 1}` : key;
  });
}

export function shineOf(finish: string): CardShine | null {
  if (finish === 'normal') return null;
  return finish.startsWith('metal') ? 'metal' : 'foil';
}

function describeTraits(
  { enums, markers }: Catalog,
  { printing, face }: PrintedSide,
  messages: Messages,
): string[] {
  const { language } = messages;
  const traits: string[] = [];
  if (face.artVariant !== 'normal') {
    traits.push(termLabel(face.artVariant, language, enums.artVariants));
  }
  if (face.isSigned) traits.push(messages.signed);
  if (face.isOvernumbered) traits.push(messages.overnumbered);
  if (printing.size !== 'standard') {
    traits.push(termLabel(printing.size, language, enums.cardSizes));
  }
  for (const marker of face.markers) traits.push(termLabel(marker, language, markers));
  return traits;
}

function describeOtherSide(
  { cards }: Catalog,
  { printing, face }: PrintedSide,
  nameOf: (cardId: string) => string,
  messages: Messages,
): CardPrinting['otherSide'] {
  const isFront = face === printing;
  const other = isFront ? printing.side2 : printing;
  if (!other) return null;
  return {
    label: isFront ? messages.back : messages.front,
    slug: cards[other.cardId].slug,
    name: nameOf(other.cardId),
  };
}

/** Il canale con quelli che lo contengono, per esempio "Tournament, Regional Qualifier". */
function channelPath({ distributionChannels }: Catalog, slug: string): string {
  const labels: string[] = [];
  let channel = distributionChannels.find((item) => item.slug === slug);
  while (channel) {
    labels.unshift(channel.label);
    const { parentId } = channel;
    channel = distributionChannels.find((item) => item.id === parentId);
  }
  return labels.join(', ') || slug;
}
