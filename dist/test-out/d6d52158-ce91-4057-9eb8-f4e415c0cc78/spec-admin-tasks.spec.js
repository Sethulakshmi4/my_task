import {
  Taskservice,
  init_taskservice
} from "./chunk-B3CCV374.js";
import {
  FormsModule,
  init_forms
} from "./chunk-EA4Q7TEU.js";
import {
  ToastrService,
  init_ngx_toastr
} from "./chunk-RYUQCCTG.js";
import {
  Router,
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
  __spreadValues,
  init_core,
  init_testing,
  init_tslib_es6,
  signal
} from "./chunk-BAFJVKQU.js";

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
  <!-- Task Form (Create / Edit) -->\r
  <div *ngIf="showForm" class="card bg-dark text-white shadow-sm p-4 mb-4 rounded-4 border-0">\r
    <form (ngSubmit)="submitTask()" #taskForm="ngForm">\r
      <!-- Task Number -->\r
      <div class="mb-3">\r
        <label class="form-label">Task Number</label>\r
        <input type="text" class="form-control" [(ngModel)]="formTask.taskNumber" name="taskNumber" required\r
          minlength="3" #taskNumberInput="ngModel" placeholder="Enter task number" [readonly]="isEditMode" />\r
        <div *ngIf="taskNumberInput.invalid && taskNumberInput.touched" class="text-danger small">\r
          <div *ngIf="taskNumberInput.errors?.['required']">Task number is required.</div>\r
          <div *ngIf="taskNumberInput.errors?.['minlength']">At least 3 characters.</div>\r
        </div>\r
      </div>\r
\r
      <!-- Title -->\r
      <div class="mb-3">\r
        <label class="form-label">Title</label>\r
        <input type="text" class="form-control" [(ngModel)]="formTask.title" name="title" required minlength="3"\r
          placeholder="Enter task title" />\r
      </div>\r
\r
      <!-- Description -->\r
      <div class="mb-3">\r
        <label class="form-label">Description</label>\r
        <textarea class="form-control" [(ngModel)]="formTask.description" name="description" minlength="5"\r
          placeholder="Enter description"></textarea>\r
      </div>\r
\r
      <!-- Estimated Time -->\r
      <div class="mb-3">\r
        <label class="form-label">Estimated Time (hrs)</label>\r
        <input type="number" step="0.01" class="form-control" [(ngModel)]="formTask.estimatedTime" name="estimatedTime"\r
          required />\r
      </div>\r
\r
      <!-- Status Dropdown -->\r
      <div class="mb-3">\r
        <label class="form-label">Status</label>\r
        <select class="form-control" [(ngModel)]="formTask.statusId" name="statusId"\r
          [disabled]="!isEditMode && !formTask.statusId" required>\r
          <option *ngFor="let status of editableStatuses" [ngValue]="status.statusId">\r
            {{ status.statusName }}\r
          </option>\r
        </select>\r
      </div>\r
\r
\r
      <!-- Priority Dropdown -->\r
      <div class="mb-3">\r
        <label class="form-label">Priority</label>\r
        <select class="form-control" [(ngModel)]="formTask.priorityId" name="priorityId" required>\r
          <option *ngFor="let priority of priorities" [ngValue]="priority.priorityId">\r
            {{ priority.priorityName }}\r
          </option>\r
        </select>\r
      </div>\r
\r
      <!-- Project Dropdown -->\r
      <div class="mb-3">\r
        <label class="form-label">Project</label>\r
        <select class="form-control" [(ngModel)]="formTask.projectId" name="projectId" required>\r
          <option *ngFor="let project of projects" [ngValue]="project.projectId">\r
            {{ project.name }}\r
          </option>\r
        </select>\r
      </div>\r
\r
      <!-- Assigned User Dropdown -->\r
      <div class="mb-3">\r
        <label class="form-label">Assigned User</label>\r
        <select class="form-control" [(ngModel)]="formTask.assignedUserId" name="assignedUserId" required>\r
          <option *ngFor="let user of users" [ngValue]="user.userProfileId">\r
            {{ user.userName }}\r
          </option>\r
        </select>\r
      </div>\r
\r
      <!-- Submit -->\r
      <button type="submit" class="btn btn-success" [disabled]="taskForm.invalid">\r
        {{ isEditMode ? 'Update Task' : 'Create Task' }}\r
      </button>\r
    </form>\r
  </div>\r
\r
  <!-- Search Box -->\r
  <div class="mb-3">\r
    <input type="text" class="form-control w-50 rounded-pill" placeholder="Search task by title, User and Project.... "\r
      [(ngModel)]="searchTerm" (input)="searchTasks()" />\r
  </div>\r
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
        <tr *ngFor="let task of tasks; let i = index">\r
          <td>{{ task.taskNumber }}</td>\r
          <td>{{ task.title }}</td>\r
          <td>{{ task.description }}</td>\r
          <td>{{ task.estimatedTime }}</td>\r
          <td>{{ task.statusName }}</td>\r
          <td>{{ task.priorityName }}</td>\r
          <td>{{ task.projectName }}</td>\r
          <td>{{ task.assignedUserName }}</td>\r
          <td>{{ task.assignedDate | date: 'mediumDate' }}</td>\r
          <td>{{task.completiontime | date: 'mediumDate' }}</td>\r
          <td>\r
            <button class="btn btn-xs btn-outline-primary me-1" (click)="editTask(task)" [disabled]="task.statusId === 3">Edit</button>\r
            <button class="btn btn-xs btn-outline-danger me-1" (click)="deleteTask(task.taskId)">Delete</button>\r
            <button class="btn btn-xs btn-outline-info me-1" (click)="viewLogs(task.taskId)">ViewLog</button>\r
          </td>\r
        </tr>\r
        <tr *ngIf="tasks.length === 0">\r
          <td colspan="11" class="text-center text-white">No tasks available</td>\r
        </tr>\r
      </tbody>\r
    </table>\r
    <div class="d-flex justify-content-between align-items-center my-3">\r
      <button class="btn btn-secondary" (click)="prevPage()" [disabled]="currentPage === 1">Previous</button>\r
