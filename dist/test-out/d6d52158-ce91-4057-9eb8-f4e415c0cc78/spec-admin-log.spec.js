import {
  ToastrService,
  init_ngx_toastr
} from "./chunk-RYUQCCTG.js";
import {
  ActivatedRoute,
  init_router
} from "./chunk-OM7ZHWLR.js";
import "./chunk-7SBOJUFL.js";
import {
  CommonModule,
  init_common
} from "./chunk-XRNCO6MW.js";
import {
  LogService,
  init_log_service
} from "./chunk-X2NQ4YTU.js";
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

// angular:jit:template:src\app\admin\pages\admin-log\admin-log.html
var admin_log_default;
var init_admin_log = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-log\\admin-log.html"() {
    admin_log_default = `<div class="container my-4 text-white">\r
  <h3 class="fw-bold">Time Logs for Task #{{ taskId }}</h3>\r
\r
  <div *ngIf="timeLogs.length > 0; else noLogs">\r
    <table class="table table-dark table-hover mt-3">\r
      <thead class="table-secondary text-dark">\r
        <tr>\r
          <th>Hours Spent</th>\r
          <th>Notes</th>\r
          <th>Entry Date</th>\r
          <th>User</th>\r
        </tr>\r
      </thead>\r
      <tbody>\r
        <tr *ngFor="let log of timeLogs">\r
          <td>{{ log.hoursSpent }}</td>\r
          <td>{{ log.notes }}</td>\r
          <td>{{ log.entryDate | date: 'short' }}</td>\r
          <td>{{ log.fullName }}</td>\r
        </tr>\r
      </tbody>\r
    </table>\r
  </div>\r
\r
  <ng-template #noLogs>\r
    <p class="text-center mt-3">No logs found for this task.</p>\r
  </ng-template>\r
</div>\r
`;
  }
});

// angular:jit:style:src\app\admin\pages\admin-log\admin-log.css
var admin_log_default2;
var init_admin_log2 = __esm({
  "angular:jit:style:src\\app\\admin\\pages\\admin-log\\admin-log.css"() {
    admin_log_default2 = "/* src/app/admin/pages/admin-log/admin-log.css */\n/*# sourceMappingURL=admin-log.css.map */\n";
  }
});

// src/app/admin/pages/admin-log/admin-log.ts
var AdminLog;
var init_admin_log3 = __esm({
  "src/app/admin/pages/admin-log/admin-log.ts"() {
    "use strict";
    init_tslib_es6();
    init_admin_log();
    init_admin_log2();
    init_core();
    init_router();
    init_log_service();
    init_ngx_toastr();
    init_common();
    AdminLog = class AdminLog2 {
      route;
      logservice;
      cd;
      toastr;
      taskId;
      timeLogs = [];
      remainingTime = 0;
      constructor(route, logservice, cd, toastr) {
        this.route = route;
        this.logservice = logservice;
        this.cd = cd;
        this.toastr = toastr;
      }
      ngOnInit() {
        this.taskId = +this.route.snapshot.paramMap.get("taskId");
        this.loadTimeLogs();
      }
      loadTimeLogs() {
        this.logservice.getLogsByTaskId(this.taskId).subscribe({
          next: (res) => {
            console.log("Time logs:", res);
            this.timeLogs = res;
            if (this.timeLogs.length > 0) {
              this.remainingTime = this.timeLogs[0].remainingTime ?? 0;
            }
            this.cd.detectChanges();
          },
          error: () => this.toastr.error("Failed to load time logs")
        });
      }
      static ctorParameters = () => [
        { type: ActivatedRoute },
        { type: LogService },
        { type: ChangeDetectorRef },
        { type: ToastrService }
      ];
    };
    AdminLog = __decorate([
      Component({
        selector: "app-admin-log",
        imports: [CommonModule],
        template: admin_log_default,
        styles: [admin_log_default2]
      })
    ], AdminLog);
  }
});

// src/app/admin/pages/admin-log/admin-log.spec.ts
var require_admin_log_spec = __commonJS({
  "src/app/admin/pages/admin-log/admin-log.spec.ts"(exports) {
    init_testing();
    init_admin_log3();
    describe("AdminLog", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [AdminLog]
        }).compileComponents();
        fixture = TestBed.createComponent(AdminLog);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_admin_log_spec();
//# sourceMappingURL=spec-admin-log.spec.js.map
