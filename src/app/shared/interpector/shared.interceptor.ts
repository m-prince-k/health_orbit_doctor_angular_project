import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { CommonService } from '../services/common.service';

export const sharedInterceptor: HttpInterceptorFn = (req, next) => {
  const loaderService = inject(CommonService);
  const hideLoaderUrl = ['get-language', 'optimize-transcript', 'generate-codes', 'consultations', 'get-consultation', 'fetch-patient-session', 'get-prompt-data'];
  if (hideLoaderUrl.some(url => req.url.includes(url))) {
    loaderService.hideLoader();
  } else {
    loaderService.showLoader();
  }
  return next(req).pipe(finalize(()=>loaderService.hideLoader()));
};


export const AuthTokenInterceptor:HttpInterceptorFn = (req,next)=>{
  const authToken = inject(AuthService).getAuthToken;
  if(authToken){
    let cloneReq;
    if(req.url !== "https://translation.googleapis.com/language/translate/v2"){
      cloneReq = req.clone({
        headers:req.headers.append('Authorization',`Bearer ${authToken}`)
      })
      return next(cloneReq);
    }
    return next(req)
  }else{
    return next(req)
  }
}
