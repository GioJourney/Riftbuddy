import { Language } from '../i18n/messages';
import { termLabel } from './card-terms';
import { Catalog, Labelled } from './catalog.model';
import { printedSides } from './localized-cards';

export interface CardDomain extends Labelled {
  /** L'immagine della runa del dominio. Colorless e Neutral non ne hanno una. */
  runeImageId: string | null;
}

/** I domini richiesti, con il nome nella lingua scelta e l'immagine della loro runa. */
export function describeDomains(
  catalog: Catalog,
  domains: string[],
  language: Language,
): CardDomain[] {
  const runes = printedSides(catalog, 'EN').filter(
    ({ face }) => catalog.cards[face.cardId].types.includes('rune') && face.images.length,
  );
  return domains.map((domain) => {
    const rune = runes.find(({ face }) => catalog.cards[face.cardId].domains.includes(domain));
    return {
      slug: domain,
      label: termLabel(domain, language, catalog.enums.domains),
      runeImageId: rune?.face.images[0].imageId ?? null,
    };
  });
}
