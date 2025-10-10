import { NavController } from '@ionic/angular';
import { HomeService } from './home.service';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

import {Platform} from '@ionic/angular';
import { UserAuthService } from '../shared/user-auth.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  private iduser = atob(localStorage.getItem('id'));
  private user: any;
  private subscribe: any;
   
  constructor(
      private homeService: HomeService, 
      private router: Router,
      public platform: Platform,
      private userAuthService: UserAuthService
    )
    { 
      
      this.subscribe = this.platform.backButton.subscribeWithPriority(666666, () =>{
        if (this.constructor.name == "HomePage") 
        {
          if (window.confirm("Deseja Realmente Sair do Aplicativo?"))
          {
            navigator["app"].exitApp();
          }
        }
      })
     
    }
    
  ngOnInit() 
  {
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

  sair()
  {
    this.router.navigateByUrl("/login");
  }
}
