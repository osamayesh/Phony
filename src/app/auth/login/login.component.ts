import { Component, OnInit } from '@angular/core';

 
@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor() { }
 
  ngOnInit(): void {
  }
  



}













// import { Component, OnInit } from '@angular/core';
// import { FormControl, FormGroup, Validators } from '@angular/forms';
// import { ThemePalette } from '@angular/material/core';
// import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
// import { Router } from '@angular/router';
// import jwtDecode from 'jwt-decode';

// import { NgxSpinnerService } from 'ngx-spinner';
// import { ToastrService } from 'ngx-toastr';
// import { Auth } from 'src/app/models/auth/auth.module';
// import { AuthService } from 'src/app/Service/auth.service';

// @Component({
//   selector: 'app-login', standalone: false,
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.css']
// })
// export class LoginComponent implements OnInit {

//   color: ThemePalette = 'primary';
//   mode: ProgressSpinnerMode = 'indeterminate';
//   value = 50;
//   showLoader=false;
//   auth:Auth=new Auth();
//   constructor(private spinner: NgxSpinnerService,private router:Router,public authService:AuthService,private toastr: ToastrService) { }
//   LoginForm=new FormGroup({
//   NationalNumber:new FormControl(localStorage.getItem('NationalNumber'),[Validators.required,Validators.minLength(10),Validators.maxLength(10)]),
//   password:new FormControl('',[Validators.required,Validators.minLength(8)]),
//   remmberme:new FormControl('')

// })


// ngOnInit(): void {
  
//   }

//   goRegister(){
//     this.router.navigate(['Auth/register']);
//     this.spinner.show();
//     setTimeout(()=>{
//       this.spinner.hide();
//     },2000);
//    }

//   Submit(){
//     this.auth.nationalNumber=this.LoginForm.controls.NationalNumber.value
//     this.auth.userPassword=this.LoginForm.controls.password.value
//     this.authService.GetLogin(this.auth).subscribe((result:any)=>{
//       if(result)
//       {      
//          localStorage.setItem('token', result);
//          this.toastr.success('You are logged in' ,'Welcome');
//           let data:any=jwtDecode(result);
//           debugger
//          if(data.role=='Admin')
//          {
//            this.router.navigate(['Admin'])
//          }
//          else if(data.role=='Client')
//          {
//            this.router.navigate(['Client'])
//          }
//          this.lsRememberMe(this.LoginForm.controls.remmberme.value)
//          this.spinner.show();
//              setTimeout(()=>{
//                this.spinner.hide();
//              },3000);
 
//          this.authService.authRefresh.next(new Date().getTime());
//      }
//      else
//      {
//        this.toastr.error('Please try again' ,'Invalid Email or Password');
//      }
    
//     },(err)=>{
//       this.spinner.hide();
//       this.toastr.error('Please try again' ,'Invalid Email or Password');
//     });

//   }


// showMessage = false;
// toggleShowMessage() {
// this.showMessage = !this.showMessage;
// }

// lsRememberMe(remmberMe:boolean)
// {
//   if (remmberMe) {
//     localStorage.setItem("NationalNumber" , this.LoginForm.controls.NationalNumber.value);
//   } 
//   else
//   {
//     localStorage.setItem("nationalNumber" , "");
//   }
// }
// }



















