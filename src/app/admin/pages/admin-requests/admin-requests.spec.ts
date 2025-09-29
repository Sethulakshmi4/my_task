import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideToastr } from 'ngx-toastr';

import { AdminRequests } from './admin-requests';

describe('AdminRequests', () => {
  let component: AdminRequests;
  let fixture: ComponentFixture<AdminRequests>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminRequests],
      providers:[
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideToastr(),

      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminRequests);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
