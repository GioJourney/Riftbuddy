import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { CardText } from '../catalog/texts';
import { parseRules } from '../catalog/parse-rules';
import { domainColor } from './domain-colors';

/** Mostra il testo di una carta con parole chiave e simboli al posto dei codici. */
@Component({
  selector: 'app-rules-text',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block space-y-2', '[attr.lang]': 'text().language.toLowerCase()' },
  template: `
    @for (line of lines(); track $index) {
      <p>
        @for (segment of line; track $index) {
          <span [class.italic]="segment.reminder" [class.text-ink-muted]="segment.reminder"
            ><ng-container *ngTemplateOutlet="content; context: { $implicit: segment.tokens }"
          /></span>
        }
      </p>
    }

    <ng-template #content let-tokens>
      @for (token of tokens; track $index) {
        @switch (token.type) {
          @case ('text') {
            <span>{{ token.text }}</span>
          }
          @case ('symbol') {
            <span
              class="inline-block min-w-5 rounded-full px-1.5 text-center text-[0.8em] leading-5 font-semibold text-mat not-italic {{
                domainColor(token.domain)
              }}"
              >{{ token.label }}</span
            >
          }
          @case ('keyword') {
            <strong class="font-semibold text-brass not-italic"
              ><ng-container *ngTemplateOutlet="content; context: { $implicit: token.tokens }"
            /></strong>
          }
          @case ('separator') {
            <span>: </span>
          }
        }
      }
    </ng-template>
  `,
})
export class RulesText {
  readonly text = input.required<CardText>();

  protected readonly lines = computed(() => parseRules(this.text().text, this.text().language));
  protected readonly domainColor = domainColor;
}
