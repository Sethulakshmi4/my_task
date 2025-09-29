import {
  environment,
  init_environment
} from "./chunk-5RGBHEXW.js";
import {
  HttpClient,
  init_http
} from "./chunk-UAKMAGKD.js";
import {
  Injectable,
  __decorate,
  __esm,
  init_core,
  init_tslib_es6
} from "./chunk-BAFJVKQU.js";

// src/app/user/UserService/user-service.ts
var UserService;
var init_user_service = __esm({
  "src/app/user/UserService/user-service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_environment();
    init_http();
    UserService = class UserService2 {
      http;
      apiUrl = environment.apiUrl;
      constructor(http) {
        this.http = http;
      }
      getMyTasks() {
        return this.http.get(`${this.apiUrl}/user/GetUserTasks`);
      }
      getTaskById(taskId) {
        return this.http.get(`${this.apiUrl}/user/GetTaskById/${taskId}`);
      }
      updateTaskStatusUser(taskId, dto) {
        return this.http.put(`${this.apiUrl}/user/UpdateUserTaskStatus/${taskId}`, dto);
      }
      getLogsByTaskId(taskId) {
        return this.http.get(`${this.apiUrl}/log/GetLogsForTask/${taskId}`);
      }
      addTimeLog(dto) {
        return this.http.post(`${this.apiUrl}/log/AddTimeLog`, dto);
      }
      static ctorParameters = () => [
        { type: HttpClient }
      ];
    };
    UserService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], UserService);
  }
});

export {
  UserService,
  init_user_service
};
//# sourceMappingURL=chunk-W37SV33I.js.map
