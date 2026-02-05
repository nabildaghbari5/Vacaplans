import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VolCardComponent } from './vol-card.component';

describe('VolCardComponent', () => {
  let component: VolCardComponent;
  let fixture: ComponentFixture<VolCardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VolCardComponent]
    });
    fixture = TestBed.createComponent(VolCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
