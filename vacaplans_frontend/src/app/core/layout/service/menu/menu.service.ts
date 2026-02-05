import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  private apiUrl = `${environment.apiUrl}/menu`;
  constructor(private httpClient: HttpClient) {}

  createMenu(ctaText: string, ctaLink: string, logo: File): Observable<any> {
    const formData = new FormData();
    formData.append('ctaText', ctaText);
    formData.append('ctaLink', ctaLink);
    formData.append('logo', logo);
  
    return this.httpClient.post<any>(`${this.apiUrl}/add`, formData);
  }

  addNavItems(menuId: number, navItems: any[]): Observable<any> {
    return this.httpClient.post<any>(`${this.apiUrl}/${menuId}/items`, navItems);
  }
  

  
  findMenu(): Observable<any[]> {
    return this.httpClient.get<any[]>(this.apiUrl);
  }


}
