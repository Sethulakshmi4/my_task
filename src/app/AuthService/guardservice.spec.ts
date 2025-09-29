import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Guardservice } from './guardservice';

describe('Guardservice', () => {
  let service: Guardservice;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection()
      ]
    });
    service = TestBed.inject(Guardservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
