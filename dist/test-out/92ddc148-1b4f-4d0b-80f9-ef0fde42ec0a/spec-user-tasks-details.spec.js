import {
  UserService,
  init_user_service
} from "./chunk-2OXQI6LU.js";
import {
  ToastrService,
  init_ngx_toastr
} from "./chunk-QXUXGX6Q.js";
import {
  FormsModule,
  init_forms
} from "./chunk-4M3EI5FK.js";
import {
  ActivatedRoute,
  RouterModule,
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
  computed,
  init_core,
  init_testing,
  init_tslib_es6,
  signal
} from "./chunk-YL74UTUW.js";

// angular:jit:template:src\app\user\pages\user-tasks-details\user-tasks-details.html
var user_tasks_details_default;
var init_user_tasks_details = __esm({
  "angular:jit:template:src\\app\\user\\pages\\user-tasks-details\\user-tasks-details.html"() {
    user_tasks_details_default = `<div class="container my-3">\r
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
          <span class="text-white">Title :</span>\r
          <span class="ms-1">{{ t.title }}</span>\r
        </div>\r
        <div class="col-md-6">\r
          <span class="text-white">Project :</span>\r
          <span class="ms-1">{{ t.projectName }}</span>\r
        </div>\r
      </div>\r
\r
      <!-- Assigned Info -->\r
      <div class="row mb-3">\r
        <div class="col-md-6">\r
          <span class="text-white">Assigned Date:</span>\r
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
          <span class="status-badge ms-1 fs-6" [ngClass]="{\r
                'text-success': t.statusId === 3,\r
                'text-info': t.statusId === 2,\r
                'text-warning': t.statusId === 1\r
              }">\r
            {{ t.statusName }}\r
          </span>\r
        </div>\r
        <div class="col-md-6">\r
          <span class="text-info">Priority :</span>\r
          <span class="priority-badge ms-1" [ngClass]="{\r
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
          <span class="text-white">Estimated Time :</span>\r
          <span class="ms-1">{{ t.estimatedTime }} hrs</span>\r
        </div>\r
        <div class="col-md-6">\r
          <span class="text-warning">Remaining Time :</span>\r
          <span class="ms-1">{{ remainingTime() }} hrs</span>\r
        </div>\r
      </div>\r
\r
      <!-- Description -->\r
      <div class="row mb-3">\r
        <div class="col-12">\r
          <span class="text-white">Description :</span>\r
          <span class="ms-1">{{ t.description }}</span>\r
        </div>\r
      </div>\r
\r
      <!-- Status Update Dropdown -->\r
      <div class="row mt-4">\r
        <div class="col-md-6">\r
          <label class="form-label text-white">Update Status</label>\r
          <div class="input-group">\r
            <select class="form-select bg-dark text-white border-secondary" [(ngModel)]="selectedStatusId">\r
              @for (s of statuses(); track s.statusId) {\r
              <option [ngValue]="s.statusId">\r
                {{ s.statusName }}\r
              </option>\r
              }\r
            </select>\r
            <button class="btn btn-warning" (click)="updateStatus()">\r
              Confirm\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
\r
    </div>\r
  </div>\r
  }\r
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
        <input type="number" step="0.25" min="0.25" class="form-control bg-white text-dark border-secondary"\r
          [(ngModel)]="newLogHours" placeholder="Hours spent" />\r
      </div>\r
      <div class="col-md-5">\r
        <input type="text" class="form-control bg-white text-dark border-secondary" [(ngModel)]="newLogNotes"\r
          placeholder="Notes" (input)="onNewLogNotesInput($event)" maxlength="300" />\r
\r
        @if (newLogNotes.length === 300) {\r
        <small class="text-danger">\r
          Notes cannot exceed 300 characters.\r
        </small>\r
        }\r
      </div>\r
      <div class="col-md-4 d-grid">\r
        <button class="btn btn-warning" (click)="addTimeLog()">Add Log</button>\r
      </div>\r
    </div>\r
\r
    <!-- Logs List -->\r
    @if (timeLogs().length > 0) {\r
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
        @for (log of timeLogs(); track log.timeLogId) {\r
        <tr>\r
          <td>{{ log.hoursSpent }}</td>\r
          <td>{{ log.entryDate | date:'medium' }}</td>\r
          <td>{{ log.notes || '-' }}</td>\r
          <td>{{ log.fullName }}</td>\r
        </tr>\r
        }\r
      </tbody>\r
    </table>\r
    } @else {\r
    <p class="text-secondary mb-0">No time logs yet.</p>\r
    }\r
\r
  </div>\r
</div>\r
\r
<!-- Loading Message -->\r
<div class="container my-4 text-center text-secondary">\r
  @if (!task()) {\r
  Loading task details...\r
  }\r
</div>`;
  }
});

