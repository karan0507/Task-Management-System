import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { AssemblyListComponent } from "./assembly/assembly-list/assembly-list.component";
import { DistrictListComponent } from "./district/district-list/district-list.component";
import { AccEnrollerListComponent } from "./enroller/acc-enroller-list/acc-enroller-list.component";
import { HoListComponent } from "./ho/ho-list/ho-list.component";
import { LoksabhaListComponent } from "./loksabha/loksabha-list/loksabha-list.component";
import { EnrollerVotesComponent } from "./votes/enroller-votes/enroller-votes.component";
import { AddEditVouchersComponent } from "./vouchers/add-edit-vouchers/add-edit-vouchers.component";
import { VouchersComponent } from "./vouchers/vouchers.component";

const routes: Routes = [
  {
    path: "",
    children: [
      {
        path: "votes",
        component: EnrollerVotesComponent,
        data: {
          title: "Enrollers Votes",
          parent: "Accounts",
        },
      },
      {
        path: "vouchers",
        component: VouchersComponent,
        data: {
          title: "Vouchers",
          parent: "Accounts",
        },
      },
      {
        path: "vouchers",
        data:{
          title: "Vouchers",
          parent: "Accounts",
          custom_url: "/accounts/vouchers",
        },
        children: [
          {
            path: "add-vouchers",
            component: AddEditVouchersComponent,
            data: {
              title: "Add Vouchers",
              parent: "Accounts",
              custom_url: "add-vouchers",
            },
          },
          {
            path: "edit-vouchers",
            component: AddEditVouchersComponent,
            data: {
              title: "Edit Vouchers",
              parent: "Accounts",
              custom_url: "edit-vouchers",
            },
          },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AccountingRoutingModule {}
