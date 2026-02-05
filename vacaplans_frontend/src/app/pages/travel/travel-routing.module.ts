import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TravelListComponent } from './components/travel-list/travel-list.component';
import { TravelDetailComponent } from './components/travel-detail/travel-detail.component';
import { TravelCheckoutComponent } from './components/travel-checkout/travel-checkout.component';

const routes: Routes = [
  {
    path:"",
    component:TravelListComponent
  },
  {
    path:"travel-detail/:id",
    component:TravelDetailComponent
  },
  {
    path:"checkout/:id",
    component:TravelCheckoutComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TravelRoutingModule { }
