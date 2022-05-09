import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaymentRoutingModule } from './payment-routing.module';
import { PaymentListComponent } from './payment-list/payment-list.component';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzTableModule } from 'ng-zorro-antd/table';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NgxPermissionsModule } from 'ngx-permissions';

@NgModule({
  declarations: [PaymentListComponent],
  imports: [
    CommonModule,
    PaymentRoutingModule,
    NzButtonModule,
    NzCardModule,
    NzInputModule,
    NzIconModule,
    NzToolTipModule,
    NzTagModule,
    NzDatePickerModule,
    NzRadioModule,
    NzGridModule,
    NzTabsModule,
    NzTableModule,
    FormsModule,
    ReactiveFormsModule,
    NzFormModule,
    NzSelectModule,   
    NgxPermissionsModule.forChild(),
  ]
})
export class PaymentModule { }
