import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HotelService } from '../../service/hotel/hotel.service';

@Component({
  selector: 'app-detail-hotel',
  templateUrl: './detail-hotel.component.html',
  styleUrls: ['./detail-hotel.component.scss']
})
export class DetailHotelComponent implements OnInit {
    @Input() showBooking:boolean =true;
    @Input() showFaq:boolean=true;
    viewMode = "grid"
    hotels: any[]=[];
    limitedHotels: any[]=[];

   active = 'presentation';
   hotelId:any;
   _detailHotel: any = {
  name: "Belambra Clubs Anglet - La Chambre d'Amour",
  address: "123 Rue de la Plage, 64600 Anglet, France",
  rating: 4.5,
  reviews: 240,
  media: [
    "assets/images/hotel1.jpg",
    "assets/images/hotel2.jpg",
    "assets/images/hotel3.jpg"
  ],
  booking: {
    availableRooms: 4,
    checkIn: "2025-06-15",
    checkOut: "2025-06-21"
  }
};

    
  constructor( 
    private route:ActivatedRoute,
    private hotelService:HotelService  
  ){
  }

  ngOnInit(): void {

    const idParam = this.route.snapshot.paramMap.get('id');
    const parsedId = idParam ? Number(idParam) : null ;
    if(parsedId){
      this.hotelId =parsedId ; 
      this.fetchHotelDetails(parsedId);
    }else {
      console.warn('ID de l’hôtel manquant ou invalide :', idParam);
    }
    this.getAllHotels();
  }

  fetchHotelDetails(id: number): void {
    this.hotelService.findHotelById(id).subscribe({
      next: (data: any) => {
        this._detailHotel = data;
        console.log('Détails de l’hôtel :', this._detailHotel);
      },
      error: (err) => {
        console.error('Erreur lors de la récupération de l’hôtel :', err);
      }
    });
  }

  getAllHotels(): void {
    this.hotelService.getAllHotels().subscribe({
      next: (data) => {
        this.hotels = data;
        this.limitedHotels = data.slice(0, 3); // Prendre les 3 premiers
      },
      error: (error) => {
        console.error('Erreur lors de la récupération des hôtels :', error);
      }
    });
  }

}
