import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { BrandComponent } from './brand/brand.component';
import { ContactComponent } from './contact/contact.component';
import { SpecialsComponent } from './specials/specials.component';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';


@NgModule({
  declarations: [
    HomeComponent,
    AboutComponent,
    BrandComponent,
    ContactComponent,
    NavbarComponent,
    SpecialsComponent,
    FooterComponent,
    NavbarComponent
    
  ],
  imports: [
    CommonModule,
    HomeRoutingModule
  ]
})
export class HomeModule { }
