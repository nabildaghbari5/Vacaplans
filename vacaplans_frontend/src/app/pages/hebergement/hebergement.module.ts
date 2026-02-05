import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HebergementRoutingModule } from './hebergement-routing.module';
import { FilterBarComponent } from './compontens/filter-bar/filter-bar.component';
import { ListHebergementComponent } from './compontens/list-hebergement/list-hebergement.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { HotelCardComponent } from './compontens/hotel-card/hotel-card.component';
import { RecommendedDestinationsComponent } from './compontens/recommended-destinations/recommended-destinations.component';
import { DetailHotelComponent } from './compontens/detail-hotel/detail-hotel.component';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { HotelBookingComponent } from './compontens/detail-hotel/components/hotel-booking/hotel-booking.component';
import { HotelBreadcrumbComponent } from './compontens/detail-hotel/components/hotel-breadcrumb/hotel-breadcrumb.component';
import { HotelGalleryComponent } from './compontens/detail-hotel/components/hotel-gallery/hotel-gallery.component';
import { HotelHeaderComponent } from './compontens/detail-hotel/components/hotel-header/hotel-header.component';
import { HotelPresentationComponent } from './compontens/detail-hotel/components/hotel-presentation/hotel-presentation.component';
import { HotelServicesComponent } from './compontens/detail-hotel/components/hotel-services/hotel-services.component';
import { HotelZoneComponent } from './compontens/detail-hotel/components/hotel-zone/hotel-zone.component';
import { HotelRoomsComponent } from './compontens/detail-hotel/components/hotel-rooms/hotel-rooms.component';
import { HotelReviewsComponent } from './compontens/detail-hotel/components/hotel-reviews/hotel-reviews.component';
import { HotelFaqComponent } from './compontens/detail-hotel/components/hotel-faq/hotel-faq.component';
import { CheckoutComponent } from './compontens/checkout/checkout.component';
import { FormsModule } from '@angular/forms';
import { BookingSummaryComponent } from './compontens/checkout/components/booking-summary/booking-summary.component';
import { CheckoutStepsComponent } from './compontens/checkout/components/checkout-steps/checkout-steps.component';
import { HotelBrowserComponent } from './compontens/hotel-browser/hotel-browser.component';


@NgModule({
  declarations: [
    FilterBarComponent,
    ListHebergementComponent,
    HotelCardComponent,
    RecommendedDestinationsComponent,
    DetailHotelComponent,
    HotelBookingComponent,
    HotelBreadcrumbComponent,
    HotelGalleryComponent,
    HotelHeaderComponent,
    HotelPresentationComponent,
    HotelServicesComponent,
    HotelZoneComponent,
    HotelRoomsComponent,
    HotelReviewsComponent,
    HotelFaqComponent,
    CheckoutComponent,
    BookingSummaryComponent,
    CheckoutStepsComponent,
    HotelBrowserComponent
  ],
  imports: [
    CommonModule,
    HebergementRoutingModule,
    SharedModule,
    NgbNavModule,
    FormsModule

  ],
  exports: [
    ListHebergementComponent,
    HotelCardComponent,
    FilterBarComponent,
    DetailHotelComponent,
    BookingSummaryComponent,
    HotelBrowserComponent

  ]
})
export class HebergementModule { }
