import {
  Projectservice,
  init_projectservice
} from "./chunk-CX7JFPOX.js";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
  init_forms
} from "./chunk-EA4Q7TEU.js";
import {
  ToastrService,
  init_ngx_toastr
} from "./chunk-RYUQCCTG.js";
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
  init_core,
  init_testing,
  init_tslib_es6,
  signal
} from "./chunk-BAFJVKQU.js";

// angular:jit:template:src\app\admin\pages\admin-projects\admin-projects.html
var admin_projects_default;
var init_admin_projects = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-projects\\admin-projects.html"() {
    admin_projects_default = `<div class="container my-4 text-white">\r
  <div class="d-flex justify-content-between align-items-center mb-3">\r
    <h3 class="fw-bold">Projects</h3>\r
    <button class="btn btn-warning" (click)="toggleForm()">\r
      {{ toggleButtonText() }}\r
    </button>\r
  </div>\r
\r
  <!-- Project Form (Create / Edit) -->\r
  <div *ngIf="showForm" class="card bg-dark text-white shadow-sm p-4 mb-4 rounded-4 border-0">\r
    <form [formGroup]="projectFormGroup" (ngSubmit)="submitProject()">\r
\r
      <!-- Project Name -->\r
      <div class="mb-3">\r
        <label class="form-label">Project Name</label>\r
        <input type="text" class="form-control" formControlName="name" placeholder="Enter project name" />\r
        <div *ngIf="projectFormGroup.get('name')?.invalid && projectFormGroup.get('name')?.touched"\r
             class="text-danger small">\r
          <div *ngIf="projectFormGroup.get('name')?.errors?.['required']">Project name is required.</div>\r
          <div *ngIf="projectFormGroup.get('name')?.errors?.['minlength']">At least 3 characters.</div>\r
        </div>\r
      </div>\r
\r
      <!-- Description -->\r
      <div class="mb-3">\r
        <label class="form-label">Description</label>\r
        <textarea class="form-control" formControlName="description" maxlength=200 placeholder="Enter description"></textarea>\r
        <div *ngIf="projectFormGroup.get('description')?.invalid && projectFormGroup.get('description')?.touched"\r
             class="text-danger small">\r
          <div *ngIf="projectFormGroup.get('description')?.errors?.['required']">Description is required.</div>\r
        </div>\r
      </div>\r
\r
      <!-- Status Dropdown -->\r
      <div class="mb-3">\r
        <label class="form-label">Status</label>\r
        <select class="form-control" formControlName="statusId">\r
          <option *ngFor="let status of statuses" [value]="status.statusId">\r
            {{ status.statusName }}\r
          </option>\r
        </select>\r
      </div>\r
\r
      <!-- Submit -->\r
      <button type="submit" class="btn btn-success" [disabled]="projectFormGroup.invalid">\r
        {{ isEditMode ? 'Update Project' : 'Create Project' }}\r
      </button>\r
    </form>\r
  </div>\r
\r
  <!-- Search Box -->\r
  <div class="mb-3 ">\r
    <input type="text" class="form-control w-25 rounded-pill" placeholder="Search project by name..."\r
      [(ngModel)]="searchTerm" (input)="searchProjects()" />\r
  </div>\r
\r
  <!-- Project Table -->\r
  <div class="table-responsive">\r
    <table class="table table-dark table-hover align-middle shadow-sm">\r
      <thead class="table-secondary text-dark">\r
        <tr>\r
          <th>Sl.no</th>\r
          <th>Name</th>\r
          <th>Description</th>\r
          <th>Created On</th>\r
          <th>Status</th>\r
          <th>Actions</th>\r
        </tr>\r
      </thead>\r
      <tbody>\r
        <tr *ngFor="let project of projects; let i = index">\r
          <td>{{ i + 1 }}</td>\r
          <td  class="truncate-text" [title]="project.name">{{ project.name }}</td>\r
          <td  class="truncate-text" [title]="project.description">{{ project.description }}</td>\r
          <td>{{ project.creationDate | date: 'mediumDate' }}</td>\r
          <td>{{ getStatusName(project.statusId) }}</td>\r
          <td>\r
            <button class="btn btn-sm btn-outline-primary me-2" (click)="editProject(project)">Edit</button>\r
            <button class="btn btn-sm btn-outline-danger" (click)="deleteProject(project.projectId)">Delete</button>\r
          </td>\r
        </tr>\r
        <tr *ngIf="projects.length === 0">\r
          <td colspan="5" class="text-center text-white">No projects available</td>\r
        </tr>\r
      </tbody>\r
    </table>\r
  </div>\r
</div>`;
  }
});

// angular:jit:style:src\app\admin\pages\admin-projects\admin-projects.css
var admin_projects_default2;
var init_admin_projects2 = __esm({
  "angular:jit:style:src\\app\\admin\\pages\\admin-projects\\admin-projects.css"() {
    admin_projects_default2 = "/* src/app/admin/pages/admin-projects/admin-projects.css */\n/*# sourceMappingURL=admin-projects.css.map */\n";
  }
});

