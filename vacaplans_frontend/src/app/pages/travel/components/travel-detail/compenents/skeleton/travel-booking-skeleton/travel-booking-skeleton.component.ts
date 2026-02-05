import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-travel-booking-skeleton',
  templateUrl: './travel-booking-skeleton.component.html',
  styleUrls: ['./travel-booking-skeleton.component.scss']
})
export class TravelBookingSkeletonComponent {
   @Input() isLoading: boolean = true;
  skeletonSections = [
    { items: [1, 2, 3, 4, 5] },    // Section "Inclus" - généralement plus d'items
    { items: [1, 2, 3, 4] },       // Section "Non inclus" 
    { items: [1, 2, 3] },          // Section "Excursions"
    { items: [1, 2] },             // Section "Plan du vol" - généralement 2 vols
    { items: [1, 2, 3] }           // Section "Notes"
  ];
}
