import {
  SearchBox,
  init_search_box
} from "./chunk-D2TZ7YL5.js";
import "./chunk-4M3EI5FK.js";
import "./chunk-A5TTFHCN.js";
import "./chunk-W3TNBOFL.js";
import {
  TestBed,
  __async,
  __commonJS,
  init_testing
} from "./chunk-YL74UTUW.js";

// src/app/shared/search-box/search-box.spec.ts
var require_search_box_spec = __commonJS({
  "src/app/shared/search-box/search-box.spec.ts"(exports) {
    init_testing();
    init_search_box();
    describe("SearchBox", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [SearchBox]
        }).compileComponents();
        fixture = TestBed.createComponent(SearchBox);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_search_box_spec();
//# sourceMappingURL=spec-search-box.spec.js.map
