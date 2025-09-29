import {
  Guardservice,
  init_guardservice
} from "./chunk-4PS7A7OH.js";
import {
  Router,
  init_router
} from "./chunk-BV7CKQ37.js";
import "./chunk-FRUZ4FK4.js";
import "./chunk-RCSXXZBW.js";
import "./chunk-R3G6V4HV.js";
import "./chunk-UFGD36PA.js";
import "./chunk-C4EGJ7L3.js";
import {
  TestBed,
  init_core,
  init_testing,
  inject,
  provideZonelessChangeDetection
} from "./chunk-LIUSSSMZ.js";

// src/app/auth-guard.spec.ts
init_core();
init_testing();

// src/app/auth-guard.ts
init_router();
init_guardservice();
init_core();
var authGuard = (route, state) => {
  const guardService = inject(Guardservice);
  const router = inject(Router);
  const token = guardService.getToken();
  const role = guardService.getRole();
  if (!token) {
    router.navigate(["/login"]);
    return false;
  }
  if (!guardService.isTokenValid()) {
    localStorage.clear();
    router.navigate(["/login"]);
    return false;
  }
  const expectedRole = route.data["role"];
  if (expectedRole && role !== expectedRole) {
    router.navigate(["/unauthorized"]);
    localStorage.clear();
    return false;
  }
  return true;
};

// src/app/auth-guard.spec.ts
describe("authGuard", () => {
  const executeGuard = (...guardParameters) => TestBed.runInInjectionContext(() => authGuard(...guardParameters));
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection()
      ]
    });
  });
  it("should be created", () => {
    expect(executeGuard).toBeTruthy();
  });
});
//# sourceMappingURL=spec-auth-guard.spec.js.map
