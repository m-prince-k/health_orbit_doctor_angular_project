import { Injectable, WritableSignal, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LoginPayload } from '../modal/payload.modal';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { EncryptionService } from './encryption-service';
import { Login_Response } from '../modal/newPayload.modal';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private LOGIN_URL = 'login';
  private LOGOUT_URL = 'logout';
  private SIGNUP_ORG_DOC = 'user/sign-up';
  private VERIFYOTP = 'verify-otp';
  private RESENDOTP = 'resend-otp';
  private FORGOT_PASSWORD = 'forgot-password';
  private RESET_PASSWORD = 'reset-password';
  private COUNTRY_LIST = 'countries-list';

  routerService = inject(Router);
  http = inject(HttpClient);
  encryptionService = inject(EncryptionService);

  userData =  this.encryptionService.getDecryptedData('userData');
  userData$:WritableSignal<any> = signal('');
  constructor() {
    if(this.userData){
      this.userData$.set(this.userData);
    }
   }

  clearAllCookies() {
    const cookies = document.cookie.split(";");
    for (const cookie of cookies) {
      const eqPos = cookie.indexOf("=");
      const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
      document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
    }
  }

  clearSessionData() {
    sessionStorage.clear();
  }

  clearLocalStorage() {
    localStorage.clear();
  }



  loginUser(payload: LoginPayload): Observable<Login_Response> {
    return this.http.post<Login_Response>(`${environment.url}${this.LOGIN_URL}`, payload);
  }

  logoutUser() {
    return this.http.post(`${environment.url}${this.LOGOUT_URL}`, {})
  }

  get getAuthToken(): any {
    return this.encryptionService.getDecryptedData('token')
  }

  get loginRole(): any {
    return localStorage.getItem('role');
  }

  createOrgnDoc(payload: any): Observable<any> {
    return this.http.post<any>(`${environment.url}${this.SIGNUP_ORG_DOC}`, payload);
  }

  validateOtp(payload: any): Observable<any> {
    return this.http.post(`${environment.url}${this.VERIFYOTP}`, payload);
  }

  resendOtp(payload: any): Observable<any> {
    return this.http.post(`${environment.url}${this.RESENDOTP}`, payload);
  }

  forgotPass(payload: any): Observable<any> {
    return this.http.post(`${environment.url}${this.FORGOT_PASSWORD}`, payload);
  }

  resetPass(payload: any): Observable<any> {
    return this.http.post(`${environment.url}${this.RESET_PASSWORD}`, payload);
  }

  fetchCountryList(){
    return this.http.get(`${environment.url}${this.COUNTRY_LIST}`);
  }


}
