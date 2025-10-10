import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'auth',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    loadChildren: () => import('./login/auth/auth.module').then( m => m.AuthPageModule)
  },
  {
    path: 'recover-password',
    loadChildren: () => import('./login/recover-password/recover-password.module').then( m => m.RecoverPasswordPageModule)
  },
  {
    path: 'sair',
    loadChildren: () => import('./login/auth/auth.module').then( m => m.AuthPageModule)
  },
  {
    path: 'process',
    loadChildren: () => import('./process/process.module').then( m => m.ProcessPageModule)
  }


];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
