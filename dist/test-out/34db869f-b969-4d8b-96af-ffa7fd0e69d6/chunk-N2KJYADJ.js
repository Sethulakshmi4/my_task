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

// src/app/AdminService/dashboardservice.ts
var Dashboardservice;
var init_dashboardservice = __esm({
  "src/app/AdminService/dashboardservice.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_environment();
    init_http();
    Dashboardservice = class Dashboardservice2 {
      http;
      apiUrl = environment.apiUrl;
      constructor(http) {
        this.http = http;
      }
      getDashboardStats() {
        return this.http.get(`${this.apiUrl}/master/DashboardStats`);
      }
      static ctorParameters = () => [
        { type: HttpClient }
      ];
    };
    Dashboardservice = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], Dashboardservice);
  }
});

export {
  Dashboardservice,
  init_dashboardservice
};
//# sourceMappingURL=chunk-N2KJYADJ.js.map
