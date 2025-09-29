import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Authservice } from '../AuthService/authservice';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register-component',
  imports: [CommonModule, FormsModule, RouterModule, ReactiveFormsModule],
  templateUrl: './register-component.html',
  styleUrl: './register-component.css'
})
export class RegisterComponent {
  registerForm!: FormGroup;
  showPwd: boolean = false;
  showConfirmPwd: boolean = false;
  errorMessage: string = '';
  submitted = false;

  passwordCriteria = {
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
    length: false
  };

  //Dynamically tracks password strength criteria
  checkPasswordCriteria() {
    const value = this.registerForm.get('password')?.value || '';
    this.passwordCriteria.uppercase = /[A-Z]/.test(value);
    this.passwordCriteria.lowercase = /[a-z]/.test(value);
    this.passwordCriteria.number = /[0-9]/.test(value);
    this.passwordCriteria.special = /[!@#$%^&*(),.?":{}|<>]/.test(value);
    this.passwordCriteria.length = value.length >= 6 && value.length <= 15;
  }

//Initialize component
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authservice: Authservice,
    private toasterservice: ToastrService //service injection
  ) { }

  //Initialize the reactive form when component is ready

  ngOnInit(): void {                          
    this.registerForm = this.fb.group({
      fullName: ['',
        [Validators.required,
        Validators.pattern(/^[A-Za-z ]+$/),
        Validators.maxLength(30)]],
      email: ['',
        [Validators.required,
        Validators.email,
        Validators.maxLength(50)]],
      employeeId: ['',
        [Validators.required,
        Validators.pattern(/^[A-Za-z0-9]+$/),
        Validators.maxLength(9)]],
      phoneNumber: ['', [
        Validators.required,
        Validators.pattern(/^[1-9][0-9]{9}$/)
      ]],
      password: ['',
        [Validators.required,
        Validators.minLength(6),
        Validators.maxLength(15),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,15}$/)]],
      confirmPassword: ['',
        Validators.required]
    }, { validators: this.passwordMatchValidator });
  }


  //Ensures that the Confirm Password matches the Password
  passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }


  //Shortcut for  Makes template access to form controls
  get f() {
    return this.registerForm.controls;
  }


  //Handles form submission and handles success or error responses.
  register() {
    this.submitted = true;  //Flag used in template to show validation errors.
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.toasterservice.warning('Please fix errors before submitting.');
      return;
    }

    this.authservice.register(this.registerForm.value).subscribe({
      next: (res) => {
        
        const successMsg = res?.message || 'Registration Success';
        this.toasterservice.success(successMsg);
        this.router.navigate(['/login']);
      },
      error: (err) => {
        let errorMsg = 'Registration failed. Please check your email and password.';
        if (err.error) {
          if (typeof err.error === 'string') {
            errorMsg = err.error;
          } else if (typeof err.error === 'object' && err.error.message) {
            errorMsg = err.error.message;
          }
        }
        this.toasterservice.error(errorMsg);
        this.errorMessage = 'Registration failed. Please try again.';
      }
    });
  }
}