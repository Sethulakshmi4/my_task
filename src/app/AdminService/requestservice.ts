import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Requestservice {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getPendingUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admin/GetPendingUsers`);
    
  }

  approveUser(userId: string, remarks: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/admin/ApproveUser`, { userId, remarks });
  }

  rejectUser(userId: string, remarks: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/admin/RejectUser`, { userId, remarks });
  }
}
