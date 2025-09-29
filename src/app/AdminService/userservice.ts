import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Userservice {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getActiveUserList(page:number,pageSize:number): Observable<any> {
    return this.http.get<any>(`${ this.apiUrl }/adminuser/GetAllUsers?page=${page}&pageSize=${pageSize}`);
  }

  getDeletedUserList(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/adminuser/GetDeletedUsers`);
  }
  
  deleteUser(userId: string): Observable<any> {
    return this.http.delete<any>(`${ this.apiUrl }/adminuser/DeleteUser/${ userId }`);
  }

  getTotalHours(userId: number, startDate: string, endDate: string) {
    return this.http.get<{ userId: number, totalHours: number }>(`
      ${this.apiUrl}/adminuser/TotalHours`,
      {
        params: {
          userId: userId.toString(),
          startDate: startDate,
          endDate: endDate
        }
      }
    );
  }
}
