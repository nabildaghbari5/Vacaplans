import { Component } from '@angular/core';

@Component({
  selector: 'app-customization',
  templateUrl: './customization.component.html',
  styleUrls: ['./customization.component.scss']
})
export class CustomizationComponent {
  hotel = {
    name: 'Hôtel du Parc',
    address: '96 Rue Gabriel Peri, Montrouge, France',
    image: 'assets/images/hotel1.jpeg'
  };

  booking = {
    startDate: '1 Mai',
    endDate: '14 juin', 
    details: '6 nuits, 2 chambres',
    rooms: [
      {
        type: 'Chambre 1',
        price: 163.77
      },
      {
        type: 'Chambre 2',
        price: 734.61
      }
    ],
    taxes: 780.84,
    taxesSejour: 46.92,
    total: 1725.10
  };

}
