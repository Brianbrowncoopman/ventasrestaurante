import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'operacion',
    loadComponent: () => import('./pages/operacion/operacion.page').then( m => m.OperacionPage)
  },
  {
    path: 'administracion',
    loadComponent: () => import('./pages/administracion/administracion.page').then( m => m.AdministracionPage)
  },
  {
    path: 'mesas',
    loadComponent: () => import('./pages/mesas/mesas.page').then( m => m.MesasPage)
  },
  {
    path: 'pedidos/:id',
    loadComponent: () => import('./pages/pedidos/pedidos.page').then( m => m.PedidosPage)
  },
  {
    path: 'menu',
    loadComponent: () => import('./pages/menu/menu.page').then( m => m.MenuPage)
  },
  {
    path: 'bebidasfrias',
    // Verifica si el archivo empieza con B mayúscula o minúscula
    loadComponent: () => import('./pages/bebidasfrias/bebidasfrias.page').then( m => m.BebidasFriasPage)
  },
  {
    path: 'bebidascalientes',
    loadComponent: () => import('./pages/bebidascalientes/bebidascalientes.page').then( m => m.BebidascalientesPage)
  },
  {
    path: 'desayunos',
    loadComponent: () => import('./pages/desayunos/desayunos.page').then( m => m.DesayunosPage)
  },
  {
    path: 'almuerzos',
    loadComponent: () => import('./pages/almuerzos/almuerzos.page').then( m => m.AlmuerzosPage)
  },
  {
    path: 'happy',
    loadComponent: () => import('./pages/happy/happy.page').then( m => m.HappyPage)
  },
  {
    path: 'cena',
    loadComponent: () => import('./pages/cena/cena.page').then( m => m.CenaPage)
  },
];
