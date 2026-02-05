import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassengerInformationFormComponent } from './passenger-information-form.component';

describe('PassengerInformationFormComponent', () => {
  let component: PassengerInformationFormComponent;
  let fixture: ComponentFixture<PassengerInformationFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PassengerInformationFormComponent]
    });
    fixture = TestBed.createComponent(PassengerInformationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
