
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchFormComponent } from './components/search-form/search-form.component';
import { PaginationComponent } from './components/pagination/pagination.component';
import {  NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { BookingStepsComponent } from './components/booking-steps/booking-steps.component';
import { BarreRechercheComponent } from './components/barre-recherche/barre-recherche.component';
import { PaymentMethodComponent } from './components/payment-method/payment-method.component';
import { NgxStripeModule } from 'ngx-stripe';
import { environmentStripe } from 'src/environments/environment';

 
@NgModule({
  declarations: [
  
    SearchFormComponent,
    PaginationComponent,
    BookingStepsComponent,
    BarreRechercheComponent,
    PaymentMethodComponent,    
  ],
  imports: [
    CommonModule,
    NgbDropdownModule ,
    TranslateModule,  
    FormsModule ,
    NgxStripeModule.forRoot(environmentStripe.stripePublishableKey),   
    
 ],
  exports: [
    SearchFormComponent,  
    BookingStepsComponent,
    NgbDropdownModule,
    PaginationComponent,
    BarreRechercheComponent,  
    PaymentMethodComponent,
  ]
})
export class SharedModule { }
