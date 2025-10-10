import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { ModalService } from './../../modal/modal.service';
import { ImageCroppedEvent } from 'ngx-image-cropper';

import { ProcessService } from '../process.service';
import { UserAuthService } from '../../shared/user-auth.service';

@Component({
  selector: 'app-form-process',
  templateUrl: './form-process.component.html',
  styleUrls: ['./form-process.component.scss']
})
export class FormProcessComponent implements OnInit {

  public iduser = atob(localStorage.getItem('id'));

  public processType: any;
  f: FormGroup;
  imageChangedEvent: any = '';
  public croppedImage: any = '';
  public process: any;
  public respSaveProcess: any;
  public userAuth: any;

  public imagesProcess: String[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private modalService: ModalService,
    private processService: ProcessService,
    public  userAuthService: UserAuthService
    ) { }

  ngOnInit(): void 
  {
    this.f = this.formBuilder.group({
      idprocess_type: [null, [Validators.required]],
      process_summary: [null, [Validators.required]],
            
    });
    
    this.process = {};
    this.getProcessType();       
  }

  
  getProcessType()
  {
    this.processService.getProcessType().subscribe(res => {
      this.processType = res;      
    });
  }
  
  saveProcess()
  {
    this.process = this.f.value; // recebe os dados do form
    this.process.base64image = this.imagesProcess; // recebe o array de images
    this.process.iduser = this.iduser; // recebe o id do usuário logado

    this.processService.saveProcess(this.process).subscribe(res =>{
      this.respSaveProcess = res;
      
      this.modalService.showModal("Processo Cadastrado!"); 
      this.router.navigate(['process']);
    });
        
  }

  confirmImage()
  {    
    this.imagesProcess.push(this.croppedImage); 
    this.modalService.showModal("Foto Adicionada!");   
  }

  fileChangeEvent(event: any): void 
  {
      this.imageChangedEvent = event;
  }
  
  imageCropped(event: ImageCroppedEvent)
  {
      this.croppedImage = event.base64;            
  }
  
  imageLoaded(image: HTMLImageElement) {
      // show cropper
  }

  cropperReady()
  {
      // cropper ready
  }

  loadImageFailed() 
  {
      // show message
  }

  backToProcessList()
  {
    this.router.navigate(['process']);
  }
}
