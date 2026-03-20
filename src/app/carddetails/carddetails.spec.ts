import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Carddetails } from './carddetails';

describe('Carddetails', () => {
  let component: Carddetails;
  let fixture: ComponentFixture<Carddetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Carddetails],
    }).compileComponents();

    fixture = TestBed.createComponent(Carddetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
