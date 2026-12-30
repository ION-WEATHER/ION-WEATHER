import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    title: 'ION Weather',
    loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'weather',
    title: 'Tiempo de hoy | ION Weather',
    loadComponent: () => import('./pages/weather/weather.page').then((m) => m.WeatherPage),
  },
  {
    // date en formato AAAA-MM-DD, por ejemplo /weather/2027-06-17
    path: 'weather/:date',
    title: 'Previsión | ION Weather',
    loadComponent: () => import('./pages/weather/weather.page').then((m) => m.WeatherPage),
  },
  {
    path: 'map',
    title: 'Mapa | ION Weather',
    loadComponent: () => import('./pages/map/map.page').then((m) => m.MapPage),
  },
  {
    path: 'settings',
    title: 'Ajustes | ION Weather',
    loadComponent: () => import('./pages/settings/settings.page').then((m) => m.SettingsPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];
