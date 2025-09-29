import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { UserService } from '../../UserService/user-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-user-tasks-details',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './user-tasks-details.html',
  styleUrl: './user-tasks-details.css'
})
export class UserTasksDetails {
  taskId!: number;
  task = signal<any | null>(null); //Holds the current task data
  timeLogs = signal<any[]>([]);//Stores all time log entries
  statuses = signal<any[]>([]);//Stores all possible task statuses
  selectedStatus: any = null;
  newLogHours: number = 0;
  newLogNotes: string = '';

  selectedStatusId: number = 0;
//compute the remaining hours of user task
  remainingTime = computed(() => {
    const task = this.task();
    const logs = this.timeLogs();
    if (!task) return 0;
    const totalLogged = logs.reduce((sum, log) => sum + log.hoursSpent, 0);
    return task.estimatedTime - totalLogged;
  });

  constructor(
    private route: ActivatedRoute,
    private userservice: UserService,
    private toastr: ToastrService,
    private cd: ChangeDetectorRef
  ) { }
//Initializes taskId, loads available statuses, and loads the current task
  ngOnInit(): void {
    this.taskId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadStatuses();
    this.loadTask();
  }
//Fetches all possible task statuses from the backend
  loadStatuses() {
    this.userservice.getStatuses().subscribe({
      next: (res) => {
        this.statuses.set(res);//updates statuses signal.
        const currentTask = this.task();
        if (currentTask) {
          this.selectedStatusId = currentTask.statusId;
        }
      }
    });
  }
//Fetches the current task by taskId
  loadTask() {
    this.userservice.getTaskById(this.taskId).subscribe({
      next: (res) => {
        this.task.set(res);
        this.selectedStatusId = res.statusId;
        this.loadTimeLogs();
      }
    });
  }
  //Updates the task status if transition rules allow
  updateStatus() {
    const task = this.task();
    if (!task) return;

    const currentStatusId = task.statusId;
    const newStatusId = this.selectedStatusId;

    console.log('currentStatusId:', currentStatusId, 'newStatusId:', newStatusId);

    // If same status is selected
    if (currentStatusId === newStatusId) {
      this.toastr.warning('Task is already in this status.');
      return;
    }

    // Block invalid transitions
    if (currentStatusId === 1 && newStatusId === 3) {
      this.toastr.error('Cannot mark task as Complete from To Do.');
      this.resetSelectedStatus();
      return;
    }

    if (currentStatusId === 2 && newStatusId === 3 && this.timeLogs().length === 0) {
      this.toastr.error('Cannot mark task as Complete without any time logs.');
      this.resetSelectedStatus();
      return;
    }

    if (currentStatusId === 3 && (newStatusId === 1 || newStatusId === 2)) {
      this.toastr.error('Cannot move task backward from Complete.');
      this.resetSelectedStatus();
      return;
    }

    if (currentStatusId === 2 && newStatusId === 1) {
      this.toastr.error('Cannot move task back to To Do from In Progress.');
      this.resetSelectedStatus();
      return;
    }

    const dto = { statusId: newStatusId };
    this.userservice.updateTaskStatusUser(this.taskId, dto).subscribe({
      next: () => {
        this.toastr.success('Status updated successfully');
        this.loadTask();
      },
      error: (err) => {
        const msg = err.error?.error || err.error?.message || 'Unknown error';
        this.toastr.error('Failed to update status: ' + msg);
        this.resetSelectedStatus();
      }
    });
  }

//Resets selectedStatusId to the current task’s status
  private resetSelectedStatus() {
    const task = this.task();
    if (!task) return;
    setTimeout(() => {
      this.selectedStatusId = task.statusId;
      this.cd.detectChanges();
    });
  }
//Adds a new time log for the task
  addTimeLog() {
    const task = this.task();
    if (!task) return;

    if (task.statusId === 1 || task.statusId === 3) {
      this.toastr.error('Cannot add time log in current status.');
      return;
    }

    if (!this.newLogHours || this.newLogHours <= 0) {
      this.toastr.error('Hours spent must be greater than 0.');
      return;
    }

    if (this.newLogHours > this.remainingTime()) {
      this.toastr.error(`Hours cannot exceed remaining time (${this.remainingTime()} hrs).`);
      return;
    }

    const decimalPart = Number((this.newLogHours % 1).toFixed(2));
    const allowedFractions = [0, 0.25, 0.5, 0.75];
    if (!allowedFractions.includes(decimalPart)) {
      this.toastr.error('Only .00, .25, .50, .75 are allowed');
      return;
    }

    const dto = { taskId: this.taskId, hoursSpent: this.newLogHours, notes: this.newLogNotes };
    this.userservice.addTimeLog(dto).subscribe({
      next: () => {
        this.toastr.success('Time log added');
        this.newLogHours = 0;
        this.newLogNotes = '';
        this.loadTimeLogs();
        this.cd.markForCheck();
      },
      error: (err) => {
        const msg = err.error?.error || err.error?.message || 'Failed to add time log';
        this.toastr.error(msg);
      }
    });
  }
//Loads all time logs for the task
  loadTimeLogs() {
    this.userservice.getLogsByTaskId(this.taskId).subscribe({
      next: (res) => this.timeLogs.set(res),
      error: () => this.toastr.error('Failed to load time logs')
    });
  }
//validation on notes
  onNewLogNotesInput(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.value.length > 300) input.value = input.value.substring(0, 300);
    this.newLogNotes = input.value;
  }


}