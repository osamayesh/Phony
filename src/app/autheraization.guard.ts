import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import jwtDecode from 'jwt-decode';
import { Observable } from 'rxjs';
import { Role } from './service/role.service';
import { AuthService } from './service/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AutheraizationGuard implements CanActivate {
  
  constructor(
    private route: Router,
    private authService:AuthService, 
     ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const expectedRole = route.data['expectedRole'];
    if (this.authService['isAuthenticated']()) {
      let userRole = this.authService['getRole']();
     
     let expectedRoleCheck:Boolean=false
      for (let i = 0; i < expectedRole.length; i++) {
         if (userRole== expectedRole[i])
         {
            expectedRoleCheck=true;
         }
          
      }
        if (expectedRoleCheck) 
        {
          return true;
        } 
        else 
        {
          this.route.navigate(['auth/login']);
          console.warn('You do not have access to this page');
          return false;
        }
    }
     else {
      this.route.navigate(['auth/login']);
      console.warn('Please login');
      return false;
    }
  }
  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return true;
  }


  
}
