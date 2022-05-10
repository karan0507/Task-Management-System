import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { AddEnrollerComponent } from './add-enroller/add-enroller.component';
import { DataOperatorListComponent } from './data-operator-list/data-operator-list.component';
import { HomePageComponent } from './home-page/home-page.component';

const routes: Routes = [
  
  {
    path:'',
    component:DataOperatorListComponent,
    data:{
      parent:"Data Operator",
    }
  },
  {
    path:'',
    children:[
      {
        path:'home',
        canActivate: [NgxPermissionsGuard],
        component:HomePageComponent,
        data:{
          title:"Home Page",
          parent:"Data Operator",
          permissions: {
            only: 'add_enroller_vote',
            redirectTo: 'authentication/error-1'
        }
        },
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
            canActivate: [NgxPermissionsGuard],
            component:AddEnrollerComponent,
            data:{
              title:'Add Enroller',
              parent:'Data Operator',
              custom_url: "/enroller/add-enroller",
              permissions: {
                only: 'add_enroller',
                redirectTo: 'authentication/error-1'
            }
            }
          },
          {
            path:'edit-enroller',
            canActivate: [NgxPermissionsGuard],
            component:AddEnrollerComponent,
            data:{
              title:'Edit Enroller',
              parent:'Data Operator',
              custom_url:'/enroller/edit-enroller',
              permissions: {
                only: 'edit_enroller',
                redirectTo: 'authentication/error-1'
            }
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
