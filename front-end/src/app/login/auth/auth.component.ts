import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from './auth.service';
import { ModalService } from './../../modal/modal.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {

  f: FormGroup;
  public login: any;

  public hideFormLogin: boolean;
  public hideFormEmailforgotPassword: boolean;
  public hideFormCodeVerify: boolean;
  public hideFormUpdatePassword: boolean;

  public mensagem: string;
  
  
  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private modalService: ModalService
  ) { }

  ngOnInit(): void 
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
           
      this.router.navigate(['/dashboard']);
    }, 
    error => 
    {
        console.log(error);
        this.modalService.showModal(error.error.error);        
    });
  }

  forgotPassword()
  {
    this.hideFormLogin = true;
    this.hideFormEmailforgotPassword = false;
  }

  recoverPassword()
  {
    
    this.authService.recoverPassword(this.f.value).subscribe(res =>{
      
      this.mensagem = String(res);
      
      if (this.mensagem == "Email enviado com sucesso!")
      {
        this.showFormCode();
        this.modalService.showModal(this.mensagem);
        
      }
      else
      {
        this.modalService.showModal(this.mensagem);
      }
      
    });

  }

  showFormCode()
  {
    this.hideFormEmailforgotPassword = true;
    this.hideFormCodeVerify = false;
  }
  
  codeVerify()
  {
    this.authService.codeVerify(this.f.value).subscribe(res =>{
      this.mensagem = String(res);
            
      if (this.mensagem == "codigo expirado, ou inexistente")
      {
        this.modalService.showModal(this.mensagem);
      }
      else
      {
        localStorage.setItem('idrecoverpassword', this.mensagem);        
        this.router.navigate(['/recover-password']);
      }
      
    });
  }

  openFormRecordUsers()
  {
    this.router.navigate(['/record-users']);
  }

  backToLogin()
  {     
     this.hideFormEmailforgotPassword = true;
     this.hideFormCodeVerify = true;
     this.hideFormUpdatePassword = true;
     this.hideFormLogin = false;
  }

}
