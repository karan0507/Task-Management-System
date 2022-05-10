import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { PaymentListComponent } from './payment-list/payment-list.component';

const routes: Routes = [
  {
    path:'',
    canActivate: [NgxPermissionsGuard],
    component:PaymentListComponent,
    data:{
      parent:"Payment List",
      permissions: {
        only: 'view_payment',
        redirectTo: 'authentication/error-1'
    }
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentRoutingModule { }
