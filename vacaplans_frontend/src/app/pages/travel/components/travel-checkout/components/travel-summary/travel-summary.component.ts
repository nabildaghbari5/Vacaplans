import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Media } from '../../../travel-detail/compenents/model/media';
import { Travel } from 'src/app/pages/travel/model/travel';
import { TravelService } from 'src/app/pages/travel/service/travel.service';

@Component({
  selector: 'app-travel-summary',
  templateUrl: './travel-summary.component.html',
  styleUrls: ['./travel-summary.component.scss']
})
export class TravelSummaryComponent implements OnInit{
 
  @Input() media!:Media[]
  @Input() travel!:Travel 
  @Output() pay = new EventEmitter();

   singleRooms:any[]=[];  
   currentImageIndex = 0;

 constructor(
  private travelService:TravelService
 ){};

  ngOnInit(): void {
       this.travelService.singleRooms$.subscribe(rooms => {
      this.singleRooms = rooms;
      console.log(rooms) 
    });
  }

  previousImage(): void {
    this.currentImageIndex = this.currentImageIndex > 0 
      ? this.currentImageIndex - 1 
      : this.media.length - 1;
  }

  nextImage(): void {
    this.currentImageIndex = this.currentImageIndex < this.media.length - 1 
      ? this.currentImageIndex + 1 
      : 0;
  }

  changeBooking(): void {
    console.log('Modification de la réservation...');
  }

  finalizeReservation(total:number): void {
    this.pay.emit(total); 
  }
}
  