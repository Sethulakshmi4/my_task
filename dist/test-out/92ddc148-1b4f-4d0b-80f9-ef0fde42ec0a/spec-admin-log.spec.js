import {
  ToastrService,
  init_ngx_toastr
} from "./chunk-QXUXGX6Q.js";
import {
  ActivatedRoute,
  init_router
} from "./chunk-CFGV6C2O.js";
import "./chunk-SDNCWCFP.js";
import "./chunk-HQXBBNY7.js";
import {
  CommonModule,
  init_common
} from "./chunk-A5TTFHCN.js";
import {
  LogService,
  init_log_service
} from "./chunk-E3WV5IUA.js";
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
  init_core,
  init_testing,
  init_tslib_es6,
  signal
} from "./chunk-YL74UTUW.js";

// angular:jit:template:src\app\admin\pages\admin-log\admin-log.html
var admin_log_default;
var init_admin_log = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-log\\admin-log.html"() {
    admin_log_default = `<div class="container my-3">\r
  @if (task(); as t) {\r
    <div class="card bg-dark shadow-sm rounded-4">\r
      <div class="card-header bg-black text-white fw-bold fs-6 rounded-top-4">\r
        Task Details - {{ t.taskNumber }}\r
      </div>\r
      <div class="card-body text-white">\r
\r
        <!-- Title & Project -->\r
        <div class="row mb-3">\r
          <div class="col-md-6">\r
            <span class="text-secondary">Title :</span>\r
            <span class="ms-1">{{ t.title }}</span>\r
          </div>\r
          <div class="col-md-6">\r
            <span class="text-secondary">Project :</span>\r
            <span class="ms-1">{{ t.projectName }}</span>\r
          </div>\r
        </div>\r
\r
        <!-- Assigned Info -->\r
        <div class="row mb-3">\r
          <div class="col-md-6">\r
            <span class="text-secondary">Assigned Date:</span>\r
            <span class="ms-1">{{ t.assignedDate | date:'mediumDate' }}</span>\r
          </div>\r
          <div class="col-md-6">\r
            <span class="text-white">Completion Time :</span>\r
            <span class="ms-1">{{ t.completiontime | date:'medium' }}</span>\r
          </div>\r
        </div>\r
\r
        <!-- Current Status & Priority -->\r
        <div class="row mb-3">\r
          <div class="col-md-6">\r
            <span class="text-info">Current Status :</span>\r
            <span class="ms-1"\r
              [ngClass]="{\r
                'text-success': t.statusId === 3,\r
                'text-info': t.statusId === 2,\r
                'text-warning': t.statusId === 1\r
              }">\r
              {{ t.statusName }}\r
            </span>\r
          </div>\r
          <div class="col-md-6">\r
            <span class="text-secondary">Priority :</span>\r
            <span class="ms-1"\r
              [ngClass]="{\r
                'text-danger': t.priorityId === 3,\r
                'text-warning': t.priorityId === 2,\r
                'text-success': t.priorityId === 1\r
              }">\r
              {{ t.priorityName }}\r
            </span>\r
          </div>\r
        </div>\r
\r
        <!-- Estimated & Remaining Time -->\r
        <div class="row mb-3">\r
          <div class="col-md-6">\r
            <span class="text-secondary">Estimated Time :</span>\r
            <span class="ms-1">{{ t.estimatedTime }} hrs</span>\r
          </div>\r
          <div class="col-md-6">\r
            <span class="text-warning">Remaining Time :</span>\r
            <span class="ms-1">{{ remainingTime }} hrs</span>\r
          </div>\r
        </div>\r
\r
        <!-- Description -->\r
        <div class="row mb-3">\r
          <div class="col-12">\r
            <span class="text-secondary">Description :</span>\r
            <span class="ms-1">{{ t.description }}</span>\r
          </div>\r
        </div>\r
\r
      </div>\r
    </div>\r
  }\r
</div>\r
\r
<!-- Time Logs -->\r
<div class="container my-4 text-white">\r
  <h3 class="fw-bold">Time Logs for Task #{{ task()?.taskNumber }}</h3>  \r
\r
  @if (timeLogs().length > 0) {\r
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
        @for (log of timeLogs(); track log) {\r
          <tr>\r
            <td>{{ log.hoursSpent }}</td>\r
            <td>{{ log.notes || '-' }}</td>\r
            <td>{{ log.entryDate | date:'short' }}</td>\r
            <td>{{ log.fullName }}</td>\r
          </tr>\r
        }\r
      </tbody>\r
    </table>\r
  } @else {\r
    <p class="text-center mt-3">No logs found for this task.</p>\r
  }\r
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
      logService;
      toastr;
      cd;
      taskId;
      task = signal(null);
      timeLogs = signal([]);
      remainingTime = 0;
      constructor(route, logservice, logService, toastr, cd) {
        this.route = route;
        this.logservice = logservice;
        this.logService = logService;
        this.toastr = toastr;
        this.cd = cd;
      }
      ngOnInit() {
        this.taskId = +this.route.snapshot.paramMap.get("taskId");
        this.loadTask();
      }
      loadTask() {
        this.logService.getTaskById(this.taskId).subscribe({
          next: (res) => {
            this.task.set(res);
            this.cd.detectChanges();
            this.loadTimeLogs();
          },
          error: () => this.toastr.error("Failed to load task details")
        });
      }
      loadTimeLogs() {
        this.logService.getLogsByTaskId(this.taskId).subscribe({
          next: (res) => {
            this.timeLogs.set(res);
            if (res.length > 0) {
              this.remainingTime = res[0].remainingTime ?? 0;
            }
            this.cd.detectChanges();
          },
          error: () => this.toastr.error("Failed to load time logs")
        });
      }
      static ctorParameters = () => [
        { type: ActivatedRoute },
        { type: LogService },
        { type: LogService },
        { type: ToastrService },
        { type: ChangeDetectorRef }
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
