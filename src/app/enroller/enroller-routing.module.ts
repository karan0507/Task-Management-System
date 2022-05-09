import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { AddEnrollerComponent } from "../data-operator/add-enroller/add-enroller.component";
import { EnrollerListComponent } from "./enroller-list/enroller-list.component";

const routes: Routes = [
  {
    path: "",
    component: EnrollerListComponent,
    data: {
      parent: "Enroller List",
    },
  },
  {
    path: "",
    children: [
      {
        path: "add-enroller",
        component: AddEnrollerComponent,
        data: {
          title: "Add Enrollers",
          parent: "Enrollers",
          custom_url:'/enroller/add-enroller'
        },
      },
      {
        path: "edit-enroller",
        component: AddEnrollerComponent,
        data: {
          title: "Edit Enroller",
          parent: "Enrollers",
          custom_url:'/enroller/edit-enroller'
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
