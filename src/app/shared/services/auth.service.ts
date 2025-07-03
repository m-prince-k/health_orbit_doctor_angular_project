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
  
  /**
   * Fetches the list of available countries from the API
   * 
   * This method is used to retrieve a dynamic list of countries instead of using
   * hardcoded country data. This approach provides several benefits:
   * 
   * 1. **Maintainability**: Countries can be added/removed without code changes
   * 2. **Consistency**: All components use the same source of truth
   * 3. **Scalability**: Easy to add new countries through admin interface
   * 4. **Localization**: Supports multiple languages and timezones
   * 5. **Data Integrity**: Ensures all country codes and timezones are accurate
   * 
   * The API returns country data including:
   * - name: Country display name
   * - code: Country calling code (e.g., +1 for USA)
   * - timezone: Country timezone (e.g., America/New_York)
   * - flag: URL to country flag image
   * 
   * @returns Observable containing the country list response
   * @example
   * this.authService.fetchCountryList().subscribe({
   *   next: (response) => {
   *     if (response?.status === 200) {
   *       this.countryList = response?.data;
   *     }
   *   }
   * });
   */
  fetchCountryList(){
    return this.http.get(`${environment.url}${this.COUNTRY_LIST}`);
  }


}
