import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeRoutingModule } from './home-routing.module';
import { HeroComponent } from './components/hero/hero.component';
import { InspirationComponent } from './components/inspiration/inspiration.component';
import { TravelInfoComponent } from './components/travel-info/travel-info.component';
import { TopDestinationsComponent } from './components/top-destinations/top-destinations.component';
import { MainComponent } from './main/main.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { ToursGridComponent } from './components/inspiration/components/tours-grid/tours-grid.component';
import { TravelModule } from '../travel/travel.module';


@NgModule({
  declarations: [
    HeroComponent,
    InspirationComponent,
    TravelInfoComponent,
    TopDestinationsComponent,
    MainComponent,
    ToursGridComponent,
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    SharedModule,
    TranslateModule, 
    NgbNavModule,
    TravelModule,
    
  ]
})
export class HomeModule { }
