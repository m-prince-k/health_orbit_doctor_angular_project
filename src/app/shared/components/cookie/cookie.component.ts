import { Component, EventEmitter, inject, Output } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { FormControl, FormGroup } from '@angular/forms';
import { ConversationService } from '../../services/conversation.service';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { cookiesPayload } from '../../modal/newPayload.modal';

@Component({
  selector: 'app-cookie',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './cookie.component.html',
  styleUrl: './cookie.component.scss'
})
export class CookieComponent {


  isManageCookies: boolean = false;

  cookiesPreferenceForm!: FormGroup;
  conversationService = inject(ConversationService);
  toasterService = inject(ToastrService);

  @Output() closeCookiesModal: EventEmitter<boolean> = new EventEmitter<boolean>();



  ngOnInit() {
    this.initForm();
    this.cookiesPreferenceForm.get('essentialCookies')?.disable();
  }

  initForm() {
    this.cookiesPreferenceForm = new FormGroup({
      essentialCookies: new FormControl(true, []),
      performanceCookies: new FormControl(true, []),
      functionalCookies: new FormControl(true, []),
      advertisingCookies: new FormControl(true, []),
    });
  }

  setCookies(name: string, value: unknown, days: number) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000)); // Convert days to milliseconds
    let expires = "expires=" + date.toUTCString();
    document.cookie = `${name}=${JSON.stringify(value)};${expires};path=/;SameSite=Strict`;
    this.closeCookiesModal.emit(false);
  }


  acceptAllCookies() {
    const acceptCookie = {
        consentGiven: true,
        categoriesAccepted: { ...this.cookiesPreferenceForm.value, essentialCookies: this.cookiesPreferenceForm.get('essentialCookies')?.value },
        consentTime: new Date().toISOString(),
        consentDuration: 1,
        consentMethod: 'cookie-banner'
    }
    const payload = {value:acceptCookie};
    this.sendCookies(payload);
  }


  sendCookies(cookie: cookiesPayload) {
    this.conversationService.saveCookies(cookie).subscribe({
      next: (response: any) => {
        if (response) {
          console.log(response?.data?.cid, "conversationService");
          this.setCookies('cookiesConsent', { ...cookie.value, consentId: response?.data?.cid }, 1)
        }
      },
      error: (error: HttpErrorResponse) => {
        this.toasterService.error(error?.error?.message);
      }
    });
  }

  rejectNonEssentialCookies() {
    const acceptCookie = {
        consentGiven: true,
        categoriesAccepted: { essentialCookies: this.cookiesPreferenceForm.get('essentialCookies')?.value },
        consentTime: new Date().toISOString(),
        consentDuration: 1,
        consentMethod: 'cookie-banner'
    }
    console.log(acceptCookie, "acceptCookie")
    const payload = {value:acceptCookie};
    this.sendCookies(payload);
  }


  saveCookies() {
    const cookiesValue = {
      ...this.cookiesPreferenceForm.value,
      essentialCookies: this.cookiesPreferenceForm.get('essentialCookies')?.value
    }
    const acceptCookie = {

      consentGiven: true,
      categoriesAccepted: cookiesValue,
      consentTime: new Date().toISOString(),
      consentDuration: 1,
      consentMethod: 'cookie-banner'
    }
    const payload = {value:acceptCookie};
    console.log(cookiesValue, "cookieValue");
    this.sendCookies(payload);
  }

}
