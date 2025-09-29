import {
  environment,
  init_environment
} from "./chunk-ZE35P6AL.js";
import {
  HttpClient,
  init_http
} from "./chunk-52RF6D6U.js";
import {
  Injectable,
  __decorate,
  __esm,
  init_core,
  init_tslib_es6
} from "./chunk-PZGGOV44.js";

// src/app/AdminService/taskservice.ts
var Taskservice;
var init_taskservice = __esm({
  "src/app/AdminService/taskservice.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_environment();
    init_http();
    Taskservice = class Taskservice2 {
      http;
      apiUrl = environment.apiUrl;
      constructor(http) {
        this.http = http;
      }
      getTasks(page, pageSize) {
        return this.http.get(`${this.apiUrl}/task/GetAllTask?page=${page}&pageSize=${pageSize}`);
      }
      addTask(task) {
        return this.http.post(`${this.apiUrl}/task/CreateTask`, task);
      }
      updateTask(task) {
        return this.http.put(`${this.apiUrl}/task/UpdateTaskAdmin`, task);
      }
      deleteTask(taskId) {
        return this.http.delete(`${this.apiUrl}/task/DeleteTask/${taskId}`);
      }
      searchTasks(searchTerm, page, pageSize) {
        return this.http.get(`${this.apiUrl}/task/SearchTasks?term=${searchTerm}&page=${page}&pageSize=${pageSize}`);
      }
      getStatuses() {
        return this.http.get(`${this.apiUrl}/master/GetAllStatus`);
      }
      getPriorities() {
        return this.http.get(`${this.apiUrl}/master/GetAllPriority`);
      }
      getProjects() {
        return this.http.get(`${this.apiUrl}/project/GetProjectsForTasks`);
      }
      getUsers() {
        return this.http.get(`${this.apiUrl}/admin/GetApprovedUsers`);
      }
      static ctorParameters = () => [
        { type: HttpClient }
      ];
    };
    Taskservice = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], Taskservice);
  }
});

export {
  Taskservice,
  init_taskservice
};
//# sourceMappingURL=chunk-B5USR46Y.js.map
