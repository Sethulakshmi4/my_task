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
  Guardservice,
  init_guardservice
} from "./chunk-6TGD7IQX.js";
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
  ChangeDetectorRef,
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

// angular:jit:template:src\app\login-component\login-component.html
var login_component_default;
var init_login_component = __esm({
  "angular:jit:template:src\\app\\login-component\\login-component.html"() {
    login_component_default = `<div class="min-vh-100 d-flex align-items-center justify-content-center text-white registration-container" id="registration-container">\r
  <div class="container" id="registration-inner-container">\r
    <div class="row align-items-center justify-content-center g-5" id="registration-row">\r
\r
      <!-- Left Section: Branding + Highlights -->\r
      <div class="col-lg-6" id="branding-section">\r
        <div class="text-start text-white" id="branding-inner">\r
          <img src="assets/LOGO.png" alt="Logo" class="registration-logo" id="branding-logo">\r
          <h1 class="display-5 fw-bold mt-3 text-white" id="branding-title">Welcome to Task Tracker</h1>\r
          <p class="lead fst-italic text-white" id="branding-subtitle">Stay productive, stay organized.</p>\r
\r
          <ul class="list-unstyled mt-4 text-white" id="branding-features">\r
            <li class="mb-3 d-flex align-items-start" id="feature-task-management">\r
              <i class="bi bi-check2-square text-warning me-3 fs-4" id="feature-task-icon"></i>\r
              <div>\r
                <strong class="text-white" id="feature-task-title">Task Management</strong><br>\r
                <span class="text-white" id="feature-task-desc">Track your daily tasks and projects with ease.</span>\r
              </div>\r
            </li>\r
            <li class="mb-3 d-flex align-items-start" id="feature-secure-login">\r
              <i class="bi bi-shield-lock-fill text-warning me-3 fs-4" id="feature-lock-icon"></i>\r
              <div>\r
                <strong class="text-white" id="feature-lock-title">Secure Login</strong><br>\r
                <span class="text-white" id="feature-lock-desc">Your tasks and data are always safe with us.</span>\r
              </div>\r
            </li>\r
          </ul>\r
        </div>\r
      </div>\r
\r
      <!-- Right Section: Login Card -->\r
      <div class="col-lg-5" id="login-section">\r
        <div class="card shadow border-0 rounded-4 p-4 registration-card" id="login-card">\r
          <div class="text-center mb-4" id="login-header">\r
            <h3 class="fw-bold text-white" id="login-title">Login to Task Tracker</h3>\r
            <p class="small text-white" id="login-subtitle">Manage your tasks, projects, and deadlines</p>\r
          </div>\r
\r
          <form [formGroup]="loginForm" (ngSubmit)="login()" id="login-form">\r
\r
            <!-- Email Field -->\r
            <div class="mb-3" id="email-container">\r
              <label class="form-label text-white" for="email" id="email-label">Email</label>\r
              <input id="email" type="email" formControlName="email" class="form-control form-control-dark"\r
                [class.is-invalid]="(submitted || f['email'].dirty) && f['email'].invalid"\r
                placeholder="Enter your email">\r
\r
              @if ((submitted || f['email'].dirty) && f['email'].invalid) {\r
              <div class="text-danger small mt-1" id="email-error">\r
                @if (f['email'].errors?.['required']) {\r
                <div>Email is required.</div>\r
                }\r
                @if (f['email'].errors?.['email']) {\r
                <div>Enter a valid email address.</div>\r
                }\r
              </div>\r
              }\r
            </div>\r
\r
            <!-- Password Field -->\r
            <div class="mb-3" id="password-container">\r
              <label class="form-label text-white" for="password" id="password-label">Password</label>\r
              <div class="position-relative" id="password-wrapper">\r
                <input id="password" [type]="showPwd ? 'text' : 'password'" formControlName="password"\r
                  class="form-control form-control-dark pe-5" placeholder="Enter your password"\r
                  [class.is-invalid]="(submitted || f['password'].dirty || f['password'].touched) && f['password'].invalid">\r
                <i class="bi position-absolute top-50 translate-middle-y password-toggle-icon" id="password-toggle"\r
                  [class.bi-eye-slash]="showPwd" [class.bi-eye]="!showPwd" (click)="showPwd = !showPwd"></i>\r
              </div>\r
\r
              @if ((submitted || f['password'].dirty) && f['password'].invalid) {\r
              <div class="text-danger small mt-1" id="password-error">\r
                @if (f['password'].errors?.['required']) {\r
                <div>Password is required.</div>\r
                }\r
                @if (f['password'].errors?.['pattern']) {\r
                <div>Enter a valid Password.</div>\r
                }\r
                @if (f['password'].errors?.['minlength']) {\r
                <div>Minimum 6 characters required.</div>\r
                }\r
                @if (f['password'].errors?.['maxlength']) {\r
                <div>Maximum 15 characters allowed.</div>\r
                }\r
              </div>\r
              }\r
            </div>\r
\r
            <!-- Error Message -->\r
            @if (errorMessage) {\r
            <div class="alert alert-danger py-2" id="login-error-message">\r
              {{ errorMessage }}\r
            </div>\r
            }\r
\r
            <!-- Submit Button -->\r
            <button type="submit" class="btn btn-warning w-100 fw-semibold" [disabled]="loginInProgress" id="login-submit-btn">\r
              @if (!loginInProgress) {\r
              Login\r
              }\r
              @if (loginInProgress) {\r
              <span class="spinner-border spinner-border-sm me-2"></span>\r
              Logging in...\r
              }\r
            </button>\r
\r
          </form>\r
\r
          <div class="text-center mt-4" id="login-footer">\r
            <small>Don't have an account?\r
              <a routerLink="/register" class="text-warning text-decoration-none" id="login-register-link">Register here</a>\r
            </small>\r
          </div>\r
        </div>\r
      </div>\r
\r
    </div>\r
  </div>\r
</div>\r
`;
  }
});

