import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  init_router,
  provideRouter
} from "./chunk-A52VN23N.js";
import "./chunk-G2P5N4JV.js";
import "./chunk-DRPYC4LM.js";
import {
  CommonModule,
  init_common
} from "./chunk-PDHVYBAH.js";
import "./chunk-52RF6D6U.js";
import "./chunk-7N5HAUNL.js";
import {
  Component,
  TestBed,
  __async,
  __commonJS,
  __decorate,
  __esm,
  init_core,
  init_testing,
  init_tslib_es6,
  provideZonelessChangeDetection
} from "./chunk-PZGGOV44.js";

// angular:jit:template:src\app\admin\admin-layout\admin-layout.html
var admin_layout_default;
var init_admin_layout = __esm({
  "angular:jit:template:src\\app\\admin\\admin-layout\\admin-layout.html"() {
    admin_layout_default = `<div id="layout-wrapper" class="d-flex flex-column min-vh-100 bg-dark text-white">\r
  <!-- Header -->\r
  <header id="header" class="d-flex justify-content-between align-items-center p-3 border-bottom border-success bg-dark">\r
    <div id="logo-section" class="d-flex align-items-center">\r
      <img id="logo-img" src="assets/LOGO.png" alt="Logo" class="logo-img">\r
      <h4 id="app-title" class="text-white mb-0 ms-2">Task Tracker</h4>\r
    </div>\r
\r
    <!-- Profile Dropdown -->\r
    <div id="profile-dropdown" class="dropdown">\r
      <button \r
        id="profile-dropdown-btn"\r
        class="btn btn-outline-light btn-sm dropdown-toggle d-flex align-items-center"\r
        type="button"\r
        data-bs-toggle="dropdown">\r
        <i class="bi bi-person-circle fs-5 me-2"></i>\r
        <span id="profile-name">{{ userName }} Profile</span>\r
      </button>\r
      <ul id="profile-dropdown-menu" class="dropdown-menu dropdown-menu-end bg-dark text-white shadow">\r
        <li id="profile-username" class="dropdown-item text-white">\r
          <strong>User:</strong> {{ userName }}\r
        </li>\r
        <li id="profile-email" class="dropdown-item text-white">\r
          <strong>Email:</strong> {{ email }}\r
        </li>\r
        <li id="profile-date" class="dropdown-item text-white">\r
          <strong>Date:</strong> {{ date | date :'dd/MM/yyyy' }}\r
        </li>\r
        <li><hr class="dropdown-divider border-secondary"></li>\r
        <li>\r
          <button id="logout-btn" class="dropdown-item text-danger" (click)="logout()">Logout</button>\r
        </li>\r
      </ul>\r
    </div>\r
  </header>\r
\r
  <div id="content-wrapper" class="d-flex flex-grow-1">\r
    <!-- Sidebar -->\r
    <nav id="sidebar" class="sidebar bg p-3 border-end border-secondary">\r
      <ul id="sidebar-nav" class="nav flex-column">\r
        <li id="nav-dashboard" class="nav-item mb-2">\r
          <a id="link-dashboard" routerLink="/admin/dashboard" routerLinkActive="active" class="nav-link text-white">Dashboard</a>\r
        </li>\r
        <li id="nav-projects" class="nav-item mb-2">\r
          <a id="link-projects" routerLink="/admin/projects" routerLinkActive="active" class="nav-link text-white">Projects</a>\r
        </li>\r
        <li id="nav-tasks" class="nav-item mb-2">\r
          <a id="link-tasks" routerLink="/admin/tasks" routerLinkActive="active" class="nav-link text-white">Tasks</a>\r
        </li>\r
        <li id="nav-users" class="nav-item mb-2">\r
          <a id="link-users" routerLink="/admin/users" routerLinkActive="active" class="nav-link text-white">Users</a>\r
        </li>\r
        <li id="nav-requests" class="nav-item mb-2">\r
          <a id="link-requests" routerLink="/admin/requests" routerLinkActive="active" class="nav-link text-white">Requests</a>\r
        </li>\r
      </ul>\r
    </nav>\r
\r
    <!-- Main Content -->\r
    <main id="main-content" class="main-content flex-grow-1 p-4 overflow-auto">\r
      <router-outlet></router-outlet>\r
    </main>\r
  </div>\r
\r
  <!-- Footer -->\r
  <footer id="footer" class="text-center p-1 border-top border-primary bg-dark">\r
    <small id="footer-text">&copy; 2025 Task Tracker. All rights reserved.</small>\r
  </footer>\r
</div>\r
`;
  }
});

// angular:jit:style:src\app\admin\admin-layout\admin-layout.css
var admin_layout_default2;
var init_admin_layout2 = __esm({
  "angular:jit:style:src\\app\\admin\\admin-layout\\admin-layout.css"() {
    admin_layout_default2 = "/* src/app/admin/admin-layout/admin-layout.css */\n.nav-link.active {\n  background-color: #145d30;\n  color: white !important;\n  border-radius: 5px;\n  padding-left: 10px;\n  font-weight: bold;\n}\n.small-text {\n  font-size: 0.85rem;\n  font-weight: 300;\n  overflow-y: auto;\n  color: #ccc;\n}\n.logo-img {\n  width: 25px;\n  height: 25px;\n}\n.sidebar {\n  width: 250px;\n  overflow-y: auto;\n}\n.main-content {\n  background-color: #7d7796;\n  border-radius: 5px;\n}\n.dropdown-menu {\n  min-width: 220px;\n  border-radius: 8px;\n}\n.dropdown-item {\n  font-size: 0.9rem;\n}\n.dropdown-item:hover {\n  background-color: #2a2a2a;\n  color: #fff;\n}\n/*# sourceMappingURL=admin-layout.css.map */\n";
  }
});

// src/app/admin/admin-layout/admin-layout.ts
var AdminLayout;
var init_admin_layout3 = __esm({
  "src/app/admin/admin-layout/admin-layout.ts"() {
    "use strict";
    init_tslib_es6();
    init_admin_layout();
    init_admin_layout2();
    init_common();
    init_core();
    init_router();
    AdminLayout = class AdminLayout2 {
      router;
      constructor(router) {
        this.router = router;
      }
      //Injects Angular Router to enable navigation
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
      date = /* @__PURE__ */ new Date();
      email = this.getEmail();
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
    AdminLayout = __decorate([
      Component({
        selector: "app-admin-layout",
        imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
        template: admin_layout_default,
        styles: [admin_layout_default2]
      })
    ], AdminLayout);
  }
});

// src/app/admin/admin-layout/admin-layout.spec.ts
var require_admin_layout_spec = __commonJS({
  "src/app/admin/admin-layout/admin-layout.spec.ts"(exports) {
    init_core();
    init_testing();
    init_router();
    init_admin_layout3();
    describe("AdminLayout", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [AdminLayout],
          providers: [provideZonelessChangeDetection(), provideRouter([])]
        }).compileComponents();
        fixture = TestBed.createComponent(AdminLayout);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_admin_layout_spec();
//# sourceMappingURL=spec-admin-layout.spec.js.map
