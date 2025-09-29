import {
  Router,
  init_router
} from "./chunk-A52VN23N.js";
import "./chunk-G2P5N4JV.js";
import "./chunk-DRPYC4LM.js";
import "./chunk-PDHVYBAH.js";
import {
  Guardservice,
  init_guardservice
} from "./chunk-6TGD7IQX.js";
import "./chunk-52RF6D6U.js";
import "./chunk-7N5HAUNL.js";
import {
  TestBed,
  init_core,
  init_testing,
  inject,
  provideZonelessChangeDetection
} from "./chunk-PZGGOV44.js";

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
