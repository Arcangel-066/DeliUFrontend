import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './guards/auth-guard';

export const routes: Routes = [

  {
    path: 'inicio',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/inicio/inicio.page').then(m => m.InicioPage)
  },
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },
  {
    path: 'carrito',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/carrito/carrito.page').then(m => m.CarritoPage)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then(m => m.LoginPage)
  },
  {
    path: 'registro',
    loadComponent: () =>
      import('./pages/registro/registro.page').then(m => m.RegistroPage)
  },
  {
    path: 'perfil',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/perfil/perfil.page').then(m => m.PerfilPage)
  },
  {
    path: 'historial',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/historial/historial.page').then(m => m.HistorialPage)
  },
  {
    path: 'admin-pedidos',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/admin-pedidos/admin-pedidos.page').then(m => m.AdminPedidosPage)
  },
  {
    path: 'admin-productos',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/admin-productos/admin-productos.page').then( m => m.AdminProductosPage)
  },
  {
    path: 'admin-categorias',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/admin-categorias/admin-categorias.page').then( m => m.AdminCategoriasPage)
  },
  {
    path: 'admin-usuarios',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/admin-usuarios/admin-usuarios.page').then(m => m.AdminUsuariosPage)
  },
  {
    path: 'admin-dashboard',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/admin-dashboard/admin-dashboard.page').then(m => m.AdminDashboardPage)
  }

];