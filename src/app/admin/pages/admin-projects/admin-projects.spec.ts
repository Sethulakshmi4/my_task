import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { provideToastr, ToastrService } from 'ngx-toastr';
import { of, throwError } from 'rxjs';
import { AdminProjects } from './admin-projects';

describe('AdminProjects', () => {
  let component: AdminProjects;
  let fixture: ComponentFixture<AdminProjects>;
  let toastrServiceSpy: jasmine.SpyObj<ToastrService>;


  
  beforeEach(async () => {
    const spy = jasmine.createSpyObj('ToastrService', ['success', 'error', 'warning']);


    await TestBed.configureTestingModule({
      imports: [AdminProjects],
      providers:[
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideToastr(),
        { provide: ToastrService, useValue: spy }

      ]
    })
    .compileComponents();

    toastrServiceSpy = TestBed.inject(ToastrService) as jasmine.SpyObj<ToastrService>;


    fixture = TestBed.createComponent(AdminProjects);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize projectFormGroup with default controls', () => { //Check if projectFormGroup is created with default controls and validators.
    const form = component.projectFormGroup;
    expect(form).toBeTruthy();
    expect(form.get('name')).toBeTruthy();
    expect(form.get('description')).toBeTruthy();
    expect(form.get('statusId')).toBeTruthy();
    expect(form.get('statusId')?.disabled).toBeFalse();
  });

  it('should toggle form visibility', () => { //Check if toggleForm() shows/hides the form and updates the button text.
    expect(component.showForm).toBeFalse();
  
    component.toggleForm();
    expect(component.showForm).toBeTrue();
    expect(component.toggleButtonText()).toBe('Cancel');
  
    component.toggleForm();
    expect(component.showForm).toBeFalse();
    expect(component.toggleButtonText()).toBe('Create New Project');
  });
  
  it('should invalidate "0" with notZeroValidator', () => {//Check that 0 is invalid and other values are valid.
    const control = new FormControl('0');          
    expect(component.notZeroValidator(control)).toEqual({ zeroNotAllowed: true });
  
    const validControl = new FormControl('Project 1');
    expect(component.notZeroValidator(validControl)).toBeNull();
  });

  it('should truncate input exceeding max length', () => {//Check that typing more than maxLength truncates the value.
    const event = { target: { value: '123456', setValue: null, getAttribute: () => 'name' } } as any;
    component.projectFormGroup.get('name')?.setValue('123456789');
    
    // call method with maxLength = 50
    component.onInputMaxLength(event, 50);
  
    const value = component.projectFormGroup.get('name')?.value;
    expect(value.length).toBeLessThanOrEqual(50);
  });

  it('should show error if form is invalid on submit', () => {//Check that submitting an invalid form triggers error.
    component.projectFormGroup.get('name')?.setValue(''); 
    component.submitProject();
    expect(toastrServiceSpy.error).toHaveBeenCalledWith('Please fill in all required fields correctly.');
  });
  
  it('should call addProject and show success toast when form is valid', () => {
    const projectData = { name: 'Test Project', description: 'Desc', statusId: 1 };
    spyOn(component['projectservice'], 'addProject').and.returnValue(of({}));
    spyOn(component, 'loadProjects');
    
    component.projectFormGroup.setValue({ projectId: null, ...projectData });
    component.submitProject();
  
    expect(component['projectservice'].addProject).toHaveBeenCalledWith(jasmine.objectContaining(projectData));
    expect(toastrServiceSpy.success).toHaveBeenCalledWith('Project created successfully');
    expect(component.loadProjects).toHaveBeenCalled();
    expect(component.showForm).toBeFalse();
  });
  
  it('should show error toast if addProject fails', () => {
    spyOn(component['projectservice'], 'addProject').and.returnValue(throwError(() => ({ error: 'Server error' })));
    
    component.projectFormGroup.setValue({ projectId: null, name: 'Test Project', description: 'Desc', statusId: 1 });
    component.submitProject();
  
    expect(toastrServiceSpy.error).toHaveBeenCalledWith('Creation failed: Server error');
  });

  it('should call updateProject and show success toast when in edit mode', () => {
    const projectData = { projectId: 1, name: 'Edited Project', description: 'Updated Desc', statusId: 2 };
    spyOn(component['projectservice'], 'updateProject').and.returnValue(of({}));
    spyOn(component, 'loadProjects');
    
    component.isEditMode = true;
    component.projectFormGroup.setValue(projectData);
    
    component.submitProject();
  
    expect(component['projectservice'].updateProject).toHaveBeenCalledWith(projectData);
    expect(toastrServiceSpy.success).toHaveBeenCalledWith('Project updated successfully');
    expect(component.loadProjects).toHaveBeenCalled();
    expect(component.showForm).toBeFalse();
  });
  
  it('should show error toast if updateProject fails', () => {
    spyOn(component['projectservice'], 'updateProject').and.returnValue(throwError(() => ({ error: { message: 'Update failed' } })));
    
    component.isEditMode = true;
    component.projectFormGroup.setValue({ projectId: 1, name: 'Edited Project', description: 'Updated Desc', statusId: 2 });
    component.submitProject();
  
    expect(toastrServiceSpy.error).toHaveBeenCalledWith('Update failed', 'Error', { positionClass: 'toast-bottom-center' });
  });
  
  it('should call deleteProject and show success toast on confirm', () => {
    const projectId = 1;
    component.projects = [{ projectId, name: 'P1', description: 'D', statusId: 1 }];
  
    spyOn(component['projectservice'], 'deleteProject').and.returnValue(of({}));
    spyOn(component, 'loadProjects');
    const mockModalRef = { close: jasmine.createSpy('close'), dismiss: jasmine.createSpy('dismiss') } as any;
  
    component.confirmDeleteProject(projectId, mockModalRef);
  
    expect(component['projectservice'].deleteProject).toHaveBeenCalledWith(projectId);
    expect(toastrServiceSpy.success).toHaveBeenCalledWith('Project deleted');
    expect(component.loadProjects).toHaveBeenCalled();
    expect(mockModalRef.close).toHaveBeenCalled();
  });
  
  it('should show error toast when deleteProject fails', () => {
    const projectId = 1;
    spyOn(component['projectservice'], 'deleteProject').and.returnValue(throwError(() => ({ error: { message: 'Delete failed' } })));
    const mockModalRef = { close: jasmine.createSpy('close'), dismiss: jasmine.createSpy('dismiss') } as any;
  
    component.confirmDeleteProject(projectId, mockModalRef);
  
    expect(toastrServiceSpy.error).toHaveBeenCalledWith('Delete failed', 'Error', { positionClass: 'toast-bottom-center' });
    expect(mockModalRef.dismiss).toHaveBeenCalled();
  });
  

});
