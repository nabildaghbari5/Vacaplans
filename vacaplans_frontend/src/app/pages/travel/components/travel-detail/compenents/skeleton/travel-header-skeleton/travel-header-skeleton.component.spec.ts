import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelHeaderSkeletonComponent } from './travel-header-skeleton.component';

describe('TravelHeaderSkeletonComponent', () => {
  let component: TravelHeaderSkeletonComponent;
  let fixture: ComponentFixture<TravelHeaderSkeletonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TravelHeaderSkeletonComponent]
    });
    fixture = TestBed.createComponent(TravelHeaderSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
