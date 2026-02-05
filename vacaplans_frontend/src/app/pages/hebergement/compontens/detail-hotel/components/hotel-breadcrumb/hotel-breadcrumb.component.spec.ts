import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HotelBreadcrumbComponent } from './hotel-breadcrumb.component';

describe('HotelBreadcrumbComponent', () => {
  let component: HotelBreadcrumbComponent;
  let fixture: ComponentFixture<HotelBreadcrumbComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HotelBreadcrumbComponent]
    });
    fixture = TestBed.createComponent(HotelBreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
