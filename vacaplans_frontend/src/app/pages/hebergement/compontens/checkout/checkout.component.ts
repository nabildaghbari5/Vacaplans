import { Component } from '@angular/core';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent {
  hotel = {
    name: 'Hôtel du Parc',
    address: '96 Rue Gabriel Peri, Montrouge, France',
    image: 'assets/images/hotel1.jpeg'
  };

  booking = {
    startDate: '1 Mai',
    endDate: '14 juin',
    details: '6 nuits, 2 chambres',
    rooms: [
      {
        type: 'Chambre 1',
        price: 163.77
      },
      {
        type: 'Chambre 2',
        price: 734.61
      }
    ],
    taxes: 780.84,
    taxesSejour: 46.92,
    total: 1725.10
  };

  paymentMethods = [
    { type: 'paypal', label: 'Pay with Paypal' },
    { type: 'card', label: 'Credit / Debit Card' }
  ];

  selectedPaymentMethod = 'card';

  onSubmit() {
    console.log('Form submitted');
  }
}