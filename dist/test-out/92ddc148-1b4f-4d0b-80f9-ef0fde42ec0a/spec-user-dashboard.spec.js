import {
  UserService,
  init_user_service
} from "./chunk-2OXQI6LU.js";
import {
  ToastrService,
  init_ngx_toastr
} from "./chunk-QXUXGX6Q.js";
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

// angular:jit:template:src\app\user\pages\user-dashboard\user-dashboard.html
var user_dashboard_default;
var init_user_dashboard = __esm({
  "angular:jit:template:src\\app\\user\\pages\\user-dashboard\\user-dashboard.html"() {
    user_dashboard_default = `<div class="container my-4 text-white">\r
  <!-- Welcome Section -->\r
  <div class="mb-4">\r
    <h2 class="fw-bold text-white">Welcome, {{ userName }}</h2>\r
    <p class="text-secondary">Here's a summary of your task status.</p>\r
  </div>\r
\r
  <!-- Summary Cards -->\r
  <div class="row g-4 mb-4">\r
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
    init_testing();
    init_user_dashboard3();
    describe("UserDashboard", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [UserDashboard]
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
