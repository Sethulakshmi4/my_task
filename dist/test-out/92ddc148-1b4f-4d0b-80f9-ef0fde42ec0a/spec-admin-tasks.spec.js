import {
  require_sweetalert2_all
} from "./chunk-JDGNFRBS.js";
import {
  ToastrService,
  init_ngx_toastr
} from "./chunk-QXUXGX6Q.js";
import {
  SearchBox,
  init_search_box
} from "./chunk-D2TZ7YL5.js";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
  init_forms
} from "./chunk-4M3EI5FK.js";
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
import {
  Taskservice,
  init_taskservice
} from "./chunk-QST5NNC6.js";
import "./chunk-3DAWHHBA.js";
import "./chunk-YM32EHUT.js";
import "./chunk-W3TNBOFL.js";
import {
  ChangeDetectorRef,
  Component,
  HostListener,
  TestBed,
  __async,
  __commonJS,
  __decorate,
  __esm,
  __toESM,
  init_core,
  init_testing,
  init_tslib_es6,
  signal
} from "./chunk-YL74UTUW.js";

// angular:jit:template:src\app\admin\pages\admin-tasks\admin-tasks.html
var admin_tasks_default;
var init_admin_tasks = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-tasks\\admin-tasks.html"() {
    admin_tasks_default = `<div class="container my-4 text-white">\r
  <div class="d-flex justify-content-between align-items-center mb-3">\r
    <h3 class="fw-bold">Tasks</h3>\r
    <button class="btn btn-warning" (click)="toggleForm()">\r
      {{ toggleButtonText() }}\r
    </button>\r
  </div>\r
\r
\r
\r
  <!-- Task Form (Create / Edit) -->\r
  @if (showForm) {\r
  <div class="card bg-dark text-white shadow-sm p-4 mb-4 rounded-4 border-0">\r
    <form [formGroup]="taskForm" (ngSubmit)="submitTask()">\r
\r
      <!-- Task Number -->\r
      <div class="mb-3">\r
        <label class="form-label">Task Number</label>\r
        <input id="taskNumber" type="text" class="form-control" formControlName="taskNumber"\r
          placeholder="Enter task number" (input)="ensurePrefix($event)"\r
          [class.is-invalid]="( f['taskNumber'].invalid) && (f['taskNumber'].touched || f['taskNumber'].dirty || submitted)"\r
          (input)="onInputMaxLength($event, 8)" [readonly]="isEditMode" />\r
        <small class="text-white">\r
          {{ taskForm.get('taskNumber')?.value?.length || 0 }}/8 characters\r
        </small>\r
        @if (taskForm.get('taskNumber')?.invalid && (taskForm.get('taskNumber')?.dirty ||\r
        taskForm.get('taskNumber')?.touched)) {\r
        <div class="text-danger small mt-1">\r
          @if (taskForm.get('taskNumber')?.errors?.['required']) {\r
          <div>Task number is required.</div>\r
          }\r
          @if (taskForm.get('taskNumber')?.errors?.['patternInvalid']) {\r
          <div>{{ taskForm.get('taskNumber')?.errors?.['patternInvalid'] }}</div>\r
          }\r
          @if (taskForm.get('taskNumber')?.errors?.['lengthInvalid']) {\r
          <div>{{ taskForm.get('taskNumber')?.errors?.['lengthInvalid'] }}</div>\r
          }\r
        </div>\r
        }\r
      </div>\r
\r
      <!-- Title -->\r
      <div class="mb-3">\r
        <label class="form-label">Title</label>\r
        <input id="title" type="text" class="form-control" formControlName="title"\r
          [class.is-invalid]="( f['title'].invalid) && (f['title'].touched || f['title'].dirty || submitted)"\r
          placeholder="Enter task title" (input)="onInputMaxLength($event, 60)" />\r
        <small class="text-white">\r
          {{ taskForm.get('title')?.value?.length || 0 }}/60 characters\r
        </small>\r
        @if (taskForm.get('title')?.invalid && (taskForm.get('title')?.dirty || taskForm.get('title')?.touched)) {\r
        <div class="text-danger small mt-1">\r
          @if (taskForm.get('title')?.errors?.['required']) {\r
          <div>Title is required.</div>\r
          }\r
          @if (taskForm.get('title')?.errors?.['minlength']) {\r
          <div>At least 3 characters are required.</div>\r
          }\r
          @if (taskForm.get('title')?.errors?.['maxlength']) {\r
          <div>Title cannot exceed 60 characters. </div>\r
          }\r
          @if (taskForm.get('title')?.errors?.['zeroNotAllowed']) {\r
          <div>Title cannot be "0".</div>\r
          }\r
        </div>\r
        }\r
      </div>\r
\r
      <!-- Description -->\r
      <div class="mb-3">\r
        <label class="form-label">Description</label>\r
        <textarea class="form-control" id="description" formControlName="description" placeholder="Enter description"\r
          [class.is-invalid]="( f['description'].invalid) && (f['description'].touched || f['description'].dirty || submitted)"\r
          (input)="onInputMaxLength($event, 1000)"></textarea>\r
        <small class="text-white">\r
          {{ taskForm.get('description')?.value?.length || 0 }}/1000 characters\r
        </small>\r
        @if (taskForm.get('description')?.invalid && (taskForm.get('description')?.dirty ||\r
        taskForm.get('description')?.touched)) {\r
        <div class="text-danger small mt-1">\r
          @if (taskForm.get('description')?.errors?.['required']) {\r
          <div>Description is required.</div>\r
          }\r
          @if (taskForm.get('description')?.errors?.['minlength']) {\r
          <div>At least 5 characters are required.</div>\r
          }\r
          @if (taskForm.get('description')?.errors?.['maxlength']) {\r
          <div>Description cannot exceed 1000 characters. </div>\r
          }\r
          @if (taskForm.get('description')?.errors?.['zeroNotAllowed']) {\r
          <div>Description cannot be "0".</div>\r
          }\r
        </div>\r
        }\r
      </div>\r
\r
\r
      <!-- Estimated Time Picker -->\r
      <div class="mb-3">\r
        <label class="form-label">Estimated Time</label>\r
\r
        <!-- Time Picker Input -->\r
        <div class="time-picker-input position-relative">\r
          <div class="form-control d-flex justify-content-between align-items-center py-2" (click)="toggleTimePicker()"\r
            [class.is-invalid]="(f['estimatedTime'].invalid) && (f['estimatedTime'].touched || f['estimatedTime'].dirty || submitted)"\r
            [class.time-selected]="selectedHours > 0 || selectedMinutes > 0">\r
            <span class="time-display">{{ getDisplayTime() }}</span>\r
            <i class="bi bi-clock fs-5 text-dark"></i>\r
          </div>\r
\r
          <!-- Time Picker Dropdown -->\r
          @if (showTimePicker) {\r
          <div\r
            class="time-picker-container card bg-dark border-dark position-absolute top-100 start-0 end-0 mt-1 z-3 shadow-lg">\r
            <div class="card-body p-3">\r
\r
              <!-- Quick Selection Buttons -->\r
              <div class="quick-selection mb-3">\r
                <h6 class="text-white mb-2">Quick Select</h6>\r
                <div class="d-flex flex-wrap gap-2">\r
                  <button type="button" class="btn btn-outline-info btn-sm" (click)="selectQuickTime(1)">1\r
                    hour</button>\r
                  <button type="button" class="btn btn-outline-info btn-sm" (click)="selectQuickTime(2)">2\r
                    hours</button>\r
                  <button type="button" class="btn btn-outline-info btn-sm" (click)="selectQuickTime(4)">4\r
                    hours</button>\r
                  <button type="button" class="btn btn-outline-info btn-sm" (click)="selectQuickTime(8)">8\r
                    hours</button>\r
                  <button type="button" class="btn btn-outline-info btn-sm" (click)="selectQuickTime(1, 30)">1.5\r
                    hours</button>\r
                </div>\r
              </div>\r
\r
              <!-- Hours Selection -->\r
              <div class="hours-selection mb-3">\r
                <h6 class="text-white mb-2">Hours</h6>\r
                <div class="hours-grid">\r
                  @for (hour of hours; track hour) {\r
                  <button type="button" class="hour-btn btn btn-outline-light"\r
                    [class.btn-warning]="selectedHours === hour" [class.text-dark]="selectedHours === hour"\r
                    (click)="selectHour(hour)">\r
                    {{ hour }}\r
                  </button>\r
                  }\r
                </div>\r
              </div>\r
\r
              <!-- Minutes Selection -->\r
              <div class="minutes-selection">\r
                <h6 class="text-white mb-2">Minutes</h6>\r
                <div class="minutes-grid">\r
                  @for (minute of minutes; track minute) {\r
                  <button type="button" class="minute-btn btn btn-outline-light"\r
                    [class.btn-warning]="selectedMinutes === minute" [class.text-dark]="selectedMinutes === minute"\r
                    (click)="selectMinute(minute)">\r
                    {{ minute }}\r
                  </button>\r
                  }\r
                </div>\r
              </div>\r
\r
              <!-- Selected Time Display -->\r
              <div class="selected-time mt-3 p-2 bg-white text-dark rounded text-center">\r
                <strong>Selected: {{ selectedHours }}h {{ selectedMinutes }}m</strong>\r
                <br>\r
                <small>Total: {{ getTotalHours() }} hours</small>\r
              </div>\r
\r
              <!-- Action Buttons -->\r
              <div class="d-flex gap-2 mt-3">\r
                <button type="button" class="btn btn-success flex-fill" (click)="showTimePicker = false">\r
                  <i class="bi bi-check-lg"></i> Done\r
                </button>\r
                <button type="button" class="btn btn-secondary" (click)="selectQuickTime(0); showTimePicker = false">\r
                  Clear\r
                </button>\r
              </div>\r
            </div>\r
          </div>\r
          }\r
        </div>\r
\r
        <!-- Hidden input for form control -->\r
        <input type="hidden" formControlName="estimatedTime" />\r
\r
        @if (taskForm.get('estimatedTime')?.invalid && (taskForm.get('estimatedTime')?.dirty ||\r
        taskForm.get('estimatedTime')?.touched || submitted)) {\r
        <div class="text-danger small mt-1">\r
          @if (taskForm.get('estimatedTime')?.errors?.['required']) {\r
          <div>Estimated time is required.</div>\r
          }\r
          @if (taskForm.get('estimatedTime')?.errors?.['min']) {\r
          <div>Must be greater than 0.</div>\r
          }\r
        </div>\r
        }\r
      </div>\r
\r
      <!-- <div class="mb-3">\r
        <label class="form-label">Estimated Time (hrs)</label>\r
        <input id="estimatedTime" type="number" step="0.01" class="form-control"\r
        [class.is-invalid]="( f['estimatedTime'].invalid) && (f['estimatedTime'].touched || f['estimatedTime'].dirty || submitted)"\r
         formControlName="estimatedTime" />\r
        @if (taskForm.get('estimatedTime')?.invalid && (taskForm.get('estimatedTime')?.dirty ||\r
        taskForm.get('estimatedTime')?.touched)) {\r
        <div class="text-danger small mt-1">\r
          @if (taskForm.get('estimatedTime')?.errors?.['required']) {\r
          <div>Estimated time is required.</div>\r
          }\r
          @if (taskForm.get('estimatedTime')?.errors?.['min']) {\r
          <div>Must be greater than 0.</div>\r
          }\r
          @if (taskForm.get('estimatedTime')?.errors?.['invalidFraction']) {\r
          <div>{{ taskForm.get('estimatedTime')?.errors?.['invalidFraction'] }}</div>\r
          }\r
        </div>\r
        }\r
      </div> -->\r
\r
      <!-- Status Dropdown -->\r
      <div class="mb-3">\r
        <label class="form-label">Status</label>\r
        <div class="dropdown-wrapper position-relative">\r
          <select class="form-control" formControlName="statusId">\r
            @for (status of editableStatuses; track status.statusId) {\r
            <option [ngValue]="status.statusId">\r
              {{ status.statusName }}\r
            </option>\r
            }\r
          </select>\r
          <i class="bi bi-caret-down-fill dropdown-icon"></i>\r
        </div>\r
        @if (taskForm.get('statusId')?.invalid && (taskForm.get('statusId')?.dirty ||\r
        taskForm.get('statusId')?.touched)) {\r
        <div class="text-danger small mt-1">\r
          Status is required.\r
        </div>\r
        }\r
      </div>\r
\r
      <!-- Priority Dropdown -->\r
      <div class="mb-3">\r
        <label class="form-label">Priority</label>\r
        <div class="dropdown-wrapper position-relative">\r
          <select class="form-control" formControlName="priorityId">\r
            @for (priority of priorities; track priority.priorityId) {\r
            <option [ngValue]="priority.priorityId">\r
              {{ priority.priorityName }}\r
            </option>\r
            }\r
          </select>\r
          <i class="bi bi-caret-down-fill dropdown-icon"></i>\r
        </div>\r
        @if (taskForm.get('priorityId')?.invalid && (taskForm.get('priorityId')?.dirty ||\r
        taskForm.get('priorityId')?.touched)) {\r
        <div class="text-danger small mt-1">\r
          Priority is required.\r
        </div>\r
        }\r
      </div>\r
\r
      <!-- Project Dropdown -->\r
      <div class="mb-3">\r
        <label class="form-label">Project</label>\r
        <div class="dropdown-wrapper position-relative">\r
          <select class="form-control" formControlName="projectId">\r
            @for (project of projects; track project.projectId) {\r
            <option [ngValue]="project.projectId">\r
              {{ project.name }}\r
            </option>\r
            }\r
          </select>\r
          <i class="bi bi-caret-down-fill dropdown-icon"></i>\r
        </div>\r
        @if (taskForm.get('projectId')?.invalid && (taskForm.get('projectId')?.dirty ||\r
        taskForm.get('projectId')?.touched)) {\r
        <div class="text-danger small mt-1">\r
          Project is required.\r
        </div>\r
        }\r
      </div>\r
\r
      <!-- Assigned User Dropdown -->\r
      <div class="mb-3">\r
        <label class="form-label">Assigned User</label>\r
        <div class="dropdown-wrapper position-relative">\r
          <select class="form-control" formControlName="assignedUserId">\r
            @for (user of users; track user.userProfileId) {\r
            <option [ngValue]="user.userProfileId">\r
              {{ user.userName }}\r
            </option>\r
            }\r
          </select>\r
          <i class="bi bi-caret-down-fill dropdown-icon"></i>\r
        </div>\r
        @if (taskForm.get('assignedUserId')?.invalid && (taskForm.get('assignedUserId')?.dirty ||\r
        taskForm.get('assignedUserId')?.touched)) {\r
        <div class="text-danger small mt-1">\r
          Assigned user is required.\r
        </div>\r
        }\r
      </div>\r
\r
      <!-- Submit -->\r
      <button type="submit" class="btn btn-success" [disabled]="isEditMode && !taskForm.dirty">\r
        {{ isEditMode ? 'Update Task' : 'Create Task' }}\r
      </button>\r
    </form>\r
  </div>\r
  }\r
\r
  <!-- Search Box -->\r
  <app-search-box placeholder="Search task by title, User and Project..." (search)="onTaskSearch($event)"\r
    (reset)="onTaskReset()">\r
  </app-search-box>\r
\r
  <!-- Task Table -->\r
  <div class="table-responsive">\r
    <table class="table table-dark table-hover table-sm align-middle shadow-sm small">\r
      <thead class="table-secondary text-dark">\r
        <tr>\r
          <th>Task No.</th>\r
          <th>Title</th>\r
          <th>Description</th>\r
          <th>Estimate Time</th>\r
          <th>Status</th>\r
          <th>Priority</th>\r
          <th>Project</th>\r
          <th>Assigned User</th>\r
          <th>Assigned Date</th>\r
          <th>Completed</th>\r
          <th>Actions</th>\r
        </tr>\r
      </thead>\r
      <tbody class="fs-6">\r
        @for (task of tasks; track task.taskId; let i = $index) {\r
        <tr>\r
          <td>{{ task.taskNumber }}</td>\r
          <td class="truncate-text" [title]="task.title">{{ task.title }}</td>\r
          <td class="truncate-text" [title]="task.description">{{ task.description }}</td>\r
          <td>{{ task.estimatedTime }} hrs</td>\r
          <td>{{ task.statusName }}</td>\r
          <td>{{ task.priorityName }}</td>\r
          <td>{{ task.projectName }}</td>\r
          <td>{{ task.assignedUserName }}</td>\r
          <td>{{ task.assignedDate | date: 'mediumDate' }}</td>\r
          <td>{{ task.completiontime | date: 'mediumDate' }}</td>\r
          <td>\r
            <button class="btn btn-xs btn-outline-primary me-1" (click)="editTask(task)"\r
              [disabled]="task.statusId === 3"><i class="bi bi-pencil-square" data-bs-toggle="tooltip"\r
                data-bs-placement="top" title="Edit Task"></i></button>\r
            <button class="btn btn-xs btn-outline-danger me-1" (click)="deleteTask(task.taskId)"\r
              [disabled]="task.statusId === 3"><i class="bi bi-trash3-fill" data-bs-toggle="tooltip"\r
                data-bs-placement="top" title="Edit Task"></i></button>\r
            <button class="btn btn-xs btn-outline-info me-1" (click)="viewLogs(task.taskId)"><i class="bi bi-eye-fill"\r
                data-bs-toggle="tooltip" data-bs-placement="top" title="View Task"></i></button>\r
          </td>\r
        </tr>\r
        }\r
        @if (tasks.length === 0) {\r
        <tr>\r
          <td colspan="11" class="text-center text-white">No tasks available</td>\r
        </tr>\r
        }\r
      </tbody>\r
    </table>\r
\r
    <div class="d-flex justify-content-between align-items-center my-3">\r
      <button class="btn btn-secondary" (click)="prevPage()" [disabled]="currentPage === 1">Previous</button>\r
      <span>Page {{ currentPage }}</span>\r
      <button class="btn btn-secondary" (click)="nextPage()" [disabled]="tasks.length < pageSize">Next</button>\r
    </div>\r
  </div>\r
</div>`;
  }
});

