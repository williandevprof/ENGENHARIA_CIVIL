import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from './../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProcessService {

  private header: any = {headers: 
    new HttpHeaders({'Accept': 'application/json',
     'Content-Type': 'application/json'    
  })}

  constructor(private http: HttpClient) { }

  getProcessStatus()
  {
    return this.http.get(`${environment.apiUrl}/getProcessStatus`, this.header);
  }

  getProcessType()
  {
    return this.http.get(`${environment.apiUrl}/getProcessType`, this.header);
  }
  
  getProcess(user: any)
  {
    return this.http.post(`${environment.apiUrl}/getProcess`, user, this.header);
  }

  saveProcess(process: any)
  {
    return this.http.post(`${environment.apiUrl}/saveProcess`, process, this.header);
  }

  updateProcessStatus(processModal: any)
  {
    return this.http.post(`${environment.apiUrl}/updateProcessStatus`, processModal, this.header);
  }

  getProcessDetails(idprocess: any)
  {
    return this.http.post(`${environment.apiUrl}/getProcessDetails`, idprocess, this.header);
  }

  getImagesProcess(idprocess: any)
  {
    return this.http.post(`${environment.apiUrl}/getImagesProcess`, idprocess, this.header);
  }

}
