import { SortBy } from '../catalog/card-search';
import { CardLanguage } from '../catalog/catalog.model';

export type Language = 'it' | 'en' | 'fr';

export const LANGUAGES: { code: Language; name: string }[] = [
  { code: 'it', name: 'Italiano' },
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
];

/**
 * Tutti i testi dell'interfaccia. Se una traduzione manca, il progetto non compila.
 *
 * I termini di gioco si traducono solo se lo fa Riot su playriftbound.com: altrimenti restano in
 * inglese (Domain, Might, Legend). Quelli presi dal catalogo sono in `card-terms.ts`.
 */
export interface Messages {
  language: Language;
  /** Lingua delle carte da mostrare: Riftbound non è stampato in italiano. */
  cardLanguage: CardLanguage;
  dateFormats: { day: string; month: string; year: string };

  credits: string;
  goBack: string;
  backToTop: string;
  browseCards: string;
  previousCard: string;
  nextCard: string;
  position: (index: number, total: number) => string;
  cancel: string;
  retry: string;
  catalogFailed: string;
  translationFailed: string;

  cardsTitle: string;
  expansion: string;
  specialSet: string;
  allExpansions: string;
  search: string;
  searchHint: string;
  searchEverywhere: string;
  filters: string;
  reset: string;
  noResults: string;
  showCards: (count: number) => string;
  sortBy: string;
  sorts: Record<SortBy, string>;
  type: string;
  loadingCards: string;
  release: string;
  cardCount: (count: number) => string;
  noCards: (expansion: string) => string;

  loadingCard: string;
  card: string;
  cardNotFound: string;
  cardNotFoundHint: string;
  backToExpansions: string;
  allCardsOf: (expansion: string) => string;
  imageMissing: string;

  energy: string;
  power: string;
  might: string;
  mightBonus: string;
  maxCopies: string;
  additionalLegends: string;
  domain: string;

  restrictions: string;
  bannedIn: (formats: string) => string;
  circuit: (name: string) => string;
  circuits: Partial<Record<string, string>>;
  from: string;
  to: string;

  text: string;
  effect: string;
  correctedBy: string;
  correctionIn: string;
  inForceFrom: string;
  originalText: string;
  correctedText: string;

  keywords: string;
  tags: string;
  relatedTokens: string;

  printingCount: (count: number) => string;
  showPrinting: string;
  printingShown: string;
  printingLanguage: string;
  printingLanguages: Record<CardLanguage, string>;
  rarity: string;
  finish: string;
  version: string;
  signed: string;
  overnumbered: string;
  artist: string;
  year: string;
  front: string;
  back: string;
  distribution: string;
  sources: string;
  printedText: string;
}

