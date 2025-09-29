import {
  LogService,
  init_log_service
} from "./chunk-E3WV5IUA.js";
import "./chunk-3DAWHHBA.js";
import "./chunk-YM32EHUT.js";
import "./chunk-W3TNBOFL.js";
import {
  TestBed,
  init_testing
} from "./chunk-YL74UTUW.js";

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
