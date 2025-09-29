import {
  NgbModal,
  init_ng_bootstrap
} from "./chunk-RPUDQSAK.js";
import {
  SearchBox,
  init_search_box
} from "./chunk-3TDJNE6N.js";
import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
  init_forms
} from "./chunk-6YWTE6Z7.js";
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
  Projectservice,
  init_projectservice
} from "./chunk-KMIS5KUT.js";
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
  __spreadValues,
  init_core,
  init_esm,
  init_testing,
  init_tslib_es6,
  of,
  provideZonelessChangeDetection,
  signal,
  throwError
} from "./chunk-PZGGOV44.js";

// angular:jit:template:src\app\admin\pages\admin-projects\admin-projects.html
var admin_projects_default;
var init_admin_projects = __esm({
  "angular:jit:template:src\\app\\admin\\pages\\admin-projects\\admin-projects.html"() {
    admin_projects_default = `<div class="container my-4 text-white" id="projects-container">\r
  <div class="d-flex justify-content-between align-items-center mb-3" id="projects-header">\r
    <h3 class="fw-bold" id="projects-title">Projects</h3>\r
    <button class="btn btn-warning" id="toggle-project-form-btn" (click)="toggleForm()">\r
      {{ toggleButtonText() }}\r
    </button>\r
  </div>\r
\r
  <!-- Project Form (Create / Edit) -->\r
  @if (showForm) {\r
  <div class="card bg-dark text-white shadow-sm p-4 mb-4 rounded-4 border-0" id="project-form-card">\r
    <form [formGroup]="projectFormGroup" (ngSubmit)="submitProject()" id="project-form">\r
\r
      <!-- Project Name -->\r
      <div class="mb-3" id="project-name-group">\r
        <label class="form-label" for="project-name">Project Name</label>\r
        <input id="project-name" type="text" class="form-control" formControlName="name"\r
          [class.is-invalid]="( f['name'].invalid) && (f['name'].touched || f['name'].dirty || submitted )"\r
          placeholder="Enter project name" (input)="onInputMaxLength($event, 50)" />\r
        <small class="text-white" id="project-name-counter">\r
          {{ projectFormGroup.get('name')?.value?.length || 0 }}/50 characters\r
        </small>\r
        @if (projectFormGroup.get('name')?.invalid && projectFormGroup.get('name')?.touched ||\r
        projectFormGroup.get('name')?.dirty) {\r
        <div class="text-danger small" id="project-name-errors">\r
          @if (projectFormGroup.get('name')?.errors?.['required']) {\r
          <div>Project name is required.</div>\r
          }\r
          @if (projectFormGroup.get('name')?.errors?.['minlength']) {\r
          <div>At least 3 characters.</div>\r
          }\r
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
      <div class="mb-3" id="project-description-group">\r
        <label class="form-label" for="project-description">Description</label>\r
        <textarea class="form-control" id="project-description" formControlName="description"\r
          placeholder="Enter description"\r
          [class.is-invalid]="( f['description'].invalid) && (f['description'].touched || f['description'].dirty || submitted)"\r
          (input)="onInputMaxLength($event, 1000)"></textarea>\r
        <small class="text-white" id="project-description-counter">\r
          {{ projectFormGroup.get('description')?.value?.length || 0 }}/1000 characters\r
        </small>\r
        @if (projectFormGroup.get('description')?.invalid && (projectFormGroup.get('description')?.touched ||\r
        projectFormGroup.get('description')?.dirty)) {\r
        <div class="text-danger small mt-1" id="project-description-errors">\r
          @if (projectFormGroup.get('description')?.errors?.['required']) {\r
          <div>Description is required.</div>\r
          }\r
          @if (projectFormGroup.get('description')?.errors?.['zeroNotAllowed']) {\r
          <div>Description cannot be 0.</div>\r
          }\r
        </div>\r
        }\r
      </div>\r
\r
      <!-- Status Dropdown -->\r
      <div class="d-flex align-items-end gap-2" id="project-status-actions">\r
        @if (isEditMode) {\r
        <div class="mb-0 me-2" id="project-status-group">\r
          <label class="form-label" for="statusId">Status</label>\r
          <div class="dropdown-wrapper position-relative">\r
            <select class="form-control" id="statusId" formControlName="statusId">\r
              @for (status of availableStatuses; track status.statusId) {\r
              <option [value]="status.statusId">\r
                {{ status.statusName }}\r
              </option>\r
              }\r
            </select>\r
            <i class="bi bi-caret-down-fill dropdown-icon" id="status-dropdown-icon"></i>\r
          </div>\r
        </div>\r
        }\r
\r
        <!-- Submit -->\r
        <button type="submit" id="submit-project-btn" class="btn btn-success mb-0 "\r
          [disabled]="isEditMode && !projectFormGroup.dirty">\r
          {{ isEditMode ? 'Update Project' : 'Create Project' }}\r
        </button>\r
      </div>\r
    </form>\r
  </div>\r
  }\r
\r
  <!-- Search Box -->\r
  <app-search-box id="project-search-box" placeholder="Search project by name..." (search)="onProjectSearch($event)"\r
    (reset)="onProjectReset()">\r
  </app-search-box>\r
\r
  <!-- Project Table -->\r
  <div class="table-responsive" id="projects-table-wrapper">\r
    <table class="table table-dark table-hover align-middle shadow-sm" id="projects-table">\r
      <thead class="table-secondary text-dark" id="projects-table-header">\r
        <tr>\r
          <th id="col-slno">Sl.no</th>\r
          <th id="col-name">Name</th>\r
          <th id="col-description">Description</th>\r
          <th id="col-created-on">Created On</th>\r
          <th id="col-status">Status</th>\r
          <th id="col-actions">Actions</th>\r
        </tr>\r
      </thead>\r
      <tbody id="projects-table-body">\r
        @for (project of projects; track project.projectId; let i = $index) {\r
        <tr id="project-row-{{ project.projectId }}">\r
          <td id="project-slno-{{ project.projectId }}">{{ i + 1 }}</td>\r
          <td id="project-name-{{ project.projectId }}" class="truncate-text" [title]="project.name">{{ project.name }}\r
          </td>\r
          <td id="project-description-{{ project.projectId }}" class="truncate-text" [title]="project.description">{{\r
            project.description }}</td>\r
          <td id="project-created-{{ project.projectId }}">{{ project.creationDate | date: 'mediumDate' }}</td>\r
          <td id="project-status-{{ project.projectId }}">{{ getStatusName(project.statusId) }}</td>\r
          <td id="project-actions-{{ project.projectId }}">\r
            <button class="btn btn-sm btn-outline-primary me-2" id="edit-project-{{ project.projectId }}"\r
              (click)="editProject(project)">\r
              <i class="bi bi-pencil-square" data-bs-toggle="tooltip" data-bs-placement="top" title="Edit Project"></i>\r
            </button>\r
            <button class="btn btn-sm btn-outline-danger" id="delete-project-{{ project.projectId }}"\r
              (click)="deleteProject(project.projectId, deleteProjectModal)" [disabled]="project.statusId === 3 || project.statusId === 2">\r
              <i class="bi bi-trash3-fill" title="Delete Project"></i>\r
            </button>\r
          </td>\r
        </tr>\r
        }\r
        @if (projects.length === 0) {\r
        <tr id="projects-empty-row">\r
          <td colspan="6" class="text-center text-white">No projects available</td>\r
        </tr>\r
        }\r
      </tbody>\r
    </table>\r
    <div class="d-flex justify-content-between align-items-center my-3" id="pagination-controls">\r
      <button class="btn btn-secondary" id="prev-page-btn" (click)="prevPage()"\r
        [disabled]="currentPage === 1">Previous</button>\r
      <span id="current-page">Page {{ currentPage }}</span>\r
      <button class="btn btn-secondary" id="next-page-btn" (click)="nextPage()"\r
        [disabled]="projects.length < pageSize">Next</button>\r
    </div>\r
  </div>\r
</div>\r
\r
<!--modal-->\r
<ng-template #deleteProjectModal let-modal>\r
  <div class="modal-header bg-dark text-white">\r
    <h5 class="modal-title">Confirm Deletion</h5>\r
    <button type="button" class="btn-close btn-close-white" aria-label="Close" (click)="modal.dismiss()"></button>\r
  </div>\r
  <div class="modal-body bg-dark text-white">\r
    Are you sure you want to delete this project?\r
  </div>\r
  <div class="modal-footer bg-dark">\r
    <button type="button" class="btn btn-secondary" (click)="modal.dismiss()">Cancel</button>\r
    <button type="button" class="btn btn-danger" (click)="confirmDeleteProject(projectToDelete, modal)">Delete</button>\r
  </div>\r
</ng-template>`;
  }
});

