import {
  Injectable,
  __decorate,
  __esm,
  init_core,
  init_tslib_es6
} from "./chunk-YL74UTUW.js";

// src/app/AuthService/guardservice.ts
var Guardservice;
var init_guardservice = __esm({
  "src/app/AuthService/guardservice.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    Guardservice = class Guardservice2 {
      getToken() {
        return localStorage.getItem("token");
      }
      isTokenValid() {
        const token = this.getToken();
        if (!token)
          return false;
        const payload = JSON.parse(atob(token.split(".")[1]));
        return Math.floor(Date.now() / 1e3) < payload.exp;
      }
      getRole() {
        const token = this.getToken();
        if (!token)
          return null;
        const payload = JSON.parse(atob(token.split(".")[1]));
        return payload.role || null;
      }
    };
    Guardservice = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], Guardservice);
  }
});

export {
  Guardservice,
  init_guardservice
};
//# sourceMappingURL=chunk-CLR3ENOI.js.map
