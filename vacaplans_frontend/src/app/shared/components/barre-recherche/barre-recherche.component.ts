import { Component } from '@angular/core';

@Component({
  selector: 'app-barre-recherche',
  templateUrl: './barre-recherche.component.html',
  styleUrls: ['./barre-recherche.component.scss']
})
export class BarreRechercheComponent {
  
  searchParams = {
    location: "New York, USA",
    checkIn: "2024-01-02",
    checkOut: "2024-01-02",
    adults: 2,
    children: 2,
  }
}
