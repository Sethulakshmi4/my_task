import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LogService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }


  getTaskById(taskId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/task/GetTaskById/${taskId}`);
  }

  getLogsByTaskId(taskId: number) {
    return this.http.get<any[]>(`${this.apiUrl}/log/GetLogsForTask/${taskId}`);
  }
}
