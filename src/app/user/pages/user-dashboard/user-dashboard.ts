import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../UserService/user-service';

@Component({
  selector: 'app-user-dashboard',
  imports: [CommonModule],
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css'
})
export class UserDashboard {
  //fetch token from localstorage
  getToken(): string | null {
    return localStorage.getItem('token');
  }
//decode name from token
  getName(): string | null {
    const token = this.getToken();
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.FullName || null;
  }

  userName: any = this.getName();
  total: number = 0;
  completed: number = 0;
  newTasks: number = 0;
  inProgress: number = 0;

  tasks: any[] = [];

  //initialize user-dashboard component 
  constructor(
    private userService: UserService,
    private toaster: ToastrService,
    private cdr: ChangeDetectorRef
  ) { }

  //load usertasks when component is ready
  ngOnInit(): void {
    this.loadUserTasks();
  }
//load user taskcount from backend
  loadUserTasks() {
    this.userService.getMyTasks().subscribe({
      next: (res: any[]) => {
        this.tasks = res ?? null;

        this.total = this.tasks.length;
        this.completed = this.tasks.filter(t => t.statusId === 3).length;
        this.newTasks = this.tasks.filter(t => t.statusId === 1).length;
        this.inProgress = this.tasks.filter(t => t.statusId === 2).length;

        this.cdr.markForCheck();
      },
      error: () => this.toaster.error('Failed to load tasks')
    });
  }
}