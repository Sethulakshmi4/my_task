import {
  Requestservice,
  init_requestservice
} from "./chunk-RIKKXRX2.js";
import {
  FormsModule,
  init_forms
} from "./chunk-EA4Q7TEU.js";
import {
  ToastrService,
  init_ngx_toastr
} from "./chunk-RYUQCCTG.js";
import "./chunk-7SBOJUFL.js";
import {
  CommonModule,
  init_common
} from "./chunk-XRNCO6MW.js";
import "./chunk-5RGBHEXW.js";
import "./chunk-UAKMAGKD.js";
import "./chunk-OFB6GU4N.js";
import {
  ChangeDetectorRef,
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

// angular:jit:template:src\app\admin\pages\admin-requests\admin-requests.html
var admin_requests_default;
var init_admin_requests = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-requests\\admin-requests.html"() {
    admin_requests_default = '<div class="container mt-1">\r\n  <h6>User Approval Requests</h6>\r\n  <div class="row" *ngIf="pendingUsers.length > 0; else noData">\r\n    <div class="col-md-4" *ngFor="let user of pendingUsers">\r\n      <div class="card text-white bg-secondary shadow-lg mb-4">\r\n        <div class="card-body">\r\n          <h5 class="card-title">{{ user.fullName }}</h5>\r\n          <p class="card-text">\r\n            <strong>Email:</strong> {{ user.email }} <br>\r\n            <strong>Phone:</strong> {{ user.phone }} <br>\r\n            <strong>Employee ID:</strong> {{ user.employeeID }}\r\n          </p>\r\n\r\n          \r\n          <textarea \r\n            class="form-control mb-2" \r\n            [(ngModel)]="user.remarks" \r\n            name="remarks-{{user.userId}}"  \r\n            placeholder="Enter remarks before action" \r\n            maxlength="50"\r\n            required\r\n            #remarksRef="ngModel">\r\n          </textarea>\r\n\r\n          \r\n          <div *ngIf="remarksRef.invalid && remarksRef.touched" class="text-warning small">\r\n            Remarks are required.\r\n          </div>\r\n\r\n          \r\n          <button class="btn btn-success btn-sm me-2" \r\n                  [disabled]="remarksRef.invalid"\r\n                  (click)="approveUser(user.userId, user.remarks)">\r\n            Approve\r\n          </button>\r\n          <button class="btn btn-danger btn-sm" \r\n                  [disabled]="remarksRef.invalid"\r\n                  (click)="rejectUser(user.userId, user.remarks)">\r\n            Reject\r\n          </button>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n\r\n  <ng-template #noData>\r\n    <p>No pending users found</p>\r\n  </ng-template>\r\n</div>\r\n';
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
    AdminRequests = class AdminRequests2 {
      requestService;
      cdr;
      toasterservice;
      pendingUsers = [];
      constructor(requestService, cdr, toasterservice) {
        this.requestService = requestService;
        this.cdr = cdr;
        this.toasterservice = toasterservice;
      }
      ngOnInit() {
        this.loadPendingUsers();
      }
      loadPendingUsers() {
        this.requestService.getPendingUsers().subscribe({
          next: (data) => {
            this.pendingUsers = data;
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error("Error fetching pending users", err);
          }
        });
      }
      approveUser(userId, remarks) {
        this.requestService.approveUser(userId, remarks).subscribe({
          next: () => {
            this.toasterservice.success("User approved successfully");
            this.loadPendingUsers();
          },
          error: (err) => {
            console.error("Error approving user", err);
          }
        });
      }
      rejectUser(userId, remarks) {
        this.requestService.rejectUser(userId, remarks).subscribe({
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
    init_testing();
    init_admin_requests3();
    describe("AdminRequests", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [AdminRequests]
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
