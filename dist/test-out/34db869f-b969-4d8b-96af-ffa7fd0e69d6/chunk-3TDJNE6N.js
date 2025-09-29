import {
  FormControl,
  ReactiveFormsModule,
  init_forms
} from "./chunk-6YWTE6Z7.js";
import {
  CommonModule,
  init_common
} from "./chunk-PDHVYBAH.js";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  __decorate,
  __esm,
  init_core,
  init_tslib_es6
} from "./chunk-PZGGOV44.js";

// angular:jit:template:src\app\shared\search-box\search-box.html
var search_box_default;
var init_search_box = __esm({
  "angular:jit:template:src\\app\\shared\\search-box\\search-box.html"() {
    search_box_default = '<div class="mb-3 d-flex align-items-center">\r\n    <input type="text"\r\n           class="form-control w-25 rounded-pill me-2"\r\n           [placeholder]="placeholder"\r\n           [formControl]="searchControl" />\r\n  \r\n    <button class="btn btn-primary rounded-pill"\r\n            type="button"\r\n            (click)="onSearchClick()">\r\n       Search\r\n    </button>\r\n    <button class="btn ms-2 btn-danger rounded-pill"\r\n            type="button"\r\n            (click)="onResetClick()">\r\n      Reset\r\n    </button>\r\n    \r\n  </div>';
  }
});

// angular:jit:style:src\app\shared\search-box\search-box.css
var search_box_default2;
var init_search_box2 = __esm({
  "angular:jit:style:src\\app\\shared\\search-box\\search-box.css"() {
    search_box_default2 = "/* src/app/shared/search-box/search-box.css */\n/*# sourceMappingURL=search-box.css.map */\n";
  }
});

// src/app/shared/search-box/search-box.ts
var SearchBox;
var init_search_box3 = __esm({
  "src/app/shared/search-box/search-box.ts"() {
    "use strict";
    init_tslib_es6();
    init_search_box();
    init_search_box2();
    init_common();
    init_core();
    init_forms();
    SearchBox = class SearchBox2 {
      searchControl = new FormControl("");
      placeholder = "Search...";
      search = new EventEmitter();
      reset = new EventEmitter();
      onSearchClick() {
        this.search.emit(this.searchControl.value || "");
      }
      onResetClick() {
        this.searchControl.setValue("");
        this.reset.emit();
      }
      static propDecorators = {
        placeholder: [{ type: Input }],
        search: [{ type: Output }],
        reset: [{ type: Output }]
      };
    };
    SearchBox = __decorate([
      Component({
        selector: "app-search-box",
        imports: [ReactiveFormsModule, CommonModule],
        template: search_box_default,
        styles: [search_box_default2]
      })
    ], SearchBox);
  }
});

export {
  SearchBox,
  init_search_box3 as init_search_box
};
//# sourceMappingURL=chunk-3TDJNE6N.js.map
