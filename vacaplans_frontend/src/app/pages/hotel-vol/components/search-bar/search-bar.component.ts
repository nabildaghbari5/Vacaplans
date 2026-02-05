import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss']
})
export class SearchBarComponent {
  @Input() showBar:boolean=true;
  searchData = {
    destination: 'Paris - Majorque',
    dateRange: '13 juill. - 16 juill.',
    travelers: 2,
    rooms: 1
  };

  constructor() { }

  onDestinationClick() {
    console.log('Destination clicked');
    // Logique pour ouvrir le sélecteur de destination
  }

  onDateClick() {
    console.log('Date clicked');
    // Logique pour ouvrir le calendrier
  }

  onTravelersClick() {
    console.log('Travelers clicked');
    // Logique pour ouvrir le sélecteur de voyageurs/chambres
  }
}