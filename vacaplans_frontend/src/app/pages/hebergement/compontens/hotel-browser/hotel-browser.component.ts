import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HotelService } from 'src/app/pages/hebergement/service/hotel/hotel.service';

@Component({
  selector: 'app-hotel-browser',
  templateUrl: './hotel-browser.component.html',
  styleUrls: ['./hotel-browser.component.scss']
})
export class HotelBrowserComponent implements  OnInit {
  viewMode: "list" | "grid" = "list"
  totalHotels = 300
  currentPage = 1;
  totalPages = 2;
  onPageChange(page: number) {
    console.log('Page changée:', page);
    this.currentPage = page;
    // Logique pour charger les données de la nouvelle page
  }

  hotels:any[]= [
  {
    id: 3,
    name: "Bel Azur Thalassa",
    note_tripadvisor: null,
    address: "HAMMAMET",
    ville_name: "Hammamet",
    gouvernorat_name: "Nabeul",
    pays_name: "Tunisie",
    continent_name: "Afrique",
    zone_name: "Nabeul",
    latitude: "36.402393",
    longitude: "10.632075",
    check_in: "00:00:00",
    check_out: "00:00:00"
  },
  {
    id: 4,
    name: "SOL AZUR",
    note_tripadvisor: null,
    address: "Hammamet",
    ville_name: "Hammamet",
    gouvernorat_name: "Nabeul",
    pays_name: "Tunisie",
    continent_name: "Afrique",
    zone_name: "Nabeul",
    latitude: "36.402393",
    longitude: "10.632075",
    check_in: "00:00:00",
    check_out: "00:00:00"
  }
];

  
  searchParams = {
    location: "New York, USA",
    checkIn: "2024-01-02",
    checkOut: "2024-01-02",
    adults: 2,
    children: 2,
  }

  constructor(
    private hotelService:HotelService, 
    private router:Router
  ){
  }

  ngOnInit(): void {
    this.getAllHotels();
  } 

  getAllHotels(): void {
    this.hotelService.getAllHotels().subscribe({
      next: (data) => {
        this.hotels = data;
      },
      error: (error) => {
        console.error('Erreur lors de la récupération des hôtels :', error);
      }
    });
  }
  
afficherDetails(id: any): void {
  if (id != null) {
  //  this.router.navigate(['hebergement/détail', id]);
  } else {
    console.warn('ID de l’hôtel non valide :', id);
  }
}

onCheckout(id:any){
   if(id !=null){
    this.router.navigate(['/hebergement/checkout'])
   }
}


  toggleViewMode(mode: "list" | "grid"): void {
    this.viewMode = mode
  }

  handleFiltersChanged(filters: any): void {
    console.log("Filters changed:", filters)
  }


}
