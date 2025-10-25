import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { BrandComponent } from './brand/brand.component';
import { ContactComponent } from './contact/contact.component';
import { HomeComponent } from './home/home.component';
import { SpecialsComponent } from './specials/specials.component';

const routes: Routes = [
  {path: 'home',component:HomeComponent},
  {path:'about',component:AboutComponent},
  {path:'brand',component:BrandComponent},
  {path:'contact',component:ContactComponent},
  {path:'specials',component:SpecialsComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
