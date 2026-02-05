import { Component, Input, OnInit } from '@angular/core';
import { FilterOptions } from '../filter-bar/filter-bar.component';
import { HotelService } from '../../service/hotel/hotel.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-list-hebergement',
  templateUrl: './list-hebergement.component.html',
  styleUrls: ['./list-hebergement.component.scss']
})
export class ListHebergementComponent implements  OnInit {

  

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
  


onCheckout(id:any){
   if(id !=null){
    this.router.navigate(['/hebergement/checkout'])
   }
}



  handleFiltersChanged(filters: any): void {
    console.log("Filters changed:", filters)
  }


}
