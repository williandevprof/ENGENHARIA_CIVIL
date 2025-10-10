import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DetailsProcessPageRoutingModule } from './details-process-routing.module';

import { DetailsProcessPage } from './details-process.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DetailsProcessPageRoutingModule
  ],
  declarations: [DetailsProcessPage]
})
export class DetailsProcessPageModule {}
