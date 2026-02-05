import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VolStepComponent } from './vol-step.component';

describe('VolStepComponent', () => {
  let component: VolStepComponent;
  let fixture: ComponentFixture<VolStepComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VolStepComponent]
    });
    fixture = TestBed.createComponent(VolStepComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