// angular:jit:style:src\app\admin\pages\admin-projects\admin-projects.css
var admin_projects_default2;
var init_admin_projects2 = __esm({
  "angular:jit:style:src\\app\\admin\\pages\\admin-projects\\admin-projects.css"() {
    admin_projects_default2 = "/* src/app/admin/pages/admin-projects/admin-projects.css */\n.truncate-text {\n  max-width: 150px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.is-invalid {\n  border: 1px solid red !important;\n  box-shadow: 0 0 5px red;\n}\n.dropdown-wrapper {\n  position: relative;\n}\n.dropdown-wrapper select.form-control {\n  padding-right: 30px;\n}\n.dropdown-icon {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  pointer-events: none;\n  color: rgb(19, 18, 18);\n}\n/*# sourceMappingURL=admin-projects.css.map */\n";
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
    init_search_box();
    init_ng_bootstrap();
    AdminProjects = class AdminProjects2 {
      fb;
      projectservice;
      cdr;
      toasterservice;
      modalService;
      projects = [];
      // current page's projects
      statuses = [];
      showForm = false;
      isEditMode = false;
      toggleButtonText = signal("Create New Project");
      searchTerm = "";
      currentPage = 1;
      // current page number
      pageSize = 3;
      // number of projects per page
      totalProjects = 0;
      submitted = false;
      projectToDelete = null;
      // store the project ID temporarily
      currentModalRef = null;
      // to store reference
      projectFormGroup;
      //Initialize admin-log component
      constructor(fb, projectservice, cdr, toasterservice, modalService) {
        this.fb = fb;
        this.projectservice = projectservice;
        this.cdr = cdr;
        this.toasterservice = toasterservice;
        this.modalService = modalService;
      }
      // Initialize projectFormGroup when component is ready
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
      //Limit input/textarea value to maxLength 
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
      //for Check if form value is '0'
      notZeroValidator(control) {
        if (control.value?.trim() === "0") {
          return { zeroNotAllowed: true };
        }
        return null;
      }
      // Shortcut to access form controls in template
      get f() {
        return this.projectFormGroup.controls;
      }
      // Return allowed statuses based on isEditMode
      get availableStatuses() {
        if (!this.isEditMode) {
          return this.statuses.filter((s) => s.statusId === 1);
        }
        return this.statuses.filter((s) => s.statusId === 2 || s.statusId === 3);
      }
      //Toggle form visibility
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
      //fetches statuses from the backend
      loadStatuses() {
        this.projectservice.getStatuses().subscribe({
          next: (res) => {
            this.statuses = res;
            this.cdr.markForCheck();
          },
          error: () => this.toasterservice.error("Failed to load statuses")
        });
      }
      //fetches a paginated list of projects from the backend
      loadProjects() {
        this.projectservice.getProject(this.currentPage, this.pageSize).subscribe({
          next: (res) => {
            this.projects = res;
            this.cdr.markForCheck();
          },
          error: () => this.toasterservice.error("Failed to load projects")
        });
      }
      //Search projects by term or reset list if empty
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
      //// Switch form to edit mode, pre-fill with project data, enable status field, and update U
      editProject(project) {
        this.projectFormGroup.patchValue(project);
        this.isEditMode = true;
        this.projectFormGroup.get("statusId")?.enable();
        this.showForm = true;
        this.toggleButtonText.set("Cancel");
        this.cdr.markForCheck();
      }
      //// Handles both creating and updating projects by validating the form, calling the appropriate service.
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
      deleteProject(projectId, content) {
        const project = this.projects.find((p) => p.projectId === projectId);
        if (project && (project.statusId === 2 || project.statusId === 3)) {
          this.toasterservice.warning("You cannot delete a project that is In Progress or Completed.");
          return;
        }
        this.projectToDelete = projectId;
        this.currentModalRef = this.modalService.open(content, { centered: true });
      }
      confirmDeleteProject(projectId, modal) {
        if (!projectId)
          return;
        this.projectservice.deleteProject(projectId).subscribe({
          next: () => {
            this.toasterservice.success("Project deleted");
            this.loadProjects();
            modal.close();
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
            this.toasterservice.error(errorMsg, "Error", { positionClass: "toast-bottom-center" });
            modal.dismiss();
          }
        });
      }
      // //delete the project 
      // deleteProject(projectId: number) {
      //   const project = this.projects.find(p => p.projectId === projectId); /// Find the project object using projectId
      //   if (project && (project.statusId === 2 || project.statusId === 3)) {
      //     this.toasterservice.warning("You cannot delete a project that is In Progress or Completed.");
      //     return;
      //   }
      //   // Show confirmation popup using SweetAlert    
      //   Swal.fire({
      //     title: 'Are you sure?',
      //     text: "Do you really want to delete this project?",
      //     icon: 'warning',
      //     showCancelButton: true,
      //     confirmButtonColor: '#3085d6',
      //     cancelButtonColor: '#d33',
      //     confirmButtonText: 'Yes, delete it!',
      //     cancelButtonText: 'Cancel'
      //   }).then((result) => {
      //     if (result.isConfirmed) {
      //       this.projectservice.deleteProject(projectId).subscribe({
      //         next: () => {
      //           // console.log('Project deleted successfully');
      //           this.toasterservice.success('Project deleted');
      //           this.loadProjects();
      //         },
      //         error: err => {
      //           let errorMsg = 'An unexpected error occurred';
      //           if (err.error) {
      //             if (typeof err.error === 'string') {
      //               errorMsg = err.error;
      //             } else if (err.error.message) {
      //               errorMsg = err.error.message;
      //             }
      //           }
      //           this.toasterservice.error(errorMsg, 'Error', {
      //             positionClass: 'toast-bottom-center'
      //           });
      //         }
      //       })
      //         ;
      //     }
      //   });
      // }
      // Reset all form controls to default values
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
      //Converts statusId to a readable status name
      getStatusName(statusId) {
        return this.statuses.find((s) => s.statusId === statusId)?.statusName || "Unknown";
      }
      //Closes any open SweetAlert when the component is destroyed.
      ngOnDestroy() {
        if (this.currentModalRef) {
          this.currentModalRef.close();
          this.currentModalRef = null;
        }
      }
      static ctorParameters = () => [
        { type: FormBuilder },
        { type: Projectservice },
        { type: ChangeDetectorRef },
        { type: ToastrService },
        { type: NgbModal }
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
    init_http();
    init_testing2();
    init_core();
    init_testing();
    init_forms();
    init_ngx_toastr();
    init_esm();
    init_admin_projects3();
    describe("AdminProjects", () => {
      let component;
      let fixture;
      let toastrServiceSpy;
      beforeEach(() => __async(null, null, function* () {
        const spy = jasmine.createSpyObj("ToastrService", ["success", "error", "warning"]);
        yield TestBed.configureTestingModule({
          imports: [AdminProjects],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideToastr(),
            { provide: ToastrService, useValue: spy }
          ]
        }).compileComponents();
        toastrServiceSpy = TestBed.inject(ToastrService);
        fixture = TestBed.createComponent(AdminProjects);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
      it("should initialize projectFormGroup with default controls", () => {
        const form = component.projectFormGroup;
        expect(form).toBeTruthy();
        expect(form.get("name")).toBeTruthy();
        expect(form.get("description")).toBeTruthy();
        expect(form.get("statusId")).toBeTruthy();
        expect(form.get("statusId")?.disabled).toBeFalse();
      });
      it("should toggle form visibility", () => {
        expect(component.showForm).toBeFalse();
        component.toggleForm();
        expect(component.showForm).toBeTrue();
        expect(component.toggleButtonText()).toBe("Cancel");
        component.toggleForm();
        expect(component.showForm).toBeFalse();
        expect(component.toggleButtonText()).toBe("Create New Project");
      });
      it('should invalidate "0" with notZeroValidator', () => {
        const control = new FormControl("0");
        expect(component.notZeroValidator(control)).toEqual({ zeroNotAllowed: true });
        const validControl = new FormControl("Project 1");
        expect(component.notZeroValidator(validControl)).toBeNull();
      });
      it("should truncate input exceeding max length", () => {
        const event = { target: { value: "123456", setValue: null, getAttribute: () => "name" } };
        component.projectFormGroup.get("name")?.setValue("123456789");
        component.onInputMaxLength(event, 50);
        const value = component.projectFormGroup.get("name")?.value;
        expect(value.length).toBeLessThanOrEqual(50);
      });
      it("should show error if form is invalid on submit", () => {
        component.projectFormGroup.get("name")?.setValue("");
        component.submitProject();
        expect(toastrServiceSpy.error).toHaveBeenCalledWith("Please fill in all required fields correctly.");
      });
      it("should call addProject and show success toast when form is valid", () => {
        const projectData = { name: "Test Project", description: "Desc", statusId: 1 };
        spyOn(component["projectservice"], "addProject").and.returnValue(of({}));
        spyOn(component, "loadProjects");
        component.projectFormGroup.setValue(__spreadValues({ projectId: null }, projectData));
        component.submitProject();
        expect(component["projectservice"].addProject).toHaveBeenCalledWith(jasmine.objectContaining(projectData));
        expect(toastrServiceSpy.success).toHaveBeenCalledWith("Project created successfully");
        expect(component.loadProjects).toHaveBeenCalled();
        expect(component.showForm).toBeFalse();
      });
      it("should show error toast if addProject fails", () => {
        spyOn(component["projectservice"], "addProject").and.returnValue(throwError(() => ({ error: "Server error" })));
        component.projectFormGroup.setValue({ projectId: null, name: "Test Project", description: "Desc", statusId: 1 });
        component.submitProject();
        expect(toastrServiceSpy.error).toHaveBeenCalledWith("Creation failed: Server error");
      });
      it("should call updateProject and show success toast when in edit mode", () => {
        const projectData = { projectId: 1, name: "Edited Project", description: "Updated Desc", statusId: 2 };
        spyOn(component["projectservice"], "updateProject").and.returnValue(of({}));
        spyOn(component, "loadProjects");
        component.isEditMode = true;
        component.projectFormGroup.setValue(projectData);
        component.submitProject();
        expect(component["projectservice"].updateProject).toHaveBeenCalledWith(projectData);
        expect(toastrServiceSpy.success).toHaveBeenCalledWith("Project updated successfully");
        expect(component.loadProjects).toHaveBeenCalled();
        expect(component.showForm).toBeFalse();
      });
      it("should show error toast if updateProject fails", () => {
        spyOn(component["projectservice"], "updateProject").and.returnValue(throwError(() => ({ error: { message: "Update failed" } })));
        component.isEditMode = true;
        component.projectFormGroup.setValue({ projectId: 1, name: "Edited Project", description: "Updated Desc", statusId: 2 });
        component.submitProject();
        expect(toastrServiceSpy.error).toHaveBeenCalledWith("Update failed", "Error", { positionClass: "toast-bottom-center" });
      });
      it("should call deleteProject and show success toast on confirm", () => {
        const projectId = 1;
        component.projects = [{ projectId, name: "P1", description: "D", statusId: 1 }];
        spyOn(component["projectservice"], "deleteProject").and.returnValue(of({}));
        spyOn(component, "loadProjects");
        const mockModalRef = { close: jasmine.createSpy("close"), dismiss: jasmine.createSpy("dismiss") };
        component.confirmDeleteProject(projectId, mockModalRef);
        expect(component["projectservice"].deleteProject).toHaveBeenCalledWith(projectId);
        expect(toastrServiceSpy.success).toHaveBeenCalledWith("Project deleted");
        expect(component.loadProjects).toHaveBeenCalled();
        expect(mockModalRef.close).toHaveBeenCalled();
      });
      it("should show error toast when deleteProject fails", () => {
        const projectId = 1;
        spyOn(component["projectservice"], "deleteProject").and.returnValue(throwError(() => ({ error: { message: "Delete failed" } })));
        const mockModalRef = { close: jasmine.createSpy("close"), dismiss: jasmine.createSpy("dismiss") };
        component.confirmDeleteProject(projectId, mockModalRef);
        expect(toastrServiceSpy.error).toHaveBeenCalledWith("Delete failed", "Error", { positionClass: "toast-bottom-center" });
        expect(mockModalRef.dismiss).toHaveBeenCalled();
      });
    });
  }
});
export default require_admin_projects_spec();
//# sourceMappingURL=spec-admin-projects.spec.js.map
