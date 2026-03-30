import { Routes } from '@angular/router';

export const moviesRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./search/search.component').then((m) => m.SearchComponent),
  },
  {
    path: 'favorites',
    loadComponent: () => import('./favorites/favorites.component').then((m) => m.FavoritesComponent),
  },
  {
    path: 'watched',
    loadComponent: () => import('./watched/watched.component').then((m) => m.WatchedComponent),
  },
];
