import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Travel } from '../../model/travel';

@Component({
  selector: 'app-travel-card',
  templateUrl: './travel-card.component.html',
  styleUrls: ['./travel-card.component.scss']
})
export class TravelCardComponent {
  @Input() travels: Travel[] = [];
  @Output() reserveClick= new EventEmitter<number>();
  @Output() travelId = new EventEmitter<number>();
  @Output() moreDeparturesClick = new EventEmitter<number>();

  isLoading = true;
  constructor(private route: Router) {
  }

  onFavoriteClick(travelId:number) {
    this.travelId.emit(travelId);
  }

  onReserveClick(travelId:number) {
    this.reserveClick.emit(travelId);
  }

   trackByTravelId(index: number, travel: Travel): number {
    return travel.id;
  }
   onMoreDeparturesClick(travelId: number): void {
    this.moreDeparturesClick.emit(travelId);
  }
}
