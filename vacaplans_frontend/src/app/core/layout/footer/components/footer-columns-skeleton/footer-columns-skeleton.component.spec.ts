import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterColumnsSkeletonComponent } from './footer-columns-skeleton.component';

describe('FooterColumnsSkeletonComponent', () => {
  let component: FooterColumnsSkeletonComponent;
  let fixture: ComponentFixture<FooterColumnsSkeletonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FooterColumnsSkeletonComponent]
    });
    fixture = TestBed.createComponent(FooterColumnsSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
