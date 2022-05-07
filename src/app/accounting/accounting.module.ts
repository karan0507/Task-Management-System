import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AccountingRoutingModule } from './accounting-routing.module';
import { LoksabhaListComponent } from './loksabha/loksabha-list/loksabha-list.component';
import { AddEditLoksabhaComponent } from './loksabha/add-edit-loksabha/add-edit-loksabha.component';
import { DistrictListComponent } from './district/district-list/district-list.component';
import { AddEditDistrictComponent } from './district/add-edit-district/add-edit-district.component';
import { AssemblyListComponent } from './assembly/assembly-list/assembly-list.component';
import { AddEditAssemblyComponent } from './assembly/add-edit-assembly/add-edit-assembly.component';
import { AccEnrollerListComponent } from './enroller/acc-enroller-list/acc-enroller-list.component';
import { AddEditAccEnrollerComponent } from './enroller/add-edit-acc-enroller/add-edit-acc-enroller.component';
import { HoListComponent } from './ho/ho-list/ho-list.component';
import { AddEditHoListComponent } from './ho/add-edit-ho-list/add-edit-ho-list.component';
import { EnrollerVotesComponent } from './votes/enroller-votes/enroller-votes.component';
import { VouchersComponent } from './votes/vouchers/vouchers.component';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzInputModule } from 'ng-zorro-antd/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzTabsModule } from 'ng-zorro-antd/tabs';


@NgModule({
  declarations: [LoksabhaListComponent, AddEditLoksabhaComponent, DistrictListComponent, AddEditDistrictComponent, AssemblyListComponent, AddEditAssemblyComponent, AccEnrollerListComponent, AddEditAccEnrollerComponent, HoListComponent, AddEditHoListComponent, EnrollerVotesComponent, VouchersComponent],
  imports: [
    CommonModule,
    AccountingRoutingModule,
    NzButtonModule,
    NzTableModule,
    NzInputModule,
    FormsModule,
    ReactiveFormsModule,
    NzToolTipModule,
    NzCardModule,
    NzTabsModule

  ]
})
export class AccountingModule { }
