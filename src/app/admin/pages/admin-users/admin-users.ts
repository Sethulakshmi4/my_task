import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { Userservice } from '../../../AdminService/userservice';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { NgbModal, NgbModalRef, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-admin-users',
  imports: [CommonModule, NgbModule, FormsModule],
  templateUrl: './admin-users.html',
  styleUrl: './admin-users.css'
})
export class AdminUsers {

  users: any[] = [];
  currentPage: number = 1;
  pageSize: number = 3;
  totalUsers: number = 0;
  deletedUsers: any[] = [];

  // currentModalRef: NgbModalRef | null = null;


  selectedUserId!: any;
  selectedUserName!: string;
  startDate!: string;
  endDate!: string;
  today: string = new Date().toISOString().split('T')[0];


  // totalHoursResult: number | null = null;
  // formattedStartDate!: string;
  // formattedEndDate!: string;


//initialize admin-user component
  constructor(private userservice: Userservice, private cdr: ChangeDetectorRef, private router: Router, private toasterservice: ToastrService, private modalService: NgbModal) { }


  //Load lists of active and deleted users when the component initializes
  ngOnInit(): void {
    this.loadActiveUsers();
    this.loadDeletedUsers();
  }

  //Fetch a paginated list of active users from the backend
  loadActiveUsers(): void {
    this.userservice.getActiveUserList(this.currentPage, this.pageSize).subscribe({
      next: (res) => {
        this.users = res || [];
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error loading users:', err);
        this.users = [];
      }
    });
  }
//Fetch a list of deleted users from the backend
  loadDeletedUsers(): void {
    this.userservice.getDeletedUserList().subscribe({
      next: (res) => {
        this.deletedUsers = res;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error loading deleted users:', err);
      }
    });
  }
//pagination
  nextPage() {
    if (this.users.length === this.pageSize) { // assume there may be more
      this.currentPage++;
      this.loadActiveUsers();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadActiveUsers();
    }
  }

  // viewTasks(userId: string): void {
  //   console.log('Navigating to tasks for userId:', userId);
  //   this.router.navigate(['/admin/tasks', userId]);
  //   this.cdr.markForCheck();
  // }

  //Delete user using sweet alert
  deleteUser(userId: string): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This action will permanently delete the user.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, delete it!',
      background: '#212529',
      color: '#fff'
    }).then((result) => {
      if (result.isConfirmed) {
        this.userservice.deleteUser(userId).subscribe({
          next: () => {
            this.loadActiveUsers();
            this.loadDeletedUsers();
            Swal.fire({
              icon: 'success',
              title: 'Deleted!',
              text: 'User deleted successfully.',
              confirmButtonColor: '#ffc107', 
              background: '#212529',
              color: '#fff'
            });
          },
          error: err => {
            console.log('Angular caught error:', err);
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
  //Show a SweetAlert modal to select a date range & Fetch total working hour.
  viewReports(userProfileId: number, fullName: string) {
    const today = new Date().toISOString().split('T')[0];
    Swal.fire({
      title: ` Select Date Range for ${fullName}`,
      html: `
        <div style="display:flex; flex-direction:column; gap:8px; text-align:left;">
          <div style="display:flex; flex-direction:column;">
            <label for="startDate">Start Date : </label>
            <input type="date" id="startDate" class="swal2-input" max="${today}">
          </div>
          <div style="display:flex; flex-direction:column;">
            <label for="endDate">End Date : </label>
            <input type="date" id="endDate" class="swal2-input" max="${today}">
          </div>
        </div>
      `,
      focusConfirm: false,
      preConfirm: () => {
        const startDate = (document.getElementById('startDate') as HTMLInputElement).value;
        const endDate = (document.getElementById('endDate') as HTMLInputElement).value;
        if (!startDate || !endDate) {
          Swal.showValidationMessage('Both dates are required');
        }
        if (endDate < startDate) {
          Swal.showValidationMessage('End date cannot be earlier than start date');
          return;
        }
        return { startDate, endDate };
      }
    }).then(result => {
      if (result.isConfirmed) {
        const { startDate, endDate } = result.value!;
        const formatDate = (d: string) => d.split('-').reverse().join('-');

        this.userservice.getTotalHours(userProfileId, startDate, endDate)
          .subscribe(res => {
            Swal.fire({
              title: `Total Hours for ${fullName}`,
              html: `
              <p><b>From : </b> ${formatDate(startDate)}</p>
              <p><b>To : </b> ${formatDate(endDate)}</p>
              <p><b>Total Hours : </b> ${res.totalHours} hrs</p>
            `,
              background: '#212529',
              color: '#fff'
            });
          });
      }
    });
  }
 // Close any open SweetAlert modals when the component is destroyed
  ngOnDestroy(): void {
    Swal.close();
  }



}
