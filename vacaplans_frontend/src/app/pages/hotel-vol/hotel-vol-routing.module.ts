import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HotelVolStepComponent } from './hotel-vol-step/hotel-vol-step.component';

const routes: Routes = [
  {
    path:"",
    component:HotelVolStepComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HotelVolRoutingModule { }
