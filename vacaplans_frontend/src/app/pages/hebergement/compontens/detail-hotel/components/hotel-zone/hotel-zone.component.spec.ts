import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HotelZoneComponent } from './hotel-zone.component';

describe('HotelZoneComponent', () => {
  let component: HotelZoneComponent;
  let fixture: ComponentFixture<HotelZoneComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HotelZoneComponent]
    });
    fixture = TestBed.createComponent(HotelZoneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
