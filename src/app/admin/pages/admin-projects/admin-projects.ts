import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { Projectservice } from '../../../AdminService/projectservice';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { SearchBox } from '../../../shared/search-box/search-box';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';



@Component({
  selector: 'app-admin-projects',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, SearchBox],
  templateUrl: './admin-projects.html',
  styleUrl: './admin-projects.css'
})
export class AdminProjects {
  projects: any[] = [];// current page's projects
  statuses: any[] = [];
  showForm = false;
  isEditMode = false;
  toggleButtonText = signal('Create New Project');
  searchTerm: string = '';
  currentPage: number = 1;// current page number
  pageSize: number = 3; // number of projects per page
  totalProjects: number = 0;
  submitted = false;
  projectToDelete: number | null = null; // store the project ID temporarily
  currentModalRef: NgbModalRef | null = null; // to store reference




  projectFormGroup!: FormGroup;

  //Initialize admin-log component

  constructor(
    private fb: FormBuilder,
    private projectservice: Projectservice,
    private cdr: ChangeDetectorRef,
    private toasterservice: ToastrService,
    private modalService: NgbModal
  ) { }

  // Initialize projectFormGroup when component is ready
  ngOnInit(): void {
    this.projectFormGroup = this.fb.group({
      projectId: [null],
      name: ['', [Validators.required,
      Validators.minLength(3),
      Validators.maxLength(50),
      Validators.pattern(/^[a-zA-Z0-9 ]+$/), // letters, numbers, spaces only
      this.notZeroValidator]],

      description: ['', [Validators.required,
      Validators.maxLength(1000),
      this.notZeroValidator]],

      statusId: [1, Validators.required]
    });

    this.loadStatuses();
    this.loadProjects();
  }

  //Limit input/textarea value to maxLength 
  onInputMaxLength(event: Event, maxLength: number) {

    // Cast event.target to input/textarea so we can access .value
    const inputElement = event.target as HTMLInputElement | HTMLTextAreaElement;
    if (inputElement.value.length > maxLength) {
      inputElement.value = inputElement.value.substring(0, maxLength);

      // Update the FormControl value manually to prevent form model mismatch
      const formControlName = inputElement.getAttribute('formControlName');
      if (formControlName) {
        this.projectFormGroup.get(formControlName)?.setValue(inputElement.value, { emitEvent: false });//prevents extra change detection cycles or event subscriptions from triggering unnecessarily.
      }
    }
  }
  //for Check if form value is '0'
  notZeroValidator(control: AbstractControl): ValidationErrors | null {
    if (control.value?.trim() === '0') {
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
      return this.statuses.filter(s => s.statusId === 1);
    }
    return this.statuses.filter(s => s.statusId === 2 || s.statusId === 3);
  }
  //Toggle form visibility
  toggleForm() {
    this.showForm = !this.showForm;

    if (this.showForm) {
      this.toggleButtonText.set('Cancel');
    } else {
      this.toggleButtonText.set('Create New Project');
      this.resetForm();
    }

    this.cdr.markForCheck();
  }
  //fetches statuses from the backend
  loadStatuses() {
    this.projectservice.getStatuses().subscribe({
      next: res => {
        this.statuses = res;
        this.cdr.markForCheck();
      },
      error: () => this.toasterservice.error('Failed to load statuses')
    });
  }

  //fetches a paginated list of projects from the backend

  loadProjects() {
    this.projectservice.getProject(this.currentPage, this.pageSize).subscribe({
      next: res => {
        this.projects = res;
        this.cdr.markForCheck();
      },
      error: () => this.toasterservice.error('Failed to load projects')
    })
      ;
  }
  //Search projects by term or reset list if empty
  onProjectSearch(term: string) {
    this.searchTerm = term;

    if (!term) {
      this.currentPage = 1;
      this.loadProjects();
      this.cdr.markForCheck();
      return;
    }

    this.currentPage = 1;
    this.projectservice.searchProjects(term, this.currentPage, this.pageSize).subscribe({
      next: res => {
        this.projects = res;
        this.cdr.markForCheck();
      },
      error: err => {
        console.error('Search API error', err);
        this.toasterservice.error('Search failed');
      }
    })
      ;
  }

