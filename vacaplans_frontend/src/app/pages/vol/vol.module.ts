import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VolRoutingModule } from './vol-routing.module';
import { VolListComponent } from './components/vol-list/vol-list.component';
import { VolFilterComponent } from './components/vol-filter/vol-filter.component';
import { VolCardComponent } from './components/vol-card/vol-card.component';
import { FormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { VolDetailComponent } from './components/vol-detail/vol-detail.component';
import { SeatSelectionComponent } from './components/vol-detail/components/seat-selection/seat-selection.component';
import { OrderSummaryComponent } from './components/vol-detail/components/order-summary/order-summary.component';
import { PaymentComponent } from './components/vol-detail/components/payment/payment.component';
import { PassengerInfoComponent } from './components/vol-detail/components/passenger-info/passenger-info.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { PassengerInformationFormComponent } from './components/vol-detail/components/passenger-info/passenger-information-form/passenger-information-form.component';
import { SeatSelectionStepComponent } from './components/vol-detail/components/seat-selection/seat-selection-step/seat-selection-step.component';
import { PaymentCardComponent } from './components/vol-detail/components/payment/payment-card/payment-card.component';
import { VolStepComponent } from './components/vol-step/vol-step.component';


@NgModule({
  declarations: [
    VolListComponent,
    VolFilterComponent,
    VolCardComponent,
    VolDetailComponent,
    PassengerInfoComponent,
    SeatSelectionComponent,
    OrderSummaryComponent,
    PaymentComponent,
    PassengerInformationFormComponent,
    SeatSelectionStepComponent,
    PaymentCardComponent,
    VolStepComponent
  ],
  imports: [
    CommonModule,
    VolRoutingModule,
    FormsModule, 
    NgbModule,
    SharedModule
  ], 
  exports :[
    VolFilterComponent,
    VolCardComponent,
     PassengerInfoComponent,
    SeatSelectionComponent,
    OrderSummaryComponent,
    PaymentComponent,
    PassengerInformationFormComponent,
    SeatSelectionStepComponent,
    PaymentCardComponent,
    VolStepComponent
    

  ]
})
export class VolModule { }
