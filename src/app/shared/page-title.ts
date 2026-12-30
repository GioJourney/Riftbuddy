import { Injectable, effect, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';

/**
 * Titolo della scheda del browser. Ionic tiene aperte anche le pagine nascoste, quindi ogni pagina
 * imposta il suo in `ionViewWillEnter`, quando torna visibile.
 */
@Injectable({ providedIn: 'root' })
export class PageTitle {
  private readonly current = signal<() => string>(() => '');

  constructor() {
    const title = inject(Title);
    effect(() => title.setTitle(`${this.current()()} | RiftBuddy`));
  }

  /** `text` può leggere dei signal: se cambiano, per esempio la lingua, il titolo si aggiorna. */
  show(text: () => string): void {
    this.current.set(text);
  }
}
