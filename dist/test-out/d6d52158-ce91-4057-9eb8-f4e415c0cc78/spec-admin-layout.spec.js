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

// angular:jit:template:src\app\admin\admin-layout\admin-layout.html
var admin_layout_default;
var init_admin_layout = __esm({
  "angular:jit:template:src\\app\\admin\\admin-layout\\admin-layout.html"() {
    admin_layout_default = '<!-- admin-layout.component.html -->\r\n<div class="d-flex flex-column min-vh-100 bg-dark text-white">\r\n  <!-- Header -->\r\n  <header class="d-flex justify-content-between align-items-center p-3 border-bottom border-success bg-dark">\r\n    <div class="d-flex align-items-center">\r\n      <img src="assets/LOGO.png" alt="Logo" style="width: 25px; height: 25px;">\r\n      <h4 class="text-white mb-0 ms-2">Task Tracker</h4>\r\n    </div>\r\n    <button class="btn btn-outline-light btn-sm" (click)="logout()">Logout</button>\r\n  </header>\r\n\r\n  <div class="d-flex flex-grow-1">\r\n    <!-- Sidebar -->\r\n    <nav class="bg p-3 border-end border-secondary" style="width: 250px; overflow-y: auto;">\r\n      <ul class="nav flex-column">\r\n        <li class="nav-item mb-2">\r\n          <a routerLink="/admin/dashboard" routerLinkActive="active" class="nav-link text-white">Dashboard</a>\r\n        </li>\r\n        <li class="nav-item mb-2">\r\n          <a routerLink="/admin/projects" routerLinkActive="active" class="nav-link text-white">Projects</a>\r\n        </li>\r\n        <li class="nav-item mb-2">\r\n          <a routerLink="/admin/tasks" routerLinkActive="active" class="nav-link text-white">Tasks</a>\r\n        </li>\r\n        <li class="nav-item mb-2">\r\n          <a routerLink="/admin/users" routerLinkActive="active" class="nav-link text-white">Users</a>\r\n        </li>\r\n        <li class="nav-item mb-2">\r\n          <a routerLink="/admin/requests" routerLinkActive="active" class="nav-link text-white">Requests</a>\r\n        </li>\r\n      </ul>\r\n    </nav>\r\n\r\n    <!-- Main Content -->\r\n    <main class="flex-grow-1 p-4 overflow-auto">\r\n      <router-outlet></router-outlet>\r\n    </main>\r\n  </div>\r\n\r\n  <!-- Footer -->\r\n  <footer class="text-center p-1 border-top border-primary bg-dark">\r\n    <small>&copy; 2025 Task Tracker. All rights reserved.</small>\r\n  </footer>\r\n</div>\r\n';
  }
});

// angular:jit:style:src\app\admin\admin-layout\admin-layout.css
var admin_layout_default2;
var init_admin_layout2 = __esm({
  "angular:jit:style:src\\app\\admin\\admin-layout\\admin-layout.css"() {
    admin_layout_default2 = "/* src/app/admin/admin-layout/admin-layout.css */\n.nav-link.active {\n  background-color: #0d6efd;\n  color: white !important;\n  border-radius: 5px;\n  padding-left: 10px;\n}\n/*# sourceMappingURL=admin-layout.css.map */\n";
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
