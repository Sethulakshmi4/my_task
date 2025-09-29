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

// src/app/AdminService/log-service.ts
var LogService;
var init_log_service = __esm({
  "src/app/AdminService/log-service.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_environment();
    init_http();
    LogService = class LogService2 {
      http;
      apiUrl = environment.apiUrl;
      constructor(http) {
        this.http = http;
      }
      getTaskById(taskId) {
        return this.http.get(`${this.apiUrl}/task/GetTaskById/${taskId}`);
      }
      getLogsByTaskId(taskId) {
        return this.http.get(`${this.apiUrl}/log/GetLogsForTask/${taskId}`);
      }
      static ctorParameters = () => [
        { type: HttpClient }
      ];
    };
    LogService = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], LogService);
  }
});

export {
  LogService,
  init_log_service
};
//# sourceMappingURL=chunk-E3WV5IUA.js.map
