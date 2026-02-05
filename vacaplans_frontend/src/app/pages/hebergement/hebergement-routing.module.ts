import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListHebergementComponent } from './compontens/list-hebergement/list-hebergement.component';
import { DetailHotelComponent } from './compontens/detail-hotel/detail-hotel.component';
import { CheckoutComponent } from './compontens/checkout/checkout.component';

const routes: Routes = [
  {
    path:"list" ,
    component:ListHebergementComponent
  },
  {
    path:'détail/:id', 
    component:DetailHotelComponent
  }, 
  {
    path:"checkout",
    component:CheckoutComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HebergementRoutingModule { }
