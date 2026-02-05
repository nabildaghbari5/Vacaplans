import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingVolComponent } from './booking-vol.component';

describe('BookingVolComponent', () => {
  let component: BookingVolComponent;
  let fixture: ComponentFixture<BookingVolComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BookingVolComponent]
    });
    fixture = TestBed.createComponent(BookingVolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
