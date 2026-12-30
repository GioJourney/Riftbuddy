import { Directive, ElementRef, inject } from '@angular/core';
import { Router } from '@angular/router';

/**
 * Da applicare alle pagine: aprendone una il focus passa al titolo, tornando indietro all'elemento
 * da cui si era partiti. Così tastiera e screen reader seguono la navigazione.
 *
 * Ionic ha `focusManagerPriority` per questo, ma ricorda il primo elemento e non l'ultimo: tornando
 * alla griglia dalla seconda carta aperta, la lista si spostava sulla prima.
 */
@Directive({
  host: {
    '(ionViewWillLeave)': 'remember()',
    '(ionViewDidEnter)': 'restore()',
  },
})
export class PageFocus {
  private readonly page: HTMLElement = inject(ElementRef).nativeElement;
  private readonly router = inject(Router);
  private lastFocused: Element | null = null;

  protected remember(): void {
    const focused = document.activeElement;
    this.lastFocused = this.page.contains(focused) ? focused : null;
  }

  protected restore(): void {
    // All'avvio dell'app il focus resta all'inizio della pagina.
    if (!this.router.lastSuccessfulNavigation()?.previousNavigation) return;

    const target = this.lastFocused?.isConnected ? this.lastFocused : this.page.querySelector('h1');
    if (target instanceof HTMLElement) {
      if (target.tagName === 'H1') target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  }
}
