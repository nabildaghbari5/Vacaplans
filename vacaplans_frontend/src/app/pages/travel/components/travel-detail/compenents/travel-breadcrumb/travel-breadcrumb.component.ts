import { Component, Input } from '@angular/core';
import { Travel } from 'src/app/pages/travel/model/travel';

@Component({
  selector: 'app-travel-breadcrumb',
  templateUrl: './travel-breadcrumb.component.html',
  styleUrls: ['./travel-breadcrumb.component.scss']
})
export class TravelBreadcrumbComponent { 
  @Input() travel!:Travel; 

}
