import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelBreadcrumbComponent } from './travel-breadcrumb.component';

describe('TravelBreadcrumbComponent', () => {
  let component: TravelBreadcrumbComponent;
  let fixture: ComponentFixture<TravelBreadcrumbComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TravelBreadcrumbComponent]
    });
    fixture = TestBed.createComponent(TravelBreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
