import { Component, ElementRef, HostBinding, HostListener, inject, Renderer2, TemplateRef, ViewChild } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { SharedModule } from './shared/shared.module';
import { CookieComponent } from './shared/components/cookie/cookie.component';
import { PendoService } from './shared/services/pendo.service';
import { LoaderComponent } from './shared/loader/loader.component';
import { CommonService } from './shared/services/common.service';
import { environment } from '../environments/environment';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ToasterService } from './shared/services/toaster.service';
import { ToasterComponent } from "./shared/components/toaster/toaster.component";
import {RecaptchaV3Module} from 'ng-recaptcha';
import { ChangelogService } from './changelog/service/changelog.service';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, SharedModule, LoaderComponent, CookieComponent, ToasterComponent, RecaptchaV3Module],
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'HealtOrbit-UAE';
  dialogRef!: MatDialogRef<unknown>;
  @ViewChild('modalResponsive', { static: true })
  modalResponsive!: TemplateRef<any>;
  pendoService = inject(PendoService);
  commonService = inject(CommonService);
  toasterService = inject(ToasterService);
  domRendere = inject(Renderer2);
  changelogService = inject(ChangelogService);  
  router = inject(Router);  
  isShowCookies = false;
  appVersionText = '';

  @HostBinding('attr.app-version') appVersion = environment.appVersion;

  @ViewChild('mobileAppModal') mobileAppModal!:ElementRef<any>;
  modalService = inject(MatDialog);
  closeHighlightBox(event: any) {
    const target = (event as HTMLElement);
    const highlightBox = document.querySelector('.highlightboxWrapper');
    const outputContainer = document.querySelector('.output-container')!;
    if (highlightBox && highlightBox.classList.contains('show') && !target.closest('.highlightboxWrapper') && !target.classList.contains('error-highlight') && outputContainer) {
      highlightBox.classList.remove('show');
      outputContainer.classList.replace('overflow-hidden', 'overflow-auto')
    }
  }


  ngOnInit() {
    this.pendoService.initializePendo();
    this.showCookies();
    this.fetchAppVersion();
    this.commonService.logoutOnIdle();
  }


  fetchAppVersion() {
    this.changelogService.getPublicChangelog('web').subscribe({
      next: (res) => {
        this.appVersionText = res?.data?.[0]?.version ?? '';
        this.appVersion = this.appVersionText;
      },
      error: () => {
        this.appVersionText = '';
      }
    });
  }


  showCookies() {
    const consentCookies = document.cookie;
    if (!consentCookies) {
      setTimeout(() => this.isShowCookies = true, 1000);
    }
  }

  closeCookies(event: boolean) {
    this.isShowCookies = event;
  }

  hideModal() {
    const appModal = this.mobileAppModal.nativeElement;
    this.domRendere.setStyle(appModal,'display','none');
  }
}
