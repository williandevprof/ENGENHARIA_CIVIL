import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from './../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RecordUsersService {

  private header: any = {headers: 
    new HttpHeaders({'Accept': 'application/json',
     'Content-Type': 'application/json'    
  })}

  constructor(private http: HttpClient) { }

  saveRecordUser(data: any)
  {
    return this.http.post(`${environment.apiUrl}/saveRecordUser`, data, this.header);
  }

  getAddressByCep(cep: string)
  {
    const apiCep = `https://viacep.com.br/ws/${cep}/json/`;
    return this.http.get<any>(apiCep, { headers: new HttpHeaders() });
  }
}
