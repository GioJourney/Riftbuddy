import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';

import { CardErratum, CardText } from '../catalog/texts';
import { I18n } from '../i18n/i18n';
import { RulesText } from '../shared/rules-text';

/** Il testo di gioco della carta e la sua correzione ufficiale. */
@Component({
  selector: 'app-card-rules',
  imports: [RulesText],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block max-w-prose' },
  template: `
    <!-- Titolo solo per gli screen reader. -->
    <h2 class="sr-only">{{ t().text }}</h2>
    @if (rules(); as text) {
      <app-rules-text [text]="text" />
    }

    @if (effect(); as text) {
      <h3 class="mt-4 text-sm text-ink-muted">{{ t().effect }}</h3>
      <app-rules-text class="mt-1" [text]="text" />
    }

    @if (erratum(); as erratum) {
      <p class="mt-4 text-sm text-ink-muted">
        {{ erratum.applied ? t().correctedBy : t().correctionIn }}
        @if (erratum.sourceUrl) {
          <a [href]="erratum.sourceUrl" class="text-ink underline underline-offset-4">{{
            erratum.source
          }}</a>
        } @else {
          {{ erratum.source }}
        }
        @if (erratum.effectiveDate) {
          {{ t().inForceFrom }} {{ i18n.formatDate(erratum.effectiveDate) }}
        }
      </p>
      @if (erratum.otherText; as text) {
        <details class="mt-2 text-sm">
          <summary class="cursor-pointer">
            {{ erratum.applied ? t().originalText : t().correctedText }}
          </summary>
          <app-rules-text class="mt-2" [text]="text" />
        </details>
      }
    }
  `,
})
export class CardRules {
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.messages;

  readonly rules = input.required<CardText | null>();
  readonly effect = input.required<CardText | null>();
  readonly erratum = input.required<CardErratum | null>();
}
