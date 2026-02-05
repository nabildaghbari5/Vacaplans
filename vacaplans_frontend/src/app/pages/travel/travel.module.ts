import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TravelRoutingModule } from './travel-routing.module';
import { TravelListComponent } from './components/travel-list/travel-list.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { TravelCardComponent } from './components/travel-card/travel-card.component';
import { TravelDetailComponent } from './components/travel-detail/travel-detail.component';
import { TravelBreadcrumbComponent } from './components/travel-detail/compenents/travel-breadcrumb/travel-breadcrumb.component';
import { TravelHeaderComponent } from './components/travel-detail/compenents/travel-header/travel-header.component';
import { TravelGalleryComponent } from './components/travel-detail/compenents/travel-gallery/travel-gallery.component';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { TravelPresentationComponent } from './components/travel-detail/compenents/travel-presentation/travel-presentation.component';
import { TravelBookingComponent } from './components/travel-detail/compenents/travel-booking/travel-booking.component';
import { TravelProgramComponent } from './components/travel-detail/compenents/travel-program/travel-program.component';
import { TravelTarifsComponent } from './components/travel-detail/compenents/travel-tarifs/travel-tarifs.component';
import { FormsModule } from '@angular/forms';
import { TravelCheckoutComponent } from './components/travel-checkout/travel-checkout.component';
import { CheckoutStepsComponent } from './components/travel-checkout/components/checkout-steps/checkout-steps.component';
import { TravelSummaryComponent } from './components/travel-checkout/components/travel-summary/travel-summary.component';
import { TravelSkeletonComponent } from './components/travel-skeleton/travel-skeleton.component';
import { TravelHeaderSkeletonComponent } from './components/travel-detail/compenents/skeleton/travel-header-skeleton/travel-header-skeleton.component';
import { TravelGallerySkeletonComponent } from './components/travel-detail/compenents/skeleton/travel-gallery-skeleton/travel-gallery-skeleton.component';
import { PresentationSkeletonComponent } from './components/travel-detail/compenents/skeleton/presentation-skeleton/presentation-skeleton.component';
import { TravelProgramSkeletonComponent } from './components/travel-detail/compenents/skeleton/travel-program-skeleton/travel-program-skeleton.component';
import { TravelBookingSkeletonComponent } from './components/travel-detail/compenents/skeleton/travel-booking-skeleton/travel-booking-skeleton.component';


@NgModule({ 
  declarations: [
    TravelListComponent,
    TravelCardComponent,
    TravelDetailComponent,
    TravelBreadcrumbComponent,
    TravelHeaderComponent,
    TravelGalleryComponent,
    TravelPresentationComponent,
    TravelBookingComponent,
    TravelProgramComponent,
    TravelTarifsComponent,
    TravelCheckoutComponent,
    CheckoutStepsComponent,
    TravelSummaryComponent,
    TravelSkeletonComponent,
    TravelHeaderSkeletonComponent,
    TravelGallerySkeletonComponent,
    PresentationSkeletonComponent,
    TravelProgramSkeletonComponent,
    TravelBookingSkeletonComponent,
  ],
  imports: [
    CommonModule,
    TravelRoutingModule,
    SharedModule,  
    FormsModule,
    NgbNavModule,
  ] , 
  exports:[
    TravelCardComponent
  ]
})
export class TravelModule { }
