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
import "./chunk-SDNCWCFP.js";
import "./chunk-HQXBBNY7.js";
import {
  CommonModule,
  init_common
} from "./chunk-A5TTFHCN.js";
import {
  Projectservice,
  init_projectservice
} from "./chunk-BDLTGHWF.js";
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
  __toESM,
  init_core,
  init_testing,
  init_tslib_es6,
  signal
} from "./chunk-YL74UTUW.js";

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
  @if (showForm) {\r
  <div class="card bg-dark text-white shadow-sm p-4 mb-4 rounded-4 border-0">\r
    <form [formGroup]="projectFormGroup" (ngSubmit)="submitProject()">\r
\r
      <!-- Project Name -->\r
      <div class="mb-3">\r
        <label class="form-label">Project Name</label>\r
        <input id="name" type="text" class="form-control" formControlName="name"\r
        [class.is-invalid]="( f['name'].invalid) && (f['name'].touched || f['name'].dirty || submitted )"\r
         placeholder="Enter project name"\r
          (input)="onInputMaxLength($event, 50)" />\r
        <small class="text-white">\r
          {{ projectFormGroup.get('name')?.value?.length || 0 }}/50 characters\r
        </small>\r
        @if (projectFormGroup.get('name')?.invalid && projectFormGroup.get('name')?.touched ||\r
        projectFormGroup.get('name')?.dirty) {\r
        <div class="text-danger small">\r
          @if (projectFormGroup.get('name')?.errors?.['required']) {\r
          <div>Project name is required.</div>\r
          }\r
          @if (projectFormGroup.get('name')?.errors?.['minlength']) {\r
          <div>At least 3 characters.</div>\r
          }\r
          <!-- @if (projectFormGroup.get('name')?.errors?.['maxlength']) {\r
                <div>project Name cannot exceed 50 characters.</div>\r
              } -->\r
          @if (projectFormGroup.get('name')?.errors?.['pattern']) {\r
          <div>Only letters, numbers, and spaces allowed.</div>\r
          }\r
          @if (projectFormGroup.get('name')?.errors?.['zeroNotAllowed']) {\r
          <div>Project name cannot be 0.</div>\r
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
          {{ projectFormGroup.get('description')?.value?.length || 0 }}/1000 characters\r
        </small>\r
        @if (projectFormGroup.get('description')?.invalid && (projectFormGroup.get('description')?.touched ||\r
        projectFormGroup.get('description')?.dirty)) {\r
        <div class="text-danger small mt-1">\r
          @if (projectFormGroup.get('description')?.errors?.['required']) {\r
          <div>Description is required.</div>\r
          }\r
       \r
          @if (projectFormGroup.get('description')?.errors?.['zeroNotAllowed']) {\r
          <div>Description cannot be 0.</div>\r
          }\r
        </div>\r
        }\r
      </div>\r
\r
      <!-- Status Dropdown -->\r
      @if (isEditMode) {\r
      <div class="mb-3">\r
        <label class="form-label">Status</label>\r
        <div  class="dropdown-wrapper position-relative">\r
        <select class="form-control" id="statusId" formControlName="statusId" >\r
          @for (status of availableStatuses; track status.statusId) {\r
          <option [value]="status.statusId">\r
            {{ status.statusName }}\r
          </option>\r
          }\r
        </select>\r
        <i class="bi bi-caret-down-fill dropdown-icon"></i>\r
      </div>\r
      </div>\r
      }\r
\r
      <!-- Submit -->\r
      <button type="submit" class="btn btn-success" [disabled]="isEditMode && !projectFormGroup.dirty" >\r
        {{ isEditMode ? 'Update Project' : 'Create Project' }}\r
      </button>\r
    </form>\r
  </div>\r
  }\r
\r
  <!-- Search Box -->\r
  <app-search-box placeholder="Search project by name..." (search)="onProjectSearch($event)" (reset)="onProjectReset()">\r
  </app-search-box>\r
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
        @for (project of projects; track project.projectId; let i = $index) {\r
        <tr>\r
          <td>{{ i + 1 }}</td>\r
          <td class="truncate-text" [title]="project.name">{{ project.name }}</td>\r
          <td class="truncate-text" [title]="project.description">{{ project.description }}</td>\r
          <td>{{ project.creationDate | date: 'mediumDate' }}</td>\r
          <td>{{ getStatusName(project.statusId) }}</td>\r
          <td>\r
            <button class="btn btn-sm btn-outline-primary me-2" (click)="editProject(project)"><i class="bi bi-pencil-square" data-bs-toggle="tooltip" data-bs-placement="top" title="Edit Project"></i></button>\r
            <button class="btn btn-sm btn-outline-danger" (click)="deleteProject(project.projectId)"><i class="bi bi-trash3-fill" data-bs-toggle="tooltip" data-bs-placement="top" title="Delete Project"></i></button>\r
          </td>\r
        </tr>\r
        }\r
        @if (projects.length === 0) {\r
        <tr>\r
          <td colspan="6" class="text-center text-white">No projects available</td>\r
        </tr>\r
        }\r
      </tbody>\r
    </table>\r
    <div class="d-flex justify-content-between align-items-center my-3">\r
      <button class="btn btn-secondary" (click)="prevPage()" [disabled]="currentPage === 1">Previous</button>\r
      <span>Page {{ currentPage }}</span>\r
      <button class="btn btn-secondary" (click)="nextPage()" [disabled]="projects.length < pageSize">Next</button>\r
    </div>\r
    \r
  </div>\r
</div>`;
  }
});

// angular:jit:style:src\app\admin\pages\admin-projects\admin-projects.css
var admin_projects_default2;
var init_admin_projects2 = __esm({
  "angular:jit:style:src\\app\\admin\\pages\\admin-projects\\admin-projects.css"() {
    admin_projects_default2 = "/* src/app/admin/pages/admin-projects/admin-projects.css */\n.truncate-text {\n  max-width: 150px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.is-invalid {\n  border: 1px solid red !important;\n  box-shadow: 0 0 5px red;\n}\n.dropdown-wrapper {\n  position: relative;\n}\n.dropdown-icon {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  pointer-events: none;\n  color: rgb(19, 18, 18);\n}\n/*# sourceMappingURL=admin-projects.css.map */\n";
  }
});

// src/app/admin/pages/admin-projects/admin-projects.ts
var import_sweetalert2, AdminProjects;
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
    import_sweetalert2 = __toESM(require_sweetalert2_all());
    init_search_box();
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
      currentPage = 1;
      pageSize = 3;
      totalProjects = 0;
      submitted = false;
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
          name: ["", [
            Validators.required,
            Validators.minLength(3),
            Validators.maxLength(50),
            Validators.pattern(/^[a-zA-Z0-9 ]+$/),
            // letters, numbers, spaces only
            this.notZeroValidator
          ]],
          description: ["", [
            Validators.required,
            Validators.maxLength(1e3),
            this.notZeroValidator
          ]],
          statusId: [1, Validators.required]
        });
        this.loadStatuses();
        this.loadProjects();
      }
      onInputMaxLength(event, maxLength) {
        const inputElement = event.target;
        if (inputElement.value.length > maxLength) {
          inputElement.value = inputElement.value.substring(0, maxLength);
          const formControlName = inputElement.getAttribute("formControlName");
          if (formControlName) {
            this.projectFormGroup.get(formControlName)?.setValue(inputElement.value, { emitEvent: false });
          }
        }
      }
      notZeroValidator(control) {
        if (control.value?.trim() === "0") {
          return { zeroNotAllowed: true };
        }
        return null;
      }
      get f() {
        return this.projectFormGroup.controls;
      }
      get availableStatuses() {
        if (!this.isEditMode) {
          return this.statuses.filter((s) => s.statusId === 1);
        }
        return this.statuses.filter((s) => s.statusId === 2 || s.statusId === 3);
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
        this.projectservice.getProject(this.currentPage, this.pageSize).subscribe({
          next: (res) => {
            this.projects = res;
            this.cdr.markForCheck();
          },
          error: () => this.toasterservice.error("Failed to load projects")
        });
      }
      onProjectSearch(term) {
        this.searchTerm = term;
        if (!term) {
          this.currentPage = 1;
          this.loadProjects();
          this.cdr.markForCheck();
          return;
        }
        this.currentPage = 1;
        this.projectservice.searchProjects(term, this.currentPage, this.pageSize).subscribe({
          next: (res) => {
            this.projects = res;
            this.cdr.markForCheck();
          },
          error: (err) => {
            console.error("Search API error", err);
            this.toasterservice.error("Search failed");
          }
        });
      }
      onProjectReset() {
        this.searchTerm = "";
        this.loadProjects();
      }
      nextPage() {
        this.currentPage++;
        this.loadProjects();
      }
      prevPage() {
        if (this.currentPage > 1) {
          this.currentPage--;
          this.loadProjects();
        }
      }
      submitProject() {
        this.submitted = true;
        this.projectFormGroup.markAllAsTouched();
        if (this.projectFormGroup.invalid) {
          this.toasterservice.error("Please fill in all required fields correctly.");
          return;
        }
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
        const project = this.projects.find((p) => p.projectId === projectId);
        if (project && (project.statusId === 2 || project.statusId === 3)) {
          this.toasterservice.warning("You cannot delete a project that is In Progress or Completed.");
          return;
        }
        import_sweetalert2.default.fire({
          title: "Are you sure?",
          text: "Do you really want to delete this project?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33",
          confirmButtonText: "Yes, delete it!",
          cancelButtonText: "Cancel"
        }).then((result) => {
          if (result.isConfirmed) {
            this.projectservice.deleteProject(projectId).subscribe({
              next: () => {
                this.toasterservice.success("Project deleted");
                this.loadProjects();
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
        imports: [CommonModule, FormsModule, ReactiveFormsModule, SearchBox],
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