\r
      <span>Page {{ currentPage }}</span>\r
\r
      <button class="btn btn-secondary" (click)="nextPage()" [disabled]="tasks.length < pageSize">Next</button>\r
    </div>\r
\r
  </div>\r
</div>`;
  }
});

// angular:jit:style:src\app\admin\pages\admin-tasks\admin-tasks.css
var admin_tasks_default2;
var init_admin_tasks2 = __esm({
  "angular:jit:style:src\\app\\admin\\pages\\admin-tasks\\admin-tasks.css"() {
    admin_tasks_default2 = "/* src/app/admin/pages/admin-tasks/admin-tasks.css */\n.table td {\n  font-size: 0.85rem;\n}\n.table th {\n  font-size: 0.9rem;\n}\n.btn-xs {\n  padding: 0.15rem 0.4rem;\n  font-size: 0.75rem;\n  border-radius: 0.2rem;\n}\n/*# sourceMappingURL=admin-tasks.css.map */\n";
  }
});

// src/app/admin/pages/admin-tasks/admin-tasks.ts
var AdminTasks;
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
    AdminTasks = class AdminTasks2 {
      taskService;
      cdr;
      toasterservice;
      router;
      tasks = [];
      statuses = [];
      priorities = [];
      projects = [];
      users = [];
      currentPage = 1;
      pageSize = 6;
      totalTasks = 0;
      showForm = false;
      isEditMode = false;
      toggleButtonText = signal("Create New Task");
      searchTerm = "";
      formTask = {
        taskId: null,
        taskNumber: "",
        title: "",
        description: "",
        estimatedTime: 0,
        statusId: 1,
        priorityId: 1,
        projectId: null,
        assignedUserId: null
      };
      constructor(taskService, cdr, toasterservice, router) {
        this.taskService = taskService;
        this.cdr = cdr;
        this.toasterservice = toasterservice;
        this.router = router;
      }
      ngOnInit() {
        this.loadTasks();
        this.loadStatuses();
        this.loadPriorities();
        this.loadProjects();
        this.loadUsers();
      }
      get editableStatuses() {
        return this.isEditMode ? this.statuses : this.statuses.filter((s) => s.statusId === 1);
      }
      toggleForm() {
        this.showForm = !this.showForm;
        if (this.showForm) {
          this.toggleButtonText.set("Cancel");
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
            const errorMsg = err.error?.message || "An unexpected error occurred";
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
            console.log("users :", this.users);
            this.cdr.markForCheck();
          },
          error: () => this.toasterservice.error("Failed to load users")
        });
      }
      searchTasks() {
        if (!this.searchTerm) {
          this.currentPage = 1;
          this.loadTasks();
          return;
        }
        this.taskService.searchTasks(this.searchTerm, this.currentPage, this.pageSize).subscribe({
          next: (res) => {
            this.tasks = res;
            this.cdr.markForCheck();
          },
          error: (err) => console.error("Search API error", err)
        });
      }
      submitTask() {
        const decimalPart = this.formTask.estimatedTime % 1;
        const allowedFractions = [0, 0.25, 0.5, 0.75];
        if (!allowedFractions.includes(decimalPart)) {
          this.toasterservice.error("Estimated Time can only have 0, 0.25, 0.5, 0.75 after decimal", "Error", {
            positionClass: "toast-bottom-center"
          });
          return;
        }
        if (this.isEditMode) {
          this.taskService.updateTask(this.formTask).subscribe({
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
          this.taskService.addTask(this.formTask).subscribe({
            next: () => {
              console.log("submitTask called");
              this.toasterservice.success("Task created successfully");
              this.loadTasks();
              this.resetForm();
              this.showForm = false;
              this.toggleButtonText.set("Create New Task");
              this.cdr.markForCheck();
            },
            error: (err) => {
              console.log("Angular caught error:", err);
              let errorMsg = "An unexpected error occurred";
              if (err.error) {
                if (typeof err.error === "string") {
                  errorMsg = err.error;
                } else if (err.error.message) {
                  errorMsg = err.error.message;
                }
              }
              console.log("Final errorMsg for toaster:", errorMsg);
              this.toasterservice.error(errorMsg, "Error", {
                positionClass: "toast-bottom-center"
              });
            }
          });
        }
      }
      editTask(task) {
        this.formTask = __spreadValues({}, task);
        this.isEditMode = true;
        this.showForm = true;
        this.toggleButtonText.set("Cancel");
        this.cdr.markForCheck();
      }
      deleteTask(taskId) {
        if (!confirm("Are you sure you want to delete this task?"))
          return;
        this.taskService.deleteTask(taskId).subscribe({
          next: () => {
            this.toasterservice.success("Task deleted");
            this.loadTasks();
          },
          error: (err) => this.toasterservice.error("Delete failed: " + err.error)
        });
      }
      resetForm() {
        this.formTask = {
          taskId: null,
          taskNumber: "",
          title: "",
          description: "",
          estimatedTime: 0,
          statusId: 1,
          priorityId: 1,
          projectId: null,
          assignedUserId: null
        };
        this.isEditMode = false;
        this.cdr.markForCheck();
      }
      static ctorParameters = () => [
        { type: Taskservice },
        { type: ChangeDetectorRef },
        { type: ToastrService },
        { type: Router }
      ];
    };
    AdminTasks = __decorate([
      Component({
        selector: "app-admin-tasks",
        imports: [CommonModule, FormsModule],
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