const it: Messages = {
  language: 'it',
  cardLanguage: 'EN',
  dateFormats: { day: 'd MMMM y', month: 'MMMM y', year: 'y' },

  credits: 'Dati e immagini delle carte da',
  goBack: 'Indietro',
  backToTop: 'Torna su',
  browseCards: 'Sfoglia le carte',
  previousCard: 'Carta precedente',
  nextCard: 'Carta successiva',
  position: (index, total) => `${index} di ${total}`,
  cancel: 'Annulla',
  retry: 'Riprova',
  catalogFailed: 'Non è stato possibile caricare il catalogo delle carte.',
  translationFailed: 'Traduzioni non disponibili: le carte sono mostrate in inglese.',

  cardsTitle: 'Carte per espansione',
  expansion: 'Espansione',
  specialSet: 'Set speciale',
  allExpansions: 'Tutte le espansioni',
  search: 'Cerca',
  searchHint: 'Nome, codice o tag',
  searchEverywhere: 'Cerca in tutte le espansioni',
  filters: 'Filtri',
  reset: 'Azzera',
  noResults: 'Nessuna carta corrisponde alla ricerca.',
  showCards: (count) => (count === 1 ? 'Mostra 1 carta' : `Mostra ${count} carte`),
  sortBy: 'Ordina per',
  sorts: {
    number: 'Numero',
    domain: 'Domain',
    name: 'Nome',
    energy: 'Energy',
    rarity: 'Rarità',
  },
  type: 'Tipo',
  loadingCards: 'Caricamento delle carte…',
  release: 'Uscita:',
  cardCount: (count) => `${count} ${count === 1 ? 'carta' : 'carte'}`,
  noCards: (expansion) => `Il catalogo non contiene ancora carte in inglese per ${expansion}.`,

  loadingCard: 'Caricamento della carta…',
  card: 'Carta',
  cardNotFound: 'Carta non trovata',
  cardNotFoundHint: "Nel catalogo non c'è nessuna carta con questo indirizzo.",
  backToExpansions: 'Torna alle espansioni',
  allCardsOf: (expansion) => `Tutte le carte di ${expansion}`,
  imageMissing: 'Immagine non disponibile',

  energy: 'Energy',
  power: 'Power',
  might: 'Might',
  mightBonus: 'Bonus di Might',
  maxCopies: 'Copie massime nel mazzo',
  additionalLegends: 'Legend aggiuntive',
  domain: 'Domain',

  restrictions: 'Ban',
  bannedIn: (formats) => `Banned in ${formats}`,
  circuit: (name) => `(circuito: ${name})`,
  circuits: { korea: 'Corea', 'traditional-chinese': 'cinese tradizionale' },
  from: 'dal',
  to: 'al',

  text: 'Testo delle regole',
  effect: 'Effect',
  correctedBy: 'Errata:',
  correctionIn: 'Errata in inglese:',
  inForceFrom: 'in vigore dal',
  originalText: 'Testo originale',
  correctedText: 'Testo corretto',

  keywords: 'Parole chiave',
  tags: 'Tag',
  relatedTokens: 'Token correlati',

  printingCount: (count) => `${count} ${count === 1 ? 'stampa' : 'stampe'}`,
  showPrinting: 'Vedi in grande',
  printingShown: 'In mostra',
  printingLanguage: 'Lingua',
  printingLanguages: { EN: 'Inglese', FR: 'Francese' },
  rarity: 'Rarità',
  finish: 'Finitura',
  version: 'Versione',
  signed: 'Firmata',
  overnumbered: 'Overnumber',
  artist: 'Artista',
  year: 'Anno',
  front: 'Fronte',
  back: 'Retro',
  distribution: 'Distribuzione',
  sources: 'Fonti',
  printedText: 'Testo stampato su questa versione',
};

const en: Messages = {
  language: 'en',
  cardLanguage: 'EN',
  dateFormats: { day: 'MMMM d, y', month: 'MMMM y', year: 'y' },

  credits: 'Card data and images from',
  goBack: 'Back',
  backToTop: 'Back to top',
  browseCards: 'Browse cards',
  previousCard: 'Previous card',
  nextCard: 'Next card',
  position: (index, total) => `${index} of ${total}`,
  cancel: 'Cancel',
  retry: 'Try again',
  catalogFailed: 'The card catalog could not be loaded.',
  translationFailed: 'Translations are not available: cards are shown in English.',

  cardsTitle: 'Cards by expansion',
  expansion: 'Expansion',
  specialSet: 'Special set',
  allExpansions: 'All expansions',
  search: 'Search',
  searchHint: 'Name, code or tag',
  searchEverywhere: 'Search all expansions',
  filters: 'Filters',
  reset: 'Reset',
  noResults: 'No cards match your search.',
  showCards: (count) => (count === 1 ? 'Show 1 card' : `Show ${count} cards`),
  sortBy: 'Sort by',
  sorts: {
    number: 'Number',
    domain: 'Domain',
    name: 'Name',
    energy: 'Energy',
    rarity: 'Rarity',
  },
  type: 'Type',
  loadingCards: 'Loading cards…',
  release: 'Released:',
  cardCount: (count) => `${count} ${count === 1 ? 'card' : 'cards'}`,
  noCards: (expansion) => `The catalog has no English cards for ${expansion} yet.`,

  loadingCard: 'Loading card…',
  card: 'Card',
  cardNotFound: 'Card not found',
  cardNotFoundHint: 'The catalog has no card at this address.',
  backToExpansions: 'Back to expansions',
  allCardsOf: (expansion) => `All ${expansion} cards`,
  imageMissing: 'Image not available',

  energy: 'Energy',
  power: 'Power',
  might: 'Might',
  mightBonus: 'Might Bonus',
  maxCopies: 'Maximum copies in a deck',
  additionalLegends: 'Additional legends',
  domain: 'Domain',

  restrictions: 'Bans',
  bannedIn: (formats) => `Banned in ${formats}`,
  circuit: (name) => `(${name} circuit)`,
  circuits: { korea: 'Korean', 'traditional-chinese': 'Traditional Chinese' },
  from: 'from',
  to: 'to',

  text: 'Rules text',
  effect: 'Effect text',
  correctedBy: 'Errata:',
  correctionIn: 'Errata in English:',
  inForceFrom: 'in force from',
  originalText: 'Original text',
  correctedText: 'Corrected text',

  keywords: 'Keywords',
  tags: 'Tags',
  relatedTokens: 'Related tokens',

  printingCount: (count) => `${count} ${count === 1 ? 'printing' : 'printings'}`,
  showPrinting: 'View larger',
  printingShown: 'On display',
  printingLanguage: 'Language',
  printingLanguages: { EN: 'English', FR: 'French' },
  rarity: 'Rarity',
  finish: 'Finish',
  version: 'Version',
  signed: 'Signed',
  overnumbered: 'Overnumbered',
  artist: 'Artist',
  year: 'Year',
  front: 'Front',
  back: 'Back',
  distribution: 'Distribution',
  sources: 'Sources',
  printedText: 'Text printed on this version',
};

