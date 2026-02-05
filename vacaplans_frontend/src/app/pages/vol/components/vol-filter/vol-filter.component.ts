import { Component, EventEmitter, Output } from '@angular/core';

interface FilterState {
  priceRange: number;
  departureRange: number;
  durationRange: number;
  escales: string;
  airlines: {
    [key: string]: boolean;
  };
}

@Component({
  selector: 'app-vol-filter',
  templateUrl: './vol-filter.component.html',
  styleUrls: ['./vol-filter.component.scss']
})
export class VolFilterComponent {
  @Output() filterChange = new EventEmitter<FilterState>();

  priceRange: number = 500;
  departureTimeInbound: number = 12;
  duration: number = 24;
  
  filterState: FilterState = {
    priceRange: 500,
    departureRange: 12,
    durationRange: 24,
    
    escales: 'all',
    airlines: {
      'Air France': true,
      'Tunisair': false,
      'EasyJet': false
    }
  };

  airlines = [
    { id: 'airfrance', name: 'Air France', checked: true },
    { id: 'tunisair', name: 'Tunisair', checked: false },
    { id: 'easyjet', name: 'EasyJet', checked: false }
  ];

  updateFilter(type: string, value: any) {
    switch(type) {
      case 'price':
        this.filterState.priceRange = value;
        break;
      case 'departure':
        this.filterState.departureRange = value;
        break;
      case 'duration':
        this.filterState.durationRange = value;
        break;
      case 'escales':
        this.filterState.escales = value;
        break;
      case 'airline':
        this.filterState.airlines[value.name] = value.checked;
        break;
    }
    
    this.filterChange.emit(this.filterState);
  }

  formatTime(hours: number): string {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  }

  formatDuration(hours: number): string {
    return `${hours.toFixed(1)} Heures`;
  }

  getPriceRangeLabel(value: number): string {
    return `${value}€`;
  }
}