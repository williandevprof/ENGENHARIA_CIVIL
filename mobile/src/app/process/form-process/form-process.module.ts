import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, FormBuilder, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FormProcessPageRoutingModule } from './form-process-routing.module';

import { FormProcessPage } from './form-process.page';

import { MatExpansionModule } from '@angular/material/expansion';

import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';

import { MatAutocompleteModule } from '@angular/material/autocomplete';

import { TypeaheadModule } from 'ngx-bootstrap/typeahead';

import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';



@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FormProcessPageRoutingModule,
    ReactiveFormsModule,
    
    MatExpansionModule,

    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,

    TypeaheadModule.forRoot(),
    BsDatepickerModule.forRoot()
  ],
  declarations: [FormProcessPage],
  providers:[
    FormBuilder      
  ],
})
export class FormProcessPageModule {}
