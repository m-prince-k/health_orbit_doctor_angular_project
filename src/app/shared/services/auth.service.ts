import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LoginPayload } from '../modal/payload.modal';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {


  private LOGIN_URL = '/api/login';
  private LOGOUT_URL = '/api/logout';

  routerService = inject(Router);
  http = inject(HttpClient);
  constructor() { }



  loginUser(payload: LoginPayload): Observable<any> {
    return this.http.post(`${environment.url}${this.LOGIN_URL}`, payload);
  }

  logoutUser(){
    return this.http.post(`${environment.url}${this.LOGOUT_URL}`,{})
  }

  get getAuthToken():any {
    return localStorage.getItem('token')
  }

  get loginRole():any{
    return localStorage.getItem('role');
  }

}
