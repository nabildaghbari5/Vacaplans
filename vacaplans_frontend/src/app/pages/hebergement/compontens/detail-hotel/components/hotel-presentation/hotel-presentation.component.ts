import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hotel-presentation',
  templateUrl: './hotel-presentation.component.html',
  styleUrls: ['./hotel-presentation.component.scss']
})
export class HotelPresentationComponent {
  @Input() hotel: any;

}
