import { Component, OnInit } from '@angular/core';
import { Vol } from '../../model/vol';


@Component({
  selector: 'app-vol-list',
  templateUrl: './vol-list.component.html',
  styleUrls: ['./vol-list.component.scss']
})
export class VolListComponent implements OnInit {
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

  ngOnInit(): void {
    // Initialisation des données si nécessaire
  }
}