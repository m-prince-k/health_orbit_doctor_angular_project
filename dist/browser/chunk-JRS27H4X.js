import {
  AuthService
} from "./chunk-GAUSGWVC.js";
import {
  ConversationService,
  InitialsPipe,
  MatCheckbox,
  MatMenu,
  MatOption,
  MatProgressSpinner,
  MatSelect,
  SharedModule,
  TranslationService
} from "./chunk-QXCWWFIZ.js";
import "./chunk-J2BVG4PY.js";
import {
  EncryptionService,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-XR75TZKI.js";
import {
  NgClass
} from "./chunk-QGOMQCPU.js";
import {
  ElementRef,
  EventEmitter,
  Subject,
  effect,
  inject,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-IAZ5COUM.js";
import "./chunk-KBUIKKCC.js";

// src/app/doctor-conversation/dr-sidebar/dr.sidebar.component.ts
var DrSidebarComponent = class _DrSidebarComponent {
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
  }
  ngOnInit() {
  }
  logout() {
    this.authService.logoutUser().subscribe({
      next: (response) => {
        if (response) {
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          localStorage.removeItem("roleId");
          localStorage.removeItem("userData");
          this.router.navigateByUrl("/");
        }
      }
    });
    this.authService.clearAllCookies();
    this.authService.clearSessionData();
    this.authService.clearLocalStorage();
    this.router.navigate(["/login"]);
  }
  createNew() {
    const currentUrl = this.router.url;
    if (currentUrl === "/doctor/new-conversation") {
      this.router.navigateByUrl("/", { skipLocationChange: true }).then(() => {
        this.router.navigate([currentUrl]);
      });
      localStorage.removeItem("patientId");
    }
  }
  static {
    this.\u0275fac = function DrSidebarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DrSidebarComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrSidebarComponent, selectors: [["app-dr-sidebar"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 19, vars: 0, consts: [[1, "dr-sidebar"], [1, "linkes"], ["routerLink", "new-conversation", "routerLinkActive", "active-route", 3, "click"], ["src", "assets/icons/sidebar/message-add.svg", "alt", "logo"], ["routerLink", "home", "routerLinkActive", "active-route"], ["src", "assets/icons/sidebar/category.svg", "alt", "category"], ["routerLink", "settings", "routerLinkActive", "active-route"], ["src", "assets/icons/sidebar/setting.svg", "alt", "setting"], [1, "actions"], ["src", "assets/icons/sidebar/logout.svg", "alt", "logout", 3, "click"], [3, "click"]], template: function DrSidebarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "ul")(3, "li", 2);
        \u0275\u0275listener("click", function DrSidebarComponent_Template_li_click_3_listener() {
          return ctx.createNew();
        });
        \u0275\u0275element(4, "img", 3);
        \u0275\u0275elementStart(5, "p");
        \u0275\u0275text(6, "New Consultation");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "li", 4);
        \u0275\u0275element(8, "img", 5);
        \u0275\u0275elementStart(9, "p");
        \u0275\u0275text(10, "Home");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "li", 6);
        \u0275\u0275element(12, "img", 7);
        \u0275\u0275elementStart(13, "p");
        \u0275\u0275text(14, "Settings");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(15, "div", 8)(16, "img", 9);
        \u0275\u0275listener("click", function DrSidebarComponent_Template_img_click_16_listener() {
          return ctx.logout();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "p", 10);
        \u0275\u0275listener("click", function DrSidebarComponent_Template_p_click_17_listener() {
          return ctx.logout();
        });
        \u0275\u0275text(18, "Logout");
        \u0275\u0275elementEnd()()();
      }
    }, dependencies: [SharedModule, RouterLink, RouterLinkActive], styles: ["\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: space-between;\n  height: 100%;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .linkes[_ngcontent-%COMP%] {\n  margin-top: auto;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .linkes[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  margin: 0px;\n  padding: 0px;\n  list-style: none;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .linkes[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 12px 0px;\n  text-align: center;\n  cursor: pointer;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .linkes[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  padding: 12px;\n  border-radius: 4px;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .linkes[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-size: 10px;\n  font-weight: 500;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2B2532;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%] {\n  margin-top: auto;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  padding: 12px;\n  border-radius: 4px;\n  cursor: pointer;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-size: 10px;\n  font-weight: 500;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2B2532;\n  cursor: pointer;\n}\n.active-route[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  background-color: #ECE4FC;\n}\n.active-route[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #4121B3 !important;\n}\n/*# sourceMappingURL=dr.sidebar.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrSidebarComponent, { className: "DrSidebarComponent", filePath: "src\\app\\doctor-conversation\\dr-sidebar\\dr.sidebar.component.ts", lineNumber: 13 });
})();

