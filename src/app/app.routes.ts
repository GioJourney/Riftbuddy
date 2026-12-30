import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./cards-page/cards-page').then((m) => m.CardsPage),
  },
  {
    path: 'cards/:slug',
    loadComponent: () => import('./card-page/card-page').then((m) => m.CardPage),
  },
  { path: '**', redirectTo: '' },
];
