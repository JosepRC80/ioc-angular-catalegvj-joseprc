import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { autenticacioGuard } from './autenticacio.guard';

describe('autenticacioGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => autenticacioGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
