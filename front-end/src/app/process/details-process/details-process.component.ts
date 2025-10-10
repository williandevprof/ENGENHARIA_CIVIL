import { ProcessService } from './../process.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-details-process',
  templateUrl: './details-process.component.html',
  styleUrls: ['./details-process.component.scss']
})
export class DetailsProcessComponent implements OnInit {

  public process: any;
  public idprocess: any;
  public images: any;
  
  constructor(
    private processService: ProcessService,
    private router: Router,
    private routeActivated: ActivatedRoute 
    ) { }

  ngOnInit(): void {

    this.routeActivated.params.subscribe(
      (params: any)=> {
        this.idprocess = params["id"];
      }
    );

    this.getProcessDetails();
    this.getImagesProcess();
  }

  getProcessDetails()
  {
    
    this.processService.getProcessDetails(this.idprocess).subscribe(res => {
      this.process = res;
      console.log(this.process);
      
    });
  }

  getImagesProcess()
  {
    this.processService.getImagesProcess(this.idprocess).subscribe(res => {
      this.images = res;
      console.log(this.images);      
    });
  }

  backToProcessList()
  {
    this.router.navigate(['process']);
  }

}
