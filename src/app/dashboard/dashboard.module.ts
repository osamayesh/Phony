import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { AdminComponent } from './admin/admin.component';
import { EmployeeComponent } from './employee/employee.component';
import { UserComponent } from './user/user.component';
import { DeliveryComponent } from './delivery/delivery.component';
import { NewproductComponent } from './admin/newproduct/newproduct.component';
import { OrderhistoryComponent } from './user/orderhistory/orderhistory.component';
import { SendmessagesComponent } from './user/sendmessages/sendmessages.component';
import { SendreviewComponent } from './user/sendreview/sendreview.component';
import { HeaderComponent } from './header/header.component';


@NgModule({
  declarations: [
    AdminComponent,
    UserComponent,
    DeliveryComponent,
    NewproductComponent,
    OrderhistoryComponent,
    SendmessagesComponent,
    SendreviewComponent,
    HeaderComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule
  ]
})
export class DashboardModule { }
