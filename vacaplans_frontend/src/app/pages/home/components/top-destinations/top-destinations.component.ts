import { Component, OnInit } from '@angular/core';
import { Destination } from '../../model/top-destinations/destination';
import { DestinationService } from '../../service/destination/destination.service';
import { TripPlanner } from '../../model/top-destinations/tripPlanner';
import { PlannerService } from '../../service/destination/planner.service';

@Component({
  selector: 'app-top-destinations',
  templateUrl: './top-destinations.component.html',
  styleUrls: ['./top-destinations.component.scss']
})
export class TopDestinationsComponent implements OnInit {

  destinations: Destination[]=[];
  planners:TripPlanner[]=[];
  constructor( 
    private destinationService: DestinationService,
    private plannerService:PlannerService
  ) {}
  
  ngOnInit(): void {
    this.getAllDestinations();  
    this.getAllPlanner();
  }
  
  getAllDestinations(): void {
    this.destinationService.getAllDestinations().subscribe({
      next: (data) => {
        this.destinations = this.mapDestinationsWithImages(data);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des destinations', err);
      }
    });
  }
  
  private mapDestinationsWithImages(destinations: Destination[]): Destination[] {
    return destinations.map(dest => ({
      ...dest,
      imageUrl: this.decodeBase64(dest.image)
    }));
  }

  getAllPlanner(): void {
    this.plannerService.getAllPlanner().subscribe({
      next: (data: TripPlanner[]) => {
        this.planners = this.mapPlannersWithImages(data);
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des planners :', err);
      }
    });
  }

  private mapPlannersWithImages(planners: TripPlanner[]): TripPlanner[] {
    return planners.map(plan => ({
      ...plan, 
      imageUrl: this.decodeBase64(plan.image) 
    })); 
  }
  private decodeBase64(base64String: string): string {
    return `data:image/jpeg;base64,${base64String}`;
  }

}