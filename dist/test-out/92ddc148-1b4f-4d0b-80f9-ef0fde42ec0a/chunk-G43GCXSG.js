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

// src/app/AdminService/userservice.ts
var Userservice;
var init_userservice = __esm({
  "src/app/AdminService/userservice.ts"() {
    "use strict";
    init_tslib_es6();
    init_core();
    init_environment();
    init_http();
    Userservice = class Userservice2 {
      http;
      apiUrl = environment.apiUrl;
      constructor(http) {
        this.http = http;
      }
      getActiveUserList(page, pageSize) {
        return this.http.get(`${this.apiUrl}/adminuser/GetAllUsers?page=${page}&pageSize=${pageSize}`);
      }
      getDeletedUserList() {
        return this.http.get(`${this.apiUrl}/adminuser/GetDeletedUsers`);
      }
      deleteUser(userId) {
        return this.http.delete(`${this.apiUrl}/adminuser/DeleteUser/${userId}`);
      }
      getTotalHours(userId, startDate, endDate) {
        return this.http.get(`
      ${this.apiUrl}/adminuser/TotalHours`, {
          params: {
            userId: userId.toString(),
            startDate,
            endDate
          }
        });
      }
      static ctorParameters = () => [
        { type: HttpClient }
      ];
    };
    Userservice = __decorate([
      Injectable({
        providedIn: "root"
      })
    ], Userservice);
  }
});

export {
  Userservice,
  init_userservice
};
//# sourceMappingURL=chunk-G43GCXSG.js.map
