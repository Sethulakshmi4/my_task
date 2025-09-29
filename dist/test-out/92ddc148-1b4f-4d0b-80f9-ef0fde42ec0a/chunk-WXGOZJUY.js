import {
  Injectable,
  __decorate,
  init_core,
  init_tslib_es6
} from "./chunk-YL74UTUW.js";

// src/app/AuthService/guardservice.ts
init_tslib_es6();
init_core();
var Guardservice = class Guardservice2 {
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

export {
  Guardservice
};
//# sourceMappingURL=chunk-WXGOZJUY.js.map
