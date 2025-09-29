import {
  environment,
  init_environment
} from "./chunk-SM3VFBQT.js";
import {
  HttpClient,
  init_http
} from "./chunk-UFGD36PA.js";
import {
  Injectable,
  __decorate,
  __esm,
  init_core,
  init_tslib_es6
} from "./chunk-LIUSSSMZ.js";

// src/app/AdminService/requestservice.ts
var Requestservice;
var init_requestservice = __esm({
  "src/app/AdminService/requestservice.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_environment();
    init_http();
    Requestservice = class Requestservice2 {
      http;
      apiUrl = environment.apiUrl;
      constructor(http) {
        this.http = http;
      }
      getPendingUsers() {
        return this.http.get(`${this.apiUrl}/admin/GetPendingUsers`);
      }
      approveUser(userId, remarks) {
        return this.http.post(`${this.apiUrl}/admin/ApproveUser`, { userId, remarks });
      }
      rejectUser(userId, remarks) {
        return this.http.post(`${this.apiUrl}/admin/RejectUser`, { userId, remarks });
      }
      static ctorParameters = () => [
        { type: HttpClient }
      ];
    };
    Requestservice = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], Requestservice);
  }
});

export {
  Requestservice,
  init_requestservice
};
//# sourceMappingURL=chunk-4DYNE2GD.js.map
