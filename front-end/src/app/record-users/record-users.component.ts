import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { RecordUsersService } from './record-users.service';
import { ModalService } from './../modal/modal.service';
import { ImageCroppedEvent } from 'ngx-image-cropper';

@Component({
  selector: 'app-record-users',
  templateUrl: './record-users.component.html',
  styleUrls: ['./record-users.component.scss']
})
export class RecordUsersComponent implements OnInit {

  f: FormGroup;
  public  user: any;
  public  resp: any;
  public  verifyEqualsPass: boolean;
  public  hideFormPersonalData: boolean;
  public  hideFormAddressData: boolean;
  public  hideFormImageData: boolean; 

  imageChangedEvent: any = '';
  croppedImage: any = '';

  constructor(
    private recordUsersService: RecordUsersService,
    private formBuilder: FormBuilder,
    private router: Router,
    private modalService: ModalService
    ) { }

  ngOnInit(): void
  {
    this.f = this.formBuilder.group({
      name: [null, [Validators.required, Validators.minLength(3)]],
      phone: [null, [Validators.required, Validators.minLength(10)]],
      
      email: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required, Validators.minLength(8)]],
      confirmPassword: [null, [Validators.required, Validators.minLength(8)]],

      zip_code: [null, [Validators.required, Validators.minLength(8)]],
      address: [null, [Validators.required, Validators.minLength(3)]],
      number_address: [null, [Validators.required]],
      complement: [null, [Validators.required, Validators.minLength(4)]],
      district: [null, [Validators.required, Validators.minLength(3)]],
      city: [null, [Validators.required, Validators.minLength(3)]],
      state: [null, [Validators.required, Validators.minLength(2)]],
          
    });
        
    this.verifyEqualsPass = false;
    this.hideFormAddressData = true;
    this.hideFormImageData = true;

    this.user = {};

  }

  saveRecordUser()
  { 
    this.user = this.f.value;
    this.user.image = this.croppedImage;       
    
    /*valida a imagem*/
    if (this.user.image != "")
    {
      this.recordUsersService.saveRecordUser(this.user).subscribe(res =>{
        
        this.resp = res;
        
         /*valida o email*/
        if (this.resp == "Email já cadastrado!")
        {
          this.modalService.showModal(this.resp);
        }
        else
        {
          this.modalService.showModal("Cadastro Realizado");
          this.router.navigate(['']);
        }
      }, 
      error => 
      {
          console.log(JSON.stringify(error));  
      });
    }
    else
    {
      this.modalService.showModal("Selecione uma imagem para cadastrar");     
    }
    
  }

  changeConfirmPassword(e: any)
  {
    const password = this.f.get('password').value;
    const confirmPassword = this.f.get('confirmPassword').value;
    
    if (password === confirmPassword) 
    {        
        this.verifyEqualsPass = true;
    } else 
    {
        this.verifyEqualsPass = false;
    }
  }

  showFormAddressData()
  {
    this.hideFormPersonalData = true;
    this.hideFormImageData = true;
    this.hideFormAddressData = false;
  }

  showFormPersonalData()
  {    
    this.hideFormAddressData = true;
    this.hideFormPersonalData = false;
  }

  showFormImageData()
  {
    this.hideFormAddressData = true;
    this.hideFormImageData = false;
  }

  getAddressByCep(value: any)
  {    
    if (value.length >= 8 &&  value.length <= 9)
    {
      this.recordUsersService.getAddressByCep(value).subscribe(res =>{
        
        let response = res;

        this.f.patchValue({
          address: response.logradouro,
          district: response.bairro,
          city: response.localidade,
          state: response.uf
        });
      
      }, error => {
        console.log(error);
        
      });
    }    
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
}