// angular:jit:style:src\app\login-component\login-component.css
var login_component_default2;
var init_login_component2 = __esm({
  "angular:jit:style:src\\app\\login-component\\login-component.css"() {
    login_component_default2 = "/* src/app/login-component/login-component.css */\n.form-control.is-invalid {\n  border-color: #dc3545;\n  box-shadow: 0 0 0 0.25rem rgba(220, 53, 69, 0.25);\n}\n.registration-container {\n  background:\n    linear-gradient(\n      to right,\n      #000000cc,\n      #0f0f1fcc);\n}\n.registration-card {\n  --bs-bg-opacity: 0.75;\n  background-color: rgba(var(--bs-dark-rgb), var(--bs-bg-opacity)) !important;\n  color: white;\n  border: none;\n  border-radius: 1rem;\n  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);\n}\n.registration-logo {\n  width: 60px;\n}\n.form-control-dark {\n  background-color: #212529 !important;\n  color: white;\n  border-color: #6c757d;\n}\n.form-control-dark:focus {\n  background-color: #212529;\n  color: white;\n  border-color: #ffc107;\n  box-shadow: 0 0 0 0.25rem rgba(255, 193, 7, 0.25);\n}\n.password-toggle-icon {\n  right: 30px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=login-component.css.map */\n";
  }
});

// src/app/login-component/login-component.ts
var LoginComponent;
var init_login_component3 = __esm({
  "src/app/login-component/login-component.ts"() {
    "use strict";
    init_tslib_es6();
    init_login_component();
    init_login_component2();
    init_common();
    init_core();
    init_forms();
    init_router();
    init_authservice();
    init_guardservice();
    init_ngx_toastr();
    LoginComponent = class LoginComponent2 {
      fb;
      router;
      authservice;
      guardservice;
      toasterservice;
      cd;
      loginForm;
      showPwd = false;
      errorMessage = "";
      submitted = false;
      loginInProgress = false;
      //Initialize LoginComponent
      constructor(fb, router, authservice, guardservice, toasterservice, cd) {
        this.fb = fb;
        this.router = router;
        this.authservice = authservice;
        this.guardservice = guardservice;
        this.toasterservice = toasterservice;
        this.cd = cd;
      }
      //Initialize the reactive form when component is ready
      ngOnInit() {
        localStorage.clear();
        this.loginForm = this.fb.group({
          email: ["", [Validators.required, Validators.email]],
          password: ["", [Validators.required, Validators.minLength(6), Validators.maxLength(15), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,15}$/)]]
        });
      }
      //Shortcut for  Makes template access to form controls
      get f() {
        return this.loginForm.controls;
      }
      //Handles form submission and handles success or error responses.
      login() {
        this.submitted = true;
        if (this.loginForm.invalid) {
          this.toasterservice.warning("Please enter valid Email and Password", "Warning");
          return;
        }
        if (this.loginInProgress)
          return;
        this.loginInProgress = true;
        this.cd.detectChanges();
        this.authservice.login(this.loginForm.value).subscribe({
          next: (res) => {
            localStorage.setItem("token", res.token);
            const userRole = this.guardservice.getRole();
            this.toasterservice.success("Login successful!");
            if (userRole === "Admin") {
              this.router.navigate(["/admin"]);
            } else if (userRole === "User") {
              this.router.navigate(["/user"]);
            } else {
              this.toasterservice.error("Invalid Role!");
            }
            this.loginInProgress = false;
            this.cd.detectChanges();
          },
          error: (err) => {
            let errorMsg = "Login failed.";
            if (err.error) {
              if (typeof err.error === "string") {
                errorMsg = err.error;
              } else if (typeof err.error === "object" && err.error.message) {
                errorMsg = err.error.message;
              }
            }
            this.toasterservice.error(errorMsg);
            this.loginInProgress = false;
            this.cd.detectChanges();
          }
        });
      }
      static ctorParameters = () => [
        { type: FormBuilder },
        { type: Router },
        { type: Authservice },
        { type: Guardservice },
        { type: ToastrService },
        { type: ChangeDetectorRef }
      ];
    };
    LoginComponent = __decorate([
      Component({
        selector: "app-login-component",
        imports: [CommonModule, FormsModule, RouterModule, ReactiveFormsModule],
        template: login_component_default,
        styles: [login_component_default2]
      })
    ], LoginComponent);
  }
});

