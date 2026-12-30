import { CardFace, CardLanguage, Catalog, Printing } from './catalog.model';

export interface PrintedSide {
  id: string;
  printing: Printing;
  /** Il fronte oppure, per alcuni token, il retro della stampa. */
  face: CardFace;
}

/**
 * Tutte le facce stampate in una lingua, in ordine di collezione. Il retro conta solo se è
 * un'altra carta.
 */
export function printedSides(catalog: Catalog, language: CardLanguage): PrintedSide[] {
  return Object.entries(catalog.printings)
    .filter(([, printing]) => printing.language === language)
    .flatMap(([id, printing]) => {
      const front = { id, printing, face: printing };
      const back = printing.side2;
      return back && back.cardId !== printing.cardId ? [front, { ...front, face: back }] : [front];
    })
    .sort((a, b) => a.face.canonicalRank - b.face.canonicalRank);
}

/** Nome di ogni carta nella lingua richiesta; in inglese dove manca la traduzione. */
export function cardNames(catalog: Catalog, language: CardLanguage): (cardId: string) => string {
  const names = new Map<string, string>();
  if (language !== 'EN') {
    for (const { face } of printedSides(catalog, language)) {
      if (face.printedName && !names.has(face.cardId)) names.set(face.cardId, face.printedName);
    }
  }
  return (cardId) => names.get(cardId) ?? catalog.cards[cardId].name;
}

/** Come una stampa compare nell'indirizzo: `ven-189-foil`, `ven-139-metal-promo`. */
export function versionKey({ shortCode, finish, markers }: CardFace): string {
  return [shortCode, finish, ...markers].join('-').toLowerCase();
}

/**
 * Trova la foto di una stampa, prima nella lingua richiesta e poi in inglese. Se manca si usa
 * quella di un'altra finitura e, per le promo, quella della stampa normale.
 */
export function imageFinder(
  catalog: Catalog,
  language: CardLanguage,
): (face: CardFace) => string | null {
  const local = imagesByKey(printedSides(catalog, language));
  const english = imagesByKey(printedSides(catalog, 'EN'));
  return (face) =>
    local.get(versionKey(face)) ??
    local.get(artworkKey(face)) ??
    english.get(versionKey(face)) ??
    english.get(artworkKey(face)) ??
    english.get(face.shortCode.toLowerCase()) ??
    null;
}

/** Ogni foto si trova sia con la versione esatta sia, a prescindere dalla finitura, con l'illustrazione. */
function imagesByKey(sides: PrintedSide[]): Map<string, string> {
  const images = new Map<string, string>();
  for (const { face } of sides) {
    for (const key of [versionKey(face), artworkKey(face)]) {
      if (face.images.length && !images.has(key)) images.set(key, face.images[0].imageId);
    }
  }
  return images;
}

function artworkKey({ shortCode, markers }: CardFace): string {
  return [shortCode, ...markers].join('-').toLowerCase();
}
