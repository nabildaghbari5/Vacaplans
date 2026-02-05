import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Hero } from '../../model/hero/hero';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HeroService {
  private apiUrl = `${environment.apiUrl}/hero`;
  constructor(private httpClient: HttpClient) {}

  addPlanner(hero: Hero, image: File): Observable<Hero> {
    const formData = new FormData();
    formData.append('hero', new Blob([JSON.stringify(hero)], { type: 'application/json' }));
    formData.append('image', image);
    return this.httpClient.post<Hero>(`${this.apiUrl}/add`, formData);
  }

  getAllPlanner(): Observable<Hero[]> { 
    return this.httpClient.get<Hero[]>(this.apiUrl);
  }
}
