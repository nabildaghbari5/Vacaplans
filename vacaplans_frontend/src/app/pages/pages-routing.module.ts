import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin/admin.component';
import { MainLayoutComponent } from '../core/layout/main-layout/main-layout.component';

const routes: Routes = [
  {
    path: 'admin',
    component: AdminComponent
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', loadChildren: () => import('./home/home.module').then(m => m.HomeModule) },
      { path: 'hebergement', loadChildren: () => import('./hebergement/hebergement.module').then(m => m.HebergementModule) },
      { path: 'vol', loadChildren: () => import('./vol/vol.module').then(m => m.VolModule) },
      { path: 'hotel_vol', loadChildren: () => import('./hotel-vol/hotel-vol.module').then(m => m.HotelVolModule) },
      { path: 'travel', loadChildren: () => import('./travel/travel.module').then(m => m.TravelModule) },
    ],
  },



];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }
