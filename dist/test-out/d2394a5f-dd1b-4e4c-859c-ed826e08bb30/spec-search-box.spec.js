import {
  SearchBox,
  init_search_box
} from "./chunk-3TDJNE6N.js";
import "./chunk-6YWTE6Z7.js";
import "./chunk-PDHVYBAH.js";
import "./chunk-7N5HAUNL.js";
import {
  TestBed,
  __async,
  __commonJS,
  init_core,
  init_testing,
  provideZonelessChangeDetection
} from "./chunk-PZGGOV44.js";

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
