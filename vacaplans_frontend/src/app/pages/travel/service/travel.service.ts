import { HttpClient, HttpParams } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { API_CONFIG, ApiConfig } from 'src/app/shared/service/BaseService/apiConfig';
import { BaseService } from 'src/app/shared/service/BaseService/base.service';
import { SingleRoom } from '../model/singleRoom';
import { Travel } from '../model/travel';

@Injectable({
  providedIn: 'root'
})
export class TravelService extends BaseService<any>  {
  

  constructor(http: HttpClient, @Inject(API_CONFIG) config: ApiConfig) {
    super(http, config);
    this.setPath('/travel'); 
  }

   private _singleRooms = new BehaviorSubject<SingleRoom[]>([]);
  singleRooms$ = this._singleRooms.asObservable();

  updateSingleRooms(rooms: SingleRoom[]) {
    // émettre une nouvelle référence pour forcer le rafraîchissement
    this._singleRooms.next([...(rooms ?? [])]);
  }

  toggleFavorite(travelId:number){
    const url = `${this.getUrl()}/favorite/${travelId}`;
    return this.http.put<any>(url,{}) 
  }

  findFavoritesTravel():Observable<Array<Travel>>{
  const url = `${this.getUrl()}/favorites`;
   return this.http.get<Array<Travel>>(url);
  }

  
}
