import {
  TestBed,
  init_core,
  init_testing,
  provideZonelessChangeDetection
} from "./chunk-LIUSSSMZ.js";

// src/app/auth-interceptor.spec.ts
init_testing();

// src/app/auth-interceptor.ts
var authInterceptor = (req, next) => {
  const token = localStorage.getItem("token");
  if (token) {
    const clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(clonedReq);
  }
  return next(req);
};

// src/app/auth-interceptor.spec.ts
init_core();
describe("authInterceptor", () => {
  const interceptor = (req, next) => TestBed.runInInjectionContext(() => authInterceptor(req, next));
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection()
      ]
    });
  });
  it("should be created", () => {
    expect(interceptor).toBeTruthy();
  });
});
//# sourceMappingURL=spec-auth-interceptor.spec.js.map
