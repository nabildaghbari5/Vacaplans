import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { FooterBottom } from '../../model/footer/footer';
import { FooterColumn } from '../../model/footer/footerColumn';

@Injectable({
  providedIn: 'root'
})
export class FooterService {
   private apiUrl = `${environment.apiUrl}/footer`;
   constructor(private httpClient: HttpClient) {}

   createFooterBottom(foterBottem:FooterBottom):Observable<FooterBottom>{
    const url = `${this.apiUrl}/bottom`
    return this.httpClient.post<FooterBottom>(url , foterBottem);
   } 

   findFooterBottem():Observable<FooterBottom>{
    const url = `${this.apiUrl}/bottom`
    return this.httpClient.get<FooterBottom>(url);
   }

   findFooterColumns():Observable<Array<FooterColumn>>{
    const url=`${this.apiUrl}/columns`;
    return this.httpClient.get<Array<FooterColumn>>(url);
   }
}
