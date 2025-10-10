import { ImageCropperModule } from 'ngx-image-cropper';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { ProcessService } from './process.service';
import { ProcessComponent } from './process.component';
import { ProcessRoutingModule } from './process-routing.module';
import { FormProcessComponent } from './form-process/form-process.component';
import { DetailsProcessComponent } from './details-process/details-process.component';

import { FormsModule, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { CarouselModule } from 'ngx-bootstrap/carousel';

@NgModule({
  declarations: [ProcessComponent, FormProcessComponent, DetailsProcessComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ModalModule.forRoot(),
    CarouselModule.forRoot(),
    ProcessRoutingModule,
    ImageCropperModule
  ],
  providers: [
    ProcessService,
    FormBuilder      
  ],
})
export class ProcessModule { }
