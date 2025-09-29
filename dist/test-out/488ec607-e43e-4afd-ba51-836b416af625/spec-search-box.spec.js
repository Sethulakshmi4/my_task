import {
  SearchBox,
  init_search_box
} from "./chunk-LYMLCGJM.js";
import "./chunk-KRPBLSHM.js";
import "./chunk-R3G6V4HV.js";
import "./chunk-C4EGJ7L3.js";
import {
  TestBed,
  __async,
  __commonJS,
  init_core,
  init_testing,
  provideZonelessChangeDetection
} from "./chunk-LIUSSSMZ.js";

// src/app/shared/search-box/search-box.spec.ts
var require_search_box_spec = __commonJS({
  "src/app/shared/search-box/search-box.spec.ts"(exports) {
    init_core();
    init_testing();
    init_search_box();
    describe("SearchBox", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [SearchBox],
          providers: [
            provideZonelessChangeDetection()
          ]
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
