import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, finalize, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { CommonService } from '../services/common.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

export const sharedInterceptor: HttpInterceptorFn = (req, next) => {
  const loaderService = inject(CommonService);
  const hideLoaderUrl = [
    'get-language', 'generate-transcript', 'optimize-transcript', 'generate-codes',
    'fetch-patient-session', 'get-prompt-data', 'fetch-patient', 'process-highlight',
    'threads', 'continue-chat', 'discharge-summary',
    'referral-summary', 'upload_and_query', 'doctor-query','medical-history','generate-summary','getFileDataUsingTaskId','process-audio' , 'status', 'upload-file-direct','save/optimize-transcript','check-transcription-restriction','stop'];

  const shouldHideLoader = hideLoaderUrl.some(url => req.url.includes(url));
  const requestId = `req-${Math.floor(Math.random() * 10)}-${Date.now()}`;

  if (!shouldHideLoader) {
    loaderService.showLoader(requestId);
  }

  return next(req).pipe(
    finalize(() => {
      if (!shouldHideLoader) {
        loaderService.hideLoader(requestId);
      }
    })
  );

};



export const AuthTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const authToken = inject(AuthService).getAuthToken;
  if (authToken) {
    let cloneReq;
    let notAllowedUrl = ["https://translation.googleapis.com/language/translate/v2","https://aitsc.healthorbit.ai/api/healthorbit/v1/process-audio" , "https://stage_aitsc.healthorbit.ai/api/healthorbit/v1/process-audio","https://ho_regional.healthorbit.ai/api/healthorbit/v1/process-audio","https://prod-ai.healthorbit.ai/api/healthorbit/v1/process-audio"]
    if (!notAllowedUrl.some(url => req.url.includes(url))) {
      cloneReq = req.clone({
        headers: req.headers.append('Authorization', `Bearer ${authToken}`).append('X-Source-Type','web')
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
  const dialogeService = inject(MatDialog);

  return next(req).pipe(
    catchError((error: any) => {
      if (error.status === 401) {
        authService.logoutUser();
        authService.clearLocalStorage();
        router.navigate(['/login']);
        dialogeService.closeAll();
      }
      // Instead of just throwing the error, return it using throwError
      return throwError(() => error);
    })
  );
};