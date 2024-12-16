import { Component, HostBinding, HostListener, inject, TemplateRef, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SharedModule } from './shared/shared.module';
import { CookieComponent } from './shared/components/cookie/cookie.component';
import { PendoService } from './shared/services/pendo.service';
import { LoaderComponent } from './shared/loader/loader.component';
import { CommonService } from './shared/services/common.service';
import { environment } from '../environments/environment';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ToasterService } from './shared/services/toaster.service';
import { ToasterComponent } from "./shared/components/toaster/toaster.component";
import { SessionOutComponent } from "./shared/components/session-out/session-out.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SharedModule, LoaderComponent, CookieComponent, ToasterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'HealtOrbit-UAE';
  dialogRef!: MatDialogRef<unknown>;
  // @ViewChild('modalResponsive', { static: true }) modalResponsive!: TemplateRef<unknown>;
  @ViewChild('modalResponsive', { static: true })
  modalResponsive!: TemplateRef<any>;
  pendoService = inject(PendoService);
  commonService = inject(CommonService);
  toasterService = inject(ToasterService);
  isShowCookies = false;
  isModalVisible = false;
  screenWidth: number = window.innerWidth; // Initial screen width
  readonly modalBreakpoint = 768;

  @HostBinding('attr.app-version') appVersion = environment.appVersion;

  @HostListener('click', ['$event.target'])
  handleClick(target: any) {
    // Don't call modalService as a function
    if (target.classList.contains('someClass')) {
      this.modalService.open(this.modalResponsive, { width: '550px' });
    }
  }
  modalService = inject(MatDialog);
  closeHighlightBox(event: any) {
    const target = (event as HTMLElement);
    const highlightBox = document.querySelector('.highlightboxWrapper');
    const outputContainer = document.querySelector('.output-container')!;
    if (highlightBox && highlightBox.classList.contains('show') && !target.closest('.highlightboxWrapper') && !target.classList.contains('error-highlight')) {
      highlightBox.classList.remove('show');
      outputContainer.classList.replace('overflow-hidden', 'overflow-auto')
    }
  }


  ngOnInit() {
    // this.checkScreenSize();
    this.pendoService.initializePendo();
    this.showCookies();
    this.commonService.logoutOnIdle();
    // this.storeVersion();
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
  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
    // this.checkScreenSize();
  }
checkScreenSize() {
  if (this.screenWidth < this.modalBreakpoint) {
    if (!this.isModalVisible) {
      // this.showModal(); 
    }
  } else {
    if (this.isModalVisible) {
      this.hideModal(); 
    }
  }
}

  showModal() {
    this.dialogRef = this.modalService.open(this.modalResponsive, {
      width: '550px',
      height: '170px',
      disableClose: true,
    });
    this.isModalVisible = true;
    document.body.classList.add('cdk-overlay-dark-backdrop');
  }

  hideModal() {
    this.closeModel(false);
    this.isModalVisible = false;
    document.body.classList.remove('cdk-overlay-dark-backdrop');
  }
  closeModel(value: any) {
    if (this.dialogRef) {
      this.dialogRef.close(value);
    } else {
      console.error('Dialog reference is not defined');
    }
  }

}
