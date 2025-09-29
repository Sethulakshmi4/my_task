import {
  UserService,
  init_user_service
} from "./chunk-UMNVUSMB.js";
import {
  FormsModule,
  init_forms
} from "./chunk-KRPBLSHM.js";
import {
  ToastrService,
  init_ngx_toastr,
  provideToastr
} from "./chunk-Z6DISCVP.js";
import {
  RouterModule,
  init_router
} from "./chunk-BV7CKQ37.js";
import "./chunk-FRUZ4FK4.js";
import "./chunk-RCSXXZBW.js";
import {
  CommonModule,
  init_common
} from "./chunk-R3G6V4HV.js";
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
  provideZonelessChangeDetection
} from "./chunk-LIUSSSMZ.js";

// angular:jit:template:src\app\user\pages\user-tasks\user-tasks.html
var user_tasks_default;
var init_user_tasks = __esm({
  "angular:jit:template:src\\app\\user\\pages\\user-tasks\\user-tasks.html"() {
    user_tasks_default = `<div class="container my-4 text-white" id="tasks-container">\r
\r
    <!-- Filters -->\r
    <div class="row g-3 mb-4" id="tasks-filters">\r
      <div class="col-md-3">\r
        <select id="filter-status" class="form-select bg-dark text-white border-secondary shadow-sm rounded-4"\r
                [(ngModel)]="filterStatus" (change)="applyFilters()">\r
          <option value="">All Status</option>\r
          <option>To Do</option>\r
          <option>In Progress</option>\r
          <option>Completed</option>\r
        </select>\r
      </div>\r
      <div class="col-md-3">\r
        <select id="filter-priority" class="form-select bg-dark text-white border-secondary shadow-sm rounded-4"\r
                [(ngModel)]="filterPriority" (change)="applyFilters()">\r
          <option value="">All Priority</option>\r
          <option>High</option>\r
          <option>Medium</option>\r
          <option>Low</option>\r
        </select>\r
      </div>\r
    </div>\r
  \r
    <!-- Tasks Table -->\r
    <div class="card shadow-sm border-0 bg-dark text-white rounded-4" id="tasks-card">\r
      <div class="card-header bg-black fw-bold fs-5 border-bottom border-secondary rounded-4" id="tasks-card-header">\r
        My Tasks\r
      </div>\r
      <div class="card-body p-0" id="tasks-card-body">\r
        <div class="table-responsive" id="tasks-table-wrapper">\r
          <table class="table table-dark table-hover mb-0 align-middle shadow-sm rounded-4" id="tasks-table">\r
            <thead class="table-secondary text-dark" id="tasks-thead">\r
              <tr id="tasks-thead-row">\r
                <th id="th-slno">Sl no</th>\r
                <th id="th-task-number">Task Number</th>\r
                <th id="th-title">Title</th>\r
                <th id="th-project">Project</th>\r
                <th id="th-status">Status</th>\r
                <th id="th-priority">Priority</th>\r
              </tr>\r
            </thead>\r
            <tbody id="tasks-tbody">\r
              @for (task of filteredTasks; track task.taskId; let i = $index) {\r
              <tr id="task-row-{{task.taskId}}">\r
                <td id="task-slno-{{task.taskId}}">{{ i + 1 }}</td>\r
                <td id="task-number-{{task.taskId}}">\r
                  <a [routerLink]="['/user/task-detail', task.taskId]" class="text-decoration-none text-info"\r
                     id="task-link-{{task.taskId}}">\r
                    {{ task.taskNumber }}\r
                  </a>\r
                </td>\r
                <td id="task-title-{{task.taskId}}">{{ task.title }}</td>\r
                <td id="task-project-{{task.taskId}}">{{ task.projectName }}</td>\r
                <td id="task-status-{{task.taskId}}">\r
                  <span [ngClass]="{\r
                      'text-success': task.statusId === 3,\r
                      'text-info': task.statusId === 2,\r
                      'text-warning': task.statusId === 1\r
                    }">{{ task.statusName }}</span>\r
                </td>\r
                <td id="task-priority-{{task.taskId}}">\r
                  <span [ngClass]="{\r
                      'text-danger': task.priorityName === 'High',\r
                      'text-warning': task.priorityName === 'Medium',\r
                      'text-success': task.priorityName === 'Low'\r
                    }">{{ task.priorityName }}</span>\r
                </td>\r
              </tr>\r
              }\r
              @if (filteredTasks.length === 0) {\r
              <tr id="no-tasks-row">\r
                <td colspan="6" class="text-center text-secondary">No tasks available.</td>\r
              </tr>\r
              }\r
            </tbody>\r
          </table>\r
        </div>\r
      </div>\r
    </div>\r
  </div>\r
  `;
  }
});

