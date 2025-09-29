import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Taskservice {
   private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getTasks(page: number, pageSize: number): Observable<any[]> {
     return this.http.get<any[]>(`${this.apiUrl}/task/GetAllTask?page=${page}&pageSize=${pageSize}`);
  }

  addTask(task: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/task/CreateTask`, task);
  }

  updateTask(task: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/task/UpdateTaskAdmin`, task);
  }

  deleteTask(taskId: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/task/DeleteTask/${taskId}`);
  }

  searchTasks(searchTerm: string,page:number,pageSize:number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/task/SearchTasks?term=${searchTerm}&page=${page}&pageSize=${pageSize}`);
  }

  getStatuses(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/master/GetAllStatus`);
  }

 
  getPriorities(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/master/GetAllPriority`);
  }

  getProjects(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/project/GetProjectsForTasks`);
  }


  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admin/GetApprovedUsers`);
  }
}
