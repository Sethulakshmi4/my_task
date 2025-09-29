import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getMyTasks(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/user/GetUserTasks`);
  }

  getTaskById(taskId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/user/GetTaskById/${taskId}`);
  }

  updateTaskStatusUser(taskId: number, dto: any) {
    return this.http.put<any>(`${this.apiUrl}/user/UpdateUserTaskStatus/${taskId}`, dto);
  }

  getLogsByTaskId(taskId: number) {
    return this.http.get<any[]>(`${this.apiUrl}/log/GetLogsForTask/${taskId}`);
  }

  addTimeLog(dto: any) {
    return this.http.post(`${this.apiUrl}/log/AddTimeLog`, dto);
  }
  getStatuses(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/master/GetAllStatus`);
  }
}
