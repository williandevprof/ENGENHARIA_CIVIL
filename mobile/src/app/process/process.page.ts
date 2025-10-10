import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';
import { UserAuthService } from '../shared/user-auth.service';
import { ProcessService } from './process.service';

@Component({
  selector: 'app-process',
  templateUrl: './process.page.html',
  styleUrls: ['./process.page.scss'],
})
export class ProcessPage implements OnInit {

  private iduser = atob(localStorage.getItem('id'));
  private processType: any;
  private listProcess: any;
  private listProcessStatus: any;
  private processStatus: any;
  private processModal: any;
  private user: any;

  constructor(
    private router: Router,
    private userAuthService: UserAuthService,
    private processService: ProcessService
  ) { }

  ngOnInit() 
  {
    this.user = {};
    this.getProcessType();  
    this.getUsertAuth();
  }

  getUsertAuth()
  {
    this.userAuthService.getUsertAuth(this.iduser).subscribe(res =>{
      this.user = res;
      this.user = this.user[0];
      
      this.getProcess(this.user); 
      
      if (this.user.idtype_users  == 1)
      {
        this.getProcessStatus();
      }  

    });    
  }
  
  getProcessStatus()
  {
    this.processService.getProcessStatus().subscribe(res => {
        this.listProcessStatus = res;
    })
  }

  updateProcessStatus()
  {    
    this.processModal.idNewStatus = this.processStatus;
    
    this.processService.updateProcessStatus(this.processModal).subscribe(res => {
      this.getProcess(this.user); 
      //this.modalService.hide();
    });
  }
 
  getProcessType()
  {
    this.processService.getProcessType().subscribe(res => {
      this.processType = res;      
    });
  }

  getProcess(user: any)
  {
    this.processService.getProcess(user).subscribe(res => {
      this.listProcess = res;    
         
    });
  }

  newProcess()
  {
    this.router.navigate(['process/form-process']);
  }

  showDetailsProcess(id: any)
  {
    this.router.navigate(['process/details-process', id]);
  }

}
