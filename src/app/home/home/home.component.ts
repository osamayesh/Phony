import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HomeService } from 'src/app/service/home.service';

@Component({
  selector: 'app-home', standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  router: any;

  constructor(public route:Router,public service:HomeService) { }
 
  ngOnInit(): void {
  }
  goToLogin()
  {
    this.router.navigate(['auth/login'])
  }
}


