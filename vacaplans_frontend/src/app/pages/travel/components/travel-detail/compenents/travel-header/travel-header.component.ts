import { Component, Input } from '@angular/core';
import { Travel } from 'src/app/pages/travel/model/travel';

@Component({
  selector: 'app-travel-header',
  templateUrl: './travel-header.component.html',
  styleUrls: ['./travel-header.component.scss']
})
export class TravelHeaderComponent {
  @Input() travel!: Travel
}