// angular:jit:style:src\app\admin\pages\admin-tasks\admin-tasks.css
var admin_tasks_default2;
var init_admin_tasks2 = __esm({
  "angular:jit:style:src\\app\\admin\\pages\\admin-tasks\\admin-tasks.css"() {
    admin_tasks_default2 = "/* src/app/admin/pages/admin-tasks/admin-tasks.css */\n.table td {\n  font-size: 0.85rem;\n}\n.table th {\n  font-size: 0.9rem;\n}\n.btn-xs {\n  padding: 0.15rem 0.4rem;\n  font-size: 0.75rem;\n  border-radius: 0.2rem;\n}\n.truncate-text {\n  max-width: 150px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.is-invalid {\n  border: 1px solid red !important;\n  box-shadow: 0 0 5px red;\n}\n.dropdown-wrapper {\n  position: relative;\n}\n.dropdown-icon {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  pointer-events: none;\n  color: rgb(19, 18, 18);\n}\n/*# sourceMappingURL=admin-tasks.css.map */\n";
  }
});

// src/app/admin/pages/admin-tasks/admin-tasks.ts
var import_sweetalert2, AdminTasks;
var init_admin_tasks3 = __esm({
  "src/app/admin/pages/admin-tasks/admin-tasks.ts"() {
    "use strict";
    init_tslib_es6();
    init_admin_tasks();
    init_admin_tasks2();
    init_core();
    init_ngx_toastr();
    init_taskservice();
    init_common();
    init_forms();
    init_router();
    import_sweetalert2 = __toESM(require_sweetalert2_all());
    init_search_box();
    AdminTasks = class AdminTasks2 {
      taskService;
      cdr;
      toasterservice;
      router;
      fb;
      tasks = [];
      statuses = [];
      priorities = [];
      projects = [];
      users = [];
      currentPage = 1;
      pageSize = 6;
      totalTasks = 0;
      submitted = false;
      showForm = false;
      isEditMode = false;
      toggleButtonText = signal("Create New Task");
      searchTerm = "";
      // Time picker properties
      showTimePicker = false;
      selectedHours = 0;
      selectedMinutes = 0;
      // Time options
      hours = Array.from({ length: 25 }, (_, i) => i);
      minutes = [0, 15, 30, 45];
      taskForm;
      constructor(taskService, cdr, toasterservice, router, fb) {
        this.taskService = taskService;
        this.cdr = cdr;
        this.toasterservice = toasterservice;
        this.router = router;
        this.fb = fb;
      }
      ngOnInit() {
        this.taskForm = this.fb.group({
          taskId: [null],
          taskNumber: ["", [Validators.required, this.taskNumberValidator.bind(this)]],
          title: ["", [Validators.required, Validators.minLength(3), Validators.maxLength(60), this.notZeroValidator]],
          description: ["", [Validators.required, Validators.minLength(5), Validators.maxLength(1e3), this.notZeroValidator]],
          estimatedTime: [0, [Validators.required, Validators.min(0.25), this.fractionValidator]],
          statusId: [{ value: 1, disabled: !this.isEditMode }, Validators.required],
          priorityId: [1, Validators.required],
          projectId: [null, Validators.required],
          assignedUserId: [null, Validators.required]
        });
        this.updateTimePickerFromDecimal(0);
        this.taskForm.get("estimatedTime")?.valueChanges.subscribe((value) => {
          this.updateTimePickerFromDecimal(value);
        });
        this.loadTasks();
      }
      onClickOutside(event) {
        const target = event.target;
        if (!target.closest(".time-picker-container") && !target.closest(".time-picker-input")) {
          this.showTimePicker = false;
        }
      }
      // Convert decimal hours to hours and minutes for the time picker
      updateTimePickerFromDecimal(decimalHours) {
        if (decimalHours === null || decimalHours === void 0) {
          decimalHours = 0;
        }
        const hours = Math.floor(decimalHours);
        const decimalPart = decimalHours - hours;
        const minutes = Math.round(decimalPart * 60);
        const closestMinutes = this.minutes.reduce((prev, curr) => {
          return Math.abs(curr - minutes) < Math.abs(prev - minutes) ? curr : prev;
        });
        this.selectedHours = hours;
        this.selectedMinutes = closestMinutes;
      }
      // Convert time picker selection to decimal hours
      updateDecimalFromTimePicker() {
        const decimalHours = this.selectedHours + this.selectedMinutes / 60;
        this.taskForm.patchValue({
          estimatedTime: parseFloat(decimalHours.toFixed(2))
        }, { emitEvent: false });
      }
      // Time selection methods
      selectHour(hour) {
        this.selectedHours = hour;
        this.updateDecimalFromTimePicker();
        this.cdr.markForCheck();
      }
      selectMinute(minute) {
        this.selectedMinutes = minute;
        this.updateDecimalFromTimePicker();
        this.cdr.markForCheck();
      }
      // Quick selection buttons
      selectQuickTime(hours, minutes = 0) {
        this.selectedHours = hours;
        this.selectedMinutes = minutes;
        this.updateDecimalFromTimePicker();
        this.cdr.markForCheck();
      }
      // Toggle time picker visibility
      toggleTimePicker() {
        this.showTimePicker = !this.showTimePicker;
      }
      // Format time for display
      getDisplayTime() {
        const totalHours = this.selectedHours + this.selectedMinutes / 60;
        if (totalHours === 0)
          return "Select time";
        const hoursText = this.selectedHours > 0 ? `${this.selectedHours}h` : "";
        const minutesText = this.selectedMinutes > 0 ? `${this.selectedMinutes}m` : "";
        const separator = this.selectedHours > 0 && this.selectedMinutes > 0 ? " " : "";
        return `${hoursText}${separator}${minutesText}`;
      }
      getTotalHours() {
        return this.taskForm.get("estimatedTime")?.value;
      }
      ensurePrefix(event) {
        let value = event.target.value;
        if (!value.startsWith("TSK-")) {
          event.target.value = "TSK-";
          this.taskForm.get("taskNumber")?.setValue("TSK-");
        }
      }
      // Custom validator for fractional time values
      fractionValidator(control) {
        if (control.value === null || control.value === void 0) {
          return null;
        }
        const decimalPart = control.value % 1;
        const allowedFractions = [0, 0.25, 0.5, 0.75];
        if (!allowedFractions.includes(decimalPart)) {
          return { invalidFraction: "Estimated Time can only have 0, 0.25, 0.5, 0.75 after decimal" };
        }
        return null;
      }
      onInputMaxLength(event, maxLength) {
        const inputElement = event.target;
        if (inputElement.value.length > maxLength) {
          inputElement.value = inputElement.value.substring(0, maxLength);
          const formControlName = inputElement.getAttribute("formControlName");
          if (formControlName) {
            this.taskForm.get(formControlName)?.setValue(inputElement.value, { emitEvent: false });
          }
        }
      }
      notZeroValidator(control) {
        if (control.value?.trim() === "0") {
          return { zeroNotAllowed: true };
        }
        return null;
      }
      taskNumberValidator(control) {
        if (control.value.length > 8) {
          return { lengthInvalid: "Task number cannot exceed 8 characters." };
        }
        const pattern = /^TSK-\d{1,4}$/;
        if (!pattern.test(control.value)) {
          return { patternInvalid: "Task number must start with TSK- followed by numbers." };
        }
        return null;
      }
      get f() {
        return this.taskForm.controls;
      }
      get editableStatuses() {
        return this.isEditMode ? this.statuses : this.statuses.filter((s) => s.statusId === 1);
      }
      toggleForm() {
        this.showForm = !this.showForm;
        if (this.showForm) {
          this.toggleButtonText.set("Cancel");
          this.loadStatuses();
          this.loadPriorities();
          this.loadProjects();
          this.loadUsers();
          if (this.isEditMode) {
            this.taskForm.get("statusId")?.enable();
          } else {
            this.taskForm.get("statusId")?.disable();
          }
        } else {
          this.toggleButtonText.set("Create New Task");
          this.resetForm();
        }
        this.cdr.markForCheck();
      }
      viewLogs(taskId) {
        this.router.navigate(["/admin/task-logs", taskId]);
      }
      loadTasks() {
        this.taskService.getTasks(this.currentPage, this.pageSize).subscribe({
          next: (res) => {
            this.tasks = res;
            this.cdr.markForCheck();
          },
          error: (err) => {
            const errorMsg = err.error?.message || "Failed to Load Tasks";
            this.toasterservice.error(errorMsg);
          }
        });
      }
      nextPage() {
        this.currentPage++;
        this.loadTasks();
      }
      prevPage() {
        if (this.currentPage > 1) {
          this.currentPage--;
          this.loadTasks();
        }
      }
      loadStatuses() {
        this.taskService.getStatuses().subscribe({
          next: (res) => {
            this.statuses = res;
            this.cdr.markForCheck();
          },
          error: () => this.toasterservice.error("Failed to load statuses")
        });
      }
      loadPriorities() {
        this.taskService.getPriorities().subscribe({
          next: (res) => {
            this.priorities = res;
            this.cdr.markForCheck();
          },
          error: () => this.toasterservice.error("Failed to load priorities")
        });
      }
      loadProjects() {
        this.taskService.getProjects().subscribe({
          next: (res) => {
            this.projects = res;
            this.cdr.markForCheck();
          },
          error: () => this.toasterservice.error("Failed to load projects")
        });
      }
      loadUsers() {
        this.taskService.getUsers().subscribe({
          next: (res) => {
            this.users = res;
            this.cdr.markForCheck();
          },
          error: () => this.toasterservice.error("Failed to load users")
        });
      }
      onTaskSearch(term) {
        if (!term) {
          this.currentPage = 1;
          this.loadTasks();
          this.cdr.markForCheck();
          return;
        }
        this.taskService.searchTasks(term, this.currentPage, this.pageSize).subscribe({
          next: (res) => {
            this.tasks = res;
            this.cdr.markForCheck();
          },
          error: (err) => {
            console.error("Search API error", err);
            this.toasterservice.error("Search failed");
          }
        });
      }
      onTaskReset() {
        this.searchTerm = "";
        this.loadTasks();
      }
      submitTask() {
        this.submitted = true;
        if (this.taskForm.invalid) {
          Object.keys(this.taskForm.controls).forEach((key) => {
            this.taskForm.get(key)?.markAsTouched();
          });
          return;
        }
        const formValue = this.taskForm.getRawValue();
        if (this.isEditMode) {
          this.taskService.updateTask(formValue).subscribe({
            next: () => {
              this.toasterservice.success("Task updated successfully");
              this.loadTasks();
              this.resetForm();
              this.showForm = false;
              this.toggleButtonText.set("Create New Task");
              this.cdr.markForCheck();
            },
            error: (err) => {
              const errorMsg = err.error?.message || "An unexpected error occurred";
              this.toasterservice.error(errorMsg, "Error", {
                positionClass: "toast-bottom-center"
              });
            }
          });
        } else {
          this.taskService.addTask(formValue).subscribe({
            next: () => {
              this.toasterservice.success("Task created successfully");
              this.loadTasks();
              this.resetForm();
              this.showForm = false;
              this.toggleButtonText.set("Create New Task");
              this.cdr.markForCheck();
            },
            error: (err) => {
              let errorMsg = "An unexpected error occurred";
              if (err.error) {
                if (typeof err.error === "string") {
                  errorMsg = err.error;
                } else if (err.error.message) {
                  errorMsg = err.error.message;
                }
              }
              this.toasterservice.error(errorMsg, "Error", {
                positionClass: "toast-bottom-center"
              });
            }
          });
        }
      }
      editTask(task) {
        this.taskForm.patchValue(task);
        this.isEditMode = true;
        this.showForm = true;
        this.toggleButtonText.set("Cancel");
        this.taskForm.get("projectId")?.disable();
        this.cdr.markForCheck();
        this.updateTimePickerFromDecimal(task.estimatedTime);
        this.loadStatuses();
        this.loadPriorities();
        this.loadProjects();
        this.loadUsers();
      }
      deleteTask(taskId) {
        import_sweetalert2.default.fire({
          title: "Are you sure?",
          text: "Do you really want to delete this task?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33",
          confirmButtonText: "Yes, delete it!",
          cancelButtonText: "Cancel"
        }).then((result) => {
          if (result.isConfirmed) {
            this.taskService.deleteTask(taskId).subscribe({
              next: () => {
                this.toasterservice.success("Task deleted successfully");
                this.loadTasks();
              },
              error: (err) => {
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
      resetForm() {
        this.taskForm.reset({
          taskId: null,
          taskNumber: "",
          title: "",
          description: "",
          estimatedTime: 0,
          statusId: 1,
          priorityId: 1,
          projectId: null,
          assignedUserId: null
        });
        this.taskForm.get("projectId")?.enable();
        this.isEditMode = false;
        this.updateTimePickerFromDecimal(0);
        this.cdr.markForCheck();
      }
      static ctorParameters = () => [
        { type: Taskservice },
        { type: ChangeDetectorRef },
        { type: ToastrService },
        { type: Router },
        { type: FormBuilder }
      ];
      static propDecorators = {
        onClickOutside: [{ type: HostListener, args: ["document:click", ["$event"]] }]
      };
    };
    AdminTasks = __decorate([
      Component({
        selector: "app-admin-tasks",
        imports: [CommonModule, FormsModule, ReactiveFormsModule, SearchBox],
        template: admin_tasks_default,
        styles: [admin_tasks_default2]
      })
    ], AdminTasks);
  }
});

// src/app/admin/pages/admin-tasks/admin-tasks.spec.ts
var require_admin_tasks_spec = __commonJS({
  "src/app/admin/pages/admin-tasks/admin-tasks.spec.ts"(exports) {
    init_testing();
    init_admin_tasks3();
    describe("AdminTasks", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [AdminTasks]
        }).compileComponents();
        fixture = TestBed.createComponent(AdminTasks);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_admin_tasks_spec();
//# sourceMappingURL=spec-admin-tasks.spec.js.map
