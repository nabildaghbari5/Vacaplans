import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PresentationSkeletonComponent } from './presentation-skeleton.component';

describe('PresentationSkeletonComponent', () => {
  let component: PresentationSkeletonComponent;
  let fixture: ComponentFixture<PresentationSkeletonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PresentationSkeletonComponent]
    });
    fixture = TestBed.createComponent(PresentationSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
