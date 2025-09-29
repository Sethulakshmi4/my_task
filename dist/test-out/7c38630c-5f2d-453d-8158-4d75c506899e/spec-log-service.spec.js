import {
  LogService,
  init_log_service
} from "./chunk-RPHLYQ7U.js";
import "./chunk-SM3VFBQT.js";
import "./chunk-UFGD36PA.js";
import "./chunk-C4EGJ7L3.js";
import {
  TestBed,
  init_testing
} from "./chunk-LIUSSSMZ.js";

// src/app/AdminService/log-service.spec.ts
init_testing();
init_log_service();
describe("LogService", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LogService);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-log-service.spec.js.map
