import { Component, OnInit, Output, EventEmitter } from '@angular/core';

export interface FilterOptions {
  priceRange: { min: number; max: number };
  popularFilters: string[];
  roomFeatures: string[];
  rating: string;
  bedType: string;
  activities: string[];
}

@Component({
  selector: 'app-filter-bar',
  templateUrl: './filter-bar.component.html',
  styleUrls: ['./filter-bar.component.scss']
})
export class FilterBarComponent implements OnInit {
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }
  @Output() filtersChanged = new EventEmitter<any>()

  priceRange = {
    min: 0,
    max: 500,
    current: 280,
  }

  popularFilters = [
    { id: "breakfast", label: "Petit Déjeuner Inclus", checked: false },
    { id: "allInclusive", label: "Tout Compris", checked: false },
    { id: "freeCancel", label: "Annulation Gratuite", checked: true },
    { id: "pool", label: "Piscine", checked: false },
    { id: "airCon", label: "Climatiseur Accessible", checked: false },
  ]

  roomAmenities = [
    { id: "privateBath", label: "Salle De Bain Privée", checked: false },
    { id: "airCon", label: "Climatiseur", checked: false },
    { id: "miniBar", label: "Mini Bar", checked: false },
    { id: "tv", label: "Lit Bébé", checked: false },
    { id: "bathtub", label: "Baignoire", checked: false },
  ]

  travelerRatings = [
    { id: "excellent", label: "Toutes Les Notes", value: "all", checked: true },
    { id: "veryGood", label: "Merveilleux 9+", value: "9", checked: false },
    { id: "good", label: "Très Bien 8+", value: "8", checked: false },
    { id: "fair", label: "Excellent", value: "7", checked: false },
    { id: "poor", label: "Bonne", value: "6", checked: false },
  ]

  bedTypes = [
    { id: "single", label: "Deux Lits Simples", checked: false },
    { id: "double", label: "Un King", checked: false },
    { id: "queen", label: "Un Queen", checked: false },
    { id: "twin", label: "Lits Séparés", checked: false },
  ]

  leisureActivities = [
    { id: "sauna", label: "Sauna", checked: false },
    { id: "fitness", label: "Fitness Centre", checked: false },
    { id: "bar", label: "Bar", checked: false },
    { id: "spa", label: "Spa/Jacuzzi", checked: false },
  ]

  travelerExperience = [{ id: "recommended", label: "Adapté aux Professionnels", checked: false }]

  starRatings = [
    { id: "1star", label: "1", checked: false },
    { id: "2star", label: "2", checked: false },
    { id: "3star", label: "3", checked: true },
    { id: "4star", label: "4", checked: false },
    { id: "5star", label: "5", checked: false },
  ]

  neighborhoods = [
    { id: "center", label: "Au centre/centre-ville", checked: false },
    { id: "nearCenter", label: "Près du centre-ville", checked: false },
    { id: "farCenter", label: "Loin du centre-ville", checked: false },
  ]

  updatePriceRange(event: any): void {
    this.priceRange.current = event.target.value
    this.emitFilters()
  }

  toggleFilter(filterGroup: any[], filterId: string): void {
    const filter = filterGroup.find((f) => f.id === filterId)
    if (filter) {
      filter.checked = !filter.checked
      this.emitFilters()
    }
  }

  emitFilters(): void {
    const filters = {
      priceRange: this.priceRange,
      popularFilters: this.popularFilters.filter((f) => f.checked),
      roomAmenities: this.roomAmenities.filter((f) => f.checked),
      travelerRatings: this.travelerRatings.filter((f) => f.checked),
      bedTypes: this.bedTypes.filter((f) => f.checked),
      leisureActivities: this.leisureActivities.filter((f) => f.checked),
      travelerExperience: this.travelerExperience.filter((f) => f.checked),
      starRatings: this.starRatings.filter((f) => f.checked),
      neighborhoods: this.neighborhoods.filter((f) => f.checked),
    }
    this.filtersChanged.emit(filters)
  }
}
