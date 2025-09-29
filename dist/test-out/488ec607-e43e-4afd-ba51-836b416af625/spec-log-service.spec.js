import {
  LogService,
  init_log_service
} from "./chunk-RPHLYQ7U.js";
import "./chunk-SM3VFBQT.js";
import {
  init_testing,
  provideHttpClientTesting
} from "./chunk-A3M4VMNY.js";
import {
  init_http,
  provideHttpClient
} from "./chunk-UFGD36PA.js";
import "./chunk-C4EGJ7L3.js";
import {
  TestBed,
  init_core,
  init_testing as init_testing2,
  provideZonelessChangeDetection
} from "./chunk-LIUSSSMZ.js";

// src/app/AdminService/log-service.spec.ts
init_http();
init_testing();
init_core();
init_testing2();
init_log_service();
describe("LogService", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(LogService);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-log-service.spec.js.map
