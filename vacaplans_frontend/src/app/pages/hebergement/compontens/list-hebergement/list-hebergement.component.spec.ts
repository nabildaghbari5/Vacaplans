import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListHebergementComponent } from './list-hebergement.component';

describe('ListHebergementComponent', () => {
  let component: ListHebergementComponent;
  let fixture: ComponentFixture<ListHebergementComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListHebergementComponent]
    });
    fixture = TestBed.createComponent(ListHebergementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
