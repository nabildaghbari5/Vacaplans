import { Component } from '@angular/core';
import { Vol } from '../../model/vol';

@Component({
  selector: 'app-vol-step',
  templateUrl: './vol-step.component.html',
  styleUrls: ['./vol-step.component.scss']
})
export class VolStepComponent {
  vols: Vol[] = [
    {
      airlineLogo: 'assets/images/airlines/tunisair.png',
      airlineName: 'Tunisair',
      departureTime: '07:05',
      departureCity: 'TUN Tunis',
      arrivalTime: '10:30',
      arrivalCity: 'ORY Paris',
      duration: '2h25',
      price: 152,
      features: [
        { icon: 'bi bi-person', count: 1 },
        { icon: 'bi bi-briefcase', count: 1 },
        { icon: 'bi bi-bag', count: 0 }
      ]
    },
    {
      airlineLogo: 'assets/images/airlines/airfrance.png',
      airlineName: 'Air France',
      departureTime: '07:05',
      departureCity: 'TUN Tunis',
      arrivalTime: '10:30',
      arrivalCity: 'ORY Paris',
      duration: '2h25',
      price: 152,
      features: [
        { icon: 'bi bi-person', count: 1 },
        { icon: 'bi bi-briefcase', count: 1 },
        { icon: 'bi bi-bag', count: 0 }
      ]
    },
    {
      airlineLogo: 'assets/images/airlines/transavia.png',
      airlineName: 'Transavia France',
      departureTime: '07:05',
      departureCity: 'TUN Tunis',
      arrivalTime: '10:30',
      arrivalCity: 'ORY Paris',
      duration: '2h25',
      price: 152,
      features: [
        { icon: 'bi bi-person', count: 1 },
        { icon: 'bi bi-briefcase', count: 1 },
        { icon: 'bi bi-bag', count: 0 }
      ]
    }
  ];
  currentPage = 1;
  totalPages = 2;
  onPageChange(page: number) {
    console.log('Page changée:', page);
    this.currentPage = page;
    // Logique pour charger les données de la nouvelle page
  }

  sortOptions = [
    { label: 'Le meilleur', price: '351 €', duration: '2h 53 en moyenne' },
    { label: 'Le moins cher', price: '301 €', duration: '2h 53 en moyenne' },
    { label: 'Le plus rapide', price: '351 €', duration: '2h 00 en moyenne' },
  ] 

  selectedSortIndex = 0;

selectSort(index: number) {
  this.selectedSortIndex = index;
  // Tu peux aussi déclencher un tri ici si besoin
}


}