// src/app/login-component/login-component.spec.ts
var require_login_component_spec = __commonJS({
  "src/app/login-component/login-component.spec.ts"(exports) {
    init_testing();
    init_login_component3();
    init_core();
    init_http();
    init_testing2();
    init_ngx_toastr();
    init_animations();
    init_router();
    describe("LoginComponent", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [LoginComponent],
          providers: [
            provideZonelessChangeDetection(),
            provideHttpClient(),
            provideHttpClientTesting(),
            provideToastr(),
            provideAnimations(),
            provideRouter([])
          ]
        }).compileComponents();
        fixture = TestBed.createComponent(LoginComponent);
        component = fixture.componentInstance;
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
      it("should initialize loginForm with email and password controls", () => {
        component.ngOnInit();
        expect(component.loginForm).toBeTruthy();
        expect(component.loginForm.get("email")).toBeTruthy();
        expect(component.loginForm.get("password")).toBeTruthy();
      });
      it("should mark email as invalid if empty", () => {
        component.ngOnInit();
        const emailControl = component.loginForm.get("email");
        emailControl?.setValue("");
        expect(emailControl?.invalid).toBeTrue();
        expect(emailControl?.errors?.["required"]).toBeTrue();
      });
      it("should mark email as invalid if not a valid email", () => {
        component.ngOnInit();
        const emailControl = component.loginForm.get("email");
        emailControl?.setValue("invalid-email");
        expect(emailControl?.invalid).toBeTrue();
        expect(emailControl?.errors?.["email"]).toBeTrue();
      });
      it("should mark password as invalid if empty", () => {
        component.ngOnInit();
        const passwordControl = component.loginForm.get("password");
        passwordControl?.setValue("");
        expect(passwordControl?.invalid).toBeTrue();
        expect(passwordControl?.errors?.["required"]).toBeTrue();
      });
      it("should mark password as invalid if too short or too long", () => {
        component.ngOnInit();
        const passwordControl = component.loginForm.get("password");
        passwordControl?.setValue("123");
        expect(passwordControl?.invalid).toBeTrue();
        expect(passwordControl?.errors?.["minlength"]).toBeTruthy();
        passwordControl?.setValue("aVeryLongPassword123!");
        expect(passwordControl?.invalid).toBeTrue();
        expect(passwordControl?.errors?.["maxlength"]).toBeTruthy();
      });
      it("should mark password as invalid if pattern does not match", () => {
        component.ngOnInit();
        const passwordControl = component.loginForm.get("password");
        passwordControl?.setValue("abcdef");
        expect(passwordControl?.invalid).toBeTrue();
        expect(passwordControl?.errors?.["pattern"]).toBeTruthy();
        passwordControl?.setValue("ABCDEF");
        expect(passwordControl?.invalid).toBeTrue();
        expect(passwordControl?.errors?.["pattern"]).toBeTruthy();
        passwordControl?.setValue("Abcdef");
        expect(passwordControl?.invalid).toBeTrue();
        expect(passwordControl?.errors?.["pattern"]).toBeTruthy();
        passwordControl?.setValue("Abcdef1!");
        expect(passwordControl?.valid).toBeTrue();
      });
      it("should navigate and show success toast on successful login", () => {
        component.ngOnInit();
        const mockResponse = { token: "fake-jwt-token" };
        const authServiceSpy = spyOn(component["authservice"], "login").and.returnValue({
          subscribe: ({ next }) => next(mockResponse)
        });
        const routerSpy = spyOn(component["router"], "navigate");
        spyOn(component["guardservice"], "getRole").and.returnValue("Admin");
        const toasterSpy = spyOn(component["toasterservice"], "success");
        component.loginForm.setValue({ email: "admin@test.com", password: "Abc123!" });
        component.login();
        expect(localStorage.getItem("token")).toBe("fake-jwt-token");
        expect(routerSpy).toHaveBeenCalledWith(["/admin"]);
        expect(toasterSpy).toHaveBeenCalledWith("Login successful!");
        expect(component.loginInProgress).toBeFalse();
      });
      it("should show error toast if login fails", () => {
        component.ngOnInit();
        const authSpy = spyOn(component["authservice"], "login").and.returnValue({
          subscribe: ({ error }) => error({ error: { message: "Invalid credentials" } })
        });
        const toasterSpy = spyOn(component["toasterservice"], "error");
        component.loginForm.setValue({ email: "user@test.com", password: "Abc123!" });
        component.login();
        expect(toasterSpy).toHaveBeenCalledWith("Invalid credentials");
        expect(component.loginInProgress).toBeFalse();
      });
      it("should show warning if loginForm is invalid", () => {
        component.ngOnInit();
        spyOn(component["toasterservice"], "warning");
        component.loginForm.setValue({ email: "", password: "" });
        component.login();
        expect(component["toasterservice"].warning).toHaveBeenCalledWith("Please enter valid Email and Password", "Warning");
        expect(component.loginInProgress).toBeFalse();
      });
    });
  }
});
export default require_login_component_spec();
//# sourceMappingURL=spec-login-component.spec.js.map
