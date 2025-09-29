import {
  init_ngx_toastr,
  provideToastr
} from "./chunk-Z6DISCVP.js";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  init_router,
  provideRouter
} from "./chunk-BV7CKQ37.js";
import "./chunk-FRUZ4FK4.js";
import "./chunk-RCSXXZBW.js";
import {
  CommonModule,
  init_common
} from "./chunk-R3G6V4HV.js";
import {
  init_testing,
  provideHttpClientTesting
} from "./chunk-A3M4VMNY.js";
import {
  init_http,
  provideHttpClient
} from "./chunk-UFGD36PA.js";
import "./chunk-C4EGJ7L3.js";
import {
  Component,
  TestBed,
  __async,
  __commonJS,
  __decorate,
  __esm,
  init_core,
  init_testing as init_testing2,
  init_tslib_es6,
  provideZonelessChangeDetection
} from "./chunk-LIUSSSMZ.js";

// angular:jit:template:src\app\user\user-layout\user-layout.html
var user_layout_default;
var init_user_layout = __esm({
  "angular:jit:template:src\\app\\user\\user-layout\\user-layout.html"() {
    user_layout_default = `<div class="d-flex flex-column min-vh-100 bg-dark text-white" id="app-container">\r
  <!-- Header -->\r
  <header class="d-flex justify-content-between align-items-center p-3 border-bottom border-success bg-dark" id="header">\r
    <div class="d-flex align-items-center" id="logo-container">\r
      <img src="assets/LOGO.png" alt="Logo" class="logo-img" id="logo-img">\r
      <h4 class="text-white mb-0 ms-2" id="app-title">Task Tracker</h4>\r
    </div>\r
\r
    <!-- Profile Dropdown -->\r
    <div class="dropdown" id="profile-dropdown-container">\r
      <button \r
        class="btn btn-outline-light btn-sm dropdown-toggle d-flex align-items-center"\r
        type="button" \r
        id="profileDropdownBtn" \r
        data-bs-toggle="dropdown" \r
        aria-expanded="false">\r
        <i class="bi bi-person-circle fs-5 me-2" id="profile-icon"></i>\r
        <span id="profile-username">{{ userName }}</span>\r
      </button>\r
      <ul class="dropdown-menu dropdown-menu-end bg-dark text-white shadow" aria-labelledby="profileDropdownBtn" id="profile-dropdown-menu">\r
        <li class="dropdown-item text-white" id="profile-dropdown-user">\r
          <strong>User:</strong> {{ userName }}\r
        </li>\r
        <li class="dropdown-item text-white" id="profile-dropdown-email">\r
          <strong>Email:</strong> {{ email }}\r
        </li>\r
        <li class="dropdown-item text-white" id="profile-dropdown-date">\r
          <strong>Date:</strong> {{ date | date :'dd/MM/yyyy' }}\r
        </li>\r
        <li><hr class="dropdown-divider border-secondary" id="profile-dropdown-divider"></li>\r
        <li>\r
          <button class="dropdown-item text-danger" id="profile-logout-btn" (click)="logout()">Logout</button>\r
        </li>\r
      </ul>\r
    </div>\r
  </header>\r
\r
  <div class="d-flex flex-grow-1" id="body-container">\r
    <!-- Sidebar  -->\r
    <nav class="sidebar bg p-3 border-end border-secondary" id="sidebar">\r
      <ul class="nav flex-column" id="sidebar-nav">\r
        <li class="nav-item mb-2">\r
          <a routerLink="/user/dashboard" routerLinkActive="active" class="nav-link text-white" id="sidebar-link-dashboard">Dashboard</a>\r
        </li>\r
        <li class="nav-item mb-2">\r
          <a routerLink="/user/user-tasks" routerLinkActive="active" class="nav-link text-white" id="sidebar-link-tasks">My Tasks</a>\r
        </li>\r
      </ul>\r
    </nav>\r
\r
    <!-- Main Content -->\r
    <main class="main-content flex-grow-1 p-4 overflow-auto" id="main-content">\r
      <router-outlet id="router-outlet"></router-outlet>\r
    </main>\r
  </div>\r
\r
  <!-- Footer -->\r
  <footer class="text-center p-1 border-top border-primary bg-dark" id="footer">\r
    <small id="footer-text">&copy; 2025 Task Tracker. All rights reserved.</small>\r
  </footer>\r
</div>\r
`;
  }
});

// angular:jit:style:src\app\user\user-layout\user-layout.css
var user_layout_default2;
var init_user_layout2 = __esm({
  "angular:jit:style:src\\app\\user\\user-layout\\user-layout.css"() {
    user_layout_default2 = "/* src/app/user/user-layout/user-layout.css */\n.logo-img {\n  width: 25px;\n  height: 25px;\n}\n.small-text {\n  font-size: 0.85rem;\n  font-weight: 300;\n}\n.sidebar {\n  width: 250px;\n  overflow-y: auto;\n}\n.nav-link.active {\n  background-color: #145d30;\n  color: white !important;\n  border-radius: 5px;\n  padding-left: 10px;\n}\n.main-content {\n  background-color: #7d7796;\n}\n.dropdown-item:hover {\n  background-color: #2a2a2a;\n  color: #fff;\n}\n/*# sourceMappingURL=user-layout.css.map */\n";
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
      // //Injects Angular Router to enable navigation
      //Retrieves the JWT token from localStorage
      getToken() {
        return localStorage.getItem("token");
      }
      //Decodes the JWT token payload and returns the FullName
      getName() {
        const token = this.getToken();
        if (!token)
          return null;
        const payload = JSON.parse(atob(token.split(".")[1]));
        return payload.FullName || null;
      }
      //Decodes the JWT token payload and returns the email
      getEmail() {
        const token = this.getToken();
        if (!token)
          return null;
        const payload = JSON.parse(atob(token.split(".")[1]));
        return payload.Email || null;
      }
      userName = this.getName();
      email = this.getEmail();
      date = /* @__PURE__ */ new Date();
      //Clears both localStorage and sessionStorage,then navigates the user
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
    init_http();
    init_testing();
    init_core();
    init_testing2();
    init_router();
    init_ngx_toastr();
    init_user_layout3();
    describe("UserLayout", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [UserLayout],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideToastr(),
            provideRouter([])
          ]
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
