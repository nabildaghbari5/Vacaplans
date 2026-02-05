import { Appearance, StripeElementsOptions } from './../../../../../node_modules/@stripe/stripe-js/dist/stripe-js/elements-group.d';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { StripePaymentElementComponent, StripeService } from 'ngx-stripe';

@Component({
  selector: 'app-payment-method',
  templateUrl: './payment-method.component.html',
  styleUrls: ['./payment-method.component.scss']
})
export class PaymentMethodComponent  implements OnInit  {

  @Input() selectedPaymentMethod: string = '';
  @Output() selectedPaymentMethodChange = new EventEmitter<string>();
   
  private stripe!:StripeService
  clientSecret!:String;

  @ViewChild(StripePaymentElementComponent, { static: false })
  
  paymentElement!: StripePaymentElementComponent;
  appearance: Appearance = {
    theme: 'stripe',
  };

   elementsOptions: StripeElementsOptions = { 
    locale: 'fr',
    appearance: this.appearance,
  };
  

  constructor(
        private ngxStripe: StripeService ,
  ){
    this.stripe = this.ngxStripe;
     this.elementsOptions.clientSecret="pi_3S5pGSLxpZjsZcAt1W7RyDDB_secret_PhEPUHrfvxucU6LnWgPnCBaDS" 
  }

  ngOnInit(): void {
    throw new Error('Method not implemented.');  
   
  }
    isFormValid = true;
   onStripeChange(event: any) {
      // Vérifiez si le formulaire est valide
      this.isFormValid = event.complete;
    }


  methodChanged(method: string) {
    this.selectedPaymentMethodChange.emit(method);
  }


   finalizeReservation(total:number){
    console.log('finaliszeer le paiement' , total)
    if (!this.paymentElement) {
      console.error('Payment element is not initialized');
      return;
    }
    this.stripe
      .confirmPayment({  
        elements: this.paymentElement.elements,
        confirmParams: {
          payment_method_data: {
            billing_details: {
              name: "daghbari nabil",
              email: "nabil.daghbari5@gmail.com",
            }
          }
        },
        redirect: 'if_required'
      })
      .subscribe(
        result => {

          // call REST API via the CheckoutService
      
       // this.paying.set(false);
        if (result.error) {
          // Show error to your customer (e.g., insufficient funds)
          alert({ success: false, error: result.error.message });
        } else {
          // The payment has been processed!
          if (result.paymentIntent.status === 'succeeded') {
          
          }
        }  
      });
  }



}
