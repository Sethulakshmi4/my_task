import {
  Projectservice,
  init_projectservice
} from "./chunk-KMIS5KUT.js";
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

// src/app/AdminService/projectservice.spec.ts
init_http();
init_testing2();
init_core();
init_testing();
init_projectservice();
describe("Projectservice", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(Projectservice);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-projectservice.spec.js.map
