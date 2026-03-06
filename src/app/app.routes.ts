import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then((m) => m.HomeComponent),
    data: {
      title: 'Home | Angular Test Project',
      description:
        'Build modern web apps faster with Angular and Tailwind. Fast, scalable architecture with lazy loading and SEO-friendly rendering.',
    },
  },
  {
    path: '**',
    redirectTo: '',
  },
];
