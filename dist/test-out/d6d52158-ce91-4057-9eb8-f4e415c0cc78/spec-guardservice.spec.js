import {
  Guardservice,
  init_guardservice
} from "./chunk-4AQWN5TU.js";
import {
  TestBed,
  init_testing
} from "./chunk-BAFJVKQU.js";

// src/app/AuthService/guardservice.spec.ts
init_testing();
init_guardservice();
describe("Guardservice", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Guardservice);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-guardservice.spec.js.map
