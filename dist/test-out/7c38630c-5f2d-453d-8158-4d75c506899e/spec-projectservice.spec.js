import {
  Projectservice,
  init_projectservice
} from "./chunk-GW2ALTJS.js";
import "./chunk-SM3VFBQT.js";
import "./chunk-UFGD36PA.js";
import "./chunk-C4EGJ7L3.js";
import {
  TestBed,
  init_testing
} from "./chunk-LIUSSSMZ.js";

// src/app/AdminService/projectservice.spec.ts
init_testing();
init_projectservice();
describe("Projectservice", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Projectservice);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-projectservice.spec.js.map
