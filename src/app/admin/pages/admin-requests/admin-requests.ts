import { ChangeDetectorRef, Component } from '@angular/core';
import { Requestservice } from '../../../AdminService/requestservice';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-admin-requests',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-requests.html',
  styleUrl: './admin-requests.css'
})
export class AdminRequests {
  pendingUsers: any[] = [];
  private subscription:Subscription =new Subscription();

//initialize the admin-request component
  constructor(private requestService: Requestservice, private cdr: ChangeDetectorRef, private toasterservice: ToastrService) { }

  //Initialize PendingUsers when component is ready
  ngOnInit(): void {
    this.loadPendingUsers();
  }

  //fetching pending users
  loadPendingUsers(): void {
   const sub= this.requestService.getPendingUsers().subscribe({
      next: (data) => {
        this.pendingUsers = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching pending users', err);
      }
    });
    this.subscription.add(sub)
  }

  // To approve users
  approveUser(userId: string, remarks: string): void {
    const sub = this.requestService.approveUser(userId, remarks).subscribe({
      next: () => {
        this.toasterservice.success('User approved successfully');
        this.loadPendingUsers();
        
      },
      error: (err) => {
        console.error('Error approving user', err);
      }
    });
    this.subscription.add(sub)
  }
 //To reject users
  rejectUser(userId: string, remarks: string): void {
    const sub= this.requestService.rejectUser(userId, remarks).subscribe({
      next: () => {
        this.toasterservice.success('User rejected successfully');
        this.loadPendingUsers();
      },
      error: (err) => {
        let errorMsg = 'Rejection failed.';

        if (err.error) {
          if (typeof err.error === 'string') {
            errorMsg = err.error;
          }
          else if (typeof err.error === 'object' && err.error.message) {
            errorMsg = err.error.message;
          }
        }
        this.toasterservice.error(errorMsg);
      }
    });
    this.subscription.add(sub)
  }
  ngOnDestroy():void
  {
this.subscription.unsubscribe();
  }
}
