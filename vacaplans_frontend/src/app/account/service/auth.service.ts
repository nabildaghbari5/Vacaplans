import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = `${environment.apiUrl}/auth`;

  constructor(private http:HttpClient) { }

  login(loginResuest:any) {
    let url = `${this.baseUrl}/authenticate`;  
    return this.http.post(url,loginResuest  ) ;
    
   } 
 
   refreshToken():Observable<any>{
     let url = `${this.baseUrl}/refresh`;   
     return this.http.post<any>(url, {}); // Use this line instead
   }
   

   

}