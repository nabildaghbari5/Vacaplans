import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HotelBrowserComponent } from './hotel-browser.component';

describe('HotelBrowserComponent', () => {
  let component: HotelBrowserComponent;
  let fixture: ComponentFixture<HotelBrowserComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HotelBrowserComponent]
    });
    fixture = TestBed.createComponent(HotelBrowserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
