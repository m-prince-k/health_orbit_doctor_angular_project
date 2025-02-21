import { APP_INITIALIZER, ApplicationConfig, ErrorHandler } from '@angular/core';
import { provideRouter, Router, withRouterConfig } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { AuthTokenInterceptor, ErrorInterceptor, sharedInterceptor } from './shared/interpector/shared.interceptor';
import { provideToastr } from 'ngx-toastr';
import { DateAdapter, provideNativeDateAdapter} from '@angular/material/core';
import { CustomDateAdapter } from './shared/util/customdateFormat';
import * as Sentry from "@sentry/angular";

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
  {
    provide: APP_INITIALIZER,
    useFactory: () => () => {},
    deps: [Sentry.TraceService],
    multi: true,
  },

]
};
