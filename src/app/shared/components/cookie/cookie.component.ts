import { Component } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-cookie',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './cookie.component.html',
  styleUrl: './cookie.component.scss'
})
export class CookieComponent {


  isManageCookies: boolean = true;

  cookiesPreferenceForm!: FormGroup;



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
    document.cookie = JSON.stringify(`${name}=${value};${expires};path=/;SameSite=Strict`);
  }


  acceptAllCookies() {
    const acceptCookie = {
      consentGiven: true,
      categoriesAccepted: this.cookiesPreferenceForm.value,
      consentTime: new Date().toISOString(),
      consentDuration: 1,
      consentMethod: 'cookie-banner'
    }
    this.setCookies('userConsent', acceptCookie, 1);
  }


  rejectNonEssentialCookies() {

  }


  saveCookies() {
    console.log(this.cookiesPreferenceForm.get('essentialCookies')?.value)
    console.log(this.cookiesPreferenceForm.value)
    const cookiesValue = {
      ...this.cookiesPreferenceForm.value,
      essentialCookies: this.cookiesPreferenceForm.get('essentialCookies')?.value
    }
    console.log(cookiesValue, "cookieValue");
  }

}
