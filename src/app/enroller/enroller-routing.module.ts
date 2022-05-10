import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { NgxPermissionsGuard } from "ngx-permissions";
import { AddEnrollerComponent } from "../data-operator/add-enroller/add-enroller.component";
import { EnrollerListComponent } from "./enroller-list/enroller-list.component";

const routes: Routes = [
  {
    path: "",
    canActivate: [NgxPermissionsGuard],
    component: EnrollerListComponent,
    data: {
      parent: "Enroller List",
      permissions: {
        only: 'view_enroller',
        redirectTo: 'authentication/error-1'
    }
    },
  },
  {
    path: "",
    children: [
      {
        path: "add-enroller",
        canActivate: [NgxPermissionsGuard],
        component: AddEnrollerComponent,
        data: {
          title: "Add Enrollers",
          parent: "Enrollers",
          custom_url:'/enroller/add-enroller',
          permissions: {
            only: 'add_enroller',
            redirectTo: 'authentication/error-1'
        }
        },
      },
      {
        path: "edit-enroller",
        component: AddEnrollerComponent,
        canActivate: [NgxPermissionsGuard],
        data: {
          title: "Edit Enroller",
          parent: "Enrollers",
          custom_url:'/enroller/edit-enroller',
          permissions: {
            only: 'edit_enroller',
            redirectTo: 'authentication/error-1'
        }
        },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EnrollerRoutingModule {}
