import {
  EncryptionService,
  HttpClient,
  Router,
  environment
} from "./chunk-XR75TZKI.js";
import {
  inject,
  ɵɵdefineInjectable
} from "./chunk-IAZ5COUM.js";

// src/app/shared/services/auth.service.ts
var AuthService = class _AuthService {
  constructor() {
    this.LOGIN_URL = "login";
    this.LOGOUT_URL = "logout";
    this.SIGNUP_ORG_DOC = "user/sign-up";
    this.VERIFYOTP = "verify-otp";
    this.RESENDOTP = "resend-otp";
    this.FORGOT_PASSWORD = "forgot-password";
    this.RESET_PASSWORD = "reset-password";
    this.routerService = inject(Router);
    this.http = inject(HttpClient);
    this.encryptionService = inject(EncryptionService);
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
  loginUser(payload) {
    return this.http.post(`${environment.url}${this.LOGIN_URL}`, payload);
  }
  logoutUser() {
    return this.http.post(`${environment.url}${this.LOGOUT_URL}`, {});
  }
  get getAuthToken() {
    return this.encryptionService.getDecryptedData("token");
  }
  get loginRole() {
    return localStorage.getItem("role");
  }
  createOrgnDoc(payload) {
    return this.http.post(`${environment.url}${this.SIGNUP_ORG_DOC}`, payload);
  }
  validateOtp(payload) {
    return this.http.post(`${environment.url}${this.VERIFYOTP}`, payload);
  }
  resendOtp(payload) {
    return this.http.post(`${environment.url}${this.RESENDOTP}`, payload);
  }
  forgotPass(payload) {
    return this.http.post(`${environment.url}${this.FORGOT_PASSWORD}`, payload);
  }
  resetPass(payload) {
    return this.http.post(`${environment.url}${this.RESET_PASSWORD}`, payload);
  }
  static {
    this.\u0275fac = function AuthService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
  }
};

export {
  AuthService
};
//# sourceMappingURL=chunk-GAUSGWVC.js.map
