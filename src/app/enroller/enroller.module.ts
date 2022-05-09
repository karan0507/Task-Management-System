import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EnrollerRoutingModule } from './enroller-routing.module';
import { EnrollerListComponent } from './enroller-list/enroller-list.component';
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
import { DataOperatorModule } from '../data-operator/data-operator.module';
import { NgxPermissionsModule } from 'ngx-permissions';

@NgModule({
  declarations: [EnrollerListComponent],
  imports: [
    CommonModule,
    EnrollerRoutingModule,
    NzButtonModule,
    NzCardModule,
    NzInputModule,
    NzIconModule,
    NzTagModule,
    NzRadioModule,
    NzDatePickerModule,
    NzToolTipModule,
    NzGridModule,
    NzTabsModule,
    NzTableModule,
    FormsModule,
    NzFormModule,
    NzSelectModule,
    NzToolTipModule,
    DataOperatorModule,
    NgxPermissionsModule.forChild(),
  ]
})
export class EnrollerModule { }
