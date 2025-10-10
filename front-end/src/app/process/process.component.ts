import { Component, OnInit, TemplateRef } from '@angular/core';
import { Router } from '@angular/router';
import { UserAuthService } from '../shared/user-auth.service';
import { ProcessService } from './process.service';

import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-process',
  templateUrl: './process.component.html',
  styleUrls: ['./process.component.scss']
})
export class ProcessComponent implements OnInit {

  public iduser = atob(localStorage.getItem('id'));
  public processType: any;
  public listProcess: any;
  public listProcessStatus: any;
  public processStatus: any;
  public processModal: any;
  public user: any;

  modalRef: BsModalRef;

  constructor(
    private router: Router,
    private processService: ProcessService,
    private userAuthService: UserAuthService,
    private modalService: BsModalService
    ) { }

  ngOnInit(): void {
               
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
      this.modalService.hide();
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

  openModal(template: TemplateRef<any>, process: any) {
    this.modalRef = this.modalService.show(template);
    this.processModal = process;
  }

}
