import { TestBed } from '@angular/core/testing';

import { TravelSectionService } from './travel-section.service';

describe('TravelSectionService', () => {
  let service: TravelSectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TravelSectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
