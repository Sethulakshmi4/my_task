import {
  Authservice,
  init_authservice
} from "./chunk-CIZZJ3US.js";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
  init_forms
} from "./chunk-6YWTE6Z7.js";
import {
  init_animations,
  provideAnimations
} from "./chunk-WUUFEOJN.js";
import {
  ToastrService,
  init_ngx_toastr,
  provideToastr
} from "./chunk-TCU2ERAL.js";
import {
  Router,
  RouterModule,
  init_router,
  provideRouter
} from "./chunk-A52VN23N.js";
import "./chunk-G2P5N4JV.js";
import "./chunk-DRPYC4LM.js";
import {
  CommonModule,
  init_common
} from "./chunk-PDHVYBAH.js";
import {
  init_testing as init_testing2,
  provideHttpClientTesting
} from "./chunk-NZX4L5T4.js";
import "./chunk-ZE35P6AL.js";
import {
  init_http,
  provideHttpClient
} from "./chunk-52RF6D6U.js";
import "./chunk-7N5HAUNL.js";
import {
  Component,
  TestBed,
  __async,
  __commonJS,
  __decorate,
  __esm,
  init_core,
  init_testing,
  init_tslib_es6,
  provideZonelessChangeDetection
} from "./chunk-PZGGOV44.js";

