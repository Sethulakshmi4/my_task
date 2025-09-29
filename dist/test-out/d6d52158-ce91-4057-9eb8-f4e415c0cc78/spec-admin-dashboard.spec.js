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

// angular:jit:template:src\app\admin\pages\admin-dashboard\admin-dashboard.html
var admin_dashboard_default;
var init_admin_dashboard = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-dashboard\\admin-dashboard.html"() {
    admin_dashboard_default = "<p>admin-dashboard works!</p>\r\n";
  }
});

// angular:jit:style:src\app\admin\pages\admin-dashboard\admin-dashboard.css
var admin_dashboard_default2;
var init_admin_dashboard2 = __esm({
  "angular:jit:style:src\\app\\admin\\pages\\admin-dashboard\\admin-dashboard.css"() {
    admin_dashboard_default2 = "/* src/app/admin/pages/admin-dashboard/admin-dashboard.css */\n/*# sourceMappingURL=admin-dashboard.css.map */\n";
  }
});

// src/app/admin/pages/admin-dashboard/admin-dashboard.ts
var AdminDashboard;
var init_admin_dashboard3 = __esm({
  "src/app/admin/pages/admin-dashboard/admin-dashboard.ts"() {
    "use strict";
    init_tslib_es6();
    init_admin_dashboard();
    init_admin_dashboard2();
    init_core();
    AdminDashboard = class AdminDashboard2 {
    };
    AdminDashboard = __decorate([
      Component({
        selector: "app-admin-dashboard",
        imports: [],
        template: admin_dashboard_default,
        styles: [admin_dashboard_default2]
      })
    ], AdminDashboard);
  }
});

// src/app/admin/pages/admin-dashboard/admin-dashboard.spec.ts
var require_admin_dashboard_spec = __commonJS({
  "src/app/admin/pages/admin-dashboard/admin-dashboard.spec.ts"(exports) {
    init_testing();
    init_admin_dashboard3();
    describe("AdminDashboard", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [AdminDashboard]
        }).compileComponents();
        fixture = TestBed.createComponent(AdminDashboard);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_admin_dashboard_spec();
//# sourceMappingURL=spec-admin-dashboard.spec.js.map
