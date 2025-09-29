import {
  require_sweetalert2_all
} from "./chunk-BF4VKWHG.js";
import {
  SearchBox,
  init_search_box
} from "./chunk-LYMLCGJM.js";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
  init_forms
} from "./chunk-KRPBLSHM.js";
import {
  ToastrService,
  init_ngx_toastr,
  provideToastr
} from "./chunk-Z6DISCVP.js";
import {
  Router,
  init_router
} from "./chunk-BV7CKQ37.js";
import "./chunk-FRUZ4FK4.js";
import "./chunk-RCSXXZBW.js";
import {
  CommonModule,
  init_common
} from "./chunk-R3G6V4HV.js";
import {
  Taskservice,
  init_taskservice
} from "./chunk-OOX3QNDS.js";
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
  __objRest,
  __toESM,
  init_core,
  init_testing as init_testing2,
  init_tslib_es6,
  provideZonelessChangeDetection,
  signal
} from "./chunk-LIUSSSMZ.js";

// angular:jit:template:src\app\admin\pages\admin-tasks\admin-tasks.html
var admin_tasks_default;
var init_admin_tasks = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-tasks\\admin-tasks.html"() {
    admin_tasks_default = `<div class="container my-4 text-white" id="task-container">\r
  <div class="d-flex justify-content-between align-items-center mb-3" id="task-header">\r
    <h3 class="fw-bold" id="task-title">Tasks</h3>\r
    <button class="btn btn-warning" id="toggle-task-form-btn" (click)="toggleForm()">\r
      {{ toggleButtonText() }}\r
    </button>\r
  </div>\r
\r
  <!-- Task Form (Create / Edit) -->\r
  @if (showForm) {\r
  <div class="card bg-dark text-white shadow-sm p-4 mb-4 rounded-4 border-0" id="task-form-card">\r
    <form [formGroup]="taskForm" (ngSubmit)="submitTask()" id="task-form">\r
\r
      <!-- Task Number -->\r
      <div class="mb-3" id="task-number-field">\r
        <label class="form-label" for="taskNumber">Task Number</label>\r
        <input id="taskNumber" type="text" class="form-control" formControlName="taskNumber"\r
          placeholder="Enter task number" (input)="onTaskNumberInput($event)"\r
          [class.is-invalid]="( f['taskNumber'].invalid) && (f['taskNumber'].touched || f['taskNumber'].dirty || submitted)"\r
          [readonly]="isEditMode" />\r
        <small class="text-white" id="taskNumber-counter">\r
          {{ taskForm.get('taskNumber')?.value?.length || 0 }}/8 characters\r
        </small>\r
      </div>\r
\r
      <!-- Title -->\r
      <div class="mb-3" id="task-title-field">\r
        <label class="form-label" for="title">Title</label>\r
        <input id="title" type="text" class="form-control" formControlName="title"\r
          [class.is-invalid]="( f['title'].invalid) && (f['title'].touched || f['title'].dirty || submitted)"\r
          placeholder="Enter task title" (input)="onInputMaxLength($event, 60)" />\r
        <small class="text-white" id="title-counter">\r
          {{ taskForm.get('title')?.value?.length || 0 }}/60 characters\r
        </small>\r
      </div>\r
\r
      <!-- Description -->\r
      <div class="mb-3" id="task-description-field">\r
        <label class="form-label" for="description">Description</label>\r
        <textarea class="form-control" id="description" formControlName="description" placeholder="Enter description"\r
          [class.is-invalid]="( f['description'].invalid) && (f['description'].touched || f['description'].dirty || submitted)"\r
          (input)="onInputMaxLength($event, 1000)"></textarea>\r
        <small class="text-white" id="description-counter">\r
          {{ taskForm.get('description')?.value?.length || 0 }}/1000 characters\r
        </small>\r
      </div>\r
\r
      <!-- Estimated Time Picker -->\r
      <div class="mb-3" id="task-estimated-time-field">\r
        <label class="form-label">Estimated Time</label>\r
        <div class="d-flex gap-2 align-items-center">\r
          <!-- Hours Dropdown -->\r
          <select class="form-select w-auto" id="task-hours" formControlName="hoursControl" (change)="onHoursChange()">\r
            @for (hour of hours; track hour) {\r
            <option [value]="hour">{{ hour }} h</option>\r
            }\r
          </select>\r
\r
          <!-- Minutes Dropdown -->\r
          <select class="form-select w-auto" id="task-minutes" formControlName="minutesControl"\r
            (change)="updateDecimalFromDropdown()">\r
            @for (minute of minutes; track minute) {\r
            <option [value]="minute">{{ minute }} m</option>\r
            }\r
          </select>\r
\r
          <!-- Display Selected Time -->\r
          <input type="text" class="form-control w-auto" id="task-time-display" [value]="getDisplayTime()" readonly>\r
        </div>\r
      </div>\r
\r
      <!-- Status Dropdown -->\r
      <div class="mb-3" id="task-status-field">\r
        <label class="form-label" for="taskStatus">Status</label>\r
        <div class="dropdown-wrapper position-relative">\r
          <select class="form-control" id="taskStatus" formControlName="statusId">\r
            @for (status of editableStatuses; track status.statusId) {\r
            <option [ngValue]="status.statusId">{{ status.statusName }}</option>\r
            }\r
          </select>\r
          <i class="bi bi-caret-down-fill dropdown-icon"></i>\r
        </div>\r
      </div>\r
\r
      <!-- Priority Dropdown -->\r
      <div class="mb-3" id="task-priority-field">\r
        <label class="form-label" for="taskPriority">Priority</label>\r
        <div class="dropdown-wrapper position-relative">\r
          <select class="form-control" id="taskPriority" formControlName="priorityId">\r
            @for (priority of priorities; track priority.priorityId) {\r
            <option [ngValue]="priority.priorityId">{{ priority.priorityName }}</option>\r
            }\r
          </select>\r
          <i class="bi bi-caret-down-fill dropdown-icon"></i>\r
        </div>\r
      </div>\r
\r
      <!-- Project Dropdown -->\r
      <div class="mb-3" id="task-project-field">\r
        <label class="form-label" for="taskProject">Project</label>\r
        <div class="dropdown-wrapper position-relative">\r
          <select class="form-control" id="taskProject" formControlName="projectId">\r
            @for (project of projects; track project.projectId) {\r
            <option [ngValue]="project.projectId">{{ project.name }}</option>\r
            }\r
          </select>\r
          <i class="bi bi-caret-down-fill dropdown-icon"></i>\r
        </div>\r
      </div>\r
\r
      <!-- Assigned User Dropdown -->\r
      <div class="mb-3" id="task-assigned-user-field">\r
        <label class="form-label" for="assignedUser">Assigned User</label>\r
        <div class="dropdown-wrapper position-relative">\r
          <select class="form-control" id="assignedUser" formControlName="assignedUserId">\r
            @for (user of users; track user.userProfileId) {\r
            <option [ngValue]="user.userProfileId">{{ user.userName }}</option>\r
            }\r
          </select>\r
          <i class="bi bi-caret-down-fill dropdown-icon"></i>\r
        </div>\r
      </div>\r
\r
      <!-- Submit -->\r
      <button type="submit" id="task-submit-btn" class="btn btn-success" [disabled]="isEditMode && !taskForm.dirty">\r
        {{ isEditMode ? 'Update Task' : 'Create Task' }}\r
      </button>\r
    </form>\r
  </div>\r
  }\r
\r
  <!-- Search Box -->\r
  <app-search-box id="task-search-box" placeholder="Search task by title, User and Project..."\r
    (search)="onTaskSearch($event)" (reset)="onTaskReset()">\r
  </app-search-box>\r
\r
  <!-- Task Table -->\r
  <div class="table-responsive" id="task-table-wrapper">\r
    <table class="table table-dark table-hover table-sm align-middle shadow-sm small" id="task-table">\r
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
      <tbody class="fs-6" id="task-table-body">\r
        @for (task of tasks; track task.taskId; let i = $index) {\r
        <tr id="task-row-{{task.taskId}}">\r
          <td id="task-no-{{task.taskId}}">{{ task.taskNumber }}</td>\r
          <td class="truncate-text" id="task-title-{{task.taskId}}" [title]="task.title">{{ task.title }}</td>\r
          <td class="truncate-text" id="task-desc-{{task.taskId}}" [title]="task.description">{{ task.description }}</td>\r
          <td id="task-time-{{task.taskId}}">{{ task.estimatedTime }} hrs</td>\r
          <td id="task-status-{{task.taskId}}">{{ task.statusName }}</td>\r
          <td id="task-priority-{{task.taskId}}">{{ task.priorityName }}</td>\r
          <td id="task-project-{{task.taskId}}">{{ task.projectName }}</td>\r
          <td id="task-user-{{task.taskId}}">{{ task.assignedUserName }}</td>\r
          <td id="task-assigned-date-{{task.taskId}}">{{ task.assignedDate | date: 'mediumDate' }}</td>\r
          <td id="task-completion-date-{{task.taskId}}">{{ task.completiontime | date: 'mediumDate' }}</td>\r
          <td id="task-actions-{{task.taskId}}">\r
            <button class="btn btn-xs btn-outline-primary me-1" id="edit-btn-{{task.taskId}}" (click)="editTask(task)"\r
              [disabled]="task.statusId === 3">\r
              <i class="bi bi-pencil-square" data-bs-toggle="tooltip" title="Edit Task"></i>\r
            </button>\r
            <button class="btn btn-xs btn-outline-danger me-1" id="delete-btn-{{task.taskId}}"\r
              (click)="deleteTask(task.taskId)" [disabled]="task.statusId === 3">\r
              <i class="bi bi-trash3-fill" data-bs-toggle="tooltip" title="Delete Task"></i>\r
            </button>\r
            <button class="btn btn-xs btn-outline-info me-1" id="view-btn-{{task.taskId}}"\r
              (click)="viewLogs(task.taskId)">\r
              <i class="bi bi-eye-fill" data-bs-toggle="tooltip" title="View Task"></i>\r
            </button>\r
          </td>\r
        </tr>\r
        }\r
      </tbody>\r
    </table>\r
\r
    <div class="d-flex justify-content-between align-items-center my-3" id="task-pagination">\r
      <button class="btn btn-secondary" id="task-prev-btn" (click)="prevPage()" [disabled]="currentPage === 1">\r
        Previous\r
      </button>\r
      <span id="task-page-indicator">Page {{ currentPage }}</span>\r
      <button class="btn btn-secondary" id="task-next-btn" (click)="nextPage()" [disabled]="tasks.length < pageSize">\r
        Next\r
      </button>\r
    </div>\r
  </div>\r
</div>\r
`;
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
      // Time options
      hours = Array.from({ length: 25 }, (_, i) => i);
      // 0 to 24
      minutes = [0, 15, 30, 45];
      // 15-min intervals
      showForm = false;
      isEditMode = false;
      toggleButtonText = signal("Create New Task");
      searchTerm = "";
      taskForm;
      //initialize admin-task component
      constructor(taskService, cdr, toasterservice, router, fb) {
        this.taskService = taskService;
        this.cdr = cdr;
        this.toasterservice = toasterservice;
        this.router = router;
        this.fb = fb;
      }
      //Creates the reactive form with task fields and validators.
      ngOnInit() {
        this.taskForm = this.fb.group({
          taskId: [null],
          taskNumber: ["", [Validators.required, this.taskNumberValidator.bind(this)]],
          title: ["", [Validators.required, Validators.minLength(3), Validators.maxLength(60), this.notZeroValidator]],
          description: ["", [Validators.required, Validators.minLength(5), Validators.maxLength(1e3), this.notZeroValidator]],
          estimatedTime: [0, [Validators.required, Validators.min(0.25)]],
          statusId: [{ value: 1, disabled: !this.isEditMode }, Validators.required],
          priorityId: [1, Validators.required],
          projectId: [null, Validators.required],
          assignedUserId: [null, Validators.required],
          hoursControl: [0],
          minutesControl: [0]
        });
        this.taskForm.get("hoursControl")?.valueChanges.subscribe(() => this.updateDecimalFromDropdown());
        this.taskForm.get("minutesControl")?.valueChanges.subscribe(() => this.updateDecimalFromDropdown());
        this.updateDecimalFromDropdown();
        this.loadTasks();
      }
      // Call this when dropdown changes
      updateDecimalFromDropdown() {
        const hours = Number(this.taskForm.get("hoursControl")?.value) || 0;
        const minutes = Number(this.taskForm.get("minutesControl")?.value) || 0;
        let finalMinutes = minutes;
        if (hours === 24) {
          finalMinutes = 0;
          this.taskForm.patchValue({ minutesControl: 0 }, { emitEvent: false });
        }
        const decimalHours = hours + finalMinutes / 60;
        this.taskForm.patchValue({ estimatedTime: parseFloat(decimalHours.toFixed(2)) }, { emitEvent: false });
      }
      // Format display text(human-readable string )
      getDisplayTime() {
        const hours = Number(this.taskForm.get("hoursControl")?.value) || 0;
        const minutes = Number(this.taskForm.get("minutesControl")?.value) || 0;
        if (hours === 0 && minutes === 0)
          return "Select time";
        const hoursText = hours > 0 ? `${hours}h` : "";
        const minutesText = minutes > 0 ? `${minutes}m` : "";
        const separator = hours > 0 && minutes > 0 ? " " : "";
        return `${hoursText}${separator}${minutesText}`;
      }
      // Initialize dropdown values when editing
      updateTimePickerFromDecimal(decimalHours) {
        const hours = Math.floor(decimalHours);
        const minutes = Math.round((decimalHours - hours) * 60);
        let closestMinutes = this.minutes.reduce((prev, curr) => Math.abs(curr - minutes) < Math.abs(prev - minutes) ? curr : prev);
        if (hours === 24) {
          closestMinutes = 0;
        }
        this.taskForm.patchValue({
          hoursControl: hours,
          minutesControl: closestMinutes
        });
      }
      // Add this method to handle hours change and disable minutes if needed
      onHoursChange() {
        const hours = Number(this.taskForm.get("hoursControl")?.value) || 0;
        if (hours === 24) {
          this.taskForm.patchValue({ minutesControl: 0 }, { emitEvent: false });
        }
        this.updateDecimalFromDropdown();
      }
      //calling two event in single one(Ensures task number starts with TSK- & maxlength)
      onTaskNumberInput(event) {
        this.ensurePrefix(event);
        this.onInputMaxLength(event, 8);
      }
      //Automatically adds TSK- prefix
      ensurePrefix(event) {
        let value = event.target.value;
        if (!value.startsWith("TSK-")) {
          event.target.value = "TSK-";
          this.taskForm.get("taskNumber")?.setValue("TSK-");
        }
      }
      //Limits user input to maxLength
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
      //Prevents 0 as a valid input for title/description.
      notZeroValidator(control) {
        if (control.value?.trim() === "0") {
          return { zeroNotAllowed: true };
        }
        return null;
      }
      //Validates task number format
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
      //Shortcut to access all form controls.
      get f() {
        return this.taskForm.controls;
      }
      //Returns statuses based on edit mode.
      get editableStatuses() {
        return this.isEditMode ? this.statuses : this.statuses.filter((s) => s.statusId === 1);
      }
      //Shows/hides the task form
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
      //Navigates to the task logs page for the selected task
      viewLogs(taskId) {
        this.router.navigate(["/admin/task-logs", taskId]);
      }
      //loading tasks from backend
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
      //pagination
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
      //load status from backend
      loadStatuses() {
        this.taskService.getStatuses().subscribe({
          next: (res) => {
            this.statuses = res;
            this.cdr.markForCheck();
          },
          error: () => this.toasterservice.error("Failed to load statuses")
        });
      }
      //load priorities from backend
      loadPriorities() {
        this.taskService.getPriorities().subscribe({
          next: (res) => {
            this.priorities = res;
            this.cdr.markForCheck();
          },
          error: () => this.toasterservice.error("Failed to load priorities")
        });
      }
      //load projects from backend
      loadProjects() {
        this.taskService.getProjects().subscribe({
          next: (res) => {
            this.projects = res;
            this.cdr.markForCheck();
          },
          error: () => this.toasterservice.error("Failed to load projects")
        });
      }
      //load users from backend
      loadUsers() {
        this.taskService.getUsers().subscribe({
          next: (res) => {
            this.users = res;
            this.cdr.markForCheck();
          },
          error: () => this.toasterservice.error("Failed to load users")
        });
      }
      //Searches tasks by term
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
      //Clears search and reloads all tasks.
      onTaskReset() {
        this.searchTerm = "";
        this.loadTasks();
      }
      //Creates or updates a task depending on edit mode
      submitTask() {
        this.submitted = true;
        if (this.taskForm.invalid) {
          Object.keys(this.taskForm.controls).forEach((key) => {
            this.taskForm.get(key)?.markAsTouched();
          });
          return;
        }
        const formValue = this.taskForm.getRawValue();
        const _a = formValue, { hoursControl, minutesControl } = _a, payload = __objRest(_a, ["hoursControl", "minutesControl"]);
        if (this.isEditMode) {
          this.taskService.updateTask(payload).subscribe({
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
          this.taskService.addTask(payload).subscribe({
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
      //Puts the selected task in edit mode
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
      //delete task using sweetalert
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
      //Clears the form, resets edit mode, and resets time picker.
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
          assignedUserId: null,
          hoursControl: 0,
          minutesControl: 0
        });
        this.taskForm.get("projectId")?.enable();
        this.isEditMode = false;
        this.updateTimePickerFromDecimal(0);
        this.cdr.markForCheck();
      }
      //Closes SweetAlert when component is destroyed.
      ngOnDestroy() {
        import_sweetalert2.default.close();
      }
      static ctorParameters = () => [
        { type: Taskservice },
        { type: ChangeDetectorRef },
        { type: ToastrService },
        { type: Router },
        { type: FormBuilder }
      ];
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
    init_http();
    init_testing();
    init_core();
    init_testing2();
    init_ngx_toastr();
    init_admin_tasks3();
    describe("AdminTasks", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [AdminTasks],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideToastr()
          ]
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
