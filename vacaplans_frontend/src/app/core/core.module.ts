import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CoreRoutingModule } from './core-routing.module';
import { TopNavComponent } from './layout/top-nav/top-nav.component';
import { MainNavComponent } from './layout/main-nav/main-nav.component';
import { FooterComponent } from './layout/footer/footer.component';
import { FooterHeadingComponent } from './layout/footer/components/footer-heading/footer-heading.component';
import { FooterBottomComponent } from './layout/footer/components/footer-bottom/footer-bottom.component';
import { FooterBottomSkeletonComponent } from './layout/footer/components/footer-bottom-skeleton/footer-bottom-skeleton.component';
import { FooterColumnsSkeletonComponent } from './layout/footer/components/footer-columns-skeleton/footer-columns-skeleton.component';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';


@NgModule({
  declarations: [
    TopNavComponent,
    MainNavComponent,
    FooterComponent,
    FooterHeadingComponent,
    FooterBottomComponent,
    FooterBottomSkeletonComponent,
    FooterColumnsSkeletonComponent,
    FooterComponent,
    TopNavComponent,
    MainNavComponent,
    MainLayoutComponent,
  ],
  imports: [
    CommonModule,
    CoreRoutingModule,
    NgbDropdownModule,
    TranslateModule,
    FormsModule,
    TranslateModule,
  ] , 
  exports:[
    FooterComponent,
    TopNavComponent,  
    MainNavComponent
  ]
})
export class CoreModule { }
