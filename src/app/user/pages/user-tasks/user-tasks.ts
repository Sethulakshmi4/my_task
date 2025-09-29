import { ChangeDetectorRef, Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../UserService/user-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-tasks',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './user-tasks.html',
  styleUrl: './user-tasks.css'
})
export class UserTasks {
  userName: any = this.getName();

  filterStatus: string = '';
  filterPriority: string = '';

  tasks: any[] = [];
  filteredTasks: any[] = [];
  //fetch token from localStorage
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getName(): string | null {
    const token = this.getToken();
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.FullName || null;
  }


  //initialize user-tasks component 

  constructor(
    private userService: UserService,
    private toaster: ToastrService,
    private cdr: ChangeDetectorRef
  ) { }

   //load usertasks when component is ready

  ngOnInit(): void {
    this.loadUserTasks();
  }
//fetching specific user task from backend
  loadUserTasks() {
    this.userService.getMyTasks().subscribe({
      next: (res: any[]) => {
        this.tasks = res;
        this.applyFilters();
        this.cdr.markForCheck();
      },
      error: () => this.toaster.error('Failed to load tasks')
    });
  }
//filtration based on status and priority
  applyFilters() {
    this.filteredTasks = this.tasks.filter(task => {
      const statusMatch = this.filterStatus ? task.statusName === this.filterStatus : true;
      const priorityMatch = this.filterPriority ? task.priorityName === this.filterPriority : true;
      return statusMatch && priorityMatch;
    });
  }
}
