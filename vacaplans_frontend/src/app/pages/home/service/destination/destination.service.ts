import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Destination } from '../../model/top-destinations/destination';

@Injectable({
  providedIn: 'root'
})
export class DestinationService {
  private apiUrl = `${environment.apiUrl}/destination`;
  constructor(private httpClient: HttpClient) {}
  addDestination(name: string, image: File): Observable<Destination> {
    const formData = new FormData();
    formData.append('image', image);
    return this.httpClient.post<Destination>(`${this.apiUrl}/add/${name}`, formData);
  }
  getAllDestinations(): Observable<Destination[]> {
    return this.httpClient.get<Destination[]>(this.apiUrl);
  }
}