import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DetailsProcessPage } from './details-process.page';

const routes: Routes = [
  {
    path: '',
    component: DetailsProcessPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DetailsProcessPageRoutingModule {}
