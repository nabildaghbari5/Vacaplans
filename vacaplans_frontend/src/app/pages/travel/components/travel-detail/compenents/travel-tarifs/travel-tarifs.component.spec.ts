import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelTarifsComponent } from './travel-tarifs.component';

describe('TravelTarifsComponent', () => {
  let component: TravelTarifsComponent;
  let fixture: ComponentFixture<TravelTarifsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TravelTarifsComponent]
    });
    fixture = TestBed.createComponent(TravelTarifsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
