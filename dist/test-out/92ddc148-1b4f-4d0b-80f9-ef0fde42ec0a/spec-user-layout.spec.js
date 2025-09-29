import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  init_router
} from "./chunk-CFGV6C2O.js";
import "./chunk-SDNCWCFP.js";
import "./chunk-HQXBBNY7.js";
import {
  CommonModule,
  init_common
} from "./chunk-A5TTFHCN.js";
import "./chunk-YM32EHUT.js";
import "./chunk-W3TNBOFL.js";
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
} from "./chunk-YL74UTUW.js";

// angular:jit:template:src\app\user\user-layout\user-layout.html
var user_layout_default;
var init_user_layout = __esm({
  "angular:jit:template:src\\app\\user\\user-layout\\user-layout.html"() {
    user_layout_default = `<div class="d-flex flex-column min-vh-100 bg-dark text-white">\r
  <!-- Header -->\r
  <header class="d-flex justify-content-between align-items-center p-3 border-bottom border-success bg-dark">\r
    <div class="d-flex align-items-center">\r
      <img src="assets/LOGO.png" alt="Logo" style="width: 25px; height: 25px;">\r
      <h4 class="text-white mb-0 ms-2">Task Tracker</h4>\r
    </div>\r
    <div class="d-flex align-items-center">\r
      <span class="small-text"> Date : {{date | date :'dd/MM/yyyy' }}</span>\r
      <span class="small-text ms-3">User : {{userName}}</span>\r
      <button class="btn btn-outline-light btn-sm ms-3" (click)="logout()">Logout</button>\r
    </div>  </header>\r
\r
  <div class="d-flex flex-grow-1">\r
    <!-- Sidebar  -->\r
    <nav class="bg p-3 border-end border-secondary" style="width: 250px; overflow-y: auto;">\r
      <ul class="nav flex-column">\r
        <li class="nav-item mb-2">\r
          <a routerLink="/user/dashboard" routerLinkActive="active" class="nav-link text-white">Dashboard</a>\r
        </li>\r
        <li class="nav-item mb-2">\r
          <a routerLink="/user/user-tasks" routerLinkActive="active" class="nav-link text-white">My Tasks</a>\r
        </li>\r
      </ul>\r
    </nav>\r
\r
    <!-- Main Content -->\r
    <main class="flex-grow-1 p-4 overflow-auto bg-secondary">\r
      <router-outlet></router-outlet>\r
    </main>\r
  </div>\r
\r
  <!-- Footer -->\r
  <footer class="text-center p-1 border-top border-primary bg-dark">\r
    <small>&copy; 2025 Task Tracker. All rights reserved.</small>\r
  </footer>\r
</div>\r
`;
  }
});

// angular:jit:style:src\app\user\user-layout\user-layout.css
var user_layout_default2;
var init_user_layout2 = __esm({
  "angular:jit:style:src\\app\\user\\user-layout\\user-layout.css"() {
    user_layout_default2 = "/* src/app/user/user-layout/user-layout.css */\n.small-text {\n  font-size: 0.85rem;\n  font-weight: 300;\n}\n.nav-link.active {\n  background-color: #145d30;\n  color: white !important;\n  border-radius: 5px;\n  padding-left: 10px;\n}\n/*# sourceMappingURL=user-layout.css.map */\n";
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
      getToken() {
        return localStorage.getItem("token");
      }
      getName() {
        const token = this.getToken();
        if (!token)
          return null;
        const payload = JSON.parse(atob(token.split(".")[1]));
        return payload.FullName || null;
      }
      userName = this.getName();
      date = /* @__PURE__ */ new Date();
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
