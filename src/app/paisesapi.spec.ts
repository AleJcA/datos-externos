import { TestBed } from '@angular/core/testing';

import { Paisesapi } from './paisesapi';

describe('Paisesapi', () => {
  let service: Paisesapi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Paisesapi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
