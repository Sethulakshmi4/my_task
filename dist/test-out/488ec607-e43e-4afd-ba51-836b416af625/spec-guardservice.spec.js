import {
  Guardservice,
  init_guardservice
} from "./chunk-4PS7A7OH.js";
import {
  TestBed,
  init_core,
  init_testing,
  provideZonelessChangeDetection
} from "./chunk-LIUSSSMZ.js";

// src/app/AuthService/guardservice.spec.ts
init_core();
init_testing();
init_guardservice();
describe("Guardservice", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection()
      ]
    });
    service = TestBed.inject(Guardservice);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-guardservice.spec.js.map
