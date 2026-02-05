import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { TripPlanner } from '../../model/top-destinations/tripPlanner';

@Injectable({
  providedIn: 'root'
})
export class PlannerService {
  private apiUrl = `${environment.apiUrl}/tripePlanner`;
  constructor(private httpClient: HttpClient) {}

  addPlanner(planner: TripPlanner, image: File): Observable<TripPlanner> {
    const formData = new FormData();
    formData.append('tripPlanner', new Blob([JSON.stringify(planner)], { type: 'application/json' }));
    formData.append('image', image);
    return this.httpClient.post<TripPlanner>(`${this.apiUrl}/add`, formData);
  }

  getAllPlanner(): Observable<TripPlanner[]> {
    return this.httpClient.get<TripPlanner[]>(this.apiUrl);
  }
}
