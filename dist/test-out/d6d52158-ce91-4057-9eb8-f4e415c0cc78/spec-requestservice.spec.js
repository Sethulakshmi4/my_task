import {
  Requestservice,
  init_requestservice
} from "./chunk-RIKKXRX2.js";
import "./chunk-5RGBHEXW.js";
import "./chunk-UAKMAGKD.js";
import "./chunk-OFB6GU4N.js";
import {
  TestBed,
  init_testing
} from "./chunk-BAFJVKQU.js";

// src/app/AdminService/requestservice.spec.ts
init_testing();
init_requestservice();
describe("Requestservice", () => {
  let service;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Requestservice);
  });
  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
//# sourceMappingURL=spec-requestservice.spec.js.map
