import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddEnrollerComponent } from './add-enroller/add-enroller.component';
import { DataOperatorListComponent } from './data-operator-list/data-operator-list.component';
import { HomePageComponent } from './home-page/home-page.component';

const routes: Routes = [
  
  {
    path:'',
    component:DataOperatorListComponent,
    data:{
      parent:"Data Operator"
    }
  },
  {
    path:'',
    children:[
      {
        path:'home',
        data:{
          title:"Home Page",
          parent:"Data Operator"
        },
        component:HomePageComponent
      }
    ]
  },{
    path:'',
    data:{
      title:"Home Page",
      parent:"Data Operator",
      custom_url:'/data-operator/home'
    },
    children:[
      {
        path:'home',
        children:[
          {
            path:'add-enroller',
            component:AddEnrollerComponent,
            data:{
              title:'Add Enroller',
              parent:'Data Operator',
              custom_url: "/enroller/add-enroller",
            }
          },
          {
            path:'edit-enroller',
            component:AddEnrollerComponent,
            data:{
              title:'Edit Enroller',
              parent:'Data Operator',
              custom_url:'/enroller/edit-enroller'
            }
          }
        ]
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DataOperatorRoutingModule { }