// angular:jit:style:src\app\user\pages\user-tasks-details\user-tasks-details.css
var user_tasks_details_default2;
var init_user_tasks_details2 = __esm({
  "angular:jit:style:src\\app\\user\\pages\\user-tasks-details\\user-tasks-details.css"() {
    user_tasks_details_default2 = "/* src/app/user/pages/user-tasks-details/user-tasks-details.css */\n.status-badge,\n.priority-badge {\n  display: inline-block;\n  padding: 4px 12px;\n  margin-left: 6px;\n  border-radius: 6px;\n  font-weight: 600;\n  font-size: 0.9rem;\n  border: 2px solid;\n}\n.status-todo {\n  background-color: #ffc107;\n  color: #000;\n}\n.status-inprogress {\n  background-color: #0dcaf0;\n  color: #000;\n}\n.status-complete {\n  background-color: #198754;\n  color: #fff;\n}\n.priority-low {\n  background-color: #198754;\n  color: #fff;\n}\n.priority-medium {\n  background-color: #ffc107;\n  color: #000;\n}\n.priority-high {\n  background-color: #dc3545;\n  color: #fff;\n}\n/*# sourceMappingURL=user-tasks-details.css.map */\n";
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
      task = signal(null);
      timeLogs = signal([]);
      statuses = signal([]);
      selectedStatus = null;
      newLogHours = 0;
      newLogNotes = "";
      selectedStatusId = 0;
      remainingTime = computed(() => {
        const task = this.task();
        const logs = this.timeLogs();
        if (!task)
          return 0;
        const totalLogged = logs.reduce((sum, log) => sum + log.hoursSpent, 0);
        return task.estimatedTime - totalLogged;
      });
      constructor(route, userservice, toastr, cd) {
        this.route = route;
        this.userservice = userservice;
        this.toastr = toastr;
        this.cd = cd;
      }
      ngOnInit() {
        this.taskId = Number(this.route.snapshot.paramMap.get("id"));
        this.loadStatuses();
        this.loadTask();
      }
      loadStatuses() {
        this.userservice.getStatuses().subscribe({
          next: (res) => {
            this.statuses.set(res);
            const currentTask = this.task();
            if (currentTask) {
              this.selectedStatusId = currentTask.statusId;
            }
          }
        });
      }
      loadTask() {
        this.userservice.getTaskById(this.taskId).subscribe({
          next: (res) => {
            this.task.set(res);
            this.selectedStatusId = res.statusId;
            this.loadTimeLogs();
          }
        });
      }
      updateStatus() {
        const task = this.task();
        if (!task)
          return;
        const currentStatusId = task.statusId;
        const newStatusId = this.selectedStatusId;
        console.log("currentStatusId:", currentStatusId, "newStatusId:", newStatusId);
        if (currentStatusId === newStatusId) {
          this.toastr.warning("Task is already in this status.");
          return;
        }
        if (currentStatusId === 1 && newStatusId === 3) {
          this.toastr.error("Cannot mark task as Complete from To Do.");
          this.resetSelectedStatus();
          return;
        }
        if (currentStatusId === 2 && newStatusId === 3 && this.timeLogs().length === 0) {
          this.toastr.error("Cannot mark task as Complete without any time logs.");
          this.resetSelectedStatus();
          return;
        }
        if (currentStatusId === 3 && (newStatusId === 1 || newStatusId === 2)) {
          this.toastr.error("Cannot move task backward from Complete.");
          this.resetSelectedStatus();
          return;
        }
        if (currentStatusId === 2 && newStatusId === 1) {
          this.toastr.error("Cannot move task back to To Do from In Progress.");
          this.resetSelectedStatus();
          return;
        }
        const dto = { statusId: newStatusId };
        this.userservice.updateTaskStatusUser(this.taskId, dto).subscribe({
          next: () => {
            this.toastr.success("Status updated successfully");
            this.loadTask();
          },
          error: (err) => {
            const msg = err.error?.error || err.error?.message || "Unknown error";
            this.toastr.error("Failed to update status: " + msg);
            this.resetSelectedStatus();
          }
        });
      }
      resetSelectedStatus() {
        const task = this.task();
        if (!task)
          return;
        setTimeout(() => {
          this.selectedStatusId = task.statusId;
          this.cd.detectChanges();
        });
      }
      addTimeLog() {
        const task = this.task();
        if (!task)
          return;
        if (task.statusId === 1 || task.statusId === 3) {
          this.toastr.error("Cannot add time log in current status.");
          return;
        }
        if (!this.newLogHours || this.newLogHours <= 0) {
          this.toastr.error("Hours spent must be greater than 0.");
          return;
        }
        if (this.newLogHours > this.remainingTime()) {
          this.toastr.error(`Hours cannot exceed remaining time (${this.remainingTime()} hrs).`);
          return;
        }
        const decimalPart = Number((this.newLogHours % 1).toFixed(2));
        const allowedFractions = [0, 0.25, 0.5, 0.75];
        if (!allowedFractions.includes(decimalPart)) {
          this.toastr.error("Only .00, .25, .50, .75 are allowed");
          return;
        }
        const dto = { taskId: this.taskId, hoursSpent: this.newLogHours, notes: this.newLogNotes };
        this.userservice.addTimeLog(dto).subscribe({
          next: () => {
            this.toastr.success("Time log added");
            this.newLogHours = 0;
            this.newLogNotes = "";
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
          next: (res) => this.timeLogs.set(res),
          error: () => this.toastr.error("Failed to load time logs")
        });
      }
      onNewLogNotesInput(event) {
        const input = event.target;
        if (input.value.length > 300)
          input.value = input.value.substring(0, 300);
        this.newLogNotes = input.value;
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
