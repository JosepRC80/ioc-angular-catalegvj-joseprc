import { TestBed } from '@angular/core/testing';
import { Autenticacio } from './autenticacio.service';

describe('Autenticacio', () => {
  let service: Autenticacio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Autenticacio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
