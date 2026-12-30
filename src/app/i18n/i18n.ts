import { DOCUMENT, formatDate, registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import localeIt from '@angular/common/locales/it';
import { Injectable, computed, effect, inject, signal } from '@angular/core';

import { LANGUAGES, Language, MESSAGES } from './messages';

// Formati delle date; l'inglese è già incluso in Angular.
registerLocaleData(localeIt);
registerLocaleData(localeFr);

const STORAGE_KEY = 'riftbuddy.language';
const DEFAULT_LANGUAGE: Language = 'it';

/** Lingua scelta e testi dell'interfaccia. */
@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly current = signal(initialLanguage());

  readonly language = this.current.asReadonly();
  readonly messages = computed(() => MESSAGES[this.current()]);

  constructor() {
    const { documentElement } = inject(DOCUMENT);
    effect(() => {
      documentElement.lang = this.current();
    });
  }

  use(language: Language): void {
    this.current.set(language);
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Con i dati dei siti bloccati la scelta vale solo fino alla chiusura della pagina.
    }
  }

  /** Una data del catalogo scritta nella lingua scelta; alcune hanno solo il mese o l'anno. */
  formatDate(date: string, precision?: 'day' | 'month' | 'year' | null): string {
    return formatDate(date, this.messages().dateFormats[precision ?? 'day'], this.language());
  }
}

/** La lingua salvata, poi quelle del browser, poi l'italiano. */
function initialLanguage(): Language {
  for (const tag of [savedLanguage(), ...navigator.languages]) {
    const language = LANGUAGES.find(({ code }) => tag?.startsWith(code));
    if (language) return language.code;
  }
  return DEFAULT_LANGUAGE;
}

function savedLanguage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}