  onProjectReset() {
    this.searchTerm = '';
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
  editProject(project: any) {
    // console.log(project);
    this.projectFormGroup.patchValue(project);//only sets matching fields

    this.isEditMode = true;
    this.projectFormGroup.get('statusId')?.enable();
    this.showForm = true;
    this.toggleButtonText.set('Cancel');
    this.cdr.markForCheck();

  }

  //// Handles both creating and updating projects by validating the form, calling the appropriate service.

  submitProject() {
    this.submitted = true;
    // Mark all controls as touched to trigger validation messages
    this.projectFormGroup.markAllAsTouched();

    if (this.projectFormGroup.invalid) {
      this.toasterservice.error('Please fill in all required fields correctly.');
      return;
    }

    if (this.isEditMode) {
      this.projectservice.updateProject(this.projectFormGroup.value).subscribe({
        next: () => {
          this.toasterservice.success('Project updated successfully');
          // console.log(this.projectFormGroup.value);
          this.loadProjects();
          this.resetForm();
          this.showForm = false;
          this.toggleButtonText.set('Create New Project');
          this.cdr.markForCheck();
        },
        error: err => {
          let errorMsg = 'An unexpected error occurred';
          if (err.error) {
            if (typeof err.error === 'string') {
              errorMsg = err.error;
            } else if (err.error.message) {
              errorMsg = err.error.message;
            }
          }
          this.toasterservice.error(errorMsg, 'Error', {
            positionClass: 'toast-bottom-center'
          });
        }
      });

    } else {
      this.projectservice.addProject(this.projectFormGroup.value).subscribe({
        next: () => {
          this.toasterservice.success('Project created successfully');
          this.loadProjects();
          this.resetForm();
          this.showForm = false;
          this.toggleButtonText.set('Create New Project');
          this.cdr.markForCheck();
        },
        error: err => this.toasterservice.error('Creation failed: ' + err.error)
      })
        ;
    }
  }

  deleteProject(projectId: number, content?: any) {
    const project = this.projects.find(p => p.projectId === projectId);

    if (project && (project.statusId === 2 || project.statusId === 3)) {
      this.toasterservice.warning("You cannot delete a project that is In Progress or Completed.");
      return;
    }

    this.projectToDelete = projectId;
    // Open the modal and save the reference
    this.currentModalRef = this.modalService.open(content, { centered: true });
  }
  confirmDeleteProject(projectId: number | null, modal: NgbModalRef) {
    if (!projectId) return;

    this.projectservice.deleteProject(projectId).subscribe({
      next: () => {
        this.toasterservice.success('Project deleted');
        this.loadProjects();
        modal.close();
      },
      error: err => {
        let errorMsg = 'An unexpected error occurred';
        if (err.error) {
          if (typeof err.error === 'string') {
            errorMsg = err.error;
          } else if (err.error.message) {
            errorMsg = err.error.message;
          }
        }
        this.toasterservice.error(errorMsg, 'Error', { positionClass: 'toast-bottom-center' });
        modal.dismiss();//closes modal without success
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
      name: '',
      description: '',
      statusId: 1
    });
    this.projectFormGroup.get('statusId')?.disable();//prevent editing status when creating a new project
    this.isEditMode = false;
    this.cdr.markForCheck();

  }
  //Converts statusId to a readable status name
  getStatusName(statusId: number) {
    return this.statuses.find(s => s.statusId === statusId)?.statusName || 'Unknown';
  }

  //Closes any open SweetAlert when the component is destroyed.
  ngOnDestroy(): void {

    if (this.currentModalRef) {
      this.currentModalRef.close();
      this.currentModalRef = null;
    }
  }
}
