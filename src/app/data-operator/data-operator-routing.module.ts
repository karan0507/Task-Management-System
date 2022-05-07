import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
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
          parent:"DaData Operator"
        },
        component:HomePageComponent
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DataOperatorRoutingModule { }
