import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminRoutingModule } from './admin-routing.module';
import { AddnewemployeesComponent } from './addnewemployees/addnewemployees.component';
import { AllmessagesComponent } from './allmessages/allmessages.component';



@NgModule({
  declarations: [
    AddnewemployeesComponent,
    AllmessagesComponent,
    AddnewemployeesComponent
   



 
  ],
  imports: [
    CommonModule,
    AdminRoutingModule
   
  ]
})
export class AdminModule 
{ }
