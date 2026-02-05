import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelProgramComponent } from './travel-program.component';

describe('TravelProgramComponent', () => {
  let component: TravelProgramComponent;
  let fixture: ComponentFixture<TravelProgramComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TravelProgramComponent]
    });
    fixture = TestBed.createComponent(TravelProgramComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