// src/app/shared/directives/outside-click.directive.ts
var OutsideClickDirective = class _OutsideClickDirective {
  constructor(elementRef) {
    this.elementRef = elementRef;
    this.outsideClick = new EventEmitter();
  }
  onClick(targetElement) {
    console.log();
    const clickedInside = targetElement.closest(".language-model");
    if (!clickedInside && document.querySelector(".language-model").classList.contains("active") && !targetElement.closest(".translate")) {
      this.outsideClick.emit();
    }
  }
  static {
    this.\u0275fac = function OutsideClickDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OutsideClickDirective)(\u0275\u0275directiveInject(ElementRef));
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _OutsideClickDirective, selectors: [["", "appOutsideClick", ""]], hostBindings: function OutsideClickDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function OutsideClickDirective_click_HostBindingHandler($event) {
          return ctx.onClick($event.target);
        }, false, \u0275\u0275resolveDocument);
      }
    }, outputs: { outsideClick: "outsideClick" }, standalone: true });
  }
};

// src/app/doctor-conversation/dr-header/dr.header.component.ts
function DrHeaderComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "img", 23);
    \u0275\u0275listener("click", function DrHeaderComponent_Conditional_6_Template_img_click_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.ShowLanguageSideBar());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r2.languageModel ? "../../../assets/icons/tranlate_active.svg" : "../../../assets/icons/translateIcon.svg", \u0275\u0275sanitizeUrl);
  }
}
function DrHeaderComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "mat-spinner", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 25);
  }
}
function DrHeaderComponent_Conditional_28_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const language_r5 = ctx.$implicit;
    \u0275\u0275property("value", language_r5.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(language_r5.name);
  }
}
function DrHeaderComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-select", 25);
    \u0275\u0275listener("selectionChange", function DrHeaderComponent_Conditional_28_Template_mat_select_selectionChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.getSelectedLang($event));
    });
    \u0275\u0275repeaterCreate(1, DrHeaderComponent_Conditional_28_For_2_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("value", ctx_r2.selectedLanguage);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.languageLiast);
  }
}
var DrHeaderComponent = class _DrHeaderComponent {
  constructor(encryptionService, translationService) {
    this.encryptionService = encryptionService;
    this.translationService = translationService;
    this.userData = "";
    this.languageModel = false;
    this.isgettingLeng = false;
    this.languageLiast = [];
    this.selectedLanguage = "en";
    this.languageFor = [
      { checked: false, name: "Original transcript" },
      { checked: false, name: "Optimised transcript" },
      { checked: false, name: "Summary" }
    ];
    this.headerTitle = "";
    this.conversationService = inject(ConversationService);
    this.router = inject(Router);
    this.destroy$ = new Subject();
    effect(() => {
      this.isTranslate = this.conversationService.isTranslate();
      this.selectedLanguage = this.conversationService.selectedLangugae();
    });
  }
  ngOnInit() {
    this.userData = this.encryptionService.getDecryptedData("userData");
    this.conversationService.selectedLangugae.set(this.selectedLanguage);
    this.getTitle();
  }
  getSelectedLang(event) {
    if (event.value) {
      this.conversationService.selectedLangugae.update((prevValue) => prevValue = event.value);
      this.languageModel = false;
    }
  }
  updateData(completed, index) {
  }
  ShowLanguageSideBar() {
    this.languageModel = !this.languageModel;
    if (this.languageModel && this.languageLiast?.length <= 0) {
      this.isgettingLeng = true;
      this.translationService.getSupportedLangugae().pipe(takeUntil(this.destroy$)).subscribe({
        next: (response) => {
          if (response) {
            this.languageLiast = response?.data;
            this.isgettingLeng = false;
          }
        }
      });
    }
  }
  getTitle() {
    const urlS = this.router.url.split("/");
    const lastSegment = urlS[urlS.length - 1];
    const routeTitles = {
      "home": "Home",
      "new-conversation": "New Conversation"
    };
    this.headerTitle = routeTitles[lastSegment];
  }
  hanldeOutsideClick(event) {
    console.log(event);
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  static {
    this.\u0275fac = function DrHeaderComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DrHeaderComponent)(\u0275\u0275directiveInject(EncryptionService), \u0275\u0275directiveInject(TranslationService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrHeaderComponent, selectors: [["app-dr-header"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 38, vars: 11, consts: [["menu", "matMenu"], [1, "dr-header"], [1, "logo", "d-flex", "align-items-center"], ["src", "../../../assets/icons/logo.svg", "alt", "logo"], [1, "body-medium", "mb-0"], [1, "info"], [1, "translate"], [1, "profile"], [1, "body-medium"], [1, "name"], [1, "menu"], ["appOutsideClick", "", 1, "language-model", 3, "outsideClick", "ngClass"], [1, "title-1"], [1, "choose-language"], [1, "title", "body", "m-0"], [1, "select-language"], [1, "d-flex", "justify-content-center"], [3, "value"], [1, "title-1", "mt-4"], [1, "smart-transcript", "mt-2"], [1, "items"], ["color", "primary", 3, "checked", "disabled"], [1, "description"], ["alt", "translate", 3, "click", "src"], [3, "diameter"], [3, "selectionChange", "value"]], template: function DrHeaderComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2);
        \u0275\u0275element(2, "img", 3);
        \u0275\u0275elementStart(3, "p", 4);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 5);
        \u0275\u0275template(6, DrHeaderComponent_Conditional_6_Template, 2, 1, "div", 6);
        \u0275\u0275elementStart(7, "div", 7)(8, "span", 8);
        \u0275\u0275text(9);
        \u0275\u0275pipe(10, "initials");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 9)(12, "h2");
        \u0275\u0275text(13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "span");
        \u0275\u0275text(15);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "div", 10);
        \u0275\u0275element(17, "mat-menu", null, 0);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(19, "div", 11);
        \u0275\u0275listener("outsideClick", function DrHeaderComponent_Template_div_outsideClick_19_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.languageModel = false);
        });
        \u0275\u0275elementStart(20, "p", 12);
        \u0275\u0275text(21, "Choose your preferred language");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 13)(23, "p", 14)(24, "span");
        \u0275\u0275text(25, "Select language : ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(26, "div", 15);
        \u0275\u0275template(27, DrHeaderComponent_Conditional_27_Template, 2, 1, "div", 16)(28, DrHeaderComponent_Conditional_28_Template, 3, 1, "mat-select", 17);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "p", 18);
        \u0275\u0275text(30, "Set this as default language for:");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "div", 19)(32, "div", 20)(33, "div", 9);
        \u0275\u0275text(34, "Smart transcript");
        \u0275\u0275elementEnd();
        \u0275\u0275element(35, "mat-checkbox", 21);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(36, "p", 22);
        \u0275\u0275text(37, "HO.AI is capable of understanding multilingual conversations between doctors and patients, even when the discussion involves mixed languages or refers to someone else's medical condition.");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.headerTitle);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.conversationService.isTranslate() ? 6 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 9, ctx.userData == null ? null : ctx.userData.full_name));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.userData == null ? null : ctx.userData.full_name);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.userData == null ? null : ctx.userData.role);
        \u0275\u0275advance(4);
        \u0275\u0275property("ngClass", ctx.languageModel ? "active" : "");
        \u0275\u0275advance(8);
        \u0275\u0275conditional(ctx.isgettingLeng ? 27 : 28);
        \u0275\u0275advance(8);
        \u0275\u0275property("checked", true)("disabled", true);
      }
    }, dependencies: [SharedModule, NgClass, MatSelect, MatOption, MatMenu, MatCheckbox, MatProgressSpinner, InitialsPipe, OutsideClickDirective], styles: ["\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 16px;\n}\n.dr-header[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  margin-right: 50px;\n}\n.dr-header[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .translate[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .note[_ngcontent-%COMP%] {\n  position: relative;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .note[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%] {\n  position: absolute;\n  background-color: #DF3529;\n  font-size: 10px;\n  font-weight: 700;\n  color: #fff;\n  padding: 1px 5px 0px 5px;\n  border-radius: 50%;\n  top: -7px;\n  right: -9px;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 4px;\n  overflow: hidden;\n  object-fit: fill;\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n  color: #fff;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  letter-spacing: 0.5px;\n  font-weight: 500;\n  margin: 0px;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  letter-spacing: 0.5px;\n  font-weight: 400;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .menu[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 8px;\n  overflow: hidden;\n  text-align: center;\n  display: flex;\n  justify-content: center;\n  border-radius: 2px;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .menu[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  cursor: pointer;\n  margin: -11px 0px 0px 0px;\n}\n.language-model[_ngcontent-%COMP%] {\n  position: fixed;\n  right: -400px;\n  top: 68px;\n  width: 400px;\n  height: 100%;\n  background-color: #fff;\n  transition: all 0.3s ease-in-out;\n  padding: 20px;\n  box-shadow: 0px 25px 40px -10px rgba(0, 0, 0, 0.1607843137);\n  z-index: 999;\n}\n.language-model[_ngcontent-%COMP%]   .choose-language[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6%;\n}\n.language-model[_ngcontent-%COMP%]   .choose-language[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.language-model[_ngcontent-%COMP%]   .choose-language[_ngcontent-%COMP%]   .select-language[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.language-model[_ngcontent-%COMP%]   .choose-language[_ngcontent-%COMP%]   .select-language[_ngcontent-%COMP%]   mat-select[_ngcontent-%COMP%] {\n  color: #2B2532;\n  font-size: 1.4rem;\n  font-weight: 700;\n  line-height: 23.8px;\n  text-align: left;\n}\n.language-model[_ngcontent-%COMP%]   .language-for[_ngcontent-%COMP%] {\n  border-top: 1px solid #E3DFE7;\n  padding: 12px 0px;\n  border-bottom: 1px solid #E3DFE7;\n}\n.language-model[_ngcontent-%COMP%]   .language-for[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.language-model[_ngcontent-%COMP%]   .language-for[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #554864;\n}\n.language-model[_ngcontent-%COMP%]   .smart-transcript[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.language-model[_ngcontent-%COMP%]   .smart-transcript[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #554864;\n}\n.language-model[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #827198;\n}\n.language-model.active[_ngcontent-%COMP%] {\n  right: 0;\n}\n.title-1[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #A5666C;\n}\n/*# sourceMappingURL=dr.header.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrHeaderComponent, { className: "DrHeaderComponent", filePath: "src\\app\\doctor-conversation\\dr-header\\dr.header.component.ts", lineNumber: 19 });
})();

// src/app/doctor-conversation/doctor.conversation.component.ts
var DoctorConversationComponent = class _DoctorConversationComponent {
  static {
    this.\u0275fac = function DoctorConversationComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DoctorConversationComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorConversationComponent, selectors: [["app-doctor-conversation"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 7, vars: 0, consts: [[1, "doctorWrapper", "h-100"], [1, "mainLayoutWrapper"], [1, "sideBar"], [1, "routerWrapper"]], template: function DoctorConversationComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "app-dr-header");
        \u0275\u0275elementStart(2, "main", 1)(3, "div", 2);
        \u0275\u0275element(4, "app-dr-sidebar");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 3);
        \u0275\u0275element(6, "router-outlet");
        \u0275\u0275elementEnd()()();
      }
    }, dependencies: [SharedModule, RouterOutlet, DrHeaderComponent, DrSidebarComponent], styles: ["\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.doctorWrapper[_ngcontent-%COMP%]   .mainLayoutWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  height: calc(100% - 80px);\n}\n.doctorWrapper[_ngcontent-%COMP%]   .mainLayoutWrapper[_ngcontent-%COMP%]   .routerWrapper[_ngcontent-%COMP%] {\n  flex: 1 1 100%;\n}\n/*# sourceMappingURL=doctor.conversation.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorConversationComponent, { className: "DoctorConversationComponent", filePath: "src\\app\\doctor-conversation\\doctor.conversation.component.ts", lineNumber: 14 });
})();
export {
  DoctorConversationComponent
};
//# sourceMappingURL=chunk-JRS27H4X.js.map