const fr: Messages = {
  language: 'fr',
  cardLanguage: 'FR',
  dateFormats: { day: 'd MMMM y', month: 'MMMM y', year: 'y' },

  credits: 'Données et images des cartes fournies par',
  goBack: 'Retour',
  backToTop: 'Haut de page',
  browseCards: 'Parcourir les cartes',
  previousCard: 'Carte précédente',
  nextCard: 'Carte suivante',
  position: (index, total) => `${index} sur ${total}`,
  cancel: 'Annuler',
  retry: 'Réessayer',
  catalogFailed: 'Impossible de charger le catalogue des cartes.',
  translationFailed: 'Traductions non disponibles : les cartes sont affichées en anglais.',

  cardsTitle: 'Cartes par extension',
  expansion: 'Extension',
  specialSet: 'Set spécial',
  allExpansions: 'Toutes les extensions',
  search: 'Rechercher',
  searchHint: 'Nom, code ou tag',
  searchEverywhere: 'Chercher dans toutes les extensions',
  filters: 'Filtres',
  reset: 'Réinitialiser',
  noResults: 'Aucune carte ne correspond à la recherche.',
  showCards: (count) => (count <= 1 ? `Afficher ${count} carte` : `Afficher ${count} cartes`),
  sortBy: 'Trier par',
  sorts: {
    number: 'Numéro',
    domain: 'Domaine',
    name: 'Nom',
    energy: 'Énergie',
    rarity: 'Rareté',
  },
  type: 'Type',
  loadingCards: 'Chargement des cartes…',
  release: 'Sortie :',
  cardCount: (count) => `${count} ${count < 2 ? 'carte' : 'cartes'}`,
  noCards: (expansion) =>
    `Le catalogue ne contient pas encore de cartes en français ou en anglais pour ${expansion}.`,

  loadingCard: 'Chargement de la carte…',
  card: 'Carte',
  cardNotFound: 'Carte introuvable',
  cardNotFoundHint: 'Le catalogue ne contient aucune carte à cette adresse.',
  backToExpansions: 'Retour aux extensions',
  allCardsOf: (expansion) => `Toutes les cartes de ${expansion}`,
  imageMissing: 'Image non disponible',

  energy: 'Énergie',
  power: 'Essence runique',
  might: 'Puissance',
  mightBonus: 'Bonus de puissance',
  maxCopies: 'Exemplaires maximum dans un deck',
  additionalLegends: 'Légendes supplémentaires',
  domain: 'Domaine',

  restrictions: 'Interdictions',
  bannedIn: (formats) => `Interdite en ${formats}`,
  circuit: (name) => `(circuit : ${name})`,
  circuits: { korea: 'Corée', 'traditional-chinese': 'chinois traditionnel' },
  from: 'du',
  to: 'au',

  text: 'Description',
  effect: "Description d'effet",
  correctedBy: 'Errata :',
  correctionIn: 'Errata en anglais :',
  inForceFrom: 'en vigueur à partir du',
  originalText: 'Texte original',
  correctedText: 'Texte corrigé',

  keywords: 'Mots-clés',
  tags: 'Tags',
  relatedTokens: 'Créations associées',

  printingCount: (count) => `${count} ${count < 2 ? 'impression' : 'impressions'}`,
  showPrinting: 'Voir en grand',
  printingShown: 'Affichée',
  printingLanguage: 'Langue',
  printingLanguages: { EN: 'Anglais', FR: 'Français' },
  rarity: 'Rareté',
  finish: 'Finition',
  version: 'Version',
  signed: 'Signée',
  overnumbered: 'Overnumbered',
  artist: 'Artiste',
  year: 'Année',
  front: 'Recto',
  back: 'Verso',
  distribution: 'Distribution',
  sources: 'Sources',
  printedText: 'Texte imprimé sur cette version',
};

export const MESSAGES: Record<Language, Messages> = { it, en, fr };
