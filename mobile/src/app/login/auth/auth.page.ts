import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, NavController } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.page.html',
  styleUrls: ['./auth.page.scss'],
})
export class AuthPage implements OnInit {

  f: FormGroup;
  private login: any;

  private hideFormLogin: boolean;
  private hideFormEmailforgotPassword: boolean;
  private hideFormCodeVerify: boolean;
  private hideFormUpdatePassword: boolean;

  private mensagem: string;
  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private alertCtrl: AlertController,
    private authService: AuthService
  ) { }

  ngOnInit()
  {
    this.f = this.formBuilder.group({
      email: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required, Validators.minLength(8)]],

      emailforgotPassword: [null, [Validators.email]],
      code: [null, [Validators.minLength(4)]],

    });

    this.hideFormEmailforgotPassword = true;
    this.hideFormCodeVerify = true;
    this.hideFormUpdatePassword = true;  
  }

  onSubmit()
  {
    this.authService.login(this.f.value).subscribe(
    res => 
    {
      
      this.login = res;
      localStorage.setItem('token', this.login.token);
      localStorage.setItem('id', btoa(this.login.user.iduser));
           
      this.router.navigate(['/home']);
    }, 
    async error => 
    {
        console.log(error);
        const alert = await this.alertCtrl.create({
          message: error.error.error,
          buttons: ['Fechar']
         });
         await alert.present();         
    });
  }

  forgotPassword()
  {
    this.hideFormLogin = true;
    this.hideFormEmailforgotPassword = false;
  }

  recoverPassword()
  {    
    this.authService.recoverPassword(this.f.value).subscribe(async res =>{
      
      this.mensagem = String(res);
      
      if (this.mensagem == "Email enviado com sucesso!")
      {
        this.showFormCode();  
      }

      const alert = await this.alertCtrl.create({
        message: this.mensagem,
        buttons: ['Fechar']
       });
      await alert.present();      
      
    });
  }

  showFormCode()
  {
    this.hideFormEmailforgotPassword = true;
    this.hideFormCodeVerify = false;
  }

  codeVerify()
  {
    this.authService.codeVerify(this.f.value).subscribe(async res =>{
      this.mensagem = String(res);
            
      if (this.mensagem == "codigo expirado, ou inexistente")
      {
        const alert = await this.alertCtrl.create({
          message: this.mensagem,
          buttons: ['Fechar']
         });
        await alert.present();
      }
      else
      {
        localStorage.setItem('idrecoverpassword', this.mensagem);        
        this.router.navigate(['/recover-password']);
      }
      
    });
  }
  
  backToLogin()
  {     
     this.hideFormEmailforgotPassword = true;
     this.hideFormCodeVerify = true;
     this.hideFormUpdatePassword = true;
     this.hideFormLogin = false;
  }

}
