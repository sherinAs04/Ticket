import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard').then((m) => m.Dashboard)
  },
  {
    path: 'analytics',
    loadComponent: () =>
      import('./pages/analytics/analytics').then((m) => m.Analytics)
  },
  {
    path: 'tickets',
    loadComponent: () =>
      import('./pages/all-tickets/all-tickets').then((m) => m.AllTickets)
  },
  {
    path: 'tickets/:id',
    loadComponent: () =>
      import('./pages/ticket-detail/ticket-detail').then((m) => m.TicketDetail)
  },
  { path: '**', redirectTo: 'dashboard' }
];
