import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login-component';
import { provideZonelessChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideToastr } from 'ngx-toastr';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';


describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideToastr(),
        provideAnimations(),
        provideRouter([]),
      ]
    })
    .compileComponents();
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    // fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize loginForm with email and password controls', () => { //Check that loginForm is created with email and password controls.
    component.ngOnInit();
    expect(component.loginForm).toBeTruthy();
    expect(component.loginForm.get('email')).toBeTruthy();
    expect(component.loginForm.get('password')).toBeTruthy();
  });

  it('should mark email as invalid if empty', () => {//Check that the email field is invalid if empty.
    component.ngOnInit();
    const emailControl = component.loginForm.get('email');
    emailControl?.setValue('');
    expect(emailControl?.invalid).toBeTrue();
    expect(emailControl?.errors?.['required']).toBeTrue();
  });
  
  it('should mark email as invalid if not a valid email', () => { //Check that the email field is invalid if the value is not a valid email.
    component.ngOnInit();
    const emailControl = component.loginForm.get('email');
    emailControl?.setValue('invalid-email');
    expect(emailControl?.invalid).toBeTrue();
    expect(emailControl?.errors?.['email']).toBeTrue();
  });
  
  it('should mark password as invalid if empty', () => {//Check that the password field is invalid if empty.
    component.ngOnInit();
    const passwordControl = component.loginForm.get('password');
    passwordControl?.setValue('');
    expect(passwordControl?.invalid).toBeTrue();
    expect(passwordControl?.errors?.['required']).toBeTrue();
  });
  
  it('should mark password as invalid if too short or too long', () => {//Check password length rules (6–15 characters).
    component.ngOnInit();
    const passwordControl = component.loginForm.get('password');
  
    passwordControl?.setValue('123'); // too short
    expect(passwordControl?.invalid).toBeTrue();
    expect(passwordControl?.errors?.['minlength']).toBeTruthy();
  
    passwordControl?.setValue('aVeryLongPassword123!'); // too long
    expect(passwordControl?.invalid).toBeTrue();
    expect(passwordControl?.errors?.['maxlength']).toBeTruthy();
  });

  it('should mark password as invalid if pattern does not match', () => {//Check that a password must include uppercase, lowercase, number, and special character.
    component.ngOnInit();
    const passwordControl = component.loginForm.get('password');
  
    passwordControl?.setValue('abcdef'); // only lowercase
    expect(passwordControl?.invalid).toBeTrue();
    expect(passwordControl?.errors?.['pattern']).toBeTruthy();
  
    passwordControl?.setValue('ABCDEF'); // only uppercase
    expect(passwordControl?.invalid).toBeTrue();
    expect(passwordControl?.errors?.['pattern']).toBeTruthy();
  
    passwordControl?.setValue('Abcdef'); // missing number & special char
    expect(passwordControl?.invalid).toBeTrue();
    expect(passwordControl?.errors?.['pattern']).toBeTruthy();
  
    passwordControl?.setValue('Abcdef1!'); // valid
    expect(passwordControl?.valid).toBeTrue();
  });

  it('should navigate and show success toast on successful login', () => {//Check that after login, the user is redirected and success toast is shown
    component.ngOnInit();
  
    const mockResponse = { token: 'fake-jwt-token' };
    const authServiceSpy = spyOn(component['authservice'], 'login').and.returnValue({
      subscribe: ({ next }: any) => next(mockResponse)
    } as any);
  
    const routerSpy = spyOn(component['router'], 'navigate');
    spyOn(component['guardservice'], 'getRole').and.returnValue('Admin');
    const toasterSpy = spyOn(component['toasterservice'], 'success');
  
    component.loginForm.setValue({ email: 'admin@test.com', password: 'Abc123!' });
    component.login();
  
    expect(localStorage.getItem('token')).toBe('fake-jwt-token');
    expect(routerSpy).toHaveBeenCalledWith(['/admin']);
    expect(toasterSpy).toHaveBeenCalledWith('Login successful!');
    expect(component.loginInProgress).toBeFalse();
  });
  
  it('should show error toast if login fails', () => {//Check that errors from the backend are handled.
    component.ngOnInit();
  
    const authSpy = spyOn(component['authservice'], 'login').and.returnValue({
      subscribe: ({ error }: any) => error({ error: { message: 'Invalid credentials' } })
    } as any);
  
    const toasterSpy = spyOn(component['toasterservice'], 'error');
  
    component.loginForm.setValue({ email: 'user@test.com', password: 'Abc123!' });
    component.login();
  
    expect(toasterSpy).toHaveBeenCalledWith('Invalid credentials');
    expect(component.loginInProgress).toBeFalse();
  });
  
  it('should show warning if loginForm is invalid', () => {//We want to test that ToastrService.warning is called when the form is invalid.
    component.ngOnInit();
    spyOn(component['toasterservice'], 'warning');
  
    component.loginForm.setValue({ email: '', password: '' }); // invalid
    component.login();
  
    expect(component['toasterservice'].warning).toHaveBeenCalledWith(
      'Please enter valid Email and Password',
      'Warning'
    );
    expect(component.loginInProgress).toBeFalse();
  });
  
  
  
});
