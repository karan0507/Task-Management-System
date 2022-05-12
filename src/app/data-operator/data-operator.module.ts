import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DataOperatorRoutingModule } from './data-operator-routing.module';
import { DataOperatorListComponent } from './data-operator-list/data-operator-list.component';
import { AddEditOperatorComponent } from './add-edit-operator/add-edit-operator.component';
import { HomePageComponent } from './home-page/home-page.component';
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
import { AddEnrollerComponent } from './add-enroller/add-enroller.component';
import { NgxPermissionsModule } from 'ngx-permissions';
import { NgOtpInputModule } from 'ng-otp-input';
// import { SharedModule } from '../shared/shared.module';

@NgModule({
  declarations: [DataOperatorListComponent, AddEditOperatorComponent, HomePageComponent, AddEnrollerComponent],
  imports: [
    CommonModule,
    // SharedModule,
    DataOperatorRoutingModule,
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
    NgOtpInputModule,    
    NgxPermissionsModule.forChild(),
  ],
  exports:[AddEnrollerComponent]
})
export class DataOperatorModule { }
