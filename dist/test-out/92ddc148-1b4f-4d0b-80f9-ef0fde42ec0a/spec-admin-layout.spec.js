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

// angular:jit:template:src\app\admin\admin-layout\admin-layout.html
var admin_layout_default;
var init_admin_layout = __esm({
  "angular:jit:template:src\\app\\admin\\admin-layout\\admin-layout.html"() {
    admin_layout_default = `<!-- admin-layout.component.html -->\r
<div class="d-flex flex-column min-vh-100 bg-dark text-white">\r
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
    </div>\r
    </header>\r
\r
  <div class="d-flex flex-grow-1">\r
    <!-- Sidebar -->\r
    <nav class="bg p-3 border-end border-secondary" style="width: 250px; overflow-y: auto;">\r
      <ul class="nav flex-column">\r
        <li class="nav-item mb-2">\r
          <a routerLink="/admin/dashboard" routerLinkActive="active" class="nav-link text-white">Dashboard</a>\r
        </li>\r
        <li class="nav-item mb-2">\r
          <a routerLink="/admin/projects" routerLinkActive="active" class="nav-link text-white">Projects</a>\r
        </li>\r
        <li class="nav-item mb-2">\r
          <a routerLink="/admin/tasks" routerLinkActive="active" class="nav-link text-white">Tasks</a>\r
        </li>\r
        <li class="nav-item mb-2">\r
          <a routerLink="/admin/users" routerLinkActive="active" class="nav-link text-white">Users</a>\r
        </li>\r
        <li class="nav-item mb-2">\r
          <a routerLink="/admin/requests" routerLinkActive="active" class="nav-link text-white">Requests</a>\r
        </li>\r
      </ul>\r
    </nav>\r
\r
    <!-- Main Content -->\r
    <main class=" main-content flex-grow-1 p-4 overflow-auto">\r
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

// angular:jit:style:src\app\admin\admin-layout\admin-layout.css
var admin_layout_default2;
var init_admin_layout2 = __esm({
  "angular:jit:style:src\\app\\admin\\admin-layout\\admin-layout.css"() {
    admin_layout_default2 = "/* src/app/admin/admin-layout/admin-layout.css */\n.nav-link.active {\n  background-color: #145d30;\n  color: white !important;\n  border-radius: 5px;\n  padding-left: 10px;\n}\n.small-text {\n  font-size: 0.85rem;\n  font-weight: 300;\n}\n/*# sourceMappingURL=admin-layout.css.map */\n";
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
    init_testing();
    init_admin_layout3();
    describe("AdminLayout", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [AdminLayout]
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
