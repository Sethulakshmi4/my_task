import {
  NgbModal,
  NgbModule,
  init_ng_bootstrap
} from "./chunk-RPUDQSAK.js";
import {
  require_sweetalert2_all
} from "./chunk-G7EIOJKB.js";
import {
  Userservice,
  init_userservice
} from "./chunk-ATUASY2Z.js";
import {
  FormsModule,
  init_forms
} from "./chunk-6YWTE6Z7.js";
import {
  ToastrService,
  init_ngx_toastr,
  provideToastr
} from "./chunk-TCU2ERAL.js";
import {
  Router,
  init_router
} from "./chunk-A52VN23N.js";
import "./chunk-G2P5N4JV.js";
import "./chunk-DRPYC4LM.js";
import {
  CommonModule,
  init_common
} from "./chunk-PDHVYBAH.js";
import {
  init_testing as init_testing2,
  provideHttpClientTesting
} from "./chunk-NZX4L5T4.js";
import "./chunk-ZE35P6AL.js";
import {
  init_http,
  provideHttpClient
} from "./chunk-52RF6D6U.js";
import "./chunk-7N5HAUNL.js";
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
  init_tslib_es6,
  provideZonelessChangeDetection
} from "./chunk-PZGGOV44.js";

// angular:jit:template:src\app\admin\pages\admin-users\admin-users.html
var admin_users_default;
var init_admin_users = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-users\\admin-users.html"() {
    admin_users_default = '<div id="users-container" class="container my-4 text-white">\r\n  <h3 id="users-title" class="fw-bold mb-3">Users</h3>\r\n\r\n  <div id="users-table-wrapper" class="table-responsive">\r\n    <table id="users-table" class="table table-dark table-hover align-middle shadow-sm rounded-4">\r\n      <thead id="users-thead" class="table-secondary text-dark">\r\n        <tr>\r\n          <th id="users-th-slno">Sl No</th>\r\n          <th id="users-th-fullname">Full Name</th>\r\n          <th id="users-th-phone">Phone Number</th>\r\n          <th id="users-th-employeeid">Employee ID</th>\r\n          <th id="users-th-actions">Actions</th>\r\n        </tr>\r\n      </thead>\r\n      <tbody id="users-tbody">\r\n        @for (user of users; track user; let i = $index) {\r\n        <tr id="user-row-{{user.userId}}">\r\n          <td id="user-slno-{{user.userId}}">{{ user.slNo }}</td>\r\n          <td id="user-fullname-{{user.userId}}">{{ user.fullName }}</td>\r\n          <td id="user-phone-{{user.userId}}">{{ user.phone }}</td>\r\n          <td id="user-employeeid-{{user.userId}}">{{ user.employeeId }}</td>\r\n          <td id="user-actions-{{user.userId}}">\r\n            <button id="btn-viewreports-{{user.userId}}" class="btn btn-sm btn-primary me-2"\r\n              (click)="viewReports(user.userProfileId, user.fullName)" title="View Reports">\r\n              <i class="bi bi-bar-chart-fill"></i>\r\n            </button>\r\n            <button id="btn-deleteuser-{{user.userId}}" class="btn btn-sm btn-danger"\r\n              (click)="deleteUser(user.userId)" title="Delete User">\r\n              <i class="bi bi-trash-fill"></i>\r\n            </button>\r\n          </td>\r\n        </tr>\r\n        }\r\n        @if (users.length === 0) {\r\n        <tr id="no-users-row">\r\n          <td colspan="11" class="text-center text-white">No users available</td>\r\n        </tr>\r\n        }\r\n      </tbody>\r\n    </table>\r\n\r\n    <!-- Pagination -->\r\n    <div id="users-pagination" class="d-flex justify-content-between align-items-center my-3">\r\n      <button id="btn-prevpage" class="btn btn-secondary" (click)="prevPage()" [disabled]="currentPage === 1">\r\n        Previous\r\n      </button>\r\n      <span id="users-currentpage">Page {{ currentPage }}</span>\r\n      <button id="btn-nextpage" class="btn btn-secondary" (click)="nextPage()" [disabled]="users.length < pageSize">\r\n        Next\r\n      </button>\r\n    </div>\r\n  </div>\r\n\r\n  <!-- Deleted Users -->\r\n  <h3 id="deleted-users-title" class="fw-bold mb-3 text-warning">Deleted Users</h3>\r\n  <div id="deleted-users-wrapper" class="table-responsive">\r\n    <table id="deleted-users-table" class="table table-dark table-hover align-middle shadow-sm rounded-4 deleted-users-table">\r\n      <thead id="deleted-users-thead">\r\n        <tr>\r\n          <th id="deleted-users-th-slno">Sl No</th>\r\n          <th id="deleted-users-th-fullname">Full Name</th>\r\n          <th id="deleted-users-th-phone">Phone Number</th>\r\n          <th id="deleted-users-th-employeeid">Employee ID</th>\r\n          <th id="deleted-users-th-actions">Actions</th>\r\n        </tr>\r\n      </thead>\r\n      <tbody id="deleted-users-tbody">\r\n        @for (user of deletedUsers; track user; let i = $index) {\r\n        <tr id="deleted-user-row-{{user.userId}}">\r\n          <td id="deleted-user-slno-{{user.userId}}">{{ user.slNo }}</td>\r\n          <td id="deleted-user-fullname-{{user.userId}}">{{ user.fullName }}</td>\r\n          <td id="deleted-user-phone-{{user.userId}}">{{ user.phone }}</td>\r\n          <td id="deleted-user-employeeid-{{user.userId}}">{{ user.employeeId }}</td>\r\n          <td id="deleted-user-actions-{{user.userId}}">\r\n            <button id="btn-viewreports-deleted-{{user.userId}}" class="btn btn-sm btn-outline-warning me-2"\r\n              (click)="viewReports(user.userProfileId, user.fullName)">\r\n              Reports\r\n            </button>\r\n          </td>\r\n        </tr>\r\n        }\r\n      </tbody>\r\n    </table>\r\n  </div>\r\n</div>\r\n';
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
    init_ng_bootstrap();
    init_forms();
    import_sweetalert2 = __toESM(require_sweetalert2_all());
    AdminUsers = class AdminUsers2 {
      userservice;
      cdr;
      router;
      toasterservice;
      modalService;
      users = [];
      currentPage = 1;
      pageSize = 3;
      totalUsers = 0;
      deletedUsers = [];
      currentModalRef = null;
      selectedUserId;
      selectedUserName;
      startDate;
      endDate;
      today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
      // // ViewChild references for modals
      // @ViewChild('deleteModal') deleteModal!: TemplateRef<any>;
      // @ViewChild('dateRangeModal') dateRangeModal!: TemplateRef<any>;
      // @ViewChild('resultModal') resultModal!: TemplateRef<any>;
      totalHoursResult = null;
      formattedStartDate;
      formattedEndDate;
      //initialize admin-user component
      constructor(userservice, cdr, router, toasterservice, modalService) {
        this.userservice = userservice;
        this.cdr = cdr;
        this.router = router;
        this.toasterservice = toasterservice;
        this.modalService = modalService;
      }
      //Load lists of active and deleted users when the component initializes
      ngOnInit() {
        this.loadActiveUsers();
        this.loadDeletedUsers();
      }
      //Fetch a paginated list of active users from the backend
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
      //Fetch a list of deleted users from the backend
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
      //pagination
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
      // viewTasks(userId: string): void {
      //   console.log('Navigating to tasks for userId:', userId);
      //   this.router.navigate(['/admin/tasks', userId]);
      //   this.cdr.markForCheck();
      // }
      //Delete user using sweet alert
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
                this.loadDeletedUsers();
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
      //Show a SweetAlert modal to select a date range & Fetch total working hour.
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
      // Close any open SweetAlert modals when the component is destroyed
      ngOnDestroy() {
        import_sweetalert2.default.close();
      }
      static ctorParameters = () => [
        { type: Userservice },
        { type: ChangeDetectorRef },
        { type: Router },
        { type: ToastrService },
        { type: NgbModal }
      ];
    };
    AdminUsers = __decorate([
      Component({
        selector: "app-admin-users",
        imports: [CommonModule, NgbModule, FormsModule],
        template: admin_users_default,
        styles: [admin_users_default2]
      })
    ], AdminUsers);
  }
});

// src/app/admin/pages/admin-users/admin-users.spec.ts
var require_admin_users_spec = __commonJS({
  "src/app/admin/pages/admin-users/admin-users.spec.ts"(exports) {
    init_http();
    init_testing2();
    init_core();
    init_testing();
    init_ngx_toastr();
    init_admin_users3();
    describe("AdminUsers", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [AdminUsers],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideToastr()
          ]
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
