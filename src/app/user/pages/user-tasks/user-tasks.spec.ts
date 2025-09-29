import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideToastr } from 'ngx-toastr';

import { UserTasks } from './user-tasks';

describe('UserTasks', () => {
  let component: UserTasks;
  let fixture: ComponentFixture<UserTasks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserTasks],
      providers:[
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideToastr(),
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserTasks);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
