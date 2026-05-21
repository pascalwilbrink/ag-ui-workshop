import { TestBed } from '@angular/core/testing';

import { MortgageCalculator } from './mortgage-calculator';

describe('MortgageCalculator', () => {
  let service: MortgageCalculator;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MortgageCalculator);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
