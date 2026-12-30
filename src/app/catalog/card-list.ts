import { Injectable, signal } from '@angular/core';

import { ListedCard } from './card-search';

/** Le carte che la griglia sta mostrando, per sfogliarle anche dalla pagina di una carta. */
@Injectable({ providedIn: 'root' })
export class CardList {
  readonly cards = signal<ListedCard[]>([]);
}
