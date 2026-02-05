import { Component } from '@angular/core';

@Component({
  selector: 'app-travel-card',
  templateUrl: './travel-card.component.html',
  styleUrls: ['./travel-card.component.scss']
})
export class TravelCardComponent {
  travelData = {
    title: 'Paris - Palma de Majorque',
    dateRange: '13 juill. - 16 juill.',
    passengers: 2
  };

  constructor() { }
}