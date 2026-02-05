import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelBookingSkeletonComponent } from './travel-booking-skeleton.component';

describe('TravelBookingSkeletonComponent', () => {
  let component: TravelBookingSkeletonComponent;
  let fixture: ComponentFixture<TravelBookingSkeletonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TravelBookingSkeletonComponent]
    });
    fixture = TestBed.createComponent(TravelBookingSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
