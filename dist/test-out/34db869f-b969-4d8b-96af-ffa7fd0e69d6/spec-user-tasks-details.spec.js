import {
  UserService,
  init_user_service
} from "./chunk-JV67H5IN.js";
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
  ActivatedRoute,
  RouterModule,
  init_router,
  provideRouter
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
  computed,
  init_core,
  init_testing,
  init_tslib_es6,
  provideZonelessChangeDetection,
  signal
} from "./chunk-PZGGOV44.js";

// angular:jit:template:src\app\user\pages\user-tasks-details\user-tasks-details.html
var user_tasks_details_default;
var init_user_tasks_details = __esm({
  "angular:jit:template:src\\app\\user\\pages\\user-tasks-details\\user-tasks-details.html"() {
    user_tasks_details_default = `<div class="container my-3" id="task-detail-container">\r
\r
  @if (task(); as t) {\r
  <div class="card bg-dark shadow-sm rounded-4" id="task-card-{{t.taskId}}">\r
    <div class="card-header bg-white text-dark fw-bold fs-6 rounded-top-4" id="task-card-header-{{t.taskId}}">\r
      Task Details - {{ t.taskNumber }}\r
    </div>\r
    <div class="detail-box text-white" id="task-card-body-{{t.taskId}}">\r
\r
      <!-- Title & Project -->\r
      <div class="row mb-3">\r
        <div class="col-md-6">\r
          <span class="text-white">Title :</span>\r
          <span class="ms-1" id="task-title-{{t.taskId}}">{{ t.title }}</span>\r
        </div>\r
        <div class="col-md-6">\r
          <span class="text-white">Project :</span>\r
          <span class="ms-1" id="task-project-{{t.taskId}}">{{ t.projectName }}</span>\r
        </div>\r
      </div>\r
\r
      <!-- Assigned Info -->\r
      <div class="row mb-3">\r
        <div class="col-md-6">\r
          <span class="text-white">Assigned Date:</span>\r
          <span class="ms-1" id="task-assigned-date-{{t.taskId}}">{{ t.assignedDate | date:'mediumDate' }}</span>\r
        </div>\r
        <div class="col-md-6">\r
          <span class="text-white">Completion Time :</span>\r
          <span class="ms-1" id="task-completion-time-{{t.taskId}}">{{ t.completiontime | date:'medium' }}</span>\r
        </div>\r
      </div>\r
\r
      <!-- Current Status & Priority -->\r
      <div class="row mb-3">\r
        <div class="col-md-6">\r
          <span class="text-white">Current Status :</span>\r
          <span class="status-badge fw-bold" id="task-status-{{t.taskId}}" [ngClass]="{\r
                'text-success': t.statusId === 3,\r
                'text-info': t.statusId === 2,\r
                'text-warning': t.statusId === 1\r
              }">{{ t.statusName }}</span>\r
        </div>\r
        <div class="col-md-6">\r
          <span class="text-white">Priority :</span>\r
          <span class="priority-badge fw-bold " id="task-priority-{{t.taskId}}" [ngClass]="{\r
                'text-danger': t.priorityId === 3,\r
                'text-warning': t.priorityId === 2,\r
                'text-success': t.priorityId === 1\r
              }">{{ t.priorityName }}</span>\r
        </div>\r
      </div>\r
\r
      <!-- Estimated & Remaining Time -->\r
      <div class="row mb-3">\r
        <div class="col-md-6">\r
          <span class="text-white">Estimated Time :</span>\r
          <span class="ms-1 text-success fw-bold" id="task-estimated-time-{{t.taskId}}">{{ t.estimatedTime }} hrs</span>\r
        </div>\r
        <div class="col-md-6">\r
          <span class="text-white">Remaining Time :</span>\r
          <span class=" text-warning fw-bold ms-1" id="task-remaining-time-{{t.taskId}}">{{ remainingTime() }} hrs</span>\r
        </div>\r
      </div>\r
\r
      <!-- Description -->\r
      <div class="row mb-3">\r
        <div class="col-12">\r
          <span class="text-white">Description :</span>\r
          <span class="ms-1" id="task-description-{{t.taskId}}">{{ t.description }}</span>\r
        </div>\r
      </div>\r
\r
      <!-- Status Update Dropdown -->\r
      <div class="row mt-4">\r
        <div class="col-md-6">\r
          <label class="form-label text-white" for="update-status-{{t.taskId}}">Update Status</label>\r
          <div class="input-group">\r
            <select class="form-select bg-dark text-white border-secondary" id="update-status-{{t.taskId}}"\r
                    [(ngModel)]="selectedStatusId">\r
              @for (s of statuses(); track s.statusId) {\r
              <option [ngValue]="s.statusId" id="status-option-{{s.statusId}}">\r
                {{ s.statusName }}\r
              </option>\r
              }\r
            </select>\r
            <button class="btn btn-warning" id="status-update-btn-{{t.taskId}}" (click)="updateStatus()">\r
              Confirm\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
\r
    </div>\r
  </div>\r
  }\r
\r
</div>\r
\r
<!-- Time Log Section -->\r
<div class="card bg-dark shadow-sm rounded-4 mt-4" id="time-log-card">\r
  <div class="card-header bg-black text-white fw-bold fs-6 rounded-top-4" id="time-log-card-header">\r
    Time Logs\r
  </div>\r
  <div class="card-body text-white" id="time-log-card-body">\r
\r
    <!-- Add New Log -->\r
    <div class="row g-2 align-items-center mb-3">\r
      <div class="col-md-3">\r
        <input type="number" step="0.25" min="0.25" class="form-control bg-white text-dark border-secondary"\r
               id="new-log-hours" [(ngModel)]="newLogHours" placeholder="Hours spent" />\r
      </div>\r
      <div class="col-md-5">\r
        <input type="text" class="form-control bg-white text-dark border-secondary" id="new-log-notes"\r
               [(ngModel)]="newLogNotes" placeholder="Notes" (input)="onNewLogNotesInput($event)" maxlength="300" />\r
\r
        @if (newLogNotes.length === 300) {\r
        <small class="text-danger" id="new-log-warning">\r
          Notes cannot exceed 300 characters.\r
        </small>\r
        }\r
      </div>\r
      <div class="col-md-4 d-grid">\r
        <button class="btn btn-warning" id="add-log-btn" (click)="addTimeLog()">Add Log</button>\r
      </div>\r
    </div>\r
\r
    <!-- Logs List -->\r
    @if (timeLogs().length > 0) {\r
    <table class="table table-dark table-bordered table-sm text-center align-middle" id="time-log-table">\r
      <thead class="table-secondary text-dark">\r
        <tr>\r
          <th id="th-log-hours">Hours</th>\r
          <th id="th-log-date">Date</th>\r
          <th id="th-log-notes">Notes</th>\r
          <th id="th-log-user">User</th>\r
        </tr>\r
      </thead>\r
      <tbody>\r
        @for (log of timeLogs(); track log.timeLogId) {\r
        <tr id="log-row-{{log.timeLogId}}">\r
          <td id="log-hours-{{log.timeLogId}}">{{ log.hoursSpent }}</td>\r
          <td id="log-date-{{log.timeLogId}}">{{ log.entryDate | date:'medium' }}</td>\r
          <td id="log-notes-{{log.timeLogId}}">{{ log.notes || '-' }}</td>\r
          <td id="log-user-{{log.timeLogId}}">{{ log.fullName }}</td>\r
        </tr>\r
        }\r
      </tbody>\r
    </table>\r
    } @else {\r
    <p class="text-secondary mb-0" id="no-logs-msg">No time logs yet.</p>\r
    }\r
\r
  </div>\r
</div>\r
\r
<!-- Loading Message -->\r
<div class="container my-4 text-center text-secondary" id="loading-msg">\r
  @if (!task()) {\r
  Loading task details...\r
  }\r
</div>\r
`;
  }
});

