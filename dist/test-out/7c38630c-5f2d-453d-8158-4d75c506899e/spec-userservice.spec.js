import {
  Userservice,
  init_userservice
} from "./chunk-37MUKUOX.js";
import "./chunk-SM3VFBQT.js";
import "./chunk-UFGD36PA.js";
import "./chunk-C4EGJ7L3.js";
import {
  TestBed,
  init_testing
} from "./chunk-LIUSSSMZ.js";

// src/app/AdminService/userservice.spec.ts
init_testing();
init_userservice();
describe("Userservice", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Userservice);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-userservice.spec.js.map
