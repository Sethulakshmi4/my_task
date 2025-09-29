import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LogService } from '../../../AdminService/log-service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-log',
  imports: [CommonModule],
  templateUrl: './admin-log.html',
  styleUrl: './admin-log.css'
})
export class AdminLog {
  taskId!: number;
  task = signal<any | null>(null);
  timeLogs = signal<any[]>([]);
  remainingTime: number = 0;

  //Initialize admin-log component

  constructor(
    private route: ActivatedRoute,
    private logservice: LogService,
    private logService: LogService,
    private toastr: ToastrService,
    private cd: ChangeDetectorRef
  ) { }


  //Get taskId from route parameters and Call loadTask()  when component is ready
  ngOnInit(): void {
    this.taskId = +this.route.snapshot.paramMap.get('taskId')!;
    this.loadTask();
  }
  //function for calling api for fetch task from backend
  loadTask() {
    this.logService.getTaskById(this.taskId).subscribe({
      next: (res) => {
        this.task.set(res);  //Set task signal with response
        this.cd.detectChanges();
        this.loadTimeLogs(); // to fetch time logs
      },
      error: () => this.toastr.error('Failed to load task details')
    });
  }
  //function for calling api for fetch time logs
  loadTimeLogs() {
    this.logService.getLogsByTaskId(this.taskId).subscribe({
      next: (res) => {
        this.timeLogs.set(res);
        if (res.length > 0) {
          this.remainingTime = res[0].remainingTime ?? 0; //update remainingTime from first log
        }
        this.cd.detectChanges();
      },
      error: () => this.toastr.error('Failed to load time logs')
    });
  }
}
