import {
  Dashboardservice,
  init_dashboardservice
} from "./chunk-CNBWIX5X.js";
import "./chunk-SM3VFBQT.js";
import "./chunk-UFGD36PA.js";
import "./chunk-C4EGJ7L3.js";
import {
  TestBed,
  init_testing
} from "./chunk-LIUSSSMZ.js";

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
