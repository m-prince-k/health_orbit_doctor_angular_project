import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { inject } from '@angular/core';
import { ToasterService } from './app/shared/services/toaster.service';


const toasterService = inject(ToasterService)
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => toasterService.showToaster({
    title:'Error',
    message:err,
  },'error-light'));