// angular:jit:template:src\app\register-component\register-component.html
var register_component_default;
var init_register_component = __esm({
  "angular:jit:template:src\\app\\register-component\\register-component.html"() {
    register_component_default = `<div class="min-vh-100 d-flex align-items-center justify-content-center text-white registration-container"\r
  id="registration-container">\r
  <div class="container" id="registration-inner-container">\r
    <div class="row align-items-center justify-content-center g-5" id="registration-row">\r
\r
      <!-- Left Section: About Task Tracker -->\r
      <div class="col-lg-6" id="about-section">\r
        <div class="text-start text-white" id="about-inner">\r
          <img src="assets/LOGO.png" alt="Logo" class="registration-logo" id="about-logo">\r
          <h1 class="display-5 fw-bold mt-3" id="about-title">Join Task Tracker</h1>\r
          <p id="about-subtitle">Stay organized and manage your tasks efficiently with your secure account.</p>\r
          <ul class="list-unstyled mt-4" id="about-features">\r
            <li class="mb-3 d-flex align-items-start" id="feature-create-account">\r
              <i class="bi bi-person-plus-fill text-warning me-3 fs-4" id="icon-create-account"></i>\r
              <div>\r
                <strong id="feature-create-title">Create Your Account</strong><br>\r
                <span id="feature-create-desc">Start managing tasks and projects right away.</span>\r
              </div>\r
            </li>\r
            <li class="mb-3 d-flex align-items-start" id="feature-simple-secure">\r
              <i class="bi bi-check-circle-fill text-warning me-3 fs-4" id="icon-simple-secure"></i>\r
              <div>\r
                <strong id="feature-simple-title">Simple & Secure</strong><br>\r
                <span id="feature-simple-desc">Only basic details required to get started.</span>\r
              </div>\r
            </li>\r
            <li class="mb-3 d-flex align-items-start" id="feature-privacy">\r
              <i class="bi bi-lock-fill text-warning me-3 fs-4" id="icon-privacy"></i>\r
              <div>\r
                <strong id="feature-privacy-title">Privacy First</strong><br>\r
                <span id="feature-privacy-desc">Your information stays safe with us.</span>\r
              </div>\r
            </li>\r
          </ul>\r
        </div>\r
      </div>\r
\r
      <!-- Right Section: Registration Form -->\r
      <div class="col-lg-5" id="form-section">\r
        <div class="card shadow border-0 rounded-4 p-4 registration-card" id="registration-card">\r
          <div class="text-center mb-2" id="form-header">\r
            <h3 class="fw-bold" id="form-title">Create Your Account</h3>\r
            <p class="small" id="form-subtitle">Please fill in the details below.</p>\r
          </div>\r
\r
          <form [formGroup]="registerForm" (ngSubmit)="register()" id="registration-form">\r
\r
            <!-- Full Name -->\r
            <div class="mb-3" id="fullName-container">\r
              <label class="form-label" for="fullName" id="fullName-label">Full Name</label>\r
              <input id="fullName" type="text" formControlName="fullName" class="form-control form-control-dark"\r
                [class.is-invalid]="(submitted || f['fullName'].dirty) && f['fullName'].invalid">\r
              @if ((submitted || f['fullName'].dirty) && f['fullName'].invalid || f['fullName'].touched) {\r
              <div class="text-danger small mt-1" id="fullName-error">\r
                @if (f['fullName'].errors?.['required']) { <div>Full name is required.</div> }\r
                @if (f['fullName'].errors?.['maxlength']) { <div>Cannot exceed 30 characters.</div> }\r
                @if (f['fullName'].errors?.['pattern']) { <div>Only alphabets and spaces allowed.</div> }\r
              </div>\r
              }\r
            </div>\r
\r
            <!-- Email -->\r
            <div class="mb-3" id="email-container">\r
              <label class="form-label" for="email" id="email-label">Email</label>\r
              <input id="email" type="email" formControlName="email" class="form-control form-control-dark"\r
                [class.is-invalid]="(submitted || f['email'].dirty) && f['email'].invalid"\r
                placeholder="Enter your email">\r
              @if ((submitted || f['email'].dirty) && f['email'].invalid || f['email'].touched) {\r
              <div class="text-danger small mt-1" id="email-error">\r
                @if (f['email'].errors?.['required']) { <div>Email is required.</div> }\r
                @if (f['email'].errors?.['email']) { <div>Enter a valid email address.</div> }\r
                @if (f['email'].errors?.['maxlength']) { <div>Cannot exceed 50 characters.</div> }\r
              </div>\r
              }\r
            </div>\r
\r
            <!-- Employee ID -->\r
            <div class="mb-3" id="employeeId-container">\r
              <label class="form-label" for="employeeId" id="employeeId-label">Employee ID</label>\r
              <input id="employeeId" type="text" formControlName="employeeId" maxlength="9"\r
                class="form-control form-control-dark"\r
                [class.is-invalid]="(submitted || f['employeeId'].dirty) && f['employeeId'].invalid">\r
              @if (f['employeeId'].touched && f['employeeId'].invalid) {\r
              <div class="text-danger small" id="employeeId-error">\r
                @if (f['employeeId'].errors?.['required']) { <div>Employee ID is required.</div> }\r
                @if (f['employeeId'].errors?.['pattern']) { <div>Only letters and numbers allowed.</div> }\r
                @if (f['employeeId'].errors?.['maxlength']) { <div>Max 9 characters allowed.</div> }\r
              </div>\r
              }\r
            </div>\r
\r
            <!-- Phone Number -->\r
            <div class="mb-3" id="phoneNumber-container">\r
              <label class="form-label" for="phoneNumber" id="phoneNumber-label">Phone Number</label>\r
              <input id="phoneNumber" type="text" formControlName="phoneNumber" maxlength="10"\r
                class="form-control form-control-dark"\r
                [class.is-invalid]="(submitted || f['phoneNumber'].dirty) && f['phoneNumber'].invalid">\r
              @if ((submitted || f['phoneNumber'].dirty) && f['phoneNumber'].invalid || f['phoneNumber'].touched) {\r
              <div class="text-danger small mt-1" id="phoneNumber-error">\r
                @if (f['phoneNumber'].errors?.['required']) { <div>Phone number is required.</div> }\r
                @if (f['phoneNumber'].errors?.['pattern']) { <div>Enter a valid 10-digit number (cannot start with 0).</div> }\r
              </div>\r
              }\r
            </div>\r
\r
            <!-- Password -->\r
            <div class="mb-3" id="password-container">\r
              <label class="form-label" for="password" id="password-label">Password</label>\r
              <div class="position-relative" id="password-wrapper">\r
                <input id="password" [type]="showPwd ? 'text' : 'password'" class="form-control form-control-dark pe-5"\r
                  formControlName="password" (input)="checkPasswordCriteria()"\r
                  [class.is-invalid]="(submitted || f['password'].dirty || f['password'].touched) && f['password'].invalid">\r
                <i class="bi position-absolute top-50 end-0 translate-middle-y password-toggle-icon me-3" id="password-toggle"\r
                  [class.bi-eye-slash]="showPwd" [class.bi-eye]="!showPwd" (click)="showPwd = !showPwd"></i>\r
              </div>\r
              <!-- Password Criteria Section -->\r
              <ul class="small mt-2" id="password-criteria">\r
                <li [class.text-success]="passwordCriteria.uppercase" [class.text-danger]="!passwordCriteria.uppercase">\r
                  At least one uppercase letter\r
                </li>\r
                <li [class.text-success]="passwordCriteria.lowercase" [class.text-danger]="!passwordCriteria.lowercase">\r
                  At least one lowercase letter\r
                </li>\r
                <li [class.text-success]="passwordCriteria.number" [class.text-danger]="!passwordCriteria.number">\r
                  At least one number\r
                </li>\r
                <li [class.text-success]="passwordCriteria.special" [class.text-danger]="!passwordCriteria.special">\r
                  At least one special character\r
                </li>\r
                <li [class.text-success]="passwordCriteria.length" [class.text-danger]="!passwordCriteria.length">\r
                  Length between 6\u201315 characters\r
                </li>\r
              </ul>\r
            </div>\r
\r
            <!-- Confirm Password -->\r
            <div class="mb-3" id="confirmPassword-container">\r
              <label class="form-label" for="confirmPassword" id="confirmPassword-label">Confirm Password</label>\r
              <div class="position-relative">\r
                <input id="confirmPassword" [type]="showConfirmPwd ? 'text' : 'password'"\r
                  class="form-control form-control-dark pe-5" formControlName="confirmPassword"\r
                  [class.is-invalid]="(submitted || f['confirmPassword'].dirty || f['confirmPassword'].touched) && \r
                  (f['confirmPassword'].invalid || registerForm.errors?.['mismatch'])">\r
                <i class="bi position-absolute top-50 end-0 translate-middle-y password-toggle-icon me-3" id="confirmPassword-toggle"\r
                  [class.bi-eye-slash]="showConfirmPwd" [class.bi-eye]="!showConfirmPwd"\r
                  (click)="showConfirmPwd = !showConfirmPwd"></i>\r
              </div>\r
              @if ((submitted || f['confirmPassword'].dirty || f['confirmPassword'].touched) && \r
                  (f['confirmPassword'].invalid || registerForm.errors?.['mismatch'])) {\r
              <div class="text-danger small mt-1">\r
                @if (registerForm.errors?.['mismatch']) { <div>Passwords do not match.</div> }\r
                @if (f['confirmPassword'].errors?.['required']) { <div>Confirm password is required.</div> }\r
              </div>\r
              }\r
            </div>\r
\r
            <!-- Error Message -->\r
            @if (errorMessage) {\r
            <div class="alert alert-danger py-2" id="form-error-message">\r
              {{ errorMessage }}\r
            </div>\r
            }\r
\r
            <!-- Submit Button -->\r
            <button type="submit" class="btn btn-warning w-100 fw-semibold" id="register-submit-btn">\r
              Register\r
            </button>\r
          </form>\r
\r
          <div class="text-center mt-4" id="form-footer">\r
            <small>Already have an account?\r
              <a routerLink="/login" class="text-warning text-decoration-none" id="login-link">Login here</a>\r
            </small>\r
          </div>\r
\r
        </div>\r
      </div>\r
\r
    </div>\r
  </div>\r
</div>`;
  }
});

