import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Projectservice {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }


  getProject(page: number, pageSize: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/project/GetAllProjectstoView?page=${page}&pageSize=${pageSize}`);
  }

  addProject(project: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/project/CreateProject`, project);
  }


  updateProject(project: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/project/UpdateProject`, project);
  }

  deleteProject(projectId: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/project/DeleteProject/${projectId}`);
  }

  getProjectById(projectId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/project/GetProjectById/${projectId}`);
  }


  searchProjects(name: string, page: number, pageSize: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/project/SearchProjects?name=${name}&page=${page}&pageSize=${pageSize}`);
  }
  

  getStatuses(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/master/GetAllStatus`);
  }


}
