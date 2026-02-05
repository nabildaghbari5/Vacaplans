import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HotelFaqComponent } from './hotel-faq.component';

describe('HotelFaqComponent', () => {
  let component: HotelFaqComponent;
  let fixture: ComponentFixture<HotelFaqComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HotelFaqComponent]
    });
    fixture = TestBed.createComponent(HotelFaqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
