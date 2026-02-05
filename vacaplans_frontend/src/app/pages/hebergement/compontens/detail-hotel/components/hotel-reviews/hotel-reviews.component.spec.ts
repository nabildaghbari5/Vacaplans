import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HotelReviewsComponent } from './hotel-reviews.component';

describe('HotelReviewsComponent', () => {
  let component: HotelReviewsComponent;
  let fixture: ComponentFixture<HotelReviewsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HotelReviewsComponent]
    });
    fixture = TestBed.createComponent(HotelReviewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
