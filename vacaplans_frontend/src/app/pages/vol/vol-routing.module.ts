import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VolListComponent } from './components/vol-list/vol-list.component';
import { BookingStepsComponent } from '../../shared/components/booking-steps/booking-steps.component';
import { VolDetailComponent } from './components/vol-detail/vol-detail.component';

const routes: Routes = [
  {
    path: 'list',
    component: VolListComponent
  },
  {
    path:'detail',
    component:VolDetailComponent
  }
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VolRoutingModule { }
