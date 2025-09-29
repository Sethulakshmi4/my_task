import {
  Authservice,
  init_authservice
} from "./chunk-CIZZJ3US.js";
import {
  init_testing as init_testing2,
  provideHttpClientTesting
} from "./chunk-NZX4L5T4.js";
import "./chunk-ZE35P6AL.js";
import {
  init_http,
  provideHttpClient
} from "./chunk-52RF6D6U.js";
import "./chunk-7N5HAUNL.js";
import {
  TestBed,
  init_core,
  init_testing,
  provideZonelessChangeDetection
} from "./chunk-PZGGOV44.js";

// src/app/AuthService/authservice.spec.ts
init_http();
init_testing2();
init_core();
init_testing();
init_authservice();
describe("Authservice", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(Authservice);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-authservice.spec.js.map
