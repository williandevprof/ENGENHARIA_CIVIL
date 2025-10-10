import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FormProcessPage } from './form-process.page';

const routes: Routes = [
  {
    path: '',
    component: FormProcessPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FormProcessPageRoutingModule {}
