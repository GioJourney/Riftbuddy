import { Card, CardFace, CardLanguage, Catalog, Erratum } from './catalog.model';
import { PrintedSide } from './localized-cards';

/** Un testo con la sua lingua: quando manca la traduzione resta in inglese. */
export interface CardText {
  text: string;
  language: CardLanguage;
}

export interface CardErratum {
  source: string;
  sourceUrl: string | null;
  effectiveDate: string | null;
  /** `true` se la correzione è già nel testo mostrato, `false` se esiste solo in inglese. */
  applied: boolean;
  /** Il testo originale se la correzione è applicata, altrimenti quello corretto. */
  otherText: CardText | null;
}

type TextField = 'printedRulesText' | 'printedEffectText' | 'flavorText';

/** Il testo delle regole in vigore, con la sua correzione ufficiale (errata) se esiste. */
export function currentRules(
  catalog: Catalog,
  card: Card,
  sides: PrintedSide[],
): { rules: CardText | null; erratum: CardErratum | null } {
  const printed = findText(catalog, sides, 'printedRulesText');
  const language = printed?.language ?? 'EN';

  const erratum = card.errata.find((item) => item.language === language);
  if (erratum) {
    return {
      rules: { text: erratum.correctedRulesText, language },
      erratum: describeErratum(erratum, true, printed),
    };
  }

  // Il testo tradotto non ha ancora la correzione: si mostra accanto quella inglese.
  const english = card.errata.find((item) => item.language === 'EN');
  if (english) {
    const corrected: CardText = { text: english.correctedRulesText, language: 'EN' };
    return { rules: printed, erratum: describeErratum(english, false, corrected) };
  }

  return { rules: printed, erratum: null };
}

/** Il primo testo disponibile tra le stampe, nell'ordine in cui sono passate. */
export function findText(
  catalog: Catalog,
  sides: PrintedSide[],
  field: TextField,
): CardText | null {
  const side = sides.find(({ face }) => face[field]);
  return side ? readText(catalog, side.face, field) : null;
}

export function readText(catalog: Catalog, face: CardFace, field: TextField): CardText | null {
  const text = face[field];
  if (!text) return null;
  return { text: translateKeywords(catalog, text, face.language), language: face.language };
}

export function translateKeyword(
  { keywords }: Catalog,
  keyword: string,
  language: CardLanguage,
): string {
  return keywords[keyword]?.translations[language] ?? keyword;
}

/** Nei testi tradotti OpenRift lascia in inglese le parole chiave: `[Assault 2]`, `[Hidden]`. */
function translateKeywords(catalog: Catalog, text: string, language: CardLanguage): string {
  return text.replace(
    /\[([^\]\d:>]+?)(\s*(?:[\d:][^\]]*)?)\]/g,
    (_, keyword: string, value: string) =>
      `[${translateKeyword(catalog, keyword, language)}${value}]`,
  );
}

function describeErratum(
  { source, sourceUrl, effectiveDate }: Erratum,
  applied: boolean,
  otherText: CardText | null,
): CardErratum {
  return { source, sourceUrl, effectiveDate, applied, otherText };
}