// src/app/admin/pages/admin-projects/admin-projects.ts
var AdminProjects;
var init_admin_projects3 = __esm({
  "src/app/admin/pages/admin-projects/admin-projects.ts"() {
    "use strict";
    init_tslib_es6();
    init_admin_projects();
    init_admin_projects2();
    init_core();
    init_projectservice();
    init_ngx_toastr();
    init_common();
    init_forms();
    AdminProjects = class AdminProjects2 {
      fb;
      projectservice;
      cdr;
      toasterservice;
      projects = [];
      statuses = [];
      showForm = false;
      isEditMode = false;
      toggleButtonText = signal("Create New Project");
      searchTerm = "";
      projectFormGroup;
      constructor(fb, projectservice, cdr, toasterservice) {
        this.fb = fb;
        this.projectservice = projectservice;
        this.cdr = cdr;
        this.toasterservice = toasterservice;
      }
      ngOnInit() {
        this.projectFormGroup = this.fb.group({
          projectId: [null],
          name: ["", [Validators.required, Validators.minLength(3)]],
          description: ["", [Validators.required]],
          statusId: [1, Validators.required]
        });
        this.loadStatuses();
        this.loadProjects();
      }
      toggleForm() {
        this.showForm = !this.showForm;
        if (this.showForm) {
          this.toggleButtonText.set("Cancel");
        } else {
          this.toggleButtonText.set("Create New Project");
          this.resetForm();
        }
        this.cdr.markForCheck();
      }
      loadStatuses() {
        this.projectservice.getStatuses().subscribe({
          next: (res) => {
            this.statuses = res;
            this.cdr.markForCheck();
          },
          error: () => this.toasterservice.error("Failed to load statuses")
        });
      }
      loadProjects() {
        this.projectservice.getProject().subscribe({
          next: (res) => {
            this.projects = res;
            this.cdr.markForCheck();
          },
          error: () => this.toasterservice.error("Failed to load projects")
        });
      }
      searchProjects() {
        if (!this.searchTerm) {
          this.loadProjects();
          return;
        }
        this.projectservice.searchProjects(this.searchTerm).subscribe({
          next: (res) => {
            this.projects = res;
            this.cdr.markForCheck();
          },
          error: (err) => console.error("Search API error", err)
        });
      }
      submitProject() {
        if (this.isEditMode) {
          this.projectservice.updateProject(this.projectFormGroup.value).subscribe({
            next: () => {
              this.toasterservice.success("Project updated successfully");
              this.loadProjects();
              this.resetForm();
              this.showForm = false;
              this.toggleButtonText.set("Create New Project");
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
        } else {
          this.projectservice.addProject(this.projectFormGroup.value).subscribe({
            next: () => {
              this.toasterservice.success("Project created successfully");
              this.loadProjects();
              this.resetForm();
              this.showForm = false;
              this.toggleButtonText.set("Create New Project");
              this.cdr.markForCheck();
            },
            error: (err) => this.toasterservice.error("Creation failed: " + err.error)
          });
        }
      }
      editProject(project) {
        this.projectFormGroup.patchValue(project);
        this.isEditMode = true;
        this.projectFormGroup.get("statusId")?.enable();
        this.showForm = true;
        this.toggleButtonText.set("Cancel");
        this.cdr.markForCheck();
      }
      deleteProject(projectId) {
        if (!confirm("Are you sure you want to delete this project?"))
          return;
        this.projectservice.deleteProject(projectId).subscribe({
          next: () => {
            this.toasterservice.success("Project deleted");
            this.loadProjects();
          },
          error: (err) => this.toasterservice.error("Delete failed: " + err.error)
        });
      }
      resetForm() {
        this.projectFormGroup.reset({
          projectId: null,
          name: "",
          description: "",
          statusId: 1
        });
        this.projectFormGroup.get("statusId")?.disable();
        this.isEditMode = false;
        this.cdr.markForCheck();
      }
      getStatusName(statusId) {
        return this.statuses.find((s) => s.statusId === statusId)?.statusName || "Unknown";
      }
      static ctorParameters = () => [
        { type: FormBuilder },
        { type: Projectservice },
        { type: ChangeDetectorRef },
        { type: ToastrService }
      ];
    };
    AdminProjects = __decorate([
      Component({
        selector: "app-admin-projects",
        imports: [CommonModule, FormsModule, ReactiveFormsModule],
        template: admin_projects_default,
        styles: [admin_projects_default2]
      })
    ], AdminProjects);
  }
});

// src/app/admin/pages/admin-projects/admin-projects.spec.ts
var require_admin_projects_spec = __commonJS({
  "src/app/admin/pages/admin-projects/admin-projects.spec.ts"(exports) {
    init_testing();
    init_admin_projects3();
    describe("AdminProjects", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [AdminProjects]
        }).compileComponents();
        fixture = TestBed.createComponent(AdminProjects);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_admin_projects_spec();
//# sourceMappingURL=spec-admin-projects.spec.js.map
