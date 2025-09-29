import {
  UserService,
  init_user_service
} from "./chunk-W37SV33I.js";
import "./chunk-5RGBHEXW.js";
import "./chunk-UAKMAGKD.js";
import "./chunk-OFB6GU4N.js";
import {
  TestBed,
  init_testing
} from "./chunk-BAFJVKQU.js";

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
