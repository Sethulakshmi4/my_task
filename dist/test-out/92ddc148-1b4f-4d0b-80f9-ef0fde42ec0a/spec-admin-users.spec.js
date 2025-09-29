import {
  require_sweetalert2_all
} from "./chunk-JDGNFRBS.js";
import {
  Userservice,
  init_userservice
} from "./chunk-G43GCXSG.js";
import {
  ToastrService,
  init_ngx_toastr
} from "./chunk-QXUXGX6Q.js";
import {
  Router,
  init_router
} from "./chunk-CFGV6C2O.js";
import "./chunk-SDNCWCFP.js";
import "./chunk-HQXBBNY7.js";
import {
  CommonModule,
  init_common
} from "./chunk-A5TTFHCN.js";
import "./chunk-3DAWHHBA.js";
import "./chunk-YM32EHUT.js";
import "./chunk-W3TNBOFL.js";
import {
  ChangeDetectorRef,
  Component,
  TestBed,
  __async,
  __commonJS,
  __decorate,
  __esm,
  __toESM,
  init_core,
  init_testing,
  init_tslib_es6
} from "./chunk-YL74UTUW.js";

// angular:jit:template:src\app\admin\pages\admin-users\admin-users.html
var admin_users_default;
var init_admin_users = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-users\\admin-users.html"() {
    admin_users_default = '<div class="container my-4 text-white">\r\n  <h3 class="fw-bold mb-3">Users</h3>\r\n\r\n  <div class="table-responsive">\r\n    <table class="table  table-dark table-hover align-middle shadow-sm rounded-4">\r\n      <thead class="table-secondary text-dark">\r\n        <tr>\r\n          <th>Sl No</th>\r\n          <th>Full Name</th>\r\n          <th>Phone Number</th>\r\n          <th>Employee ID</th>\r\n          <th>Actions</th>\r\n        </tr>\r\n      </thead>\r\n      <tbody>\r\n        @for (user of users; track user; let i = $index) {\r\n        <tr>\r\n          <td>{{ user.slNo}}</td>\r\n          <td>{{ user.fullName }}</td>\r\n          <td>{{ user.phone }}</td>\r\n          <td>{{ user.employeeId }}</td>\r\n          <td>\r\n            <button class="btn btn-sm btn-primary me-2" (click)="viewReports(user.userProfileId, user.fullName)"\r\n              title="View Reports">\r\n              <i class="bi bi-bar-chart-fill"></i>\r\n            </button>\r\n            <button class="btn btn-sm btn-danger" (click)="deleteUser(user.userId)" title="Delete User">\r\n              <i class="bi bi-trash-fill"></i>\r\n            </button>\r\n          </td>\r\n        </tr>\r\n        }\r\n        @if (users.length === 0) {\r\n        <tr>\r\n          <td colspan="11" class="text-center text-white">No users available</td>\r\n        </tr>\r\n        }\r\n      </tbody>\r\n    </table>\r\n    <div class="d-flex justify-content-between align-items-center my-3">\r\n      <button class="btn btn-secondary" (click)="prevPage()" [disabled]="currentPage === 1">Previous</button>\r\n      <span>Page {{ currentPage }}</span>\r\n      <button class="btn btn-secondary" (click)="nextPage()" [disabled]="users.length < pageSize">Next</button>\r\n    </div>\r\n  </div>\r\n\r\n\r\n<!-- Deleted Users -->\r\n  <h3 class="fw-bold mb-3 text-warning">Deleted Users</h3>\r\n  <div class="table-responsive">\r\n    <table class="table table-dark table-hover align-middle shadow-sm rounded-4 deleted-users-table">\r\n      <thead>\r\n        <tr>\r\n          <th>Sl No</th>\r\n          <th>Full Name</th>\r\n          <th>Phone Number</th>\r\n          <th>Employee ID</th>\r\n          <th>Actions</th>\r\n        </tr>\r\n      </thead>\r\n      <tbody>\r\n        @for (user of deletedUsers; track user; let i = $index) {\r\n        <tr>\r\n          <td>{{ user.slNo }}</td>\r\n          <td>{{ user.fullName }}</td>\r\n          <td>{{ user.phone }}</td>\r\n          <td>{{ user.employeeId }}</td>\r\n          <td>\r\n            <button class="btn btn-sm btn-outline-warning me-2"\r\n              (click)="viewReports(user.userProfileId, user.fullName)">Reports</button>\r\n          </td>\r\n        </tr>\r\n        }\r\n      </tbody>\r\n    </table>\r\n  </div>\r\n\r\n</div>';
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
var import_sweetalert2, AdminUsers;
var init_admin_users3 = __esm({
  "src/app/admin/pages/admin-users/admin-users.ts"() {
    "use strict";
    init_tslib_es6();
    init_admin_users();
    init_admin_users2();
    init_core();
    init_router();
    init_userservice();
    init_common();
    init_ngx_toastr();
    import_sweetalert2 = __toESM(require_sweetalert2_all());
    AdminUsers = class AdminUsers2 {
      userservice;
      cdr;
      router;
      toasterservice;
      users = [];
      currentPage = 1;
      pageSize = 3;
      totalUsers = 0;
      deletedUsers = [];
      constructor(userservice, cdr, router, toasterservice) {
        this.userservice = userservice;
        this.cdr = cdr;
        this.router = router;
        this.toasterservice = toasterservice;
      }
      ngOnInit() {
        this.loadActiveUsers();
        this.loadDeletedUsers();
      }
      loadActiveUsers() {
        this.userservice.getActiveUserList(this.currentPage, this.pageSize).subscribe({
          next: (res) => {
            this.users = res || [];
            this.cdr.markForCheck();
          },
          error: (err) => {
            console.error("Error loading users:", err);
            this.users = [];
          }
        });
      }
      loadDeletedUsers() {
        this.userservice.getDeletedUserList().subscribe({
          next: (res) => {
            this.deletedUsers = res;
            this.cdr.markForCheck();
          },
          error: (err) => {
            console.error("Error loading deleted users:", err);
          }
        });
      }
      nextPage() {
        if (this.users.length === this.pageSize) {
          this.currentPage++;
          this.loadActiveUsers();
        }
      }
      prevPage() {
        if (this.currentPage > 1) {
          this.currentPage--;
          this.loadActiveUsers();
        }
      }
      viewTasks(userId) {
        console.log("Navigating to tasks for userId:", userId);
        this.router.navigate(["/admin/tasks", userId]);
        this.cdr.markForCheck();
      }
      deleteUser(userId) {
        import_sweetalert2.default.fire({
          title: "Are you sure?",
          text: "This action will permanently delete the user.",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#d33",
          cancelButtonColor: "#6c757d",
          confirmButtonText: "Yes, delete it!",
          background: "#212529",
          color: "#fff"
        }).then((result) => {
          if (result.isConfirmed) {
            this.userservice.deleteUser(userId).subscribe({
              next: () => {
                this.loadActiveUsers();
                import_sweetalert2.default.fire({
                  icon: "success",
                  title: "Deleted!",
                  text: "User deleted successfully.",
                  confirmButtonColor: "#ffc107",
                  // yellow confirm
                  background: "#212529",
                  color: "#fff"
                });
              },
              error: (err) => {
                console.log("Angular caught error:", err);
                let errorMsg = "An unexpected error occurred";
                if (err.error) {
                  if (typeof err.error === "string") {
                    errorMsg = err.error;
                  } else if (err.error.message) {
                    errorMsg = err.error.message;
                  }
                }
                import_sweetalert2.default.fire({
                  icon: "error",
                  title: "Error",
                  text: errorMsg,
                  confirmButtonColor: "#dc3545",
                  background: "#212529",
                  color: "#fff"
                });
              }
            });
          }
        });
      }
      viewReports(userProfileId, fullName) {
        const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
        import_sweetalert2.default.fire({
          title: ` Select Date Range for ${fullName}`,
          html: `
        <div style="display:flex; flex-direction:column; gap:8px; text-align:left;">
          <div style="display:flex; flex-direction:column;">
            <label for="startDate">Start Date : </label>
            <input type="date" id="startDate" class="swal2-input" max="${today}">
          </div>
          <div style="display:flex; flex-direction:column;">
            <label for="endDate">End Date : </label>
            <input type="date" id="endDate" class="swal2-input" max="${today}">
          </div>
        </div>
      `,
          focusConfirm: false,
          preConfirm: () => {
            const startDate = document.getElementById("startDate").value;
            const endDate = document.getElementById("endDate").value;
            if (!startDate || !endDate) {
              import_sweetalert2.default.showValidationMessage("Both dates are required");
            }
            if (endDate < startDate) {
              import_sweetalert2.default.showValidationMessage("End date cannot be earlier than start date");
              return;
            }
            return { startDate, endDate };
          }
        }).then((result) => {
          if (result.isConfirmed) {
            const { startDate, endDate } = result.value;
            const formatDate = (d) => d.split("-").reverse().join("-");
            this.userservice.getTotalHours(userProfileId, startDate, endDate).subscribe((res) => {
              import_sweetalert2.default.fire({
                title: `Total Hours for ${fullName}`,
                html: `
              <p><b>From : </b> ${formatDate(startDate)}</p>
              <p><b>To : </b> ${formatDate(endDate)}</p>
              <p><b>Total Hours : </b> ${res.totalHours} hrs</p>
            `,
                background: "#212529",
                color: "#fff"
              });
            });
          }
        });
      }
      static ctorParameters = () => [
        { type: Userservice },
        { type: ChangeDetectorRef },
        { type: Router },
        { type: ToastrService }
      ];
    };
    AdminUsers = __decorate([
      Component({
        selector: "app-admin-users",
        imports: [CommonModule],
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
