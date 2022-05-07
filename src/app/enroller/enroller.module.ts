import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EnrollerRoutingModule } from './enroller-routing.module';
import { EnrollerListComponent } from './enroller-list/enroller-list.component';
import { AddEditEnrollerComponent } from './add-edit-enroller/add-edit-enroller.component';


@NgModule({
  declarations: [EnrollerListComponent, AddEditEnrollerComponent],
  imports: [
    CommonModule,
    EnrollerRoutingModule
  ]
})
export class EnrollerModule { }