// angular:jit:style:src\app\register-component\register-component.css
var register_component_default2;
var init_register_component2 = __esm({
  "angular:jit:style:src\\app\\register-component\\register-component.css"() {
    register_component_default2 = "/* src/app/register-component/register-component.css */\n.is-invalid {\n  border-color: #dc3545 !important;\n  box-shadow: 0 0 5px #dc3545;\n}\n.registration-container {\n  background:\n    linear-gradient(\n      to right,\n      #000000cc,\n      #0f0f1fcc);\n}\n.registration-logo {\n  width: 60px;\n}\n.registration-card {\n  --bs-bg-opacity: 0.75;\n  background-color: rgba(var(--bs-dark-rgb), var(--bs-bg-opacity)) !important;\n  color: white;\n  border: none;\n  border-radius: 1rem;\n  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);\n}\n.form-control-dark {\n  background-color: #212529;\n  color: white;\n  border-color: #6c757d;\n}\n.form-control-dark:focus {\n  background-color: #212529;\n  color: white;\n  border-color: #ffc107;\n  box-shadow: 0 0 0 0.25rem rgba(255, 193, 7, 0.25);\n}\n.password-toggle-icon {\n  right: 30px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=register-component.css.map */\n";
  }
});

// src/app/register-component/register-component.ts
var RegisterComponent;
var init_register_component3 = __esm({
  "src/app/register-component/register-component.ts"() {
    "use strict";
    init_tslib_es6();
    init_register_component();
    init_register_component2();
    init_core();
    init_router();
    init_common();
    init_forms();
    init_authservice();
    init_ngx_toastr();
    RegisterComponent = class RegisterComponent2 {
      fb;
      router;
      authservice;
      toasterservice;
      registerForm;
      showPwd = false;
      showConfirmPwd = false;
      errorMessage = "";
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
        const value = this.registerForm.get("password")?.value || "";
        this.passwordCriteria.uppercase = /[A-Z]/.test(value);
        this.passwordCriteria.lowercase = /[a-z]/.test(value);
        this.passwordCriteria.number = /[0-9]/.test(value);
        this.passwordCriteria.special = /[!@#$%^&*(),.?":{}|<>]/.test(value);
        this.passwordCriteria.length = value.length >= 6 && value.length <= 15;
      }
      //Initialize component
      constructor(fb, router, authservice, toasterservice) {
        this.fb = fb;
        this.router = router;
        this.authservice = authservice;
        this.toasterservice = toasterservice;
      }
      //Initialize the reactive form when component is ready
      ngOnInit() {
        this.registerForm = this.fb.group({
          fullName: [
            "",
            [
              Validators.required,
              Validators.pattern(/^[A-Za-z ]+$/),
              Validators.maxLength(30)
            ]
          ],
          email: [
            "",
            [
              Validators.required,
              Validators.email,
              Validators.maxLength(50)
            ]
          ],
          employeeId: [
            "",
            [
              Validators.required,
              Validators.pattern(/^[A-Za-z0-9]+$/),
              Validators.maxLength(9)
            ]
          ],
          phoneNumber: ["", [
            Validators.required,
            Validators.pattern(/^[1-9][0-9]{9}$/)
          ]],
          password: [
            "",
            [
              Validators.required,
              Validators.minLength(6),
              Validators.maxLength(15),
              Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,15}$/)
            ]
          ],
          confirmPassword: [
            "",
            Validators.required
          ]
        }, { validators: this.passwordMatchValidator });
      }
      //Ensures that the Confirm Password matches the Password
      passwordMatchValidator(group) {
        const password = group.get("password")?.value;
        const confirmPassword = group.get("confirmPassword")?.value;
        return password === confirmPassword ? null : { mismatch: true };
      }
      //Shortcut for  Makes template access to form controls
      get f() {
        return this.registerForm.controls;
      }
      //Handles form submission and handles success or error responses.
      register() {
        this.submitted = true;
        if (this.registerForm.invalid) {
          this.registerForm.markAllAsTouched();
          this.toasterservice.warning("Please fix errors before submitting.");
          return;
        }
        this.authservice.register(this.registerForm.value).subscribe({
          next: (res) => {
            const successMsg = res?.message || "Registration Success";
            this.toasterservice.success(successMsg);
            this.router.navigate(["/login"]);
          },
          error: (err) => {
            let errorMsg = "Registration failed. Please check your email and password.";
            if (err.error) {
              if (typeof err.error === "string") {
                errorMsg = err.error;
              } else if (typeof err.error === "object" && err.error.message) {
                errorMsg = err.error.message;
              }
            }
            this.toasterservice.error(errorMsg);
            this.errorMessage = "Registration failed. Please try again.";
          }
        });
      }
      static ctorParameters = () => [
        { type: FormBuilder },
        { type: Router },
        { type: Authservice },
        { type: ToastrService }
      ];
    };
    RegisterComponent = __decorate([
      Component({
        selector: "app-register-component",
        imports: [CommonModule, FormsModule, RouterModule, ReactiveFormsModule],
        template: register_component_default,
        styles: [register_component_default2]
      })
    ], RegisterComponent);
  }
});

// src/app/register-component/register-component.spec.ts
var require_register_component_spec = __commonJS({
  "src/app/register-component/register-component.spec.ts"(exports) {
    init_http();
    init_testing2();
    init_core();
    init_testing();
    init_animations();
    init_router();
    init_ngx_toastr();
    init_register_component3();
    describe("RegisterComponent", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [RegisterComponent],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideToastr(),
            provideAnimations(),
            provideRouter([])
          ]
        }).compileComponents();
        fixture = TestBed.createComponent(RegisterComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_register_component_spec();
//# sourceMappingURL=spec-register-component.spec.js.map
