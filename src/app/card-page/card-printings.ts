import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonRouterLinkWithHref } from '@ionic/angular';

import { CardPrinting } from '../catalog/printings';
import { CardText } from '../catalog/texts';
import { I18n } from '../i18n/i18n';
import { CardImage } from '../shared/card-image';
import { RulesText } from '../shared/rules-text';

/** Elenco di tutte le stampe di una carta: cliccandone una la si vede in grande. */
@Component({
  selector: 'app-card-printings',
  imports: [CardImage, IonRouterLinkWithHref, RouterLink, RulesText],
  templateUrl: './card-printings.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'mt-12 block' },
})
export class CardPrintings {
  protected readonly t = inject(I18n).messages;

  readonly printings = input.required<CardPrinting[]>();
  /** La stampa mostrata in grande. */
  readonly shown = input.required<CardPrinting>();
  /** Il testo attuale della carta: quello stampato si mostra solo se è diverso. */
  readonly rules = input.required<CardText | null>();
  readonly landscape = input(false);
}
