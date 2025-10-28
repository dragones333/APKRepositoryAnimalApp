import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/inicio/inicio.page').then(m => m.InicioPage)
  },
  {
    path: 'lista-animales',
    loadComponent: () => import('./pages/lista-animales/lista-animales.page').then(m => m.ListaAnimalesPage)
  },
  {
    path: 'detalle-animal',
    loadComponent: () => import('./pages/detalle-animal/detalle-animal.page').then(m => m.DetalleAnimalPage)
  },
  {
    path: 'acerca',
    loadComponent: () => import('./pages/acerca/acerca.page').then(m => m.AcercaPage)
  }
];
