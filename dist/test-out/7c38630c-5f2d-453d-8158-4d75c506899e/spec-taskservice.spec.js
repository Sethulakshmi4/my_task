import {
  Taskservice,
  init_taskservice
} from "./chunk-OOX3QNDS.js";
import "./chunk-SM3VFBQT.js";
import "./chunk-UFGD36PA.js";
import "./chunk-C4EGJ7L3.js";
import {
  TestBed,
  init_testing
} from "./chunk-LIUSSSMZ.js";

// src/app/AdminService/taskservice.spec.ts
init_testing();
init_taskservice();
describe("Taskservice", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Taskservice);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-taskservice.spec.js.map
