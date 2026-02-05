import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-booking-summary',
  templateUrl: './booking-summary.component.html',
  styleUrls: ['./booking-summary.component.scss']
})
export class BookingSummaryComponent {
  @Input() hotel: any;
  @Input() booking: any;

  onSubmit() {
    console.log('Form submitted');
  }
}