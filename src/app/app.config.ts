import { ApplicationConfig, ErrorHandler, importProvidersFrom, inject, provideAppInitializer } from '@angular/core';
import { provideRouter, Router, withRouterConfig } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { AuthTokenInterceptor, ErrorInterceptor, sharedInterceptor } from './shared/interpector/shared.interceptor';
import { provideToastr } from 'ngx-toastr';
import { DateAdapter, provideNativeDateAdapter} from '@angular/material/core';
import { CustomDateAdapter } from './shared/util/customdateFormat';
import * as Sentry from "@sentry/angular";
import { RECAPTCHA_V3_SITE_KEY, RecaptchaV3Module} from 'ng-recaptcha';
import { environment } from '../environments/environment';

// export const appConfig: ApplicationConfig = {
//   providers: [provideRouter(routes, withRouterConfig({
//     onSameUrlNavigation:'reload'
//   })), provideAnimationsAsync('animations'), provideHttpClient(withInterceptors([sharedInterceptor, AuthTokenInterceptor, ErrorInterceptor])), 
//   provideToastr({
//     timeOut:2000,
    
//   }), provideNativeDateAdapter(),{
//     provide:DateAdapter, useClass:CustomDateAdapter
//   }]
// };
export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes, withRouterConfig({
    onSameUrlNavigation:'reload'
  })), provideAnimationsAsync('animations'), provideHttpClient(withInterceptors([sharedInterceptor, AuthTokenInterceptor, ErrorInterceptor])), 
  provideToastr({
    timeOut:2000,
    
  }), provideNativeDateAdapter(),{
    provide:DateAdapter, useClass:CustomDateAdapter
  },{
    provide:ErrorHandler,
    useValue:Sentry.createErrorHandler(
      {
        showDialog: false, 
      }
    ),
  }, {
    provide: Sentry.TraceService,
    deps: [Router],
  },
  importProvidersFrom(RecaptchaV3Module),
  {
    provide:RECAPTCHA_V3_SITE_KEY,
    useValue:environment.reCaptcha.siteKey
  }

]
};