// angular:jit:style:src\app\user\pages\user-tasks\user-tasks.css
var user_tasks_default2;
var init_user_tasks2 = __esm({
  "angular:jit:style:src\\app\\user\\pages\\user-tasks\\user-tasks.css"() {
    user_tasks_default2 = "/* src/app/user/pages/user-tasks/user-tasks.css */\n/*# sourceMappingURL=user-tasks.css.map */\n";
  }
});

// src/app/user/pages/user-tasks/user-tasks.ts
var UserTasks;
var init_user_tasks3 = __esm({
  "src/app/user/pages/user-tasks/user-tasks.ts"() {
    "use strict";
    init_tslib_es6();
    init_user_tasks();
    init_user_tasks2();
    init_core();
    init_ngx_toastr();
    init_user_service();
    init_common();
    init_forms();
    init_router();
    UserTasks = class UserTasks2 {
      userService;
      toaster;
      cdr;
      userName = this.getName();
      filterStatus = "";
      filterPriority = "";
      tasks = [];
      filteredTasks = [];
      getToken() {
        return localStorage.getItem("token");
      }
      getName() {
        const token = this.getToken();
        if (!token)
          return null;
        const payload = JSON.parse(atob(token.split(".")[1]));
        return payload.FullName || null;
      }
      //initialize user-tasks component 
      constructor(userService, toaster, cdr) {
        this.userService = userService;
        this.toaster = toaster;
        this.cdr = cdr;
      }
      //load usertasks when component is ready
      ngOnInit() {
        this.loadUserTasks();
      }
      //fetching specific user task from backend
      loadUserTasks() {
        this.userService.getMyTasks().subscribe({
          next: (res) => {
            this.tasks = res;
            this.applyFilters();
            this.cdr.markForCheck();
          },
          error: () => this.toaster.error("Failed to load tasks")
        });
      }
      //filtration based on status and priority
      applyFilters() {
        this.filteredTasks = this.tasks.filter((task) => {
          const statusMatch = this.filterStatus ? task.statusName === this.filterStatus : true;
          const priorityMatch = this.filterPriority ? task.priorityName === this.filterPriority : true;
          return statusMatch && priorityMatch;
        });
      }
      static ctorParameters = () => [
        { type: UserService },
        { type: ToastrService },
        { type: ChangeDetectorRef }
      ];
    };
    UserTasks = __decorate([
      Component({
        selector: "app-user-tasks",
        imports: [CommonModule, FormsModule, RouterModule],
        template: user_tasks_default,
        styles: [user_tasks_default2]
      })
    ], UserTasks);
  }
});

// src/app/user/pages/user-tasks/user-tasks.spec.ts
var require_user_tasks_spec = __commonJS({
  "src/app/user/pages/user-tasks/user-tasks.spec.ts"(exports) {
    init_http();
    init_testing();
    init_core();
    init_testing2();
    init_ngx_toastr();
    init_user_tasks3();
    describe("UserTasks", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [UserTasks],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideToastr()
          ]
        }).compileComponents();
        fixture = TestBed.createComponent(UserTasks);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_user_tasks_spec();
//# sourceMappingURL=spec-user-tasks.spec.js.map
