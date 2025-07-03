import { TestBed } from '@angular/core/testing';
import { CanDeactivateFn } from '@angular/router';

import { dataLossGuard } from './data-loss.guard';

describe('dataLossGuard', () => {
  const executeGuard: CanDeactivateFn<unknown> = (...guardParameters) => 
      TestBed.runInInjectionContext(() => dataLossGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
