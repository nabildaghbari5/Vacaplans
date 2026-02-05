import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hotel-header',
  templateUrl: './hotel-header.component.html',
  styleUrls: ['./hotel-header.component.scss']
})
export class HotelHeaderComponent {
  @Input() hotel: any;

}
