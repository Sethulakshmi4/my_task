import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Dashboardservice } from './dashboardservice';

describe('Dashboardservice', () => {
  let service: Dashboardservice;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
      ]
    });
    service = TestBed.inject(Dashboardservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
