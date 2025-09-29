import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideToastr } from 'ngx-toastr';

import { AdminLog } from './admin-log';

describe('AdminLog', () => {
  let component: AdminLog;
  let fixture: ComponentFixture<AdminLog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminLog],
      providers:[
        provideZonelessChangeDetection(),
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideToastr(),
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminLog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
