
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthModule } from './auth/auth.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { AboutComponent } from './home/about/about.component';
import { BrandComponent } from './home/brand/brand.component';
import { ContactComponent } from './home/contact/contact.component';
import { HomeModule } from './home/home.module';
import { Role } from './service/role.service'
import { HomeComponent } from './home/home/home.component';
import { SpecialsComponent } from './home/specials/specials.component';
import { AdminModule } from './dashboard/admin/admin.module';
import { AutheraizationGuard } from './autheraization.guard';
import { UserModule } from './dashboard/user/user.module';

const routes: Routes = [

  {path: '' , component:HomeComponent},
  {path:'home',component:HomeComponent},
  {path:'about',component:AboutComponent},
  {path:'brand',component:BrandComponent},
  {path:'contact',component:ContactComponent},
  {path:'specials',component:SpecialsComponent}, 
            
            
       


  {path:'auth',loadChildren:()=>AuthModule},
  
  {path:'dashboard',loadChildren:()=>DashboardModule},
 
  {path:'admin',loadChildren:()=>AdminModule,
  canActivate:[AutheraizationGuard],
  data:
  {
    expectedRole:[Role.admin]
  }
},
  {path:'users',loadChildren:()=>UserModule,
  canActivate:[AutheraizationGuard],
  data:
  {
    expectedRole:[Role.admin]
  }
}


  



];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }


