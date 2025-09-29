import {
  UserService,
  init_user_service
} from "./chunk-W37SV33I.js";
import {
  FormsModule,
  init_forms
} from "./chunk-EA4Q7TEU.js";
import {
  ToastrService,
  init_ngx_toastr
} from "./chunk-RYUQCCTG.js";
import {
  ActivatedRoute,
  RouterModule,
  init_router
} from "./chunk-OM7ZHWLR.js";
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

// angular:jit:template:src\app\user\pages\user-tasks-details\user-tasks-details.html
var user_tasks_details_default;
var init_user_tasks_details = __esm({
  "angular:jit:template:src\\app\\user\\pages\\user-tasks-details\\user-tasks-details.html"() {
    user_tasks_details_default = `<div class="container my-3" *ngIf="task as t">\r
  <div class="card bg-dark shadow-sm rounded-4">\r
    <div class="card-header bg-black text-white fw-bold fs-6 rounded-top-4">\r
      Task Details - {{ t.taskNumber }}\r
    </div>\r
    <div class="card-body text-white">\r
\r
      <!-- Title & Project -->\r
      <div class="row mb-3">\r
        <div class="col-md-6">\r
          <span class="text-secondary">Title:</span>\r
          <span class="ms-1">{{ t.title }}</span>\r
        </div>\r
        <div class="col-md-6">\r
          <span class="text-secondary">Project:</span>\r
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
      </div>\r
\r
      <!-- Current Status & Priority -->\r
      <div class="row mb-3">\r
        <div class="col-md-6">\r
          <span class="text-secondary">Current Status:</span>\r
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
          <span class="text-secondary">Priority:</span>\r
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
          <span class="text-secondary">Estimated Time:</span>\r
          <span class="ms-1">{{ t.estimatedTime }} hrs</span>\r
        </div>\r
        <div class="col-md-6">\r
          <span class="text-secondary">Remaining Time:</span>\r
          <span class="ms-1">{{ t.remainingTime }}  hrs</span>\r
        </div>\r
      </div>\r
\r
      <!-- Description -->\r
      <div class="row mb-3">\r
        <div class="col-12">\r
          <span class="text-secondary">Description:</span>\r
          <span class="ms-1">{{ t.description }}</span>\r
        </div>\r
      </div>\r
\r
      <!-- Status Update Dropdown -->\r
      <div class="row mt-4">\r
        <div class="col-md-6">\r
          <label class="form-label text-white">Update Status</label>\r
          <select class="form-select bg-dark text-white border-secondary"\r
                  [(ngModel)]="selectedStatusId"\r
                  (change)="updateStatus()">\r
            <option [value]="2" *ngIf="task.statusId === 1">In Progress</option>\r
            <option [value]="3" *ngIf="task.statusId === 2">Completed</option>\r
          </select>\r
        </div>\r
      </div>\r
\r
    </div>\r
  </div>\r
</div>\r
\r
<!-- Time Log Section -->\r
<div class="card bg-dark shadow-sm rounded-4 mt-4">\r
  <div class="card-header bg-black text-white fw-bold fs-6 rounded-top-4">\r
    Time Logs\r
  </div>\r
  <div class="card-body text-white">\r
\r
    <!-- Add New Log -->\r
    <div class="row g-2 align-items-center mb-3">\r
      <div class="col-md-3">\r
        <input type="text"\r
               class="form-control bg-white text-dark border-secondary"\r
               [(ngModel)]="newLogHours"\r
               placeholder="Hours spent" />\r
      </div>\r
      <div class="col-md-5">\r
        <input type="text"\r
               class="form-control bg-white text-dark border-secondary"\r
               [(ngModel)]="newLogNotes"\r
               placeholder="Notes (optional)" />\r
      </div>\r
      <div class="col-md-4 d-grid">\r
        <button class="btn btn-warning" (click)="addTimeLog()">Add Log</button>\r
      </div>\r
    </div>\r
\r
    <!-- Logs List -->\r
    <div *ngIf="timeLogs.length > 0; else noLogs">\r
      <table class="table table-dark table-bordered table-sm text-center align-middle">\r
        <thead class="table-secondary text-dark">\r
          <tr>\r
            <th>Hours</th>\r
            <th>Date</th>\r
            <th>Notes</th>\r
            <th>User</th>\r
          </tr>\r
        </thead>\r
        <tbody>\r
          <tr *ngFor="let log of timeLogs">\r
            <td>{{ log.hoursSpent }}</td>\r
            <td>{{ log.entryDate | date:'medium' }}</td>\r
            <td>{{ log.notes || '-' }}</td>\r
            <td>{{ log.fullName}}</td>\r
          </tr>\r
        </tbody>\r
      </table>\r
    </div>\r
    <ng-template #noLogs>\r
      <p class="text-secondary mb-0">No time logs yet.</p>\r
    </ng-template>\r
\r
  </div>\r
</div>\r
\r
<!-- Loading Message -->\r
<div class="container my-4 text-center text-secondary" *ngIf="!task">\r
  Loading task details...\r
</div>\r
`;
  }
});

// angular:jit:style:src\app\user\pages\user-tasks-details\user-tasks-details.css
var user_tasks_details_default2;
var init_user_tasks_details2 = __esm({
  "angular:jit:style:src\\app\\user\\pages\\user-tasks-details\\user-tasks-details.css"() {
    user_tasks_details_default2 = "/* src/app/user/pages/user-tasks-details/user-tasks-details.css */\n/*# sourceMappingURL=user-tasks-details.css.map */\n";
  }
});

// src/app/user/pages/user-tasks-details/user-tasks-details.ts
var UserTasksDetails;
var init_user_tasks_details3 = __esm({
  "src/app/user/pages/user-tasks-details/user-tasks-details.ts"() {
    "use strict";
    init_tslib_es6();
    init_user_tasks_details();
    init_user_tasks_details2();
    init_common();
    init_core();
    init_forms();
    init_router();
    init_user_service();
    init_ngx_toastr();
    UserTasksDetails = class UserTasksDetails2 {
      route;
      userservice;
      toastr;
      cd;
      taskId;
      task = null;
      newLogHours = 0;
      selectedStatusId = null;
      timeLogs = [];
      newLogNotes = "";
      constructor(route, userservice, toastr, cd) {
        this.route = route;
        this.userservice = userservice;
        this.toastr = toastr;
        this.cd = cd;
      }
      ngOnInit() {
        this.taskId = Number(this.route.snapshot.paramMap.get("id"));
        this.loadTask();
        this.cd.detectChanges();
      }
      loadTask() {
        this.userservice.getTaskById(this.taskId).subscribe({
          next: (res) => {
            console.log("Task response:", res);
            this.task = res;
            this.cd.detectChanges();
            this.loadTimeLogs();
          },
          error: () => this.toastr.error("Failed to load task")
        });
      }
      updateStatus() {
        if (!this.selectedStatusId)
          return;
        const dto = {
          statusId: this.selectedStatusId
        };
        this.userservice.updateTaskStatusUser(this.task.taskId, dto).subscribe({
          next: () => {
            this.toastr.success("Status updated successfully");
            this.loadTask();
          },
          error: (err) => {
            const msg = err.error?.error || err.error?.message || "Unknown error";
            this.toastr.error("Failed to update status: " + msg);
          }
        });
      }
      addTimeLog() {
        const decimalPart = this.newLogHours % 1;
        const allowedFractions = [0, 0.25, 0.5, 0.75];
        if (!allowedFractions.includes(decimalPart)) {
          this.toastr.error("Only 0, 0.25, 0.5, 0.75 allowed after decimal");
          return;
        }
        const dto = {
          taskId: this.taskId,
          hoursSpent: this.newLogHours,
          notes: this.newLogNotes
        };
        this.userservice.addTimeLog(dto).subscribe({
          next: () => {
            this.toastr.success("Time log added");
            this.newLogHours = 0;
            this.loadTimeLogs();
            this.cd.markForCheck();
          },
          error: (err) => {
            const msg = err.error?.error || err.error?.message || "Failed to add time log";
            this.toastr.error(msg);
          }
        });
      }
      loadTimeLogs() {
        this.userservice.getLogsByTaskId(this.taskId).subscribe({
          next: (res) => {
            console.log("Time logs:", res);
            this.timeLogs = res;
            if (this.task && this.timeLogs.length > 0) {
              this.task.remainingTime = this.timeLogs[0].remainingTime;
            }
            this.cd.detectChanges();
          },
          error: () => this.toastr.error("Failed to load time logs")
        });
      }
      static ctorParameters = () => [
        { type: ActivatedRoute },
        { type: UserService },
        { type: ToastrService },
        { type: ChangeDetectorRef }
      ];
    };
    UserTasksDetails = __decorate([
      Component({
        selector: "app-user-tasks-details",
        imports: [CommonModule, FormsModule, RouterModule],
        template: user_tasks_details_default,
        styles: [user_tasks_details_default2]
      })
    ], UserTasksDetails);
  }
});

// src/app/user/pages/user-tasks-details/user-tasks-details.spec.ts
var require_user_tasks_details_spec = __commonJS({
  "src/app/user/pages/user-tasks-details/user-tasks-details.spec.ts"(exports) {
    init_testing();
    init_user_tasks_details3();
    describe("UserTasksDetails", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [UserTasksDetails]
        }).compileComponents();
        fixture = TestBed.createComponent(UserTasksDetails);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_user_tasks_details_spec();
//# sourceMappingURL=spec-user-tasks-details.spec.js.map
