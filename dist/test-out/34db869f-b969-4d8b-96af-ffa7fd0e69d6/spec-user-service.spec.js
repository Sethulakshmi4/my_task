import {
  UserService,
  init_user_service
} from "./chunk-JV67H5IN.js";
import "./chunk-ZE35P6AL.js";
import {
  init_http,
  provideHttpClient
} from "./chunk-52RF6D6U.js";
import "./chunk-7N5HAUNL.js";
import {
  TestBed,
  init_core,
  init_testing,
  provideZonelessChangeDetection
} from "./chunk-PZGGOV44.js";

// src/app/user/UserService/user-service.spec.ts
init_http();
init_core();
init_testing();
init_user_service();
describe("UserService", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient()
      ]
    });
    service = TestBed.inject(UserService);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-user-service.spec.js.map
