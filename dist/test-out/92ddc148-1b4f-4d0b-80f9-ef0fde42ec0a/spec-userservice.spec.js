import {
  Userservice,
  init_userservice
} from "./chunk-G43GCXSG.js";
import "./chunk-3DAWHHBA.js";
import "./chunk-YM32EHUT.js";
import "./chunk-W3TNBOFL.js";
import {
  TestBed,
  init_testing
} from "./chunk-YL74UTUW.js";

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
