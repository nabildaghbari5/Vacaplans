import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterBottomSkeletonComponent } from './footer-bottom-skeleton.component';

describe('FooterBottomSkeletonComponent', () => {
  let component: FooterBottomSkeletonComponent;
  let fixture: ComponentFixture<FooterBottomSkeletonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FooterBottomSkeletonComponent]
    });
    fixture = TestBed.createComponent(FooterBottomSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
