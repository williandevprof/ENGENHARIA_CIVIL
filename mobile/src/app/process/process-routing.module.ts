
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProcessPage } from './process.page';
import { DetailsProcessPage } from './details-process/details-process.page';

const routes: Routes = [
  {
    path: '',
    component: ProcessPage
  },
  {
    path: 'details-process/:id',
    loadChildren: () => import('./details-process/details-process.module').then( m => m.DetailsProcessPageModule)
  },
  {
    path: 'form-process',
    loadChildren: () => import('./form-process/form-process.module').then( m => m.FormProcessPageModule)
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProcessPageRoutingModule {}
