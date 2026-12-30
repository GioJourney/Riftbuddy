import { ChangeDetectionStrategy, Component, inject, viewChild } from '@angular/core';
import { App as NativeApp } from '@capacitor/app';
import { IonApp, IonRouterOutlet, Platform } from '@ionic/angular';

@Component({
  selector: 'app-root',
  imports: [IonApp, IonRouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly outlet = viewChild.required(IonRouterOutlet);

  constructor() {
    // Il tasto Indietro di Android torna alla pagina precedente; dalla prima chiude l'app.
    inject(Platform).backButton.subscribeWithPriority(-1, () => {
      if (!this.outlet().canGoBack()) NativeApp.exitApp();
    });
  }
}
