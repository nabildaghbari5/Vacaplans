import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrixDetailComponent } from './prix-detail.component';

describe('PrixDetailComponent', () => {
  let component: PrixDetailComponent;
  let fixture: ComponentFixture<PrixDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PrixDetailComponent]
    });
    fixture = TestBed.createComponent(PrixDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
