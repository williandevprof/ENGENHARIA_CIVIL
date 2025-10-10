import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertController, NavController } from '@ionic/angular';
import { AuthService } from './../auth/auth.service';


@Component({
  selector: 'app-recover-password',
  templateUrl: './recover-password.page.html',
  styleUrls: ['./recover-password.page.scss'],
})
export class RecoverPasswordPage implements OnInit {

  f: FormGroup;
  private mensagem: string;
  private resp: any;
  private verifyEqualsPass: boolean;
  
  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private alertCtrl: AlertController
  )  {  }

  ngOnInit(): void 
  {
    this.f = this.formBuilder.group({
      iduser:  [null],
      newPassword: [null, [Validators.required, Validators.minLength(8)]],
      confirmPassword: [null, [Validators.required, Validators.minLength(8)]],
    });

    this.verifyEqualsPass = false;

  }

  changeConfirmPassword()
  {
    const newPassword = this.f.get('newPassword').value;
    const confirmPassword = this.f.get('confirmPassword').value;
    
    if (newPassword === confirmPassword) 
    {        
        this.verifyEqualsPass = true;
    } else 
    {
        this.verifyEqualsPass = false;
    }
  }
  
  updatePassword()
  {        
   
    this.authService.updatePassword(this.f.value).subscribe(async res =>{
            
      this.mensagem = "Senha alterada!";
      const alert = await this.alertCtrl.create({
        message: this.mensagem,
        buttons: ['Fechar']
       });
       await alert.present(); 
      this.router.navigate(['']);
            
    });
  }

}
