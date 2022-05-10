import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { NgxPermissionsGuard } from "ngx-permissions";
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
        canActivate: [NgxPermissionsGuard],
        component: EnrollerVotesComponent,
        data: {
          title: "Enrollers Votes",
          parent: "Accounts",
          permissions: {
            only: 'view_accounts',
            redirectTo: 'authentication/error-1'
        }
        },
      },
      {
        path: "vouchers",
        component: VouchersComponent,
        canActivate: [NgxPermissionsGuard],
        data: {
          title: "Vouchers",
          parent: "Accounts",
          permissions: {
            only: 'view_accounts',
            redirectTo: 'authentication/error-1'
        }
        },
      },
      {
        path: "vouchers",
        canActivate: [NgxPermissionsGuard],
        data:{
          title: "Vouchers",
          parent: "Accounts",
          custom_url: "/accounts/vouchers",
          permissions: {
            only: 'view_accounts',
            redirectTo: 'authentication/error-1'
        }
        },
        children: [
          {
            path: "add-vouchers",
            canActivate: [NgxPermissionsGuard],
            component: AddEditVouchersComponent,
            data: {
              title: "Add Vouchers",
              parent: "Accounts",
              custom_url: "add-vouchers",
              permissions: {
                only: 'add_accounts',
                redirectTo: 'authentication/error-1'
            }
            },
          },
          {
            path: "edit-vouchers",
            component: AddEditVouchersComponent,
            canActivate: [NgxPermissionsGuard],
            data: {
              title: "Edit Vouchers",
              parent: "Accounts",
              custom_url: "edit-vouchers",
              permissions: {
                only: 'edit_accounts',
                redirectTo: 'authentication/error-1'
            }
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
