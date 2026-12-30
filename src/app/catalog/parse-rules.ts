import { termLabel } from './card-terms';
import { CardLanguage, Labelled } from './catalog.model';

export type RulesToken =
  | { type: 'text'; text: string }
  | { type: 'symbol'; label: string; domain: string | null }
  | { type: 'keyword'; tokens: RulesToken[] }
  | { type: 'separator' };

export interface RulesSegment {
  /** Testo di promemoria, stampato in corsivo tra parentesi. */
  reminder: boolean;
  tokens: RulesToken[];
}

const REMINDER = /_(\(.*?\))_/;
const TOKEN = /(\[[^\]]+\]|:rb_[a-z0-9_]+:)/;

/**
 * Interpreta il testo delle regole di OpenRift, una riga alla volta:
 * `[Assault 2]` è una parola chiave, `:rb_energy_2:` un simbolo, `_(...)_` un promemoria.
 */
export function parseRules(text: string, language: CardLanguage): RulesSegment[][] {
  return text
    .split('\n')
    .filter((line) => line.trim())
    .map((line) =>
      line
        .split(REMINDER)
        .map((part, index) => ({ reminder: index % 2 === 1, tokens: parseTokens(part, language) }))
        .filter(({ tokens }) => tokens.length > 0),
    );
}

function parseTokens(text: string, language: CardLanguage): RulesToken[] {
  return text
    .split(TOKEN)
    .filter((part) => part !== '')
    .map((part): RulesToken => {
      if (/^\[>+\]$/.test(part)) return { type: 'separator' };
      if (part.startsWith('[') && part.endsWith(']')) {
        return { type: 'keyword', tokens: parseTokens(part.slice(1, -1), language) };
      }
      if (part.startsWith(':rb_') && part.endsWith(':')) {
        return parseSymbol(part.slice(4, -1), language);
      }
      return { type: 'text', text: part };
    });
}

const SYMBOLS: Labelled[] = [
  { slug: 'might', label: 'Might' },
  { slug: 'exhaust', label: 'Exhaust' },
  { slug: 'fury', label: 'Fury' },
  { slug: 'calm', label: 'Calm' },
  { slug: 'mind', label: 'Mind' },
  { slug: 'body', label: 'Body' },
  { slug: 'chaos', label: 'Chaos' },
  { slug: 'order', label: 'Order' },
  { slug: 'rainbow', label: 'Any' },
];

/** `energy_2`, `might`, `rune_fury`: il nome di un simbolo senza `:rb_` e `:`. */
function parseSymbol(name: string, language: CardLanguage): RulesToken {
  const [kind, value] = name.split('_');
  if (kind === 'energy') return { type: 'symbol', label: value, domain: null };
  const slug = kind === 'rune' ? value : kind;
  return {
    type: 'symbol',
    label: termLabel(slug, language === 'FR' ? 'fr' : 'en', SYMBOLS),
    domain: kind === 'rune' && value !== 'rainbow' ? value : null,
  };
}
