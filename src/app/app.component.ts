import { Component, HostListener, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SharedModule } from './shared/shared.module';
import { CookieComponent } from './shared/components/cookie/cookie.component';
import { PendoService } from './shared/services/pendo.service';
import { LoaderComponent } from './shared/loader/loader.component';
import { ToasterComponent } from './shared/components/toaster/toaster.component';
import { ToasterServiceService } from './shared/services/toaster-service.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SharedModule, LoaderComponent, CookieComponent, ToasterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'HealtOrbit-UAE';

  pendoService = inject(PendoService);
  toasterService = inject(ToasterServiceService)
  isShowCookies = false;

  @HostListener('click', ['$event.target'])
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
    this.pendoService.initializePendo();
    this.showCookies();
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
}
