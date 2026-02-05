import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HotelVolRoutingModule } from './hotel-vol-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { VolModule } from '../vol/vol.module';
import { HebergementModule } from '../hebergement/hebergement.module';
import { HotelVolStepComponent } from './hotel-vol-step/hotel-vol-step.component';
import { CustomizationComponent } from './components/customization/customization.component';
import { TravelCardComponent } from './components/travel-card/travel-card.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { BookingCardComponent } from './components/booking-card/booking-card.component';
import { BookingVolComponent } from './components/booking-vol/booking-vol.component';
import { PrixDetailComponent } from './components/prix-detail/prix-detail.component';


@NgModule({
  declarations: [
    HotelVolStepComponent,
    CustomizationComponent,
    TravelCardComponent,
    SearchBarComponent,
    BookingCardComponent,
    BookingVolComponent,
    PrixDetailComponent
  ],
  imports: [
    CommonModule,
    HotelVolRoutingModule,
    SharedModule,
    VolModule,
    HebergementModule
  ]
})
export class HotelVolModule { }
