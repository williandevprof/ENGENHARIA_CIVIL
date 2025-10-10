import { DetailsProcessComponent } from './details-process/details-process.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProcessComponent } from './process.component';
import { FormProcessComponent } from './form-process/form-process.component';

const routes: Routes = [
  {
    path: '',
    component: ProcessComponent,    
  },  
  {
    path: 'form-process',
    component: FormProcessComponent,    
  }
  ,  
  {
    path: 'details-process/:id',
    component: DetailsProcessComponent,    
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProcessRoutingModule {}