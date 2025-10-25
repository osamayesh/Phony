import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about', standalone: false,
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {


  ibraim:string="assets/css/bootstrap.min.css";
  constructor() { }

  ngOnInit(): void {
  }

}


