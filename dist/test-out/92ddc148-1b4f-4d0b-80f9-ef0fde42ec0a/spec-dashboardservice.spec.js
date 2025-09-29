import {
  Dashboardservice,
  init_dashboardservice
} from "./chunk-TE4N6OCZ.js";
import "./chunk-3DAWHHBA.js";
import "./chunk-YM32EHUT.js";
import "./chunk-W3TNBOFL.js";
import {
  TestBed,
  init_testing
} from "./chunk-YL74UTUW.js";

// src/app/AdminService/dashboardservice.spec.ts
init_testing();
init_dashboardservice();
describe("Dashboardservice", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Dashboardservice);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-dashboardservice.spec.js.map
