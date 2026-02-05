import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelGallerySkeletonComponent } from './travel-gallery-skeleton.component';

describe('TravelGallerySkeletonComponent', () => {
  let component: TravelGallerySkeletonComponent;
  let fixture: ComponentFixture<TravelGallerySkeletonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TravelGallerySkeletonComponent]
    });
    fixture = TestBed.createComponent(TravelGallerySkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
