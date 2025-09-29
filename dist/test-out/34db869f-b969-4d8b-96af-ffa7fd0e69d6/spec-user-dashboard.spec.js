import {
  UserService,
  init_user_service
} from "./chunk-JV67H5IN.js";
import {
  ToastrService,
  init_ngx_toastr,
  provideToastr
} from "./chunk-TCU2ERAL.js";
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
  init_core,
  init_testing,
  init_tslib_es6,
  provideZonelessChangeDetection
} from "./chunk-PZGGOV44.js";

// angular:jit:template:src\app\user\pages\user-dashboard\user-dashboard.html
var user_dashboard_default;
var init_user_dashboard = __esm({
  "angular:jit:template:src\\app\\user\\pages\\user-dashboard\\user-dashboard.html"() {
    user_dashboard_default = `<div id="dashboard-container" class="container my-4 text-white">\r
  <!-- Welcome Section -->\r
  <div class="mb-4"  id="welcome-section">\r
    <h2 class="fw-bold text-white" id="welcome-title">Welcome, {{ userName }}</h2>\r
    <p class="text-secondary" id="welcome-title">Here's a summary of your task status.</p>\r
  </div>\r
\r
  <!-- Summary Cards -->\r
  <div class="row g-4 mb-4" id="summary-cards">\r
    @for (card of [\r
      { title: 'New Tasks', value: newTasks, color: 'text-warning', icon: 'bi-plus-circle' },\r
      { title: 'In Progress', value: inProgress, color: 'text-info', icon: 'bi-hourglass-split' },\r
      { title: 'Completed', value: completed, color: 'text-success', icon: 'bi-check-circle' },\r
      { title: 'Total Tasks', value: total, color: 'text-primary', icon: 'bi-list-task' }\r
    ]; track card.title) {\r
      <div class="col-md-3">\r
        <div class="card shadow-sm border-0 bg-dark text-white rounded-4">\r
          <div class="card-body text-center">\r
            <i class="bi {{ card.icon }} fs-2 {{ card.color }}"></i>\r
            <h6 class="card-title fw-bold mt-2 {{ card.color }}">{{ card.title }}</h6>\r
            <h2 class="card-text fw-semibold">{{ card.value }}</h2>\r
          </div>\r
        </div>\r
      </div>\r
    }\r
  </div>\r
</div>\r
`;
  }
});

// angular:jit:style:src\app\user\pages\user-dashboard\user-dashboard.css
var user_dashboard_default2;
var init_user_dashboard2 = __esm({
  "angular:jit:style:src\\app\\user\\pages\\user-dashboard\\user-dashboard.css"() {
    user_dashboard_default2 = "/* src/app/user/pages/user-dashboard/user-dashboard.css */\n/*# sourceMappingURL=user-dashboard.css.map */\n";
  }
});

// src/app/user/pages/user-dashboard/user-dashboard.ts
var UserDashboard;
var init_user_dashboard3 = __esm({
  "src/app/user/pages/user-dashboard/user-dashboard.ts"() {
    "use strict";
    init_tslib_es6();
    init_user_dashboard();
    init_user_dashboard2();
    init_common();
    init_core();
    init_ngx_toastr();
    init_user_service();
    UserDashboard = class UserDashboard2 {
      userService;
      toaster;
      cdr;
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
      userName = this.getName();
      total = 0;
      completed = 0;
      newTasks = 0;
      inProgress = 0;
      tasks = [];
      //initialize user-dashboard component 
      constructor(userService, toaster, cdr) {
        this.userService = userService;
        this.toaster = toaster;
        this.cdr = cdr;
      }
      //load usertasks when component is ready
      ngOnInit() {
        this.loadUserTasks();
      }
      //load user taskcount from backend
      loadUserTasks() {
        this.userService.getMyTasks().subscribe({
          next: (res) => {
            this.tasks = res ?? null;
            this.total = this.tasks.length;
            this.completed = this.tasks.filter((t) => t.statusId === 3).length;
            this.newTasks = this.tasks.filter((t) => t.statusId === 1).length;
            this.inProgress = this.tasks.filter((t) => t.statusId === 2).length;
            this.cdr.markForCheck();
          },
          error: () => this.toaster.error("Failed to load tasks")
        });
      }
      static ctorParameters = () => [
        { type: UserService },
        { type: ToastrService },
        { type: ChangeDetectorRef }
      ];
    };
    UserDashboard = __decorate([
      Component({
        selector: "app-user-dashboard",
        imports: [CommonModule],
        template: user_dashboard_default,
        styles: [user_dashboard_default2]
      })
    ], UserDashboard);
  }
});

// src/app/user/pages/user-dashboard/user-dashboard.spec.ts
var require_user_dashboard_spec = __commonJS({
  "src/app/user/pages/user-dashboard/user-dashboard.spec.ts"(exports) {
    init_http();
    init_testing2();
    init_core();
    init_testing();
    init_ngx_toastr();
    init_user_dashboard3();
    describe("UserDashboard", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [UserDashboard],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideToastr()
          ]
        }).compileComponents();
        fixture = TestBed.createComponent(UserDashboard);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_user_dashboard_spec();
//# sourceMappingURL=spec-user-dashboard.spec.js.map
