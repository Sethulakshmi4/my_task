import {
  LogService,
  init_log_service
} from "./chunk-X2NQ4YTU.js";
import "./chunk-5RGBHEXW.js";
import "./chunk-UAKMAGKD.js";
import "./chunk-OFB6GU4N.js";
import {
  TestBed,
  init_testing
} from "./chunk-BAFJVKQU.js";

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
