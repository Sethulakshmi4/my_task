import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Authservice {
    
  private apiUrl = environment.apiUrl;

 constructor(private http : HttpClient){
 }

 register(regdata: any) {
    return this.http.post<any>(`${this.apiUrl}/Auth/Register`, regdata);
  }

  login(credentials :any){
    return this.http.post<any>(`${this.apiUrl}/Auth/Login`,credentials);
  }

}
