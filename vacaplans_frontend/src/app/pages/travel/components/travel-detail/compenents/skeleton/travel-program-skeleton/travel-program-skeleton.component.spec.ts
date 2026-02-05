import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelProgramSkeletonComponent } from './travel-program-skeleton.component';

describe('TravelProgramSkeletonComponent', () => {
  let component: TravelProgramSkeletonComponent;
  let fixture: ComponentFixture<TravelProgramSkeletonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TravelProgramSkeletonComponent]
    });
    fixture = TestBed.createComponent(TravelProgramSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
