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
import {
  Dashboardservice,
  init_dashboardservice
} from "./chunk-TE4N6OCZ.js";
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

// angular:jit:template:src\app\admin\pages\admin-dashboard\admin-dashboard.html
var admin_dashboard_default;
var init_admin_dashboard = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-dashboard\\admin-dashboard.html"() {
    admin_dashboard_default = `<div class="container my-4 text-white">\r
  <!-- Welcome Section -->\r
  <div class="mb-4">\r
    <h2 class="fw-bold text-white">Welcome, Admin </h2>\r
    <p class="text-secondary">Here\u2019s a summary of system-wide statistics.</p>\r
  </div>\r
\r
  <!-- Summary Cards -->\r
  <div class="row g-4 mb-4">\r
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
      <div class="card shadow-sm border-0 bg-white text-dark rounded-4"> \r
        <div class="card-body text-center">\r
          <i class="bi {{ card.icon }} fs-2 {{ card.color }}"></i>\r
          <h6 class="card-title fw-bold {{ card.color }}">{{ card.title }}</h6>\r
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
      constructor(dashboardService, toaster, cdr) {
        this.dashboardService = dashboardService;
        this.toaster = toaster;
        this.cdr = cdr;
      }
      ngOnInit() {
        this.loadDashboardStats();
      }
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
    init_testing();
    init_admin_dashboard3();
    describe("AdminDashboard", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [AdminDashboard]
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
