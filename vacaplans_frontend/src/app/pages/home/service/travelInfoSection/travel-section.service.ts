import { TravelInfo, TravelInfoSection } from './../../model/travel-info/travelInfo';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TravelSectionService {
  private apiUrl = `${environment.apiUrl}/travelInfoSection`;
  constructor(private httpClient: HttpClient) {}

  createSection( travelInfo:TravelInfoSection ):Observable<TravelInfoSection>{
    const url = `${this.apiUrl}/headerSection`
    return this.httpClient.post<TravelInfoSection>(url , travelInfo);
  }


  findSection():Observable<TravelInfoSection>{
    const url = `${this.apiUrl}/headerSection`;  
    return this.httpClient.get<TravelInfoSection>(url); 
  }

  findAllTravelInfoCard():Observable<Array<TravelInfo>>{
    const url = `${this.apiUrl}/travelInfoCard`;
    return this.httpClient.get<Array<TravelInfo>>(url);
  }
}
