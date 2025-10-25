import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin/admin.component';
import { DeliveryComponent } from './delivery/delivery.component';
import { EmployeeComponent } from './employee/employee.component';
import { UserComponent } from './user/user.component';

const routes: Routes = [
  {
    path: 'admin',component:AdminComponent
    },
      {
      path:'emp',
      component:EmployeeComponent
    },
    {
      path:'user',
    component:UserComponent
    },
    {
      path:'dev',component:DeliveryComponent
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
