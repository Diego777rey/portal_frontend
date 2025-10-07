import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  // Ruta de login
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then(m => m.LoginModule)
  },

  // Ruta de dashboard/bienvenido directamente
  {
    path: 'dashboard/bienvenido',
    loadChildren: () => import('./bienvenido/bienvenido.module').then(m => m.BienvenidoModule)
    // Puedes agregar canActivate: [AuthGuard] cuando tengas el guard disponible
  },

  // Ruta para ClienteComponent (registro/nuevo cliente)
  {
    path: 'cliente',
    loadChildren: () => import('./cliente/cliente.module').then(m => m.ClienteModule)
    // Si ClienteComponent está dentro de un módulo propio llamado ClienteModule
  },

  // Redirección por defecto
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },

  // Cualquier otra ruta redirige a login
  {
    path: '**',
    redirectTo: '/login'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
