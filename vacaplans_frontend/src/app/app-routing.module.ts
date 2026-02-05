import { HomeModule } from './pages/home/home.module';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './account/components/login/login.component';
 // Activer le Lazy Loading pour charger les modules à la demande.
const routes: Routes = [

  {path:'' , loadChildren: () => import('./pages/pages.module').then(m => m.PagesModule)},
  {
    path:'login',
    component:LoginComponent  
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'top', 
      anchorScrolling: 'enabled'
    })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
