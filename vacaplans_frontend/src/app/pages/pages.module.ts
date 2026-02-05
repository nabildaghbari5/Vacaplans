import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PagesRoutingModule } from './pages-routing.module';
import { SharedModule } from '../shared/shared.module';
import { AdminComponent } from './admin/admin.component';
import { TranslateModule } from '@ngx-translate/core';


@NgModule({
  declarations: [
    AdminComponent,
  ],
  imports: [
    CommonModule,
    PagesRoutingModule , 
    SharedModule,
    TranslateModule,

  ]
})
export class PagesModule { }
