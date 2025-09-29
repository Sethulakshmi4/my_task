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

// angular:jit:template:src\app\admin\pages\admin-users\admin-users.html
var admin_users_default;
var init_admin_users = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-users\\admin-users.html"() {
    admin_users_default = "<p>admin-users works!</p>\r\n";
  }
});

// angular:jit:style:src\app\admin\pages\admin-users\admin-users.css
var admin_users_default2;
var init_admin_users2 = __esm({
  "angular:jit:style:src\\app\\admin\\pages\\admin-users\\admin-users.css"() {
    admin_users_default2 = "/* src/app/admin/pages/admin-users/admin-users.css */\n/*# sourceMappingURL=admin-users.css.map */\n";
  }
});

// src/app/admin/pages/admin-users/admin-users.ts
var AdminUsers;
var init_admin_users3 = __esm({
  "src/app/admin/pages/admin-users/admin-users.ts"() {
    "use strict";
    init_tslib_es6();
    init_admin_users();
    init_admin_users2();
    init_core();
    AdminUsers = class AdminUsers2 {
    };
    AdminUsers = __decorate([
      Component({
        selector: "app-admin-users",
        imports: [],
        template: admin_users_default,
        styles: [admin_users_default2]
      })
    ], AdminUsers);
  }
});

// src/app/admin/pages/admin-users/admin-users.spec.ts
var require_admin_users_spec = __commonJS({
  "src/app/admin/pages/admin-users/admin-users.spec.ts"(exports) {
    init_testing();
    init_admin_users3();
    describe("AdminUsers", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [AdminUsers]
        }).compileComponents();
        fixture = TestBed.createComponent(AdminUsers);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_admin_users_spec();
//# sourceMappingURL=spec-admin-users.spec.js.map
