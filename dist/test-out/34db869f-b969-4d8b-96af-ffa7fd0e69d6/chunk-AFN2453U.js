import {
  environment,
  init_environment
} from "./chunk-6NWWJMUT.js";
import {
  HttpClient,
  init_http
} from "./chunk-HJNUKJKD.js";
import {
  Injectable,
  __decorate,
  __esm,
  init_core,
  init_tslib_es6
} from "./chunk-JGIIFQ4A.js";

// src/app/AuthService/authservice.ts
var Authservice;
var init_authservice = __esm({
  "src/app/AuthService/authservice.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_environment();
    init_http();
    Authservice = class Authservice2 {
      http;
      apiUrl = environment.apiUrl;
      constructor(http) {
        this.http = http;
      }
      register(regdata) {
        return this.http.post(`${this.apiUrl}/Auth/Register`, regdata);
      }
      login(credentials) {
        return this.http.post(`${this.apiUrl}/Auth/Login`, credentials);
      }
      static ctorParameters = () => [
        { type: HttpClient }
      ];
    };
    Authservice = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], Authservice);
  }
});

export {
  Authservice,
  init_authservice
};
//# sourceMappingURL=chunk-AFN2453U.js.map
