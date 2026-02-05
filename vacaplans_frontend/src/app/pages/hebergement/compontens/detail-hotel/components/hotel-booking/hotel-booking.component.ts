import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hotel-booking',
  templateUrl: './hotel-booking.component.html',
  styleUrls: ['./hotel-booking.component.scss']
})
export class HotelBookingComponent {
    @Input() booking: any;
    
    constructor(private router:Router){

    }

    checkout(){
        this.router.navigate(["/hebergement/checkout"])
    }

}
