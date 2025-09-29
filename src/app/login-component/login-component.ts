import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Authservice } from '../AuthService/authservice';
import { Guardservice } from '../AuthService/guardservice';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login-component',
  imports: [CommonModule, FormsModule, RouterModule, ReactiveFormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css'
})
export class LoginComponent {
  loginForm!: FormGroup;
  showPwd: boolean = false;
  errorMessage: string = '';
  submitted = false;
  loginInProgress: boolean = false;


  //Initialize LoginComponent
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authservice: Authservice,
    private guardservice: Guardservice,
    private toasterservice: ToastrService,
    private cd: ChangeDetectorRef
  ) { }


  //Initialize the reactive form when component is ready

  ngOnInit() {
    localStorage.clear();             //Ensures no leftover tokens from previous sessions.

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(15), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,15}$/)]]
    });
  }


   //Shortcut for  Makes template access to form controls
  get f() {
    return this.loginForm.controls;
  }

  //Handles form submission and handles success or error responses.

  login() {
    this.submitted = true;  //Flag used in template to show validation errors.

    if (this.loginForm.invalid) {
      this.toasterservice.warning('Please enter valid Email and Password', 'Warning');
      return;
    }
    //Prevents multiple clicks while request is in progress.

    if (this.loginInProgress) return;
    this.loginInProgress = true;
    this.cd.detectChanges();

    this.authservice.login(this.loginForm.value).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);

        const userRole = this.guardservice.getRole();
        this.toasterservice.success('Login successful!');

        if (userRole === 'Admin') {
          this.router.navigate(['/admin']);
        } else if (userRole === 'User') {
          this.router.navigate(['/user']);
        } else {
          this.toasterservice.error('Invalid Role!');
        }
        this.loginInProgress = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        let errorMsg = 'Login failed.';
        if (err.error) {
          if (typeof err.error === 'string') {
            errorMsg = err.error;
          } else if (typeof err.error === 'object' && err.error.message) {
            errorMsg = err.error.message;
          }
        }
        this.toasterservice.error(errorMsg);
        this.loginInProgress = false;
        this.cd.detectChanges();
      }
    });
  }
}
