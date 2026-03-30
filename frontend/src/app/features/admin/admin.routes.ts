import { Routes } from '@angular/router';

export const adminRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: 'users/:id',
    loadComponent: () => import('./user-detail/user-detail.component').then((m) => m.UserDetailComponent),
  },
];
