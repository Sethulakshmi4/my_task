import { ChangeDetectorRef, Component } from '@angular/core';
import { Dashboardservice } from '../../../AdminService/dashboardservice';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  totalUsers: number = 0;
  totalTasks: number = 0;
  inProgressTasks: number = 0;
  completedTasks: number = 0;
  totalProjects: number = 0;

  //Initialize AdminDashboard component
  constructor(
    private dashboardService: Dashboardservice,
    private toaster: ToastrService,
    private cdr: ChangeDetectorRef
  ) { }

   //loading of dashboard statistics when component is ready
  ngOnInit(): void {
    this.loadDashboardStats();
  }

//Fetch dashboard stats from backend
  loadDashboardStats() {
    this.dashboardService.getDashboardStats().subscribe({
      next: (res: any) => {
        this.totalUsers = res?.totalUsers;
        this.totalTasks = res?.totalTasks;
        this.inProgressTasks = res?.inProgressTasks;
        this.completedTasks = res?.completedTasks;
        this.totalProjects = res?.totalProjects;

        this.cdr.markForCheck();
      },
      error: () => this.toaster.error('Failed to load dashboard stats')
    });
  }
}
