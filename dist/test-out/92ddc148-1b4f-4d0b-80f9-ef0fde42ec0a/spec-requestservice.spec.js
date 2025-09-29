import {
  Requestservice,
  init_requestservice
} from "./chunk-4WKZT34G.js";
import "./chunk-3DAWHHBA.js";
import "./chunk-YM32EHUT.js";
import "./chunk-W3TNBOFL.js";
import {
  TestBed,
  init_testing
} from "./chunk-YL74UTUW.js";

// src/app/AdminService/requestservice.spec.ts
init_testing();
init_requestservice();
describe("Requestservice", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Requestservice);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-requestservice.spec.js.map
