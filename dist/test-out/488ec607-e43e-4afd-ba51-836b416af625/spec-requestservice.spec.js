import {
  Requestservice,
  init_requestservice
} from "./chunk-4DYNE2GD.js";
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

// src/app/AdminService/requestservice.spec.ts
init_http();
init_testing();
init_core();
init_testing2();
init_requestservice();
describe("Requestservice", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(Requestservice);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-requestservice.spec.js.map
