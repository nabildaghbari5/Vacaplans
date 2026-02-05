import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hotel-breadcrumb',
  templateUrl: './hotel-breadcrumb.component.html',
  styleUrls: ['./hotel-breadcrumb.component.scss']
})
export class HotelBreadcrumbComponent {
  @Input() hotelName: string = '';

}
