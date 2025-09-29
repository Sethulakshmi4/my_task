import { ChangeDetectorRef, Component, HostListener, signal } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Taskservice } from '../../../AdminService/taskservice';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { SearchBox } from '../../../shared/search-box/search-box';

@Component({
  selector: 'app-admin-tasks',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, SearchBox],
  templateUrl: './admin-tasks.html',
  styleUrl: './admin-tasks.css'
})
export class AdminTasks {
  tasks: any[] = [];
  statuses: any[] = [];
  priorities: any[] = [];
  projects: any[] = [];
  users: any[] = [];
  currentPage: number = 1;
  pageSize: number = 6;
  totalTasks: number = 0;
  submitted = false;


  // Time options
  hours: number[] = Array.from({ length: 25 }, (_, i) => i); // 0 to 24
  minutes: number[] = [0, 15, 30, 45]; // 15-min intervals

  showForm = false;
  isEditMode = false;
  toggleButtonText = signal('Create New Task');
  searchTerm: string = '';



  taskForm!: FormGroup;

  //initialize admin-task component
  constructor(
    private taskService: Taskservice,
    private cdr: ChangeDetectorRef,
    private toasterservice: ToastrService,
    private router: Router,
    private fb: FormBuilder
  ) {

  }
  //Creates the reactive form with task fields and validators.
  ngOnInit(): void {
    this.taskForm = this.fb.group({
      taskId: [null],
      taskNumber: ['', [Validators.required, this.taskNumberValidator.bind(this)]],
      title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(60), this.notZeroValidator]],
      description: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(1000), this.notZeroValidator]],
      estimatedTime: [0, [Validators.required, Validators.min(0.25)]],
      statusId: [{ value: 1, disabled: !this.isEditMode }, Validators.required],
      priorityId: [1, Validators.required],
      projectId: [null, Validators.required],
      assignedUserId: [null, Validators.required],
      hoursControl: [0],
      minutesControl: [0]
    });

    // Update the subscription to use form group controls
    this.taskForm.get('hoursControl')?.valueChanges.subscribe(() => this.updateDecimalFromDropdown());
    this.taskForm.get('minutesControl')?.valueChanges.subscribe(() => this.updateDecimalFromDropdown());

    // Converts hours & minutes from dropdowns to a decimal value
    this.updateDecimalFromDropdown()

    this.loadTasks();

  }


  // Call this when dropdown changes
  updateDecimalFromDropdown() {
    const hours = Number(this.taskForm.get('hoursControl')?.value) || 0;
    const minutes = Number(this.taskForm.get('minutesControl')?.value) || 0;

    // If 24 hours is selected, force minutes to 0
    let finalMinutes = minutes;
    if (hours === 24) {
      finalMinutes = 0;
      this.taskForm.patchValue({ minutesControl: 0 }, { emitEvent: false });
    }

    const decimalHours = hours + finalMinutes / 60;
    this.taskForm.patchValue({ estimatedTime: parseFloat(decimalHours.toFixed(2)) }, { emitEvent: false });
  }

  // Format display text(human-readable string )
  getDisplayTime(): string {
    const hours = Number(this.taskForm.get('hoursControl')?.value) || 0;
    const minutes = Number(this.taskForm.get('minutesControl')?.value) || 0;

    if (hours === 0 && minutes === 0) return 'Select time';
    const hoursText = hours > 0 ? `${hours}h` : '';
    const minutesText = minutes > 0 ? `${minutes}m` : '';
    const separator = hours > 0 && minutes > 0 ? ' ' : '';
    return `${hoursText}${separator}${minutesText}`;
  }

  // Initialize dropdown values when editing
  updateTimePickerFromDecimal(decimalHours: number) {
    const hours = Math.floor(decimalHours);
    const minutes = Math.round((decimalHours - hours) * 60);

    // Find nearest valid minute
    let closestMinutes = this.minutes.reduce((prev, curr) =>
      Math.abs(curr - minutes) < Math.abs(prev - minutes) ? curr : prev
    );

    // If hours is 24, force minutes to 0
    if (hours === 24) {
      closestMinutes = 0;
    }


    this.taskForm.patchValue({
      hoursControl: hours,
      minutesControl: closestMinutes
    });
  }

  // Add this method to handle hours change and disable minutes if needed
  onHoursChange() {
    const hours = Number(this.taskForm.get('hoursControl')?.value) || 0;

    if (hours === 24) {
      // Force minutes to 0 when 24 hours is selected
      this.taskForm.patchValue({ minutesControl: 0 }, { emitEvent: false });
    }

    this.updateDecimalFromDropdown();
  }

  //calling two event in single one(Ensures task number starts with TSK- & maxlength)
  onTaskNumberInput(event: Event) {
    this.ensurePrefix(event);
    this.onInputMaxLength(event, 8);
  }

  //Automatically adds TSK- prefix
  ensurePrefix(event: any) {
    let value = event.target.value;
    if (!value.startsWith('TSK-')) {
      event.target.value = 'TSK-';
      this.taskForm.get('taskNumber')?.setValue('TSK-');
    }
  }


  //Limits user input to maxLength
  onInputMaxLength(event: Event, maxLength: number) {
    const inputElement = event.target as HTMLInputElement | HTMLTextAreaElement;
    if (inputElement.value.length > maxLength) {
      inputElement.value = inputElement.value.substring(0, maxLength);

      // Update the FormControl value manually to prevent form model mismatch
      const formControlName = inputElement.getAttribute('formControlName');
      if (formControlName) {
        this.taskForm.get(formControlName)?.setValue(inputElement.value, { emitEvent: false });//prevents extra change detection cycles or event subscriptions from triggering unnecessarily.
      }
    }
  }

  //Prevents 0 as a valid input for title/description.
  notZeroValidator(control: AbstractControl): ValidationErrors | null {
    if (control.value?.trim() === '0') {
      return { zeroNotAllowed: true };
    }
    return null;
  }
  //Validates task number format
  taskNumberValidator(control: AbstractControl): ValidationErrors | null {
    if (control.value.length > 8) {
      return { lengthInvalid: 'Task number cannot exceed 8 characters.' };
    }
    const pattern = /^TSK-\d{1,4}$/; // TSK- followed by 1 to 3 digits
    if (!pattern.test(control.value)) {
      return { patternInvalid: 'Task number must start with TSK- followed by numbers.' };
    }

    return null;
  }

  //Shortcut to access all form controls.
  get f() {
    return this.taskForm.controls;
  }
  //Returns statuses based on edit mode.
  get editableStatuses() {
    return this.isEditMode ? this.statuses : this.statuses.filter(s => s.statusId === 1);
  }

  //Shows/hides the task form
  toggleForm() {
    this.showForm = !this.showForm;
    if (this.showForm) {
      this.toggleButtonText.set('Cancel');
      this.loadStatuses();
      this.loadPriorities();
      this.loadProjects();
      this.loadUsers();
      // Enable/disable based on edit mode

      if (this.isEditMode) {
        this.taskForm.get('statusId')?.enable();
      }
      else {
        this.taskForm.get('statusId')?.disable();
      }
    }
    else {
      this.toggleButtonText.set('Create New Task');
      this.resetForm();
    }
    this.cdr.markForCheck();
  }
  //Navigates to the task logs page for the selected task
  viewLogs(taskId: number) {
    this.router.navigate(['/admin/task-logs', taskId]);
  }
  //loading tasks from backend
  loadTasks() {
    this.taskService.getTasks(this.currentPage, this.pageSize).subscribe({
      next: res => {
        this.tasks = res;
        this.cdr.markForCheck();
      },
      error: err => {
        const errorMsg = err.error?.message || 'Failed to Load Tasks';
        this.toasterservice.error(errorMsg);
      }
    });
  }
  //pagination
  nextPage() {
    this.currentPage++;
    this.loadTasks();
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadTasks();
    }
  }
  //load status from backend
  loadStatuses() {
    this.taskService.getStatuses().subscribe({
      next: res => {
        this.statuses = res;
        this.cdr.markForCheck();
      },
      error: () => this.toasterservice.error('Failed to load statuses')
    });
  }
  //load priorities from backend

  loadPriorities() {
    this.taskService.getPriorities().subscribe({
      next: res => {
        this.priorities = res;
        this.cdr.markForCheck();
      },
      error: () => this.toasterservice.error('Failed to load priorities')
    });
  }
  //load projects from backend

  loadProjects() {
    this.taskService.getProjects().subscribe({
      next: res => {
        this.projects = res;
        this.cdr.markForCheck();
      },
      error: () => this.toasterservice.error('Failed to load projects')
    });
  }
  //load users from backend

  loadUsers() {
    this.taskService.getUsers().subscribe({
      next: res => {
        this.users = res;
        this.cdr.markForCheck();
      },
      error: () => this.toasterservice.error('Failed to load users')
    });
  }
  //Searches tasks by term
  onTaskSearch(term: string) {
    if (!term) {
      this.currentPage = 1;
      this.loadTasks();
      this.cdr.markForCheck();
      return;
    }

    this.taskService.searchTasks(term, this.currentPage, this.pageSize).subscribe({
      next: res => {
        this.tasks = res;
        this.cdr.markForCheck();
      },
      error: err => {
        console.error('Search API error', err);
        this.toasterservice.error('Search failed');
      }
    });
  }
  //Clears search and reloads all tasks.
  onTaskReset() {
    this.searchTerm = '';
    this.loadTasks();
  }

  //Creates or updates a task depending on edit mode
  submitTask() {
    this.submitted = true;

    if (this.taskForm.invalid) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.taskForm.controls).forEach(key => {
        this.taskForm.get(key)?.markAsTouched();
      });
      return;
    }
    //extract only the relevant task data to send to the backend
    const formValue = this.taskForm.getRawValue();
    const { hoursControl, minutesControl, ...payload } = formValue;

    if (this.isEditMode) {
      this.taskService.updateTask(payload).subscribe({
        next: () => {
          this.toasterservice.success('Task updated successfully');
          this.loadTasks();
          this.resetForm();
          this.showForm = false;
          this.toggleButtonText.set('Create New Task');
          this.cdr.markForCheck();
        },
        error: err => {
          const errorMsg = err.error?.message || 'An unexpected error occurred';
          this.toasterservice.error(errorMsg, 'Error', {
            positionClass: 'toast-bottom-center'
          });
        }
      });
    } else {
      this.taskService.addTask(payload).subscribe({
        next: () => {
          this.toasterservice.success('Task created successfully');
          this.loadTasks();
          this.resetForm();
          this.showForm = false;
          this.toggleButtonText.set('Create New Task');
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
    }
  }
  //Puts the selected task in edit mode
  editTask(task: any) {
    this.taskForm.patchValue(task);
    this.isEditMode = true;
    this.showForm = true;
    this.toggleButtonText.set('Cancel');
    this.taskForm.get('projectId')?.disable();
    this.cdr.markForCheck();

    // Update time picker when editing
    this.updateTimePickerFromDecimal(task.estimatedTime);

    this.loadStatuses();
    this.loadPriorities();
    this.loadProjects();
    this.loadUsers();
  }
  //delete task using sweetalert
  deleteTask(taskId: number) {

    Swal.fire({
      title: 'Are you sure?',
      text: "Do you really want to delete this task?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.taskService.deleteTask(taskId).subscribe({
          next: () => {
            this.toasterservice.success('Task deleted successfully');
            this.loadTasks();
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
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: errorMsg,
              confirmButtonColor: '#dc3545',
              background: '#212529',
              color: '#fff'
            });
          }
        });
      }
    });
  }
  //Clears the form, resets edit mode, and resets time picker.
  resetForm() {
    this.taskForm.reset({
      taskId: null,
      taskNumber: '',
      title: '',
      description: '',
      estimatedTime: 0,
      statusId: 1,
      priorityId: 1,
      projectId: null,
      assignedUserId: null,
      hoursControl: 0,
      minutesControl: 0
    });
    this.taskForm.get('projectId')?.enable();
    this.isEditMode = false;



    // Reset time picker
    this.updateTimePickerFromDecimal(0);

    this.cdr.markForCheck();
  }
  //Closes SweetAlert when component is destroyed.
  ngOnDestroy(): void {
    Swal.close();
  }



}
