import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AllemployeeComponent } from './allemployee/allemployee.component';
import { AllmessagesComponent } from './allmessages/allmessages.component';
import { AdminComponent } from './admin.component';
import { AddnewemployeesComponent } from './addnewemployees/addnewemployees.component';
import { NewproductComponent } from './newproduct/newproduct.component';

const routes: Routes = [
 
 
  {
    path:'',
    component:AdminComponent
  },
  {
    path:'admin',
    component:AdminComponent
  },
{
  path:'newemployee',
  component:AddnewemployeesComponent
},
{
  path:'message',
  component:AllmessagesComponent
},
{
  path:'product',
  component:NewproductComponent
},
{
  path:'allemployee',
  component:AllemployeeComponent
},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
