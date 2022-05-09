import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FundFlowRoutingModule } from './fund-flow-routing.module';
import { NgxPermissionsModule } from 'ngx-permissions';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FundFlowRoutingModule,
    NgxPermissionsModule.forChild(),
  ]
})
export class FundFlowModule { }
