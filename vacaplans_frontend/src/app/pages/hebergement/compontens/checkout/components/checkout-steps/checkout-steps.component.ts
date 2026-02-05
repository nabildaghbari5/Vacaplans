import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-checkout-steps',
  templateUrl: './checkout-steps.component.html',
  styleUrls: ['./checkout-steps.component.scss']
})
export class CheckoutStepsComponent {
  selectedPaymentMethod = 'paypal';
 
  paymentMethods = [
    { type: 'paypal', label: 'Pay with Paypal' },
    { type: 'card', label: 'Credit / Debit Card' }
  ];

  
}