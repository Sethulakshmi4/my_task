import {
  ToastrService,
  init_ngx_toastr,
  provideToastr
} from "./chunk-Z6DISCVP.js";
import {
  init_testing as init_testing2,
  provideHttpClientTesting
} from "./chunk-A3M4VMNY.js";
import "./chunk-FRUZ4FK4.js";
import "./chunk-RCSXXZBW.js";
import {
  CommonModule,
  init_common
} from "./chunk-R3G6V4HV.js";
import {
  Dashboardservice,
  init_dashboardservice
} from "./chunk-CNBWIX5X.js";
import "./chunk-SM3VFBQT.js";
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
  init_testing,
  init_tslib_es6,
  provideZonelessChangeDetection
} from "./chunk-LIUSSSMZ.js";

// angular:jit:template:src\app\admin\pages\admin-dashboard\admin-dashboard.html
var admin_dashboard_default;
var init_admin_dashboard = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-dashboard\\admin-dashboard.html"() {
    admin_dashboard_default = `<div id="dashboard-container" class="container my-4 text-white">\r
  <!-- Welcome Section -->\r
  <div id="welcome-section" class="mb-4">\r
    <h2 id="welcome-title" class="fw-bold text-white">Welcome, Admin </h2>\r
    <p id="welcome-subtitle" class="text-white">Here\u2019s a summary of system-wide statistics.</p>\r
  </div>\r
\r
  <!-- Summary Cards -->\r
  <div id="summary-cards" class="row g-4 mb-4">\r
\r
    @for (card of [\r
    { title: 'Total Tasks', value: totalTasks, color: 'text-primary', icon: 'bi-card-checklist' },\r
    { title: 'In Progress Tasks', value: inProgressTasks, color: 'text-info', icon: 'bi-hourglass-split' },\r
    { title: 'Completed Tasks', value: completedTasks, color: 'text-success', icon: 'bi-check-circle-fill' },\r
    { title: 'Total Projects', value: totalProjects, color: 'text-danger', icon: 'bi-folder-fill' }\r
    ];track card.title)\r
    {\r
    <!-- individual Cards -->\r
    <div class="col-md-3">\r
      <div class="card shadow-sm border-0 bg-white text-dark rounded-4">\r
        <div class="card-body text-center">\r
          <i class="bi {{ card.icon }} fs-2 {{ card.color }}"></i>\r
          <h6 class="card-title fw-bold {{ card.color }}">{{ card.title }}</h6>\r
          <h2 class="card-text fw-semibold">{{ card.value }}</h2>\r
        </div>\r
      </div>\r
    </div>\r
    }\r
  </div>\r
</div>`;
  }
});

// angular:jit:style:src\app\admin\pages\admin-dashboard\admin-dashboard.css
var admin_dashboard_default2;
var init_admin_dashboard2 = __esm({
  "angular:jit:style:src\\app\\admin\\pages\\admin-dashboard\\admin-dashboard.css"() {
    admin_dashboard_default2 = "/* src/app/admin/pages/admin-dashboard/admin-dashboard.css */\n/*# sourceMappingURL=admin-dashboard.css.map */\n";
  }
});

// src/app/admin/pages/admin-dashboard/admin-dashboard.ts
var AdminDashboard;
var init_admin_dashboard3 = __esm({
  "src/app/admin/pages/admin-dashboard/admin-dashboard.ts"() {
    "use strict";
    init_tslib_es6();
    init_admin_dashboard();
    init_admin_dashboard2();
    init_core();
    init_dashboardservice();
    init_ngx_toastr();
    init_common();
    AdminDashboard = class AdminDashboard2 {
      dashboardService;
      toaster;
      cdr;
      totalUsers = 0;
      totalTasks = 0;
      inProgressTasks = 0;
      completedTasks = 0;
      totalProjects = 0;
      //Initialize AdminDashboard component
      constructor(dashboardService, toaster, cdr) {
        this.dashboardService = dashboardService;
        this.toaster = toaster;
        this.cdr = cdr;
      }
      //loading of dashboard statistics when component is ready
      ngOnInit() {
        this.loadDashboardStats();
      }
      //Fetch dashboard stats from backend
      loadDashboardStats() {
        this.dashboardService.getDashboardStats().subscribe({
          next: (res) => {
            this.totalUsers = res?.totalUsers;
            this.totalTasks = res?.totalTasks;
            this.inProgressTasks = res?.inProgressTasks;
            this.completedTasks = res?.completedTasks;
            this.totalProjects = res?.totalProjects;
            this.cdr.markForCheck();
          },
          error: () => this.toaster.error("Failed to load dashboard stats")
        });
      }
      static ctorParameters = () => [
        { type: Dashboardservice },
        { type: ToastrService },
        { type: ChangeDetectorRef }
      ];
    };
    AdminDashboard = __decorate([
      Component({
        selector: "app-admin-dashboard",
        imports: [CommonModule],
        template: admin_dashboard_default,
        styles: [admin_dashboard_default2]
      })
    ], AdminDashboard);
  }
});

// src/app/admin/pages/admin-dashboard/admin-dashboard.spec.ts
var require_admin_dashboard_spec = __commonJS({
  "src/app/admin/pages/admin-dashboard/admin-dashboard.spec.ts"(exports) {
    init_http();
    init_testing2();
    init_core();
    init_testing();
    init_ngx_toastr();
    init_admin_dashboard3();
    describe("AdminDashboard", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [AdminDashboard],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideToastr()
          ]
        }).compileComponents();
        fixture = TestBed.createComponent(AdminDashboard);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_admin_dashboard_spec();
//# sourceMappingURL=spec-admin-dashboard.spec.js.map
