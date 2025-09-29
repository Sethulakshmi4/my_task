import {
  environment,
  init_environment
} from "./chunk-3DAWHHBA.js";
import {
  HttpClient,
  init_http
} from "./chunk-YM32EHUT.js";
import {
  Injectable,
  __decorate,
  __esm,
  init_core,
  init_tslib_es6
} from "./chunk-YL74UTUW.js";

// src/app/AdminService/projectservice.ts
var Projectservice;
var init_projectservice = __esm({
  "src/app/AdminService/projectservice.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_environment();
    init_http();
    Projectservice = class Projectservice2 {
      http;
      apiUrl = environment.apiUrl;
      constructor(http) {
        this.http = http;
      }
      getProject(page, pageSize) {
        return this.http.get(`${this.apiUrl}/project/GetAllProjectstoView?page=${page}&pageSize=${pageSize}`);
      }
      addProject(project) {
        return this.http.post(`${this.apiUrl}/project/CreateProject`, project);
      }
      updateProject(project) {
        return this.http.put(`${this.apiUrl}/project/UpdateProject`, project);
      }
      deleteProject(projectId) {
        return this.http.delete(`${this.apiUrl}/project/DeleteProject/${projectId}`);
      }
      getProjectById(projectId) {
        return this.http.get(`${this.apiUrl}/project/GetProjectById/${projectId}`);
      }
      searchProjects(name, page, pageSize) {
        return this.http.get(`${this.apiUrl}/project/SearchProjects?name=${name}&page=${page}&pageSize=${pageSize}`);
      }
      getStatuses() {
        return this.http.get(`${this.apiUrl}/master/GetAllStatus`);
      }
      static ctorParameters = () => [
        { type: HttpClient }
      ];
    };
    Projectservice = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], Projectservice);
  }
});

export {
  Projectservice,
  init_projectservice
};
//# sourceMappingURL=chunk-BDLTGHWF.js.map
