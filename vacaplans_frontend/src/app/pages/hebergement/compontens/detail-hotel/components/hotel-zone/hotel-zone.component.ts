import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-hotel-zone',
  templateUrl: './hotel-zone.component.html',
  styleUrls: ['./hotel-zone.component.scss']
})
export class HotelZoneComponent  implements OnInit {
  address = '96 Rue Gabriel Peri, Montrouge, France';
  mapUrl = 'https://www.openstreetmap.org/export/embed.html?bbox=2.3168,48.8163,2.3268,48.8263&layer=mapnik';

  ngOnInit() {
    // Initialisation de la carte si nécessaire
  }
}