import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IonicModule } from '@ionic/angular';
import { FormsModule, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';


import { AuthPageRoutingModule } from './auth-routing.module';

import { AuthPage } from './auth.page';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ModalModule.forRoot(),
    IonicModule,
    AuthPageRoutingModule
  ],
  declarations: [AuthPage],
  providers: [
    FormBuilder      
  ],
})
export class AuthPageModule {}
