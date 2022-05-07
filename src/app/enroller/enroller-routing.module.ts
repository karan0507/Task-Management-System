import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { AddEditEnrollerComponent } from "./add-edit-enroller/add-edit-enroller.component";
import { EnrollerListComponent } from "./enroller-list/enroller-list.component";

const routes: Routes = [
  {
    path: "",
    component: EnrollerListComponent,
    data: {
      parent: "Enrollers",
    },
  },
  {
    path: "",
    children: [
      {
        path: "add-enroller",
        component: AddEditEnrollerComponent,
        data: {
          title: "Add Enrollers",
          parent: "Enrollers",
        },
      },
      {
        path: "edit-enroller",
        component: AddEditEnrollerComponent,
        data: {
          title: "Edit Enroller",
          parent: "Enrollers",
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
