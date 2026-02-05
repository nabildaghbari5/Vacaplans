import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { SharedModule } from './shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS, HttpClient, HttpClientModule } from '@angular/common/http';
import { LoginComponent } from './account/components/login/login.component';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpInterceptorService } from './core/interceptor/http-interceptor.service';
import { API_CONFIG, ApiConfig } from './shared/service/BaseService/apiConfig';
import { CoreModule } from './core/core.module';

export function createTranslateLoader(http:HttpClient):any{
   return new TranslateHttpLoader(http , 'assets/i18n/', '.json');
}

const apiConfig: ApiConfig = {
  apiUrl: 'http://localhost:8080/api'  // Ajoutez 'http://' pour le poblème de cross-origin il faux configurer juste dans le getway uniquement est n'est pas dans tous les micro-service
};

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,  
  ],
  imports: [
    TranslateModule.forRoot({
      defaultLanguage:'fr', 
      loader: {
        provide: TranslateLoader,
        useFactory:(createTranslateLoader),
        deps:[HttpClient]
      } 
    }),
    BrowserAnimationsModule,  
    BrowserModule,
    AppRoutingModule,
    CommonModule,    
    FormsModule,
    HttpClientModule, 
    ReactiveFormsModule,
    CoreModule  
  ],
  providers: [
     {  
      provide:HTTP_INTERCEPTORS,
      useClass:HttpInterceptorService,  
      multi:true    
      },
      { provide: API_CONFIG, useValue: apiConfig },
    ],
  
  bootstrap: [AppComponent]
})
export class AppModule { }
