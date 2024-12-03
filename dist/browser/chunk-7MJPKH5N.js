import{a as u}from"./chunk-ZV7UQ3PF.js";import{A as g,b as m,c as i,z as b}from"./chunk-2H3HX4TH.js";import{ha as r,l as s,va as l,vb as p,ya as d,yb as k}from"./chunk-OPMJ6RVE.js";import{a as t,b as n}from"./chunk-WWX6BADO.js";var f=class{constructor(){}checkPendo(){return typeof pendo!==void 0||typeof pendo!==null}initializePendo(){this.checkPendo()&&pendo.initialize()}sendMetaData(e){this.checkPendo()&&e&&pendo.updateOptions({visitor:{id:e.id,email:e.email,full_name:e.full_name,role:e.role},account:{id:e.organization_id||"Individual User",name:e.created_by||"Individual User"}})}clearSession(){pendo.clearSession()}static{this.ctorParameters=()=>[]}};f=s([l({providedIn:"root"})],f);var v=`<div class="cookieModalOverlay">\r
    <div class="cookieModalWrapper">\r
\r
        @if(!isManageCookies){\r
        <ng-container>\r
            <div class="cookieContent">\r
                <h3 class="title headline-medium">We value your privacy!</h3>\r
                <p class="description body">We use cookies to enhance your experience, improve site performance, and\r
                    provide personalized content.</p>\r
                <p class="description body">By clicking "Accept all below, you confirm that you understand and accept the\r
                    terms of this GDPR compliance notice and consent to the collection and use of your personal health\r
                    data in accordance with GDPR guidelines.You can also manage your preferences by clicking 'Cookie Settings'.\r
                    <a class="cookiepolicyLink body-medium" href="https://healthorbit.ai/healthorbit-cookie-policy" target="_blank"> Cookie Policy</a>\r
                </p>\r
\r
            </div>\r
            <button class="acceptbtn" (click)="acceptAllCookies()">\r
                <p class="body-medium mb-0">Accept all cookies</p>\r
            </button>\r
            <button class="rejecttbtn" (click)="rejectNonEssentialCookies()">\r
                <p class="body-medium mb-0">Reject non-essential cookies</p>\r
            </button>\r
            <button class="cookiesSetting" (click)="isManageCookies = true">\r
                <img src="assets/icons/setting-2.svg" />\r
            </button>\r
        </ng-container>\r
        }@else {\r
        <ng-container>\r
            <div class="manageCookiePreference">\r
                <div class="backBtnWrapper">\r
                    <Button class="backbtn" (click)="isManageCookies = false">\r
                        <img src="../../../../assets/icons/backbtn.svg"/>\r
                    </Button>\r
                </div>\r
                <h3 class="title headline-medium">Manage Your Cookie Preferences</h3>\r
                <p class="description body">You can manage your cookie preferences by selecting which categories you wish to enable or disable.</p>\r
\r
                <form class="cookiesPreferenceForm" [formGroup]="cookiesPreferenceForm">\r
                    <div class="cookiesToggleOption d-flex align-items-center justify-content-between">\r
                        <!-- <div>\r
                            <p class="subtitle w-75">These cookies are necessary for the website to function and cannot be switched off in our systems.</p>\r
                        </div> -->\r
                        <p class="body-medium mb-0">Essential Cookies</p>\r
                        <mat-slide-toggle [color]="'#4121B3'" formControlName="essentialCookies" checked [disabled]="true"/>\r
                    </div>\r
                    <div class="cookiesToggleOption d-flex align-items-center justify-content-between">\r
                        <!-- <div>\r
                            <p class="subtitle w-75">These cookies are necessary for the website to function and cannot be switched off in our systems.</p>\r
                        </div> -->\r
                        <p class="body-medium mb-0">Performance Cookies</p>\r
                        <mat-slide-toggle [color]="'#4121B3'" formControlName="performanceCookies" checked/>\r
                    </div>\r
                    <div class="cookiesToggleOption d-flex align-items-center justify-content-between">\r
                        <!-- <div>\r
                            <p class="subtitle w-75">These cookies are necessary for the website to function and cannot be switched off in our systems.</p>\r
                        </div> -->\r
                        <p class="body-medium mb-0">Functional Cookies</p>\r
                        <mat-slide-toggle [color]="'#4121B3'" formControlName="functionalCookies" checked/>\r
                    </div>\r
                    <div class="cookiesToggleOption d-flex align-items-center justify-content-between">\r
                        <!-- <div>\r
                            <p class="subtitle w-75">These cookies are necessary for the website to function and cannot be switched off in our systems.</p>\r
                        </div> -->\r
                        <p class="body-medium mb-0">Targeting/Advertising Cookies</p>\r
                        <mat-slide-toggle [color]="'#4121B3'" formControlName="advertisingCookies" checked/>\r
                    </div>\r
                </form>\r
                <button class="confirmChoiceBtn" (click)="saveCookies()">\r
                    <p class="body-medium mb-0">Confirm my choice</p>\r
                </button>\r
            </div>\r
        </ng-container>\r
        }\r
    </div>\r
</div>`;var h=`.cookieModalOverlay{position:fixed;inset:0;background-color:#00000080;z-index:999}.cookieModalOverlay .cookieModalWrapper{padding:24px;border-radius:8px;background-color:#fff;position:fixed;bottom:12px;right:12px;width:650px}.cookieModalOverlay .cookieModalWrapper .title,.cookieModalOverlay .cookieModalWrapper .description{margin-bottom:12px}.cookieModalOverlay .cookieModalWrapper .title{color:#554864}.cookieModalOverlay .cookieModalWrapper .cookiepolicyLink{color:#592de8;margin-bottom:12px;text-decoration:none;display:inline-block}.cookieModalOverlay .cookieModalWrapper .acceptbtn,.cookieModalOverlay .cookieModalWrapper .rejecttbtn,.cookieModalOverlay .cookieModalWrapper .cookiesSetting{border:none;padding:8px 24px;border-radius:64px;border:1px solid #554864;background-color:transparent;transition:all .1s ease-in;height:42px}.cookieModalOverlay .cookieModalWrapper .acceptbtn:hover,.cookieModalOverlay .cookieModalWrapper .rejecttbtn:hover,.cookieModalOverlay .cookieModalWrapper .cookiesSetting:hover{background-color:#361b90;color:#fff;border:1px solid #361B90}.cookieModalOverlay .cookieModalWrapper .cookiesSetting:hover{background-color:transparent;border:1px solid #554864}.cookieModalOverlay .cookieModalWrapper .rejecttbtn,.cookieModalOverlay .cookieModalWrapper .acceptbtn{margin-right:8px}.cookieModalOverlay .manageCookiePreference .backBtnWrapper .backbtn{background:transparent;border:none;padding:0;margin-bottom:12px}.cookieModalOverlay .manageCookiePreference .cookiesPreferenceForm .cookiesToggleOption{margin:12px 0;border-bottom:1px solid #AFA3BC;padding-bottom:12px}.cookieModalOverlay .manageCookiePreference .cookiesPreferenceForm .cookiesToggleOption:last-child{border-bottom:none}.cookieModalOverlay .manageCookiePreference .confirmChoiceBtn{background-color:#361b90;color:#fff;padding:12px 24px;border:none;border-radius:8px}
`;var C=class{constructor(){this.isManageCookies=!1,this.conversationService=r(u),this.toasterService=r(g),this.closeCookiesModal=new d}ngOnInit(){this.initForm(),this.cookiesPreferenceForm.get("essentialCookies")?.disable()}initForm(){this.cookiesPreferenceForm=new m({essentialCookies:new i(!0,[]),performanceCookies:new i(!0,[]),functionalCookies:new i(!0,[]),advertisingCookies:new i(!0,[])})}setCookies(e,o,c){let a=new Date;a.setTime(a.getTime()+c*24*60*60*1e3);let M="expires="+a.toUTCString();document.cookie=`${e}=${JSON.stringify(o)};${M};path=/;SameSite=Strict`,this.closeCookiesModal.emit(!1)}acceptAllCookies(){let o={value:{consentGiven:!0,categoriesAccepted:n(t({},this.cookiesPreferenceForm.value),{essentialCookies:this.cookiesPreferenceForm.get("essentialCookies")?.value}),consentTime:new Date().toISOString(),consentDuration:1,consentMethod:"cookie-banner"}};this.sendCookies(o)}sendCookies(e){this.conversationService.saveCookies(e).subscribe({next:o=>{o&&this.setCookies("cookiesConsent",n(t({},e.value),{consentId:o?.data?.cid}),1)},error:o=>{this.toasterService.showToaster({title:"Error",message:o?.error?.message},"error-light")}})}rejectNonEssentialCookies(){let o={value:{consentGiven:!0,categoriesAccepted:{essentialCookies:this.cookiesPreferenceForm.get("essentialCookies")?.value},consentTime:new Date().toISOString(),consentDuration:1,consentMethod:"cookie-banner"}};this.sendCookies(o)}saveCookies(){let c={value:{consentGiven:!0,categoriesAccepted:n(t({},this.cookiesPreferenceForm.value),{essentialCookies:this.cookiesPreferenceForm.get("essentialCookies")?.value}),consentTime:new Date().toISOString(),consentDuration:1,consentMethod:"cookie-banner"}};this.sendCookies(c)}static{this.propDecorators={closeCookiesModal:[{type:k}]}}};C=s([p({selector:"app-cookie",standalone:!0,imports:[b],template:v,styles:[h]})],C);export{f as a,C as b};
