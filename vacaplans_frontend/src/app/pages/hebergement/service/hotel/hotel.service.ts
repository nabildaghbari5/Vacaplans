import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HotelService {

   
  baseUrl = 'http://162.19.79.99:3009/api/external/hotel';

  constructor(private httpClient:HttpClient) { }

  getAllHotels():Observable<any[]>{
    return this.httpClient.get<[any]>(this.baseUrl); 
  }
  

  findHotelById(id_hotel: any):Observable<any> {
  const url =`${this.baseUrl}/${id_hotel}`
  return this.httpClient.get<any>(url);
 }

 
}