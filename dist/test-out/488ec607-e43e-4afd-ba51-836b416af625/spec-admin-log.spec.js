import {
  ToastrService,
  init_ngx_toastr,
  provideToastr
} from "./chunk-Z6DISCVP.js";
import {
  ActivatedRoute,
  init_router,
  provideRouter
} from "./chunk-BV7CKQ37.js";
import "./chunk-FRUZ4FK4.js";
import "./chunk-RCSXXZBW.js";
import {
  CommonModule,
  init_common
} from "./chunk-R3G6V4HV.js";
import {
  LogService,
  init_log_service
} from "./chunk-RPHLYQ7U.js";
import "./chunk-SM3VFBQT.js";
import {
  init_testing,
  provideHttpClientTesting
} from "./chunk-A3M4VMNY.js";
import {
  init_http,
  provideHttpClient
} from "./chunk-UFGD36PA.js";
import "./chunk-C4EGJ7L3.js";
import {
  ChangeDetectorRef,
  Component,
  TestBed,
  __async,
  __commonJS,
  __decorate,
  __esm,
  init_core,
  init_testing as init_testing2,
  init_tslib_es6,
  provideZonelessChangeDetection,
  signal
} from "./chunk-LIUSSSMZ.js";

// angular:jit:template:src\app\admin\pages\admin-log\admin-log.html
var admin_log_default;
var init_admin_log = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-log\\admin-log.html"() {
    admin_log_default = `<div id="task-details-container" class="container my-3">\r
  @if (task(); as t) {\r
    <div id="task-details-card" class="card bg-dark shadow-sm rounded-4">\r
      <div id="task-header" class="card-header bg-black text-white fw-bold fs-6 rounded-top-4">\r
        Task Details - {{ t.taskNumber }}\r
      </div>\r
      <div id="task-body" class="card-body text-white">\r
\r
        <!-- Title & Project -->\r
        <div id="task-title-project-row" class="row mb-3">\r
          <div id="task-title" class="col-md-6">\r
            <span class="text-secondary">Title :</span>\r
            <span id="task-title-value" class="ms-1">{{ t.title }}</span>\r
          </div>\r
          <div id="task-project" class="col-md-6">\r
            <span class="text-secondary">Project :</span>\r
            <span id="task-project-value" class="ms-1">{{ t.projectName }}</span>\r
          </div>\r
        </div>\r
\r
        <!-- Assigned Info -->\r
        <div id="task-assigned-row" class="row mb-3">\r
          <div id="task-assigned-date" class="col-md-6">\r
            <span class="text-secondary">Assigned Date:</span>\r
            <span id="task-assigned-value" class="ms-1">{{ t.assignedDate | date:'mediumDate' }}</span>\r
          </div>\r
          <div id="task-completion-time" class="col-md-6">\r
            <span class="text-white">Completion Time :</span>\r
            <span id="task-completion-value" class="ms-1">{{ t.completiontime | date:'medium' }}</span>\r
          </div>\r
        </div>\r
\r
        <!-- Current Status & Priority -->\r
        <div id="task-status-priority-row" class="row mb-3">\r
          <div id="task-status" class="col-md-6">\r
            <span class="text-info">Current Status :</span>\r
            <span id="task-status-value" class="ms-1"\r
              [ngClass]="{\r
                'text-success': t.statusId === 3,\r
                'text-info': t.statusId === 2,\r
                'text-warning': t.statusId === 1\r
              }">\r
              {{ t.statusName }}\r
            </span>\r
          </div>\r
          <div id="task-priority" class="col-md-6">\r
            <span class="text-secondary">Priority :</span>\r
            <span id="task-priority-value" class="ms-1"\r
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
        <div id="task-time-row" class="row mb-3">\r
          <div id="task-estimated-time" class="col-md-6">\r
            <span class="text-secondary">Estimated Time :</span>\r
            <span id="task-estimated-value" class="ms-1">{{ t.estimatedTime }} hrs</span>\r
          </div>\r
          <div id="task-remaining-time" class="col-md-6">\r
            <span class="text-warning">Remaining Time :</span>\r
            <span id="task-remaining-value" class="ms-1">{{ remainingTime }} hrs</span>\r
          </div>\r
        </div>\r
\r
        <!-- Description -->\r
        <div id="task-description-row" class="row mb-3">\r
          <div id="task-description" class="col-12">\r
            <span class="text-secondary">Description :</span>\r
            <span id="task-description-value" class="ms-1">{{ t.description }}</span>\r
          </div>\r
        </div>\r
\r
      </div>\r
    </div>\r
  }\r
</div>\r
\r
<!-- Time Logs -->\r
<div id="time-logs-container" class="container my-4 text-white">\r
  <h3 id="time-logs-title" class="fw-bold">Time Logs for Task #{{ task()?.taskNumber }}</h3>  \r
\r
  @if (timeLogs().length > 0) {\r
    <table id="time-logs-table" class="table table-dark table-hover mt-3">\r
      <thead id="time-logs-header" class="table-secondary text-dark">\r
        <tr>\r
          <th id="col-hours">Hours Spent</th>\r
          <th id="col-notes">Notes</th>\r
          <th id="col-entry-date">Entry Date</th>\r
          <th id="col-user">User</th>\r
        </tr>\r
      </thead>\r
      <tbody id="time-logs-body">\r
        @for (log of timeLogs(); track log) {\r
          <tr id="time-log-row-{{ log.entryDate }}">\r
            <td id="log-hours-{{ log.entryDate }}">{{ log.hoursSpent }}</td>\r
            <td id="log-notes-{{ log.entryDate }}">{{ log.notes || '-' }}</td>\r
            <td id="log-date-{{ log.entryDate }}">{{ log.entryDate | date:'short' }}</td>\r
            <td id="log-user-{{ log.entryDate }}">{{ log.fullName }}</td>\r
          </tr>\r
        }\r
      </tbody>\r
    </table>\r
  } @else {\r
    <p id="no-logs-msg" class="text-center mt-3">No logs found for this task.</p>\r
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
      //Initialize admin-log component
      constructor(route, logservice, logService, toastr, cd) {
        this.route = route;
        this.logservice = logservice;
        this.logService = logService;
        this.toastr = toastr;
        this.cd = cd;
      }
      //Get taskId from route parameters and Call loadTask()  when component is ready
      ngOnInit() {
        this.taskId = +this.route.snapshot.paramMap.get("taskId");
        this.loadTask();
      }
      //function for calling api for fetch task from backend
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
      //function for calling api for fetch time logs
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
    init_http();
    init_testing();
    init_core();
    init_testing2();
    init_router();
    init_ngx_toastr();
    init_admin_log3();
    describe("AdminLog", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [AdminLog],
          providers: [
            provideZonelessChangeDetection(),
            provideRouter([]),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideToastr()
          ]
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
