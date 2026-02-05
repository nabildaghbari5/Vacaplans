import { Component } from '@angular/core';

interface Room {
  id: number;
  type: string;
  quality: string;
  rating: number;
  reviews: number;
  size: string;
  capacity: string;
  beds: string;
  wifi: string;
  extras: {
    name: string;
    price: number;
    included: boolean;
  }[];
  price: number;
  imageUrl: string;
}

@Component({
  selector: 'app-hotel-rooms',
  templateUrl: './hotel-rooms.component.html',
  styleUrls: ['./hotel-rooms.component.scss']
})
export class HotelRoomsComponent {
  rooms: Room[] = [
    {
      id: 1,
      type: 'Chambre Supérieure',
      quality: 'Excellent',
      rating: 4.96,
      reviews: 572,
      size: '17m²',
      capacity: '3 personnes',
      beds: '1 lit double ou 2 lits jumeaux',
      wifi: 'Wi-Fi gratuit',
      extras: [
        { name: 'Petit Déjeuner Non Compris', price: 12, included: false },
        { name: 'Petit Déjeuner Buffet', price: 24, included: false }
      ],
      price: 120,
      imageUrl: 'assets/images/hotel1.jpeg'
    },
    {
      id: 2,
      type: 'Chambre Double',
      quality: 'Très bien',
      rating: 4.96,
      reviews: 572,
      size: '17m²',
      capacity: '3 personnes',
      beds: '1 lit double ou 2 lits jumeaux',
      wifi: 'Wi-Fi gratuit',
      extras: [
        { name: 'Petit Déjeuner Non Compris', price: 12, included: false },
        { name: 'Petit Déjeuner Buffet', price: 24, included: false }
      ],
      price: 100,
      imageUrl: 'assets/images/hotel1.jpeg'
    },
    {
      id: 3,
      type: 'Chambre Double',
      quality: 'Très bien',
      rating: 4.96,
      reviews: 572,
      size: '17m²',
      capacity: '3 personnes',
      beds: '1 lit double ou 2 lits jumeaux',
      wifi: 'Wi-Fi gratuit',
      extras: [
        { name: 'Petit Déjeuner Non Compris', price: 12, included: false },
        { name: 'Petit Déjeuner Buffet', price: 24, included: false }
      ],
      price: 100,
      imageUrl: 'assets/images/hotel1.jpeg'
    }
  ];

  currentImageIndex: { [key: number]: number } = {};

  nextImage(roomId: number) {
    this.currentImageIndex[roomId] = (this.currentImageIndex[roomId] || 0) + 1;
  }

  previousImage(roomId: number) {
    this.currentImageIndex[roomId] = (this.currentImageIndex[roomId] || 0) - 1;
  }
}