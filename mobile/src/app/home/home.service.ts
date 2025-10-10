import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HomeService {

  private options: any = {headers: new HttpHeaders({'Content-Type': 'application/json; charset=UTF-8'})}

  // "http://127.0.0.1:8000/api/"
  // "https://apilaravel.wtsoft.com.br/api/"
  apiUrl = "https://apilaravel.wtsoft.com.br/api/";

  constructor(private http: HttpClient) { }

  
}
