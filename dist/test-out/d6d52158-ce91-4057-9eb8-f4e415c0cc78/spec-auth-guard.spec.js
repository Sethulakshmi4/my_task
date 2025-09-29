import {
  Guardservice,
  init_guardservice
} from "./chunk-4AQWN5TU.js";
import {
  Router,
  init_router
} from "./chunk-OM7ZHWLR.js";
import "./chunk-7SBOJUFL.js";
import "./chunk-XRNCO6MW.js";
import "./chunk-UAKMAGKD.js";
import "./chunk-OFB6GU4N.js";
import {
  TestBed,
  init_core,
  init_testing,
  inject
} from "./chunk-BAFJVKQU.js";

// src/app/auth-guard.spec.ts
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
    TestBed.configureTestingModule({});
  });
  it("should be created", () => {
    expect(executeGuard).toBeTruthy();
  });
});
//# sourceMappingURL=spec-auth-guard.spec.js.map
