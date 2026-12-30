import { Language } from '../i18n/messages';
import { Labelled } from './catalog.model';

/**
 * Le traduzioni ufficiali dei termini di gioco. Quelli che Riot non traduce, come Spell o Fury in
 * italiano, non vanno aggiunti qui: restano in inglese, come nel catalogo.
 *
 * Fonti: galleria delle carte e regole su playriftbound.com, in italiano (/it-it) e francese
 * (/fr-fr); per il francese anche i testi delle carte.
 */
const OFFICIAL_TERMS: Record<Language, Partial<Record<string, string>>> = {
  en: {},
  it: {
    // Tipi
    unit: 'Unità',
    rune: 'Runa',
    basic: 'Base',
    // Domini
    colorless: 'Senza colore',
    // Rarità
    common: 'Comune',
    uncommon: 'Non comune',
    rare: 'Rara',
    epic: 'Epica',
    // Versioni
    altart: 'Illustrazione alternativa',
  },
  fr: {
    // Tipi
    legend: 'Légende',
    unit: 'Unité',
    rune: 'Rune',
    spell: 'Sort',
    gear: 'Équipement',
    battlefield: 'Champ de bataille',
    other: 'Autre',
    basic: 'de base',
    champion: 'Champion',
    signature: 'Signature',
    token: 'Créée',
    // Domini
    fury: 'Fureur',
    calm: 'Calme',
    mind: 'Esprit',
    body: 'Corps',
    chaos: 'Chaos',
    order: 'Ordre',
    neutral: 'Neutre',
    colorless: 'Sans couleur',
    // Rarità
    common: 'Commune',
    uncommon: 'Peu commune',
    rare: 'Rare',
    epic: 'Épique',
    // Versioni
    foil: 'Brillante',
    altart: 'Illustration alternative',
    // Simboli
    might: 'Puissance',
    exhaust: 'Épuiser',
    rainbow: 'Au choix',
  },
};

/** Il termine ufficiale nella lingua richiesta; se non esiste, quello inglese del catalogo. */
export function termLabel(slug: string, language: Language, catalogTerms: Labelled[] = []) {
  const official = OFFICIAL_TERMS[language][slug];
  return official ?? catalogTerms.find((item) => item.slug === slug)?.label ?? slug;
}