// angular:jit:style:src\app\user\pages\user-tasks-details\user-tasks-details.css
var user_tasks_details_default2;
var init_user_tasks_details2 = __esm({
  "angular:jit:style:src\\app\\user\\pages\\user-tasks-details\\user-tasks-details.css"() {
    user_tasks_details_default2 = "/* src/app/user/pages/user-tasks-details/user-tasks-details.css */\n.status-badge,\n.priority-badge {\n  display: inline-block;\n  padding: 4px 12px;\n  margin-left: 6px;\n  border-radius: 6px;\n  font-weight: 600;\n  font-size: 0.9rem;\n  border: 2px solid;\n}\n.status-todo {\n  background-color: #ffc107;\n  color: #000;\n}\n.status-inprogress {\n  background-color: #0dcaf0;\n  color: #000;\n}\n.status-complete {\n  background-color: #198754;\n  color: #fff;\n}\n.priority-low {\n  background-color: #198754;\n  color: #fff;\n}\n.priority-medium {\n  background-color: #ffc107;\n  color: #000;\n}\n.priority-high {\n  background-color: #dc3545;\n  color: #fff;\n}\n.detail-box {\n  background-color: rgb(5, 2, 9);\n  color: white;\n  font-size: large;\n  flex: 1 1 auto;\n  padding: 1rem;\n}\n/*# sourceMappingURL=user-tasks-details.css.map */\n";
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
      //Holds the current task data
      timeLogs = signal([]);
      //Stores all time log entries
      statuses = signal([]);
      //Stores all possible task statuses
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
      //Initializes taskId, loads available statuses, and loads the current task
      ngOnInit() {
        this.taskId = Number(this.route.snapshot.paramMap.get("id"));
        this.loadStatuses();
        this.loadTask();
      }
      //Fetches all possible task statuses from the backend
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
      //Fetches the current task by taskId
      loadTask() {
        this.userservice.getTaskById(this.taskId).subscribe({
          next: (res) => {
            this.task.set(res);
            this.selectedStatusId = res.statusId;
            this.loadTimeLogs();
          }
        });
      }
      //Updates the task status if transition rules allow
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
      //Resets selectedStatusId to the current task’s status
      resetSelectedStatus() {
        const task = this.task();
        if (!task)
          return;
        setTimeout(() => {
          this.selectedStatusId = task.statusId;
          this.cd.detectChanges();
        });
      }
      //Adds a new time log for the task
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
      //Loads all time logs for the task
      loadTimeLogs() {
        this.userservice.getLogsByTaskId(this.taskId).subscribe({
          next: (res) => this.timeLogs.set(res),
          error: () => this.toastr.error("Failed to load time logs")
        });
      }
      //validation on notes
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
    init_http();
    init_testing2();
    init_core();
    init_testing();
    init_router();
    init_ngx_toastr();
    init_user_tasks_details3();
    describe("UserTasksDetails", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [UserTasksDetails],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideToastr(),
            provideRouter([])
          ]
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
