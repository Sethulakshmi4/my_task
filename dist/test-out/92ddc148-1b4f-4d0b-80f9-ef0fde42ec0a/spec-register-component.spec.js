import {
  ToastrService,
  init_ngx_toastr
} from "./chunk-QXUXGX6Q.js";
import {
  Authservice,
  init_authservice
} from "./chunk-PSEAONN6.js";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
  init_forms
} from "./chunk-4M3EI5FK.js";
import {
  Router,
  RouterModule,
  init_router
} from "./chunk-CFGV6C2O.js";
import "./chunk-SDNCWCFP.js";
import "./chunk-HQXBBNY7.js";
import {
  CommonModule,
  init_common
} from "./chunk-A5TTFHCN.js";
import "./chunk-3DAWHHBA.js";
import "./chunk-YM32EHUT.js";
import "./chunk-W3TNBOFL.js";
import {
  Component,
  TestBed,
  __async,
  __commonJS,
  __decorate,
  __esm,
  init_core,
  init_testing,
  init_tslib_es6
} from "./chunk-YL74UTUW.js";

// angular:jit:template:src\app\register-component\register-component.html
var register_component_default;
var init_register_component = __esm({
  "angular:jit:template:src\\app\\register-component\\register-component.html"() {
    register_component_default = `<div class="min-vh-100 d-flex align-items-center justify-content-center text-white registration-container">\r
    <div class="container">\r
        <div class="row align-items-center justify-content-center g-5">\r
\r
            <!-- Left Section: About Task Tracker -->\r
            <div class="col-lg-6">\r
                <div class="text-start text-white">\r
                    <img src="assets/LOGO.png" alt="Logo" class="registration-logo">\r
                    <h1 class="display-5 fw-bold mt-3">Join Task Tracker</h1>\r
                    <p>Stay organized and manage your tasks efficiently with your secure account.</p>\r
                    <ul class="list-unstyled mt-4">\r
                        <li class="mb-3 d-flex align-items-start">\r
                            <i class="bi bi-person-plus-fill text-warning me-3 fs-4"></i>\r
                            <div>\r
                                <strong>Create Your Account</strong><br>\r
                                <span>Start managing tasks and projects right away.</span>\r
                            </div>\r
                        </li>\r
                        <li class="mb-3 d-flex align-items-start">\r
                            <i class="bi bi-check-circle-fill text-warning me-3 fs-4"></i>\r
                            <div>\r
                                <strong>Simple & Secure</strong><br>\r
                                <span>Only basic details required to get started.</span>\r
                            </div>\r
                        </li>\r
                        <li class="mb-3 d-flex align-items-start">\r
                            <i class="bi bi-lock-fill text-warning me-3 fs-4"></i>\r
                            <div>\r
                                <strong>Privacy First</strong><br>\r
                                <span>Your information stays safe with us.</span>\r
                            </div>\r
                        </li>\r
                    </ul>\r
                </div>\r
            </div>\r
\r
            <!-- Right Section: Registration Form -->\r
            <div class="col-lg-5">\r
                <div class="card shadow border-0 rounded-4 p-4 registration-card">\r
                    <div class="text-center mb-2">\r
                        <h3 class="fw-bold">Create Your Account</h3>\r
                        <p class="small">Please fill in the details below.</p>\r
                    </div>\r
\r
                    <form [formGroup]="registerForm" (ngSubmit)="register()">\r
                        \r
\r
                        <!-- Full Name -->\r
                        <div class="mb-3">\r
                            <label class="form-label">Full Name</label>\r
                            <input id="fullName" type="text" formControlName="fullName"\r
                                class="form-control form-control-dark"\r
                                [class.is-invalid]="(submitted || f['fullName'].dirty) && f['fullName'].invalid">\r
                            @if ((submitted || f['fullName'].dirty) && f['fullName'].invalid || f['fullName'].touched) {\r
                            <div class="text-danger small mt-1">\r
                                @if (f['fullName'].errors?.['required']) {\r
                                <div>Full name is required.</div>\r
                                }\r
                                @if (f['fullName'].errors?.['maxlength']) {\r
                                <div>Cannot exceed 30 characters.</div>\r
                                }\r
                                @if (f['fullName'].errors?.['pattern']) {\r
                                <div>Only alphabets and spaces allowed.</div>\r
                                }\r
                            </div>\r
                            }\r
                        </div>\r
\r
                        <!-- Email -->\r
                        <div class="mb-3">\r
                            <label class="form-label">Email</label>\r
                            <input id="email" type="email" formControlName="email"\r
                                class="form-control form-control-dark"\r
                                [class.is-invalid]="(submitted || f['email'].dirty) && f['email'].invalid"\r
                                placeholder="Enter your email">\r
\r
                            @if ((submitted || f['email'].dirty) && f['email'].invalid || f['email'].touched) {\r
                            <div class="text-danger small mt-1">\r
                                @if (f['email'].errors?.['required']) {\r
                                <div>Email is required.</div>\r
                                }\r
                                @if (f['email'].errors?.['email']) {\r
                                <div>Enter a valid email address.</div>\r
                                }\r
                                @if (f['email'].errors?.['maxlength']) {\r
                                <div>Cannot exceed 50 characters.</div>\r
                                }\r
                            </div>\r
                            }\r
                        </div>\r
\r
                        <!-- Employee ID -->\r
                        <div class="mb-3">\r
                            <label class="form-label">Employee ID</label>\r
                            <input id="employeeId" type="text" class="form-control form-control-dark"\r
                                formControlName="employeeId" maxlength="9"\r
                                [class.is-invalid]="(submitted || f['employeeId'].dirty) && f['employeeId'].invalid">\r
\r
                            @if (f['employeeId'].touched && f['employeeId'].invalid) {\r
                            <div class="text-danger small">\r
                                @if (f['employeeId'].errors?.['required']) {\r
                                <div>Employee ID is required.</div>\r
                                }\r
                                @if (f['employeeId'].errors?.['pattern']) {\r
                                <div>Only letters and numbers allowed.</div>\r
                                }\r
                                @if (f['employeeId'].errors?.['maxlength']) {\r
                                <div>Max 9 characters allowed.</div>\r
                                }\r
                            </div>\r
                            }\r
                        </div>\r
\r
                        <!-- Phone Number -->\r
                        <div class="mb-3">\r
                            <label class="form-label">Phone Number</label>\r
                            <input id="phoneNumber" type="text" formControlName="phoneNumber" maxlength="10"\r
                                class="form-control form-control-dark"\r
                                [class.is-invalid]="(submitted || f['phoneNumber'].dirty) && f['phoneNumber'].invalid">\r
                            @if ((submitted || f['phoneNumber'].dirty) && f['phoneNumber'].invalid ||\r
                            f['phoneNumber'].touched) {\r
                            <div class="text-danger small mt-1">\r
                                @if (f['phoneNumber'].errors?.['required']) {\r
                                <div>Phone number is required.</div>\r
                                }\r
                                @if (f['phoneNumber'].errors?.['pattern']) {\r
                                <div>Enter a valid 10-digit number (cannot start with 0).</div>\r
                                }\r
                            </div>\r
                            }\r
                        </div>\r
\r
                        <!-- Password -->\r
                        <div class="mb-3">\r
                            <label class="form-label">Password</label>\r
                            <div class="position-relative">\r
                                <input id="password" [type]="showPwd ? 'text' : 'password'"\r
                                    class="form-control form-control-dark pe-5" formControlName="password"\r
                                    (input)="checkPasswordCriteria()"\r
                                    [class.is-invalid]="(submitted || f['password'].dirty || f['password'].touched) && f['password'].invalid">\r
\r
                                <i class="bi position-absolute top-50 translate-middle-y password-toggle-icon"\r
                                    [class.bi-eye-slash]="showPwd" [class.bi-eye]="!showPwd"\r
                                    (click)="showPwd = !showPwd"></i>\r
                            </div>\r
                            <!-- Dynamic criteria -->\r
                            <ul class="small text-warning mt-2">\r
                                <li [class.text-success]="passwordCriteria.uppercase">At least 1 uppercase letter</li>\r
                                <li [class.text-success]="passwordCriteria.lowercase">At least 1 lowercase letter</li>\r
                                <li [class.text-success]="passwordCriteria.number">At least 1 number</li>\r
                                <li [class.text-success]="passwordCriteria.special">At least 1 special character</li>\r
                                <li [class.text-success]="passwordCriteria.length">6-15 characters long</li>\r
                            </ul>\r
\r
                            @if (f['password'].touched && f['password'].invalid) {\r
                            <div class="text-danger small">\r
                                @if (f['password'].errors?.['required']) {\r
                                <div>Password is required.</div>\r
                                }\r
                                @if (f['password'].errors?.['pattern']) {\r
                                <div>Password does not meet the criteria.</div>\r
                                }\r
                            </div>\r
                            }\r
                        </div>\r
\r
                        <!-- Confirm Password -->\r
                        <div class="mb-3">\r
                            <label class="form-label">Confirm Password</label>\r
                            <div class="position-relative">\r
                                <input id="confirmPassword" [type]="showConfirmPwd ? 'text' : 'password'"\r
                                    class="form-control form-control-dark pe-5" formControlName="confirmPassword"\r
                                    [class.is-invalid]="(submitted || f['confirmPassword'].dirty || f['confirmPassword'].touched || registerForm.errors?.['mismatch']) && f['confirmPassword'].invalid">\r
\r
                                <i class="bi position-absolute top-50 translate-middle-y password-toggle-icon"\r
                                    [class.bi-eye-slash]="showConfirmPwd" [class.bi-eye]="!showConfirmPwd"\r
                                    (click)="showConfirmPwd = !showConfirmPwd"></i>\r
                            </div>\r
                            @if (f['confirmPassword'].touched && f['confirmPassword'].invalid) {\r
                            <div class="text-danger small">\r
                                Confirm password is required.\r
                            </div>\r
                            }\r
                            @if (registerForm.errors?.['mismatch']) {\r
                            <div class="text-danger small mt-1">\r
                                Passwords do not match.\r
                            </div>\r
                            }\r
                        </div>\r
\r
                        <!-- Error Message -->\r
                        @if (errorMessage) {\r
                        <div class="alert alert-danger py-2">\r
                            {{ errorMessage }}\r
                        </div>\r
                        }\r
\r
                        <!-- Submit Button -->\r
                        <button type="submit" class="btn btn-warning w-100 fw-semibold">\r
                            Register\r
                        </button>\r
                    </form>\r
\r
                    <div class="text-center mt-4">\r
                        <small>Already have an account?\r
                            <a routerLink="/login" class="text-warning text-decoration-none">Login here</a>\r
                        </small>\r
                    </div>\r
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
      checkPasswordCriteria() {
        const value = this.registerForm.get("password")?.value || "";
        this.passwordCriteria.uppercase = /[A-Z]/.test(value);
        this.passwordCriteria.lowercase = /[a-z]/.test(value);
        this.passwordCriteria.number = /[0-9]/.test(value);
        this.passwordCriteria.special = /[!@#$%^&*(),.?":{}|<>]/.test(value);
        this.passwordCriteria.length = value.length >= 6 && value.length <= 15;
      }
      constructor(fb, router, authservice, toasterservice) {
        this.fb = fb;
        this.router = router;
        this.authservice = authservice;
        this.toasterservice = toasterservice;
      }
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
      passwordMatchValidator(group) {
        const password = group.get("password")?.value;
        const confirmPassword = group.get("confirmPassword")?.value;
        return password === confirmPassword ? null : { mismatch: true };
      }
      //Shortcut getter for form controls
      get f() {
        return this.registerForm.controls;
      }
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
    init_testing();
    init_register_component3();
    describe("RegisterComponent", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [RegisterComponent]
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
