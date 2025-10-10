import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';

import { TypeaheadMatch } from 'ngx-bootstrap/typeahead/typeahead-match.class';

import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { defineLocale } from 'ngx-bootstrap/chronos';
import { ptBrLocale } from 'ngx-bootstrap/locale';
defineLocale('pt-br', ptBrLocale); 


import { Camera, CameraOptions } from '@ionic-native/Camera/ngx';
import { Crop } from '@ionic-native/crop/ngx';
import { File } from '@ionic-native/file/ngx';
import { ActionSheetController, AlertController } from '@ionic/angular';

import { ProcessService } from './../process.service';
import { UserAuthService } from '../../shared/user-auth.service';

@Component({
  selector: 'app-form-process',
  templateUrl: './form-process.page.html',
  styleUrls: ['./form-process.page.scss'],
})
export class FormProcessPage implements OnInit {

  croppedImagepath = "";
  isLoading = false;
  private base64Image : string;
  private imagemCrop: string;
  private blob: any;
  private foto: any;
  
  private iduser = atob(localStorage.getItem('id'));
  private user: any;

  private processType: any;
  f: FormGroup;
  imageChangedEvent: any = '';
  private croppedImage: any = '';
  private process: any;
  private respSaveProcess: any;
  private userAuth: any;
  private imagesProcess: String[] = [];

  imagePickerOptions = {
    maximumImagesCount: 1,
    quality: 50
  };

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private processService: ProcessService,
    private userAuthService: UserAuthService,
       
    private camera: Camera,
    private crop: Crop,
    public actionSheetController: ActionSheetController,
    private file: File,

    private localeService: BsLocaleService,
    private alertCtrl: AlertController,
  ) { }

  ngOnInit() 
  {
    this.f = this.formBuilder.group({
      idprocess_type: [null, [Validators.required]],
      process_summary: [null, [Validators.required]],
            
    });
    
    this.process = {};
    this.getProcessType();
    this.user = {};
    this.getUsertAuth();
  }

  getUsertAuth()
  {
    this.userAuthService.getUsertAuth(this.iduser).subscribe(res =>{
      this.user = res;
      this.user = this.user[0];
    });
  }    

  getProcessType()
  {
    this.processService.getProcessType().subscribe(res => {
      this.processType = res;      
    });
  }

  confirmImage()
  {    
    this.imagesProcess.push(this.base64Image);     
    this.alert("Foto Adicionada!"); 
  }

  saveProcess()
  {
    this.process = this.f.value; // recebe os dados do form
    this.process.base64image = this.imagesProcess; // recebe o array de images
    this.process.iduser = this.iduser; // recebe o id do usuário logado

    this.processService.saveProcess(this.process).subscribe(res =>{
      this.respSaveProcess = res;
      
      this.alert("Processo Cadastrado!"); 
      this.router.navigate(['process']);
    });
        
  }

  async alert(message: any)
  {
    const alert = await this.alertCtrl.create({
      message: message,
      buttons: ['Fechar']
    });
    await alert.present(); 
  }
  
  /* métodos da camera do celular*/
  pickImage(sourceType) {
    const options: CameraOptions = {
      quality: 100,
      sourceType: sourceType,
      destinationType: this.camera.DestinationType.FILE_URI,
      encodingType: this.camera.EncodingType.JPEG,
      mediaType: this.camera.MediaType.PICTURE
    }
    this.camera.getPicture(options).then((imageData) => {
      // imageData is either a base64 encoded string or a file URI
      // If it's base64 (DATA_URL):
      let base64Image = 'data:image/jpeg;base64,' + imageData;
      this.cropImage(imageData)
    }, (err) => {
      // Handle error
    });
  }

  async selectImage() {
    const actionSheet = await this.actionSheetController.create({
      //header: "Select Image source",
      buttons: [/*{
        text: 'Load from Library',
        handler: () => {
          this.pickImage(this.camera.PictureSourceType.PHOTOLIBRARY);
        }
      },*/
      {
        text: 'Use a Camera',
        handler: () => {
          this.pickImage(this.camera.PictureSourceType.CAMERA);
        }
      },
      {
        text: 'Cancelar',
        role: 'cancel'
      }
      ]
    });
    await actionSheet.present();
  }

  cropImage(fileUrl: any) {
    this.crop.crop(fileUrl, { quality: 50 })
      .then(
        newPath => {
          this.showCroppedImage(newPath.split('?')[0])
        },
        error => {
          alert('Error cropping image' + error.error);
        }
      );
  }

  showCroppedImage(ImagePath) {
    this.isLoading = true;
    var copyPath = ImagePath;
    var splitPath = copyPath.split('/');
    var imageName = splitPath[splitPath.length - 1];
    var filePath = ImagePath.split(imageName)[0];
   
    this.file.readAsDataURL(filePath, imageName).then(base64 => {
      this.croppedImagepath = base64;
      this.isLoading = false;
            
      this.imagemCrop = imageName;
      this.base64Image = base64;
      /* Depois de cortada e mostrado no app  
      chama o método para alterar a foto no servidor*/
      //this.updateFoto();
    
    }, error => {
      alert('Error in showing image' + error);
      this.isLoading = false;
    });
  }

}
