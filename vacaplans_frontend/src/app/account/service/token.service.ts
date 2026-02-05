import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  private accessToken: string | null = null;

  saveToken(token: string): void {
    this.accessToken = token; 
  }
  getToken(): string | null {
    return this.accessToken;  
  }
  removeToken(): void {
    this.accessToken = null; 
  }
}
