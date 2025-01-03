import {
  ConversationService
} from "./chunk-G3IF7JRF.js";
import {
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  MatSlideToggle,
  NgControlStatus,
  NgControlStatusGroup,
  SharedModule,
  ToasterService,
  ɵNgNoValidate
} from "./chunk-B2CTN77N.js";
import {
  EventEmitter,
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext
} from "./chunk-5IRMTUZH.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-CIDBZ36H.js";

// src/app/shared/services/pendo.service.ts
var _PendoService = class _PendoService {
  constructor() {
  }
  checkPendo() {
    return typeof pendo !== void 0 || typeof pendo !== null;
  }
  initializePendo() {
    if (this.checkPendo()) {
      pendo.initialize();
    }
  }
  sendMetaData(user) {
    if (this.checkPendo() && user) {
      pendo.updateOptions({
        visitor: {
          id: user.id,
          // Required: id of the logged-in user
          email: user.email,
          // Optional: email of the logged-in user
          full_name: user.full_name,
          role: user.role
          // Optional: name of the logged-in user
        },
        account: {
          id: user.organization_id || "Individual User",
          // Required: id of the account associated with the user
          name: user.created_by || "Individual User"
          // Optional: name of the account
        }
      });
    }
  }
  clearSession() {
    pendo.clearSession();
  }
};
_PendoService.\u0275fac = function PendoService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PendoService)();
};
_PendoService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PendoService, factory: _PendoService.\u0275fac, providedIn: "root" });
var PendoService = _PendoService;

// src/app/shared/components/cookie/cookie.component.ts
function CookieComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 2)(2, "h3", 3);
    \u0275\u0275text(3, "We value your privacy!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 4);
    \u0275\u0275text(5, "We use cookies to enhance your experience, improve site performance, and provide personalized content.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 4);
    \u0275\u0275text(7, `By clicking "Accept all below, you confirm that you understand and accept the terms of this GDPR compliance notice and consent to the collection and use of your personal health data in accordance with GDPR guidelines.You can also manage your preferences by clicking 'Cookie Settings'. `);
    \u0275\u0275elementStart(8, "a", 5);
    \u0275\u0275text(9, " Cookie Policy");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 6)(11, "button", 7);
    \u0275\u0275listener("click", function CookieComponent_Conditional_2_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.acceptAllCookies());
    });
    \u0275\u0275elementStart(12, "p", 8);
    \u0275\u0275text(13, "Accept all cookies");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "button", 9);
    \u0275\u0275listener("click", function CookieComponent_Conditional_2_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.rejectNonEssentialCookies());
    });
    \u0275\u0275elementStart(15, "p", 8);
    \u0275\u0275text(16, "Reject non-essential cookies");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 10);
    \u0275\u0275listener("click", function CookieComponent_Conditional_2_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.isManageCookies = true);
    });
    \u0275\u0275element(18, "img", 11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
}
function CookieComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 12)(2, "div", 13)(3, "Button", 14);
    \u0275\u0275listener("click", function CookieComponent_Conditional_3_Template_Button_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.isManageCookies = false);
    });
    \u0275\u0275element(4, "img", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "h3", 3);
    \u0275\u0275text(6, "Manage Your Cookie Preferences");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 4);
    \u0275\u0275text(8, "You can manage your cookie preferences by selecting which categories you wish to enable or disable.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "form", 16)(10, "div", 17)(11, "p", 8);
    \u0275\u0275text(12, "Essential Cookies");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "mat-slide-toggle", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 17)(15, "p", 8);
    \u0275\u0275text(16, "Performance Cookies");
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "mat-slide-toggle", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 17)(19, "p", 8);
    \u0275\u0275text(20, "Functional Cookies");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "mat-slide-toggle", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 17)(23, "p", 8);
    \u0275\u0275text(24, "Targeting/Advertising Cookies");
    \u0275\u0275elementEnd();
    \u0275\u0275element(25, "mat-slide-toggle", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "button", 22);
    \u0275\u0275listener("click", function CookieComponent_Conditional_3_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveCookies());
    });
    \u0275\u0275elementStart(27, "p", 8);
    \u0275\u0275text(28, "Confirm my choice");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275property("formGroup", ctx_r1.cookiesPreferenceForm);
    \u0275\u0275advance(4);
    \u0275\u0275property("color", "#4121B3")("disabled", true);
    \u0275\u0275advance(4);
    \u0275\u0275property("color", "#4121B3");
    \u0275\u0275advance(4);
    \u0275\u0275property("color", "#4121B3");
    \u0275\u0275advance(4);
    \u0275\u0275property("color", "#4121B3");
  }
}
var _CookieComponent = class _CookieComponent {
  constructor() {
    this.isManageCookies = false;
    this.conversationService = inject(ConversationService);
    this.toasterService = inject(ToasterService);
    this.closeCookiesModal = new EventEmitter();
  }
  ngOnInit() {
    this.initForm();
    this.cookiesPreferenceForm.get("essentialCookies")?.disable();
  }
  initForm() {
    this.cookiesPreferenceForm = new FormGroup({
      essentialCookies: new FormControl(true, []),
      performanceCookies: new FormControl(true, []),
      functionalCookies: new FormControl(true, []),
      advertisingCookies: new FormControl(true, [])
    });
  }
  setCookies(name, value, days) {
    const date = /* @__PURE__ */ new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1e3);
    let expires = "expires=" + date.toUTCString();
    document.cookie = `${name}=${JSON.stringify(value)};${expires};path=/;SameSite=Strict`;
    this.closeCookiesModal.emit(false);
  }
  acceptAllCookies() {
    const acceptCookie = {
      consentGiven: true,
      categoriesAccepted: __spreadProps(__spreadValues({}, this.cookiesPreferenceForm.value), { essentialCookies: this.cookiesPreferenceForm.get("essentialCookies")?.value }),
      consentTime: (/* @__PURE__ */ new Date()).toISOString(),
      consentDuration: 1,
      consentMethod: "cookie-banner"
    };
    const payload = { value: acceptCookie };
    this.sendCookies(payload);
  }
  sendCookies(cookie) {
    this.conversationService.saveCookies(cookie).subscribe({
      next: (response) => {
        if (response) {
          this.setCookies("cookiesConsent", __spreadProps(__spreadValues({}, cookie.value), { consentId: response?.data?.cid }), 1);
        }
      },
      error: (error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error?.error?.message
        }, "error-light");
      }
    });
  }
  rejectNonEssentialCookies() {
    const acceptCookie = {
      consentGiven: true,
      categoriesAccepted: { essentialCookies: this.cookiesPreferenceForm.get("essentialCookies")?.value },
      consentTime: (/* @__PURE__ */ new Date()).toISOString(),
      consentDuration: 1,
      consentMethod: "cookie-banner"
    };
    const payload = { value: acceptCookie };
    this.sendCookies(payload);
  }
  saveCookies() {
    const cookiesValue = __spreadProps(__spreadValues({}, this.cookiesPreferenceForm.value), {
      essentialCookies: this.cookiesPreferenceForm.get("essentialCookies")?.value
    });
    const acceptCookie = {
      consentGiven: true,
      categoriesAccepted: cookiesValue,
      consentTime: (/* @__PURE__ */ new Date()).toISOString(),
      consentDuration: 1,
      consentMethod: "cookie-banner"
    };
    const payload = { value: acceptCookie };
    this.sendCookies(payload);
  }
};
_CookieComponent.\u0275fac = function CookieComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CookieComponent)();
};
_CookieComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CookieComponent, selectors: [["app-cookie"]], outputs: { closeCookiesModal: "closeCookiesModal" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 4, vars: 1, consts: [[1, "cookieModalOverlay"], [1, "cookieModalWrapper"], [1, "cookieContent"], [1, "title", "headline-medium"], [1, "description", "body"], ["href", "https://healthorbit.ai/healthorbit-cookie-policy", "target", "_blank", 1, "cookiepolicyLink", "body-medium"], [1, "buttons", "d-block", "d-sm-block", "d-md-flex", "d-lg-flex", "d-xl-flex", "justify-content-around", "align-items-center", "gap-2", "flex-wrap", "flex-sm-wrap", "flex-md-nowrap", "flex-lg-nowrap"], [1, "acceptbtn", 3, "click"], [1, "body-medium", "mb-0"], [1, "rejecttbtn", 3, "click"], [1, "cookiesSetting", 3, "click"], ["src", "assets/icons/setting-2.svg"], [1, "manageCookiePreference"], [1, "backBtnWrapper"], [1, "backbtn", 3, "click"], ["src", "../../../../assets/icons/backbtn.svg"], [1, "cookiesPreferenceForm", 3, "formGroup"], [1, "cookiesToggleOption", "d-flex", "align-items-center", "justify-content-between"], ["formControlName", "essentialCookies", "checked", "", 3, "color", "disabled"], ["formControlName", "performanceCookies", "checked", "", 3, "color"], ["formControlName", "functionalCookies", "checked", "", 3, "color"], ["formControlName", "advertisingCookies", "checked", "", 3, "color"], [1, "confirmChoiceBtn", 3, "click"]], template: function CookieComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
    \u0275\u0275template(2, CookieComponent_Conditional_2_Template, 19, 0, "ng-container")(3, CookieComponent_Conditional_3_Template, 29, 6, "ng-container");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx.isManageCookies ? 2 : 3);
  }
}, dependencies: [SharedModule, \u0275NgNoValidate, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatSlideToggle], styles: ["\n\n.cookieModalOverlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background-color: rgba(0, 0, 0, 0.5);\n  z-index: 999;\n}\n@media screen and (max-width: 576px) {\n  .cookieModalOverlay[_ngcontent-%COMP%] {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    padding: 24px;\n  }\n}\n.cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%] {\n  padding: 24px;\n  border-radius: 8px;\n  background-color: #fff;\n  position: fixed;\n  bottom: 12px;\n  right: 12px;\n  width: 650px;\n}\n@media screen and (max-width: 576px) {\n  .cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%] {\n    position: relative;\n    width: 100%;\n  }\n}\n.cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #554864;\n}\n.cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .cookiepolicyLink[_ngcontent-%COMP%] {\n  color: #592DE8;\n  margin-bottom: 12px;\n  text-decoration: none;\n  display: inline-block;\n}\n.cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .acceptbtn[_ngcontent-%COMP%], \n.cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .rejecttbtn[_ngcontent-%COMP%], \n.cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .cookiesSetting[_ngcontent-%COMP%] {\n  border: none;\n  padding: 8px 24px;\n  border-radius: 64px;\n  border: 1px solid #554864;\n  background-color: transparent;\n  transition: all 0.1s ease-in;\n  height: 42px;\n}\n@media screen and (max-width: 576px) {\n  .cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .acceptbtn[_ngcontent-%COMP%], \n   .cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .rejecttbtn[_ngcontent-%COMP%], \n   .cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .cookiesSetting[_ngcontent-%COMP%] {\n    width: 100%;\n    margin: 8px 0;\n  }\n}\n.cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .acceptbtn[_ngcontent-%COMP%]:hover, \n.cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .rejecttbtn[_ngcontent-%COMP%]:hover, \n.cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .cookiesSetting[_ngcontent-%COMP%]:hover {\n  background-color: #361B90;\n  color: #fff;\n  border: 1px solid #361B90;\n}\n.cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .cookiesSetting[_ngcontent-%COMP%]:hover {\n  background-color: transparent;\n  border: 1px solid #554864;\n}\n.cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .rejecttbtn[_ngcontent-%COMP%] {\n  margin-right: 8px;\n}\n.cookieModalOverlay[_ngcontent-%COMP%]   .cookieModalWrapper[_ngcontent-%COMP%]   .acceptbtn[_ngcontent-%COMP%] {\n  margin-right: 8px;\n}\n.cookieModalOverlay[_ngcontent-%COMP%]   .manageCookiePreference[_ngcontent-%COMP%]   .backBtnWrapper[_ngcontent-%COMP%]   .backbtn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  padding: 0;\n  margin-bottom: 12px;\n}\n.cookieModalOverlay[_ngcontent-%COMP%]   .manageCookiePreference[_ngcontent-%COMP%]   .cookiesPreferenceForm[_ngcontent-%COMP%]   .cookiesToggleOption[_ngcontent-%COMP%] {\n  margin: 12px 0;\n  border-bottom: 1px solid #AFA3BC;\n  padding-bottom: 12px;\n}\n.cookieModalOverlay[_ngcontent-%COMP%]   .manageCookiePreference[_ngcontent-%COMP%]   .cookiesPreferenceForm[_ngcontent-%COMP%]   .cookiesToggleOption[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.cookieModalOverlay[_ngcontent-%COMP%]   .manageCookiePreference[_ngcontent-%COMP%]   .confirmChoiceBtn[_ngcontent-%COMP%] {\n  background-color: #361B90;\n  color: #fff;\n  padding: 12px 24px;\n  border: none;\n  border-radius: 8px;\n}"] });
var CookieComponent = _CookieComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CookieComponent, { className: "CookieComponent", filePath: "src\\app\\shared\\components\\cookie\\cookie.component.ts", lineNumber: 16 });
})();

export {
  PendoService,
  CookieComponent
};
