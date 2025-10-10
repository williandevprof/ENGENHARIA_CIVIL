import { ProcessService } from './../process.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonSlides } from '@ionic/angular';

import { UserAuthService } from '../../shared/user-auth.service';

@Component({
  selector: 'app-details-process',
  templateUrl: './details-process.page.html',
  styleUrls: ['./details-process.page.scss'],
})
export class DetailsProcessPage implements OnInit {

  
  sliderOne: any;
  sliderTwo: any;
  sliderThree: any;


  //Configuration for each Slider
  slideOptsOne = {
    initialSlide: 0,
    slidesPerView: 1,
    autoplay: true
  };
  slideOptsTwo = {
    initialSlide: 1,
    slidesPerView: 2,
    loop: true,
    centeredSlides: true,
    spaceBetween: 20
  };
  slideOptsThree = {
    initialSlide: 0,
    slidesPerView: 3
  };

  private process: any;
  private idprocess: any;
  private images: any;
  private iduser = atob(localStorage.getItem('id'));
  private user: any;
  
  constructor(
    private processService: ProcessService,
    private userAuthService: UserAuthService,
    private router: Router,
    private routeActivated: ActivatedRoute
     
    ) 
    { 
      //Item object for Nature
      this.sliderOne =
      {
        isBeginningSlide: true,
        isEndSlide: false,
        slidesItems: [
          {
            id: 995
          },
          {
            id: 925
          },
          {
            id: 940
          },
          {
            id: 943
          },
          {
            id: 944
          }
        ]
      };
      
      //Item object for Food
    this.sliderTwo =
    {
      isBeginningSlide: true,
      isEndSlide: false,
      slidesItems: [
        {
          id: 324
        },
        {
          id: 321
        },
        {
          id: 435
        },
        {
          id: 524
        },
        {
          id: 235
        }
      ]
    };
    //Item object for Fashion
    this.sliderThree =
    {
      isBeginningSlide: true,
      isEndSlide: false,
      slidesItems: [
        {
          id: 643
        },
        {
          id: 532
        },
        {
          id: 232
        },
        {
          id: 874
        },
        {
          id: 193
        }
      ]
    };
  }

  ngOnInit(): void {

    this.routeActivated.params.subscribe(
      (params: any)=> {
        this.idprocess = params["id"];
      }
    );

    this.getProcessDetails();
    this.getImagesProcess();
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

  /* código dos slides */
  //Move to Next slide
  slideNext(object, slideView) {
    slideView.slideNext(500).then(() => {
      this.checkIfNavDisabled(object, slideView);
    });
  }

  //Move to previous slide
  slidePrev(object, slideView) {
    slideView.slidePrev(500).then(() => {
      this.checkIfNavDisabled(object, slideView);
    });;
  }

  //Method called when slide is changed by drag or navigation
  SlideDidChange(object, slideView) {
    this.checkIfNavDisabled(object, slideView);
  }

  //Call methods to check if slide is first or last to enable disbale navigation  
  checkIfNavDisabled(object, slideView) {
    this.checkisBeginning(object, slideView);
    this.checkisEnd(object, slideView);
  }

  checkisBeginning(object, slideView) {
    slideView.isBeginning().then((istrue) => {
      object.isBeginningSlide = istrue;
    });
  }
  checkisEnd(object, slideView) {
    slideView.isEnd().then((istrue) => {
      object.isEndSlide = istrue;
    });
  }

}
