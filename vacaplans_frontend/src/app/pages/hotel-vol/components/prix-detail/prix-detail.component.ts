import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';

export interface PriceItem {
  label: string;
  amount: number;
  type: 'normal' | 'discount' | 'tax' | 'fee';
  description?: string;
}

export interface PriceDetails {
  items: PriceItem[];
  finalPrice: number;
  currency: string;
  paymentButtonText?: string;
  showPaymentButton?: boolean;
}

@Component({
  selector: 'app-prix-detail',
  templateUrl: './prix-detail.component.html',
  styleUrls: ['./prix-detail.component.scss']
})
export class PrixDetailComponent {

}
