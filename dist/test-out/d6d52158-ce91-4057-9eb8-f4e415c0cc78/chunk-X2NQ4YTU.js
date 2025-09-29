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
//# sourceMappingURL=chunk-X2NQ4YTU.js.map
