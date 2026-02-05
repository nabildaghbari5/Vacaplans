import { Component, OnInit } from '@angular/core';
import { DestinationsService } from '../../service/destinations.service';
import { Destination } from '../../model/destination';

@Component({
  selector: 'app-recommended-destinations',
  templateUrl: './recommended-destinations.component.html',
  styleUrls: ['./recommended-destinations.component.scss']
})
export class RecommendedDestinationsComponent implements OnInit {
  destinations: Destination[] = []
  isLoading = true
  error: string | null = null

  constructor(private destinationsService: DestinationsService) {}

  ngOnInit(): void {
    this.loadRecommendedDestinations()
  }

  loadRecommendedDestinations(): void {
    this.isLoading = true
    this.destinationsService.getRecommendedDestinations().subscribe({
      next: (data) => {
        this.destinations = data
        this.isLoading = false
      },
      error: (err) => {
        console.error("Error loading destinations", err)
        this.error = "Impossible de charger les destinations recommandées"
        this.isLoading = false
      },
    })
  }

  navigateToDestination(slug: string): void {
    console.log(`Navigating to destination: ${slug}`)
    // Implémenter la navigation vers la page de destination
    // Par exemple: this.router.navigate(['/destinations', slug]);
  }
}
