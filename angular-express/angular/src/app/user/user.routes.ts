import { Routes } from '@angular/router';

export const USER_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home').then(m => m.Home)
  },
  // Example of another public page
  // {
  //   path: 'about',
  //   loadComponent: () => import('./about/about.component').then(m => m.AboutComponent)
  // }
];
