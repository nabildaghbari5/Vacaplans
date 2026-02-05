import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HotelVolStepComponent } from './hotel-vol-step.component';

describe('HotelVolStepComponent', () => {
  let component: HotelVolStepComponent;
  let fixture: ComponentFixture<HotelVolStepComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HotelVolStepComponent]
    });
    fixture = TestBed.createComponent(HotelVolStepComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
