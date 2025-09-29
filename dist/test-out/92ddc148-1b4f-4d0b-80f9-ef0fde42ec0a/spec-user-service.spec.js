import {
  UserService,
  init_user_service
} from "./chunk-2OXQI6LU.js";
import "./chunk-3DAWHHBA.js";
import "./chunk-YM32EHUT.js";
import "./chunk-W3TNBOFL.js";
import {
  TestBed,
  init_testing
} from "./chunk-YL74UTUW.js";

// src/app/user/UserService/user-service.spec.ts
init_testing();
init_user_service();
describe("UserService", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserService);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-user-service.spec.js.map
