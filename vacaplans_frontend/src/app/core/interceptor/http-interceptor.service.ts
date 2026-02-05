import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class HttpInterceptorService implements HttpInterceptor {
    private readonly excludedBaseUrl = 'http://localhost:8080/api/';


  constructor() {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
      // Si la requête commence par l'URL exclue, on ne modifie pas la requête
    if (req.url.startsWith(this.excludedBaseUrl)) {
      return next.handle(req);
    }

    // Remplacer ici par un vrai token dynamique si possible
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzQ2NTI1MjU5LCJleHAiOjE3NDY2MTE2NTl9.Tovl5Tk6E81Lc_cs3KgEJ-J9IbTLIeOtCTz1MfV7IC0';

    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    return next.handle(authReq);
  }
}
