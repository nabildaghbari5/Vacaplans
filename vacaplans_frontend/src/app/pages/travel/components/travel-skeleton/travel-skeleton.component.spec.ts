import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelSkeletonComponent } from './travel-skeleton.component';

describe('TravelSkeletonComponent', () => {
  let component: TravelSkeletonComponent;
  let fixture: ComponentFixture<TravelSkeletonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TravelSkeletonComponent]
    });
    fixture = TestBed.createComponent(TravelSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
