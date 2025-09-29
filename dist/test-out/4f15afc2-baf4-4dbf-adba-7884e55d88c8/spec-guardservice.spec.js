import {
  Injectable,
  TestBed,
  provideZonelessChangeDetection
} from "./chunk-F7XMVITG.js";

// node_modules/tslib/tslib.es6.mjs
function __decorate(decorators, target, key, desc) {
  var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
  else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
  return c > 3 && r && Object.defineProperty(target, key, r), r;
}

// src/app/AuthService/guardservice.ts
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

// src/app/AuthService/guardservice.spec.ts
describe("Guardservice", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection()
      ]
    });
    service = TestBed.inject(Guardservice);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-guardservice.spec.js.map
