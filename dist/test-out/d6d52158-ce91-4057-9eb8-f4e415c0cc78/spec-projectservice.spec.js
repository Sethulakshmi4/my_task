import {
  Projectservice,
  init_projectservice
} from "./chunk-CX7JFPOX.js";
import "./chunk-5RGBHEXW.js";
import "./chunk-UAKMAGKD.js";
import "./chunk-OFB6GU4N.js";
import {
  TestBed,
  init_testing
} from "./chunk-BAFJVKQU.js";

// src/app/AdminService/projectservice.spec.ts
init_testing();
init_projectservice();
describe("Projectservice", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Projectservice);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-projectservice.spec.js.map
