import {
  FormsModule,
  init_forms
} from "./chunk-6YWTE6Z7.js";
import {
  ToastrService,
  init_ngx_toastr,
  provideToastr
} from "./chunk-TCU2ERAL.js";
import "./chunk-G2P5N4JV.js";
import "./chunk-DRPYC4LM.js";
import {
  CommonModule,
  init_common
} from "./chunk-PDHVYBAH.js";
import {
  Requestservice,
  init_requestservice
} from "./chunk-PJBXPSIC.js";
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
  Subscription,
  TestBed,
  __async,
  __commonJS,
  __decorate,
  __esm,
  init_core,
  init_esm,
  init_testing,
  init_tslib_es6,
  provideZonelessChangeDetection
} from "./chunk-PZGGOV44.js";

// angular:jit:template:src\app\admin\pages\admin-requests\admin-requests.html
var admin_requests_default;
var init_admin_requests = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-requests\\admin-requests.html"() {
    admin_requests_default = '<div class="container mt-1" id="user-approval-container">\r\n  <h6 id="user-approval-title">User Approval Requests</h6>\r\n\r\n  @if (pendingUsers.length > 0) {\r\n    <div class="row" id="user-approval-row">\r\n      @for (user of pendingUsers; track user) {\r\n        <div class="col-md-4" id="user-card-col-{{ user.userId }}">\r\n          <div class="card text-white bg-secondary shadow-lg mb-4" id="user-card-{{ user.userId }}">\r\n            <div class="card-body" id="user-card-body-{{ user.userId }}">\r\n\r\n              <!-- User Info -->\r\n              <h5 class="card-title" id="user-fullname-{{ user.userId }}">{{ user.fullName }}</h5>\r\n              <p class="card-text" id="user-details-{{ user.userId }}">\r\n                <strong>Email:</strong> <span id="user-email-{{ user.userId }}">{{ user.email }}</span><br>\r\n                <strong>Phone:</strong> <span id="user-phone-{{ user.userId }}">{{ user.phone }}</span><br>\r\n                <strong>Employee ID:</strong> <span id="user-employeeid-{{ user.userId }}">{{ user.employeeID }}</span>\r\n              </p>\r\n\r\n              <!-- Remarks -->\r\n              <textarea \r\n                class="form-control mb-2"\r\n                id="remarks-{{ user.userId }}"\r\n                [(ngModel)]="user.remarks" \r\n                name="remarks-{{ user.userId }}"  \r\n                placeholder="Enter remarks before action" \r\n                maxlength="50"\r\n                required\r\n                #remarksRef="ngModel">\r\n              </textarea>\r\n\r\n              @if (remarksRef.invalid && remarksRef.touched) {\r\n                <div class="text-warning small" id="remarks-error-{{ user.userId }}">\r\n                  Remarks are required.\r\n                </div>\r\n              }\r\n\r\n              <!-- Action Buttons -->\r\n              <button class="btn btn-success btn-sm me-2" \r\n                      id="approve-btn-{{ user.userId }}"\r\n                      [disabled]="remarksRef.invalid"\r\n                      (click)="approveUser(user.userId, user.remarks)">\r\n                Approve\r\n              </button>\r\n              <button class="btn btn-danger btn-sm" \r\n                      id="reject-btn-{{ user.userId }}"\r\n                      [disabled]="remarksRef.invalid"\r\n                      (click)="rejectUser(user.userId, user.remarks)">\r\n                Reject\r\n              </button>\r\n\r\n            </div>\r\n          </div>\r\n        </div>\r\n      }\r\n    </div>\r\n  } @else {\r\n    <p id="no-pending-users">No pending users found</p>\r\n  }\r\n</div>\r\n';
  }
});

// angular:jit:style:src\app\admin\pages\admin-requests\admin-requests.css
var admin_requests_default2;
var init_admin_requests2 = __esm({
  "angular:jit:style:src\\app\\admin\\pages\\admin-requests\\admin-requests.css"() {
    admin_requests_default2 = "/* src/app/admin/pages/admin-requests/admin-requests.css */\n/*# sourceMappingURL=admin-requests.css.map */\n";
  }
});

// src/app/admin/pages/admin-requests/admin-requests.ts
var AdminRequests;
var init_admin_requests3 = __esm({
  "src/app/admin/pages/admin-requests/admin-requests.ts"() {
    "use strict";
    init_tslib_es6();
    init_admin_requests();
    init_admin_requests2();
    init_core();
    init_requestservice();
    init_common();
    init_forms();
    init_ngx_toastr();
    init_esm();
    AdminRequests = class AdminRequests2 {
      requestService;
      cdr;
      toasterservice;
      pendingUsers = [];
      subscription = new Subscription();
      //initialize the admin-request component
      constructor(requestService, cdr, toasterservice) {
        this.requestService = requestService;
        this.cdr = cdr;
        this.toasterservice = toasterservice;
      }
      //Initialize PendingUsers when component is ready
      ngOnInit() {
        this.loadPendingUsers();
      }
      //fetching pending users
      loadPendingUsers() {
        const sub = this.requestService.getPendingUsers().subscribe({
          next: (data) => {
            this.pendingUsers = data;
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error("Error fetching pending users", err);
          }
        });
        this.subscription.add(sub);
      }
      // To approve users
      approveUser(userId, remarks) {
        const sub = this.requestService.approveUser(userId, remarks).subscribe({
          next: () => {
            this.toasterservice.success("User approved successfully");
            this.loadPendingUsers();
          },
          error: (err) => {
            console.error("Error approving user", err);
          }
        });
        this.subscription.add(sub);
      }
      //To reject users
      rejectUser(userId, remarks) {
        const sub = this.requestService.rejectUser(userId, remarks).subscribe({
          next: () => {
            this.toasterservice.success("User rejected successfully");
            this.loadPendingUsers();
          },
          error: (err) => {
            let errorMsg = "Rejection failed.";
            if (err.error) {
              if (typeof err.error === "string") {
                errorMsg = err.error;
              } else if (typeof err.error === "object" && err.error.message) {
                errorMsg = err.error.message;
              }
            }
            this.toasterservice.error(errorMsg);
          }
        });
        this.subscription.add(sub);
      }
      ngOnDestroy() {
        this.subscription.unsubscribe();
      }
      static ctorParameters = () => [
        { type: Requestservice },
        { type: ChangeDetectorRef },
        { type: ToastrService }
      ];
    };
    AdminRequests = __decorate([
      Component({
        selector: "app-admin-requests",
        imports: [CommonModule, FormsModule],
        template: admin_requests_default,
        styles: [admin_requests_default2]
      })
    ], AdminRequests);
  }
});

// src/app/admin/pages/admin-requests/admin-requests.spec.ts
var require_admin_requests_spec = __commonJS({
  "src/app/admin/pages/admin-requests/admin-requests.spec.ts"(exports) {
    init_http();
    init_testing2();
    init_core();
    init_testing();
    init_ngx_toastr();
    init_admin_requests3();
    describe("AdminRequests", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [AdminRequests],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideToastr()
          ]
        }).compileComponents();
        fixture = TestBed.createComponent(AdminRequests);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_admin_requests_spec();
//# sourceMappingURL=spec-admin-requests.spec.js.map
