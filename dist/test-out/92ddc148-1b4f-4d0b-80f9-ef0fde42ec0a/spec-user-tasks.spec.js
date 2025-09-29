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
  init_core,
  init_testing,
  init_tslib_es6
} from "./chunk-YL74UTUW.js";

// angular:jit:template:src\app\user\pages\user-tasks\user-tasks.html
var user_tasks_default;
var init_user_tasks = __esm({
  "angular:jit:template:src\\app\\user\\pages\\user-tasks\\user-tasks.html"() {
    user_tasks_default = `<div class="container my-4 text-white">\r
\r
\r
    <!-- Filters -->\r
    <div class="row g-3 mb-4">\r
        <div class="col-md-3">\r
            <select class="form-select bg-dark text-white border-secondary shadow-sm rounded-4"\r
                [(ngModel)]="filterStatus" (change)="applyFilters()">\r
                <option value="">All Status</option>\r
                <option>To Do</option>\r
                <option>In Progress</option>\r
                <option>Completed</option>\r
            </select>\r
        </div>\r
        <div class="col-md-3">\r
            <select class="form-select bg-dark text-white border-secondary shadow-sm rounded-4"\r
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
    <div class="card shadow-sm border-0 bg-dark text-white rounded-4">\r
        <div class="card-header bg-black fw-bold fs-5 border-bottom border-secondary rounded-4">\r
            My Tasks\r
        </div>\r
        <div class="card-body p-0">\r
            <div class="table-responsive">\r
                <table class="table table-dark table-hover mb-0 align-middle shadow-sm rounded-4">\r
                    <thead class="table-secondary text-dark">\r
                        <tr>\r
                            <th>Sl no</th>\r
                            <th>Task Number</th>\r
                            <th>Title</th>\r
                            <th>Project</th>\r
                            <th>Status</th>\r
                            <th>Priority</th>\r
                        </tr>\r
                    </thead>\r
                    <tbody>\r
                        @for (  task of filteredTasks; track task.taskId; let i = $index)\r
                        {\r
                        <tr>\r
                        \r
                            <td>{{ i + 1 }}</td>\r
                            <td>\r
                                <a [routerLink]="['/user/task-detail', task.taskId]"\r
                                    class="text-decoration-none text-info">\r
                                    {{ task.taskNumber }}\r
                                </a>\r
                            </td>\r
                            <td>{{ task.title }}</td>\r
                            <td>{{ task.projectName }}</td>\r
                            <td>\r
                                <span [ngClass]="{\r
                    'text-success': task.statusId === 3,\r
                    'text-info': task.statusId === 2,\r
                    'text-warning': task.statusId === 1\r
                  }">{{ task.statusName }}</span>\r
                            </td>\r
                            <td>\r
                                <span [ngClass]="{\r
                    'text-danger': task.priorityName === 'High',\r
                    'text-warning': task.priorityName === 'Medium',\r
                    'text-success': task.priorityName === 'Low'\r
                  }">{{ task.priorityName }}</span>\r
                            </td>\r
                        </tr>\r
                    }\r
                    @if (filteredTasks.length === 0)\r
                    {\r
                        <tr>\r
                            <td colspan="6" class="text-center text-secondary">No tasks available.</td>\r
                        </tr>\r
                    }\r
                      \r
                    </tbody>\r
                </table>\r
            </div>\r
        </div>\r
    </div>\r
</div>`;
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
      constructor(userService, toaster, cdr) {
        this.userService = userService;
        this.toaster = toaster;
        this.cdr = cdr;
      }
      ngOnInit() {
        this.loadUserTasks();
      }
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
    init_testing();
    init_user_tasks3();
    describe("UserTasks", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [UserTasks]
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
