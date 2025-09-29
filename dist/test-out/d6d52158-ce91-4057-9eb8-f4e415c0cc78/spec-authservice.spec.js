import {
  Authservice,
  init_authservice
} from "./chunk-IN7P2EOG.js";
import "./chunk-5RGBHEXW.js";
import "./chunk-UAKMAGKD.js";
import "./chunk-OFB6GU4N.js";
import {
  TestBed,
  init_testing
} from "./chunk-BAFJVKQU.js";

// src/app/AuthService/authservice.spec.ts
init_testing();
init_authservice();
describe("Authservice", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Authservice);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-authservice.spec.js.map
