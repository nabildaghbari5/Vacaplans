import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToursGridComponent } from './tours-grid.component';

describe('ToursGridComponent', () => {
  let component: ToursGridComponent;
  let fixture: ComponentFixture<ToursGridComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ToursGridComponent]
    });
    fixture = TestBed.createComponent(ToursGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
