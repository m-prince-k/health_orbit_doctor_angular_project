import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, finalize, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { CommonService } from '../services/common.service';
import { Router } from '@angular/router';

export const sharedInterceptor: HttpInterceptorFn = (req, next) => {
  const loaderService = inject(CommonService);
  const hideLoaderUrl = [
    'get-language', 'optimize-transcript', 'generate-codes', 
    'fetch-patient-session', 'get-prompt-data', 'fetch-patient', 
    'generate-transcript', 'generate-summary', 'process-highlight', 
    'threads', 'continue-chat', 'discharge-summary', 
    'referral-summary', 'upload_and_query', 'doctor-query','medical-history'
  ];

  // Determine if the loader should be hidden for this URL
  const shouldHideLoader = hideLoaderUrl.some(url => req.url.includes(url));

  if (!shouldHideLoader) {
    loaderService.showLoader(); // Show loader for relevant URLs
  }

  return next(req).pipe(
    finalize(() => {
      if (!shouldHideLoader) {
        loaderService.hideLoader(); // Hide loader after the request completes
      }
    })
  );

};



export const AuthTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const authToken = inject(AuthService).getAuthToken;
  if (authToken) {
    let cloneReq;
    if (req.url !== "https://translation.googleapis.com/language/translate/v2") {
      cloneReq = req.clone({
        headers: req.headers.append('Authorization', `Bearer ${authToken}`)
      })
      return next(cloneReq);
    }
    return next(req)
  } else {
    return next(req)
  }
}


export const ErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: any) => {
      if (error.status === 401) {
        authService.logoutUser();
        authService.clearLocalStorage();
        router.navigate(['/login']);
      }
      // Instead of just throwing the error, return it using throwError
      return throwError(() => error);
    })
  );
};



