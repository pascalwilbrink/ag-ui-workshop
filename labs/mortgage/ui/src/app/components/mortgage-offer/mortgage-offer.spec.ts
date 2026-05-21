import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MortgageOffer } from './mortgage-offer';

describe('MortgageOffer', () => {
  let component: MortgageOffer;
  let fixture: ComponentFixture<MortgageOffer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MortgageOffer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MortgageOffer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
