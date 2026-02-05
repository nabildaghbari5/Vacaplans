import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HotelPresentationComponent } from './hotel-presentation.component';

describe('HotelPresentationComponent', () => {
  let component: HotelPresentationComponent;
  let fixture: ComponentFixture<HotelPresentationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HotelPresentationComponent]
    });
    fixture = TestBed.createComponent(HotelPresentationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
