import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  init_router
} from "./chunk-OM7ZHWLR.js";
import "./chunk-7SBOJUFL.js";
import {
  CommonModule,
  init_common
} from "./chunk-XRNCO6MW.js";
import "./chunk-UAKMAGKD.js";
import "./chunk-OFB6GU4N.js";
import {
  Component,
  TestBed,
  __async,
  __commonJS,
  __decorate,
  __esm,
  init_core,
  init_testing,
  init_tslib_es6
} from "./chunk-BAFJVKQU.js";

// angular:jit:template:src\app\user\user-layout\user-layout.html
var user_layout_default;
var init_user_layout = __esm({
  "angular:jit:template:src\\app\\user\\user-layout\\user-layout.html"() {
    user_layout_default = '<div class="d-flex flex-column min-vh-100 bg-dark text-white">\r\n  <!-- Header -->\r\n  <header class="d-flex justify-content-between align-items-center p-3 border-bottom border-success bg-dark">\r\n    <div class="d-flex align-items-center">\r\n      <img src="assets/LOGO.png" alt="Logo" style="width: 25px; height: 25px;">\r\n      <h4 class="text-white mb-0 ms-2">Task Tracker</h4>\r\n    </div>\r\n    <button class="btn btn-outline-light btn-sm" (click)="logout()">Logout</button>\r\n  </header>\r\n\r\n  <div class="d-flex flex-grow-1">\r\n    <!-- Sidebar  -->\r\n    <nav class="bg p-3 border-end border-secondary" style="width: 250px; overflow-y: auto;">\r\n      <ul class="nav flex-column">\r\n        <li class="nav-item mb-2">\r\n          <a routerLink="/user/dashboard" routerLinkActive="active" class="nav-link text-white">Dashboard</a>\r\n        </li>\r\n        <li class="nav-item mb-2">\r\n          <a routerLink="/user/user-tasks" routerLinkActive="active" class="nav-link text-white">My Tasks</a>\r\n        </li>\r\n      </ul>\r\n    </nav>\r\n\r\n    <!-- Main Content -->\r\n    <main class="flex-grow-1 p-4 overflow-auto bg-secondary">\r\n      <router-outlet></router-outlet>\r\n    </main>\r\n  </div>\r\n\r\n  <!-- Footer -->\r\n  <footer class="text-center p-1 border-top border-primary bg-dark">\r\n    <small>&copy; 2025 Task Tracker. All rights reserved.</small>\r\n  </footer>\r\n</div>\r\n';
  }
});

// angular:jit:style:src\app\user\user-layout\user-layout.css
var user_layout_default2;
var init_user_layout2 = __esm({
  "angular:jit:style:src\\app\\user\\user-layout\\user-layout.css"() {
    user_layout_default2 = "/* src/app/user/user-layout/user-layout.css */\n/*# sourceMappingURL=user-layout.css.map */\n";
  }
});

// src/app/user/user-layout/user-layout.ts
var UserLayout;
var init_user_layout3 = __esm({
  "src/app/user/user-layout/user-layout.ts"() {
    "use strict";
    init_tslib_es6();
    init_user_layout();
    init_user_layout2();
    init_common();
    init_core();
    init_router();
    UserLayout = class UserLayout2 {
      router;
      constructor(router) {
        this.router = router;
      }
      logout() {
        localStorage.clear();
        sessionStorage.clear();
        this.router.navigate(["/login"]);
      }
      static ctorParameters = () => [
        { type: Router }
      ];
    };
    UserLayout = __decorate([
      Component({
        selector: "app-user-layout",
        imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
        template: user_layout_default,
        styles: [user_layout_default2]
      })
    ], UserLayout);
  }
});

// src/app/user/user-layout/user-layout.spec.ts
var require_user_layout_spec = __commonJS({
  "src/app/user/user-layout/user-layout.spec.ts"(exports) {
    init_testing();
    init_user_layout3();
    describe("UserLayout", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [UserLayout]
        }).compileComponents();
        fixture = TestBed.createComponent(UserLayout);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_user_layout_spec();
//# sourceMappingURL=spec-user-layout.spec.js.map
