import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { AddEditOperatorComponent } from './add-edit-operator/add-edit-operator.component';
import { AddEnrollerComponent } from './add-enroller/add-enroller.component';
import { DataOperatorListComponent } from './data-operator-list/data-operator-list.component';
import { HomePageComponent } from './home-page/home-page.component';

const routes: Routes = [
  
  // {
  //   path:'',
  //   component:DataOperatorListComponent,
  //   data:{
  //     parent:"Data Operator",
  //   }
  // },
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
          custom_url:'/data-operator/home',
          permissions: {
            only: 'view_supervisor_dashboard',
            redirectTo: 'authentication/login'
        }
        },
      }
    ]
  },
  {
    path:'',
    data:{
      title:"Home Page",
      parent:"Data Operator",
      custom_url:'/data-operator/home'
    },
    children:[
      {
        path:'home',
        data:{
          custom_url:'/data-operator/home'
        },
        children:[
          {
            path:'add-enroller',
            canActivate: [NgxPermissionsGuard],
            component:AddEnrollerComponent,
            data:{
              title:'Add Enroller',
              parent:'Data Operator',
              custom_url: "/home/add-enroller",
              permissions: {
                only: 'add_enroller',
                redirectTo: 'authentication/login'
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
              custom_url:'/home/edit-enroller',
              permissions: {
                only: 'edit_enroller',
                redirectTo: 'authentication/login'
            }
            }
          }
        ]
      }
    ]
  },


  // Supervisor
  {
    path:'',
    children:[
      {
        path:'supervisor',
        canActivate: [NgxPermissionsGuard],
        component:AddEditOperatorComponent,
        data:{
          title:"Home Page",
          parent:"Supervisor",
          custom_url:'/data-operator/supervisor',
          permissions: {
            only: 'add_enroller_vote',
            redirectTo: 'authentication/login'
        }
        },
      }
    ]
  },
  {
    path:'',
    data:{
      title:"Home Page",
      parent:"Supervisor",
      custom_url:'/data-operator/supervisor'
    },
    children:[
      {
        path:'supervisor',
        data:{
          custom_url:'/data-operator/supervisor'
        },
        children:[
          {
            path:'add-enroller',
            canActivate: [NgxPermissionsGuard],
            component:AddEnrollerComponent,
            data:{
              title:'Add Enroller',
              parent:'Data Operator',
              custom_url: "/supervisor/add-enroller",
              permissions: {
                only: 'add_enroller',
                redirectTo: 'authentication/login'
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
              custom_url:'/supervisor/edit-enroller',
              permissions: {
                only: 'edit_enroller',
                redirectTo: 'authentication/login'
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
