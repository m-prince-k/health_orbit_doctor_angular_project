import {
  AskAiService
} from "./chunk-DDUK6U62.js";
import {
  InitialsPipe
} from "./chunk-AH3SGFVH.js";
import {
  ConversationService
} from "./chunk-RTGDCVZP.js";
import {
  CommonService,
  TranslationService
} from "./chunk-7BCVM662.js";
import {
  MatCheckbox,
  MatMenu,
  MatOption,
  MatProgressSpinner,
  MatSelect,
  SharedModule
} from "./chunk-6KKJVXVL.js";
import {
  AuthService,
  EncryptionService
} from "./chunk-HMEL6CAM.js";
import {
  NgClass,
  Router,
  RouterLink,
  RouterLinkActive
} from "./chunk-6I2U4332.js";
import {
  Component,
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Output,
  Subject,
  effect,
  inject,
  setClassMetadata,
  takeUntil,
  ɵsetClassDebugInfo,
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
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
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
} from "./chunk-BHQEO4K2.js";

// src/app/shared/directives/outside-click.directive.ts
var _OutsideClickDirective = class _OutsideClickDirective {
  constructor(elementRef) {
    this.elementRef = elementRef;
    this.outsideClick = new EventEmitter();
  }
  onClick(targetElement) {
    const clickedInside = targetElement.closest(".language-model");
    if (!clickedInside && document.querySelector(".language-model")?.classList?.contains("active") && !targetElement.closest(".translate")) {
      this.outsideClick.emit();
    }
  }
};
_OutsideClickDirective.\u0275fac = function OutsideClickDirective_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _OutsideClickDirective)(\u0275\u0275directiveInject(ElementRef));
};
_OutsideClickDirective.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _OutsideClickDirective, selectors: [["", "appOutsideClick", ""]], hostBindings: function OutsideClickDirective_HostBindings(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275listener("click", function OutsideClickDirective_click_HostBindingHandler($event) {
      return ctx.onClick($event.target);
    }, false, \u0275\u0275resolveDocument);
  }
}, outputs: { outsideClick: "outsideClick" } });
var OutsideClickDirective = _OutsideClickDirective;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OutsideClickDirective, [{
    type: Directive,
    args: [{
      selector: "[appOutsideClick]",
      standalone: true
    }]
  }], () => [{ type: ElementRef }], { outsideClick: [{
    type: Output
  }], onClick: [{
    type: HostListener,
    args: ["document:click", ["$event.target"]]
  }] });
})();

// src/app/doctor-conversation/dr-header/dr.header.component.ts
function DrHeaderComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 10)(1, "p", 29);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", "/doctor/new-conversation");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.headerTitle);
  }
}
function DrHeaderComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 10)(1, "p", 29);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", "/doctor/" + (ctx_r1.headerTitle && ctx_r1.headerTitle.toLowerCase()));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.headerTitle);
  }
}
function DrHeaderComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "img", 30);
    \u0275\u0275listener("click", function DrHeaderComponent_Conditional_13_Template_img_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.ShowLanguageSideBar());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.languageModel ? "../../../assets/icons/tranlate_active.svg" : "../../../assets/icons/translateIcon.svg", \u0275\u0275sanitizeUrl);
  }
}
function DrHeaderComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275element(1, "mat-spinner", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 25);
  }
}
function DrHeaderComponent_Conditional_35_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 23);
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
function DrHeaderComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-select", 32);
    \u0275\u0275listener("selectionChange", function DrHeaderComponent_Conditional_35_Template_mat_select_selectionChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.getSelectedLang($event));
    });
    \u0275\u0275repeaterCreate(1, DrHeaderComponent_Conditional_35_For_2_Template, 2, 2, "mat-option", 23, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("value", ctx_r1.selectedLanguage);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.languageLiast);
  }
}
var _DrHeaderComponent = class _DrHeaderComponent {
  constructor(encryptionService, translationService) {
    this.encryptionService = encryptionService;
    this.translationService = translationService;
    this.authService = inject(AuthService);
    this.askAIService = inject(AskAiService);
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
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
};
_DrHeaderComponent.\u0275fac = function DrHeaderComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DrHeaderComponent)(\u0275\u0275directiveInject(EncryptionService), \u0275\u0275directiveInject(TranslationService));
};
_DrHeaderComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrHeaderComponent, selectors: [["app-dr-header"]], decls: 45, vars: 11, consts: [["menu", "matMenu"], [1, "dr-header"], [1, "logo", "d-flex", "align-items-center"], ["routerLink", "home"], ["xmlns", "http://www.w3.org/2000/svg", "viewBox", "0 0 1000 1000", "width", "70", "height", "70"], ["d", "M645.23,315.7c-5.7-7.88-8.13-17.9-6.27-27.79c-55.23,13.45-150.77,66.07-219.66,122.84l3.34,63.55\n               c7.59-7.33,32.34-33.17,40.44-40.42C528.05,375.7,594.58,333.73,645.23,315.7z", "fill", "#051956", 1, "st0"], ["cx", "674.43", "cy", "294.54", "r", "26.73", "fill", "#5713CC", 1, "st1"], ["d", "M730.14,301.23c-5.42-6.05-12.28-10.55-20.32-13.64c1.3,6.57,0.81,13.57-1.84,20.25\n               c6.35,1.8,11.6,4.85,15.54,9.26c31.96,35.69-32.81,145.84-144.68,246.03C466.97,663.32,350.37,715.61,318.41,679.92\n               c-16.09-17.97-7.64-54.81,18.97-99.74v-76.4c-71.09,88.02-100.95,172.38-67.53,209.7c44.36,49.54,183.37-2.59,310.47-116.43\n               S774.51,350.76,730.14,301.23z", "fill", "#051956", 1, "st0"], ["d", "M430.63,542.72h117.86v64.12c10.11-8.23,20.25-16.88,30.35-25.93c13.3-11.91,25.93-23.97,37.81-36.02V369.48\n               h-68.16v112.18H430.63V369.48h-68.16v284h68.16V542.72z", "fill", "#051956", 1, "st0"], ["d", "M580.33,614.82c-10.55,9.45-21.18,18.46-31.83,27.04v11.63h68.16v-73.33\n               C605.18,591.82,593.06,603.41,580.33,614.82z", "fill", "#5713CC", 1, "st1"], [1, "headerlink", 3, "routerLink"], [1, "info"], [1, "translate"], [1, "profile"], [1, "body-medium"], [1, "name"], [1, "menu"], ["appOutsideClick", "", 1, "language-model", 3, "outsideClick", "ngClass"], [1, "title-1"], [1, "choose-language"], [1, "title", "body", "m-0"], [1, "select-language"], [1, "d-flex", "justify-content-center"], [3, "value"], [1, "title-1", "mt-4"], [1, "smart-transcript", "mt-2"], [1, "items"], ["color", "primary", 3, "checked", "disabled"], [1, "description"], [1, "body-medium", "mb-0"], ["alt", "translate", 3, "click", "src"], [3, "diameter"], [3, "selectionChange", "value"]], template: function DrHeaderComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "a", 3);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(3, "svg", 4)(4, "g");
    \u0275\u0275element(5, "path", 5)(6, "circle", 6)(7, "path", 7)(8, "path", 8)(9, "path", 9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(10, DrHeaderComponent_Conditional_10_Template, 3, 2, "a", 10)(11, DrHeaderComponent_Conditional_11_Template, 3, 2, "a", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(12, "div", 11);
    \u0275\u0275template(13, DrHeaderComponent_Conditional_13_Template, 2, 1, "div", 12);
    \u0275\u0275elementStart(14, "div", 13)(15, "span", 14);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 15)(19, "h2");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 16);
    \u0275\u0275element(24, "mat-menu", null, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 17);
    \u0275\u0275listener("outsideClick", function DrHeaderComponent_Template_div_outsideClick_26_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.languageModel = false);
    });
    \u0275\u0275elementStart(27, "p", 18);
    \u0275\u0275text(28, "Choose your preferred language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 19)(30, "p", 20)(31, "span");
    \u0275\u0275text(32, "Select language : ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 21);
    \u0275\u0275template(34, DrHeaderComponent_Conditional_34_Template, 2, 1, "div", 22)(35, DrHeaderComponent_Conditional_35_Template, 3, 1, "mat-select", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "p", 24);
    \u0275\u0275text(37, "Set this as default language for:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 25)(39, "div", 26)(40, "div", 15);
    \u0275\u0275text(41, "Smart transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275element(42, "mat-checkbox", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "p", 28);
    \u0275\u0275text(44, "HO.AI is capable of understanding multilingual conversations between doctors and patients, even when the discussion involves mixed languages or refers to someone else's medical condition.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(10);
    \u0275\u0275conditional(ctx.headerTitle === "New Conversation" ? 10 : 11);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.conversationService.isTranslate() && ctx.authService.loginRole === "Doctor" ? 13 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 9, ctx.userData == null ? null : ctx.userData.full_name));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx.authService.userData$().full_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.userData == null ? null : ctx.userData.role);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx.languageModel ? "active" : "");
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx.isgettingLeng ? 34 : 35);
    \u0275\u0275advance(8);
    \u0275\u0275property("checked", true)("disabled", true);
  }
}, dependencies: [SharedModule, NgClass, RouterLink, MatSelect, MatOption, MatMenu, MatCheckbox, MatProgressSpinner, InitialsPipe, OutsideClickDirective], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 16px;\n}\n@media screen and (max-width: 576px) {\n  .dr-header[_ngcontent-%COMP%] {\n    padding: 0;\n  }\n}\n.dr-header[_ngcontent-%COMP%]   .headerlink[_ngcontent-%COMP%] {\n  text-decoration: none;\n  color: #000;\n}\n@media screen and (max-width: 576px) {\n  .dr-header[_ngcontent-%COMP%]   .headerlink[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.dr-header[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  margin-right: 50px;\n}\n.dr-header[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .askAiBtn[_ngcontent-%COMP%] {\n  background-color: #FAF9FB;\n  padding: 12px;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .translate[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .note[_ngcontent-%COMP%] {\n  position: relative;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .note[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%] {\n  position: absolute;\n  background-color: #DF3529;\n  font-size: 10px;\n  font-weight: 700;\n  color: #fff;\n  padding: 1px 5px 0px 5px;\n  border-radius: 50%;\n  top: -7px;\n  right: -9px;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 4px;\n  overflow: hidden;\n  object-fit: fill;\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n  color: #fff;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  letter-spacing: 0.5px;\n  font-weight: 500;\n  margin: 0px;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  letter-spacing: 0.5px;\n  font-weight: 400;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .menu[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 8px;\n  overflow: hidden;\n  text-align: center;\n  display: flex;\n  justify-content: center;\n  border-radius: 2px;\n}\n.dr-header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .menu[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  cursor: pointer;\n  margin: -11px 0px 0px 0px;\n}\n.language-model[_ngcontent-%COMP%] {\n  position: fixed;\n  right: -400px;\n  top: 68px;\n  width: 400px;\n  height: 100%;\n  background-color: #fff;\n  transition: all 0.3s ease-in-out;\n  padding: 20px;\n  box-shadow: 0px 25px 40px -10px rgba(0, 0, 0, 0.1607843137);\n  z-index: 999;\n}\n.language-model[_ngcontent-%COMP%]   .choose-language[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6%;\n}\n.language-model[_ngcontent-%COMP%]   .choose-language[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.language-model[_ngcontent-%COMP%]   .choose-language[_ngcontent-%COMP%]   .select-language[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.language-model[_ngcontent-%COMP%]   .choose-language[_ngcontent-%COMP%]   .select-language[_ngcontent-%COMP%]   mat-select[_ngcontent-%COMP%] {\n  color: #2B2532;\n  font-size: 1.4rem;\n  font-weight: 700;\n  line-height: 23.8px;\n  text-align: left;\n}\n.language-model[_ngcontent-%COMP%]   .language-for[_ngcontent-%COMP%] {\n  border-top: 1px solid #E3DFE7;\n  padding: 12px 0px;\n  border-bottom: 1px solid #E3DFE7;\n}\n.language-model[_ngcontent-%COMP%]   .language-for[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.language-model[_ngcontent-%COMP%]   .language-for[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #554864;\n}\n.language-model[_ngcontent-%COMP%]   .smart-transcript[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.language-model[_ngcontent-%COMP%]   .smart-transcript[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #554864;\n}\n.language-model[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #827198;\n}\n.language-model.active[_ngcontent-%COMP%] {\n  right: 0;\n}\n.title-1[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #A5666C;\n}'] });
var DrHeaderComponent = _DrHeaderComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DrHeaderComponent, [{
    type: Component,
    args: [{ selector: "app-dr-header", imports: [SharedModule, InitialsPipe, OutsideClickDirective], template: `<div class="dr-header">\r
    <div class="logo d-flex align-items-center">\r
        <a routerLink="home"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="70" height="70">\r
                <g>\r
                    <path class="st0" d="M645.23,315.7c-5.7-7.88-8.13-17.9-6.27-27.79c-55.23,13.45-150.77,66.07-219.66,122.84l3.34,63.55\r
               c7.59-7.33,32.34-33.17,40.44-40.42C528.05,375.7,594.58,333.73,645.23,315.7z" fill="#051956" />\r
                    <circle class="st1" cx="674.43" cy="294.54" r="26.73" fill="#5713CC" />\r
                    <path class="st0" d="M730.14,301.23c-5.42-6.05-12.28-10.55-20.32-13.64c1.3,6.57,0.81,13.57-1.84,20.25\r
               c6.35,1.8,11.6,4.85,15.54,9.26c31.96,35.69-32.81,145.84-144.68,246.03C466.97,663.32,350.37,715.61,318.41,679.92\r
               c-16.09-17.97-7.64-54.81,18.97-99.74v-76.4c-71.09,88.02-100.95,172.38-67.53,209.7c44.36,49.54,183.37-2.59,310.47-116.43\r
               S774.51,350.76,730.14,301.23z" fill="#051956" />\r
                    <path class="st0" d="M430.63,542.72h117.86v64.12c10.11-8.23,20.25-16.88,30.35-25.93c13.3-11.91,25.93-23.97,37.81-36.02V369.48\r
               h-68.16v112.18H430.63V369.48h-68.16v284h68.16V542.72z" fill="#051956" />\r
                    <path class="st1" d="M580.33,614.82c-10.55,9.45-21.18,18.46-31.83,27.04v11.63h68.16v-73.33\r
               C605.18,591.82,593.06,603.41,580.33,614.82z" fill="#5713CC" />\r
                </g>\r
            </svg>\r
        </a>\r
        @if(headerTitle === 'New Conversation' ){\r
        <a [routerLink]="'/doctor/new-conversation'" class="headerlink">\r
            <p class="body-medium mb-0">{{headerTitle}}</p>\r
        </a>\r
        }@else {\r
        <a [routerLink]="'/doctor/' + (headerTitle && headerTitle.toLowerCase())" class="headerlink">\r
            <p class="body-medium mb-0">{{headerTitle}}</p>\r
        </a>\r
        }\r
    </div>\r
    <div class="info">\r
        <!-- <button class="askAiBtn d-flex align-items-center btn" id="askAi" (click)="askAIService.toggleAskAi()">\r
            <img src="assets/icons/christmas-stars.svg" />\r
            <p class="mb-0 subtitle">Ask AI</p>\r
        </button> -->\r
        @if(conversationService.isTranslate() && authService.loginRole === 'Doctor'){\r
        <div class="translate">\r
            <img [src]="languageModel ? '../../../assets/icons/tranlate_active.svg': '../../../assets/icons/translateIcon.svg'"\r
                alt="translate" (click)="ShowLanguageSideBar()">\r
        </div>\r
        }\r
        <!-- <div class="note">\r
            <img src="assets/icons/header/notification.svg" alt="notification">\r
            <span class="badges">3</span>\r
        </div> -->\r
        <div class="profile">\r
            <span class="body-medium">{{userData?.full_name | initials}}</span>\r
        </div>\r
        <div class="name">\r
            <h2>{{authService.userData$().full_name}}</h2>\r
            <span>{{userData?.role}}</span>\r
        </div>\r
        <div class="menu">\r
            <!-- <img src="assets/icons/header/arrow-down.svg" alt="arrow-down" [matMenuTriggerFor]="menu"> -->\r
            <mat-menu #menu="matMenu">\r
                <!-- <button mat-menu-item>\r
                    <mat-icon>dialpad</mat-icon>\r
                    <span>Redial</span>\r
                </button>\r
                <button mat-menu-item disabled>\r
                    <mat-icon>voicemail</mat-icon>\r
                    <span>Check voice mail</span>\r
                </button>\r
                <button mat-menu-item>\r
                    <mat-icon>notifications_off</mat-icon>\r
                    <span>Disable alerts</span>\r
                </button> -->\r
            </mat-menu>\r
        </div>\r
    </div>\r
</div>\r
\r
<div class="language-model" [ngClass]="languageModel?'active':''" appOutsideClick\r
    (outsideClick)="languageModel = false">\r
    <p class="title-1">Choose your preferred language</p>\r
    <div class="choose-language">\r
        <p class="title body m-0"><span>Select language : </span></p>\r
        <div class="select-language">\r
            @if (isgettingLeng) {\r
            <div class="d-flex justify-content-center"><mat-spinner [diameter]="25"></mat-spinner></div>\r
            }@else {\r
            <mat-select (selectionChange)="getSelectedLang($event)" [value]="selectedLanguage">\r
                @for (language of languageLiast; track $index) {\r
                <mat-option [value]="language.code">{{language.name}}</mat-option>\r
                }\r
            </mat-select>\r
            }\r
        </div>\r
    </div>\r
    <p class="title-1 mt-4">Set this as default language for:</p>\r
    <!-- <div class="language-for">\r
        @for (item of languageFor; track item;let i = $index) {\r
        <div class="items">\r
            <div class="name">{{item.name}}</div>\r
            <mat-checkbox color="primary" [checked]="item.checked"\r
                (change)="updateData($event.checked, i)"></mat-checkbox>\r
        </div>\r
        }\r
    </div> -->\r
    <div class="smart-transcript mt-2">\r
        <div class="items">\r
            <div class="name">Smart transcript</div>\r
            <mat-checkbox color="primary" [checked]="true" [disabled]="true"></mat-checkbox>\r
        </div>\r
    </div>\r
    <p class="description">HO.AI is capable of understanding multilingual conversations between doctors and patients,\r
        even when the discussion involves mixed languages or refers to someone else's medical condition.</p>\r
</div>`, styles: ['/* src/app/doctor-conversation/dr-header/dr.header.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.dr-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 16px;\n}\n@media screen and (max-width: 576px) {\n  .dr-header {\n    padding: 0;\n  }\n}\n.dr-header .headerlink {\n  text-decoration: none;\n  color: #000;\n}\n@media screen and (max-width: 576px) {\n  .dr-header .headerlink {\n    display: none;\n  }\n}\n.dr-header .logo img {\n  margin-right: 50px;\n}\n.dr-header .name span {\n  font-size: 14px;\n  font-weight: 500;\n}\n.dr-header .info {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n}\n.dr-header .info .askAiBtn {\n  background-color: #FAF9FB;\n  padding: 12px;\n}\n.dr-header .info .translate img {\n  cursor: pointer;\n}\n.dr-header .info .note {\n  position: relative;\n}\n.dr-header .info .note .badges {\n  position: absolute;\n  background-color: #DF3529;\n  font-size: 10px;\n  font-weight: 700;\n  color: #fff;\n  padding: 1px 5px 0px 5px;\n  border-radius: 50%;\n  top: -7px;\n  right: -9px;\n}\n.dr-header .info .profile span {\n  width: 44px;\n  height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 4px;\n  overflow: hidden;\n  object-fit: fill;\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n  color: #fff;\n}\n.dr-header .info .name h2 {\n  font-size: 1.2rem;\n  letter-spacing: 0.5px;\n  font-weight: 500;\n  margin: 0px;\n}\n.dr-header .info .name span {\n  font-size: 1rem;\n  letter-spacing: 0.5px;\n  font-weight: 400;\n}\n.dr-header .info .menu {\n  width: 12px;\n  height: 8px;\n  overflow: hidden;\n  text-align: center;\n  display: flex;\n  justify-content: center;\n  border-radius: 2px;\n}\n.dr-header .info .menu img {\n  width: 30px;\n  height: 30px;\n  cursor: pointer;\n  margin: -11px 0px 0px 0px;\n}\n.language-model {\n  position: fixed;\n  right: -400px;\n  top: 68px;\n  width: 400px;\n  height: 100%;\n  background-color: #fff;\n  transition: all 0.3s ease-in-out;\n  padding: 20px;\n  box-shadow: 0px 25px 40px -10px rgba(0, 0, 0, 0.1607843137);\n  z-index: 999;\n}\n.language-model .choose-language {\n  display: flex;\n  align-items: center;\n  gap: 6%;\n}\n.language-model .choose-language .title span {\n  white-space: nowrap;\n}\n.language-model .choose-language .select-language {\n  width: 100%;\n}\n.language-model .choose-language .select-language mat-select {\n  color: #2B2532;\n  font-size: 1.4rem;\n  font-weight: 700;\n  line-height: 23.8px;\n  text-align: left;\n}\n.language-model .language-for {\n  border-top: 1px solid #E3DFE7;\n  padding: 12px 0px;\n  border-bottom: 1px solid #E3DFE7;\n}\n.language-model .language-for .items {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.language-model .language-for .items .name {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #554864;\n}\n.language-model .smart-transcript .items {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.language-model .smart-transcript .items .name {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #554864;\n}\n.language-model .description {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #827198;\n}\n.language-model.active {\n  right: 0;\n}\n.title-1 {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #A5666C;\n}\n'] }]
  }], () => [{ type: EncryptionService }, { type: TranslationService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrHeaderComponent, { className: "DrHeaderComponent", filePath: "src/app/doctor-conversation/dr-header/dr.header.component.ts", lineNumber: 20 });
})();

// src/app/doctor-conversation/dr-sidebar/dr.sidebar.component.ts
function DrSidebarComponent_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 6);
    \u0275\u0275listener("click", function DrSidebarComponent_Conditional_2_For_2_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createNew());
    });
    \u0275\u0275element(1, "img", 7);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275property("routerLink", item_r3.url)("routerLinkActive", item_r3.activeRouteClass);
    \u0275\u0275advance();
    \u0275\u0275property("src", item_r3.icon, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.label);
  }
}
function DrSidebarComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, DrSidebarComponent_Conditional_2_For_2_Template, 4, 4, "li", 5, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.doctorRoutes);
  }
}
function DrSidebarComponent_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 6);
    \u0275\u0275listener("click", function DrSidebarComponent_Conditional_3_For_2_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createNew());
    });
    \u0275\u0275element(1, "img", 7);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    \u0275\u0275property("routerLink", item_r5.url)("routerLinkActive", item_r5.activeRouteClass);
    \u0275\u0275advance();
    \u0275\u0275property("src", item_r5.icon, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r5.label);
  }
}
function DrSidebarComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, DrSidebarComponent_Conditional_3_For_2_Template, 4, 4, "li", 5, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.adminRoutes);
  }
}
function DrSidebarComponent_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 6);
    \u0275\u0275listener("click", function DrSidebarComponent_Conditional_4_For_2_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createNew());
    });
    \u0275\u0275element(1, "img", 7);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    \u0275\u0275property("routerLink", item_r7.url)("routerLinkActive", item_r7.activeRouteClass);
    \u0275\u0275advance();
    \u0275\u0275property("src", item_r7.icon, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r7.label);
  }
}
function DrSidebarComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, DrSidebarComponent_Conditional_4_For_2_Template, 4, 4, "li", 5, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.organizationRoutes);
  }
}
function DrSidebarComponent_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 5);
    \u0275\u0275element(1, "img", 7);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    \u0275\u0275property("routerLink", item_r8.url)("routerLinkActive", item_r8.activeRouteClass);
    \u0275\u0275advance();
    \u0275\u0275property("src", item_r8.icon, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.label);
  }
}
function DrSidebarComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, DrSidebarComponent_Conditional_5_For_2_Template, 4, 4, "li", 5, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.salesRole);
  }
}
var _DrSidebarComponent = class _DrSidebarComponent {
  constructor() {
    this.doctorRoutes = [
      {
        label: "Home",
        icon: "assets/icons/sidebar/message-add.svg",
        activeRouteClass: ["active-route"],
        url: "home"
      },
      {
        label: "Patients",
        icon: "assets/icons/sidebar/category.svg",
        activeRouteClass: ["active-route"],
        url: "patient-list"
      },
      {
        label: "Settings",
        icon: "assets/icons/sidebar/setting.svg",
        activeRouteClass: ["active-route"],
        url: "settings"
      }
    ];
    this.organizationRoutes = [
      {
        label: "Home",
        icon: "assets/icons/sidebar/message-add.svg",
        activeRouteClass: ["active-route"],
        url: "doctor/dashboard"
      },
      {
        label: "Doctors",
        icon: "assets/icons/sidebar/category.svg",
        activeRouteClass: ["active-route"],
        url: "doctor/doctor-list"
      },
      {
        label: "Settings",
        icon: "assets/icons/sidebar/setting.svg",
        activeRouteClass: ["active-route"],
        url: "/home/doctor/setting"
      }
    ];
    this.adminRoutes = [
      {
        label: "Home",
        icon: "assets/icons/sidebar/message-add.svg",
        activeRouteClass: ["active-route"],
        url: "/home/organisation/dashboard"
      },
      {
        label: "Organisation List",
        icon: "assets/icons/sidebar/category.svg",
        activeRouteClass: ["active-route"],
        url: "/home/organisation/organisation-list"
      },
      {
        label: "Doctor List",
        icon: "assets/icons/sidebar/category.svg",
        activeRouteClass: ["active-route"],
        url: "/home/doctor/doctor-list"
      },
      {
        label: "Prompt List",
        icon: "assets/icons/sidebar/category.svg",
        activeRouteClass: ["active-route"],
        url: "/home/organisation/prompt-list"
      },
      {
        label: "Specialization List",
        icon: "assets/icons/sidebar/category.svg",
        activeRouteClass: ["active-route"],
        url: "/home/organisation/specialization-list"
      },
      {
        label: "Template",
        icon: "assets/icons/task-square.svg",
        activeRouteClass: ["active-route"],
        url: "/home/organisation/templatelist"
      },
      {
        label: "Feedback",
        icon: "../../../assets/icons/feedback.svg",
        activeRouteClass: ["active-route"],
        url: "/home/organisation/feedback"
      },
      {
        label: "Settings",
        icon: "assets/icons/sidebar/setting.svg",
        activeRouteClass: ["active-route"],
        url: "/home/organisation/settings"
      }
    ];
    this.salesRole = [
      {
        label: "User List",
        icon: "assets/icons/sidebar/category.svg",
        activeRouteClass: ["active-route"],
        url: "/home/sales/user-list"
      }
    ];
    this.authService = inject(AuthService);
    this.router = inject(Router);
    this.commonService = inject(CommonService);
  }
  ngOnInit() {
  }
  logout() {
    this.router.navigateByUrl("/login");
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
};
_DrSidebarComponent.\u0275fac = function DrSidebarComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DrSidebarComponent)();
};
_DrSidebarComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrSidebarComponent, selectors: [["app-dr-sidebar"]], decls: 10, vars: 1, consts: [[1, "dr-sidebar"], [1, "linkes"], [1, "actions"], ["src", "assets/icons/sidebar/logout.svg", "alt", "logout", 3, "click"], [3, "click"], [3, "routerLink", "routerLinkActive"], [3, "click", "routerLink", "routerLinkActive"], ["alt", "logo", 3, "src"]], template: function DrSidebarComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
    \u0275\u0275template(2, DrSidebarComponent_Conditional_2_Template, 3, 0, "ul")(3, DrSidebarComponent_Conditional_3_Template, 3, 0, "ul")(4, DrSidebarComponent_Conditional_4_Template, 3, 0, "ul")(5, DrSidebarComponent_Conditional_5_Template, 3, 0, "ul");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 2)(7, "img", 3);
    \u0275\u0275listener("click", function DrSidebarComponent_Template_img_click_7_listener() {
      return ctx.logout();
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 4);
    \u0275\u0275listener("click", function DrSidebarComponent_Template_p_click_8_listener() {
      return ctx.logout();
    });
    \u0275\u0275text(9, "Logout");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.authService.loginRole === "Doctor" || ctx.authService.loginRole === "Consultant Nurse" ? 2 : ctx.authService.loginRole === "Admin" ? 3 : ctx.authService.loginRole === "Organization" ? 4 : 5);
  }
}, dependencies: [SharedModule, RouterLink, RouterLinkActive], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: space-between;\n  height: 100%;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .linkes[_ngcontent-%COMP%] {\n  margin-top: auto;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .linkes[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  margin: 0px;\n  padding: 0px;\n  list-style: none;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .linkes[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 12px 0px;\n  text-align: center;\n  cursor: pointer;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .linkes[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  padding: 12px;\n  border-radius: 4px;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .linkes[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-size: 10px;\n  font-weight: 500;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2B2532;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%] {\n  margin-top: auto;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  padding: 12px;\n  border-radius: 4px;\n  cursor: pointer;\n}\n.dr-sidebar[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-size: 10px;\n  font-weight: 500;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2B2532;\n  cursor: pointer;\n}\n.active-route[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  background-color: #ECE4FC;\n}\n.active-route[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #4121B3 !important;\n}\n@media (max-width: 576px) {\n  .dr-sidebar[_ngcontent-%COMP%] {\n    flex-direction: row;\n    align-items: center;\n    justify-content: center;\n    height: auto;\n    margin-top: 10px !important;\n  }\n  .dr-sidebar[_ngcontent-%COMP%]   .linkes[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n    display: flex;\n    flex-wrap: wrap;\n    justify-content: center;\n  }\n  .dr-sidebar[_ngcontent-%COMP%]   .linkes[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n    margin-right: 40px;\n  }\n  .dr-sidebar[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    margin-right: 4px;\n  }\n  .dr-sidebar[_ngcontent-%COMP%]   .linkes[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n    padding: 0px;\n  }\n}'] });
var DrSidebarComponent = _DrSidebarComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DrSidebarComponent, [{
    type: Component,
    args: [{ selector: "app-dr-sidebar", imports: [SharedModule], template: `<div class="dr-sidebar">\r
    <!-- <div class="logo">\r
        <img src="assets/icons/sidebar/logo.svg" alt="logo">\r
    </div> -->\r
    <div class="linkes">\r
\r
        @if(authService.loginRole === 'Doctor' || authService.loginRole === 'Consultant Nurse'){\r
        <ul>\r
            @for (item of doctorRoutes; track $index) {\r
            <li [routerLink]="item.url" [routerLinkActive]="item.activeRouteClass" (click)="createNew()">\r
                <img [src]="item.icon" alt="logo">\r
                <p>{{item.label}}</p>\r
            </li>\r
            }\r
        </ul>\r
        }@else if(authService.loginRole === 'Admin'){\r
        <ul>\r
            @for (item of adminRoutes ; track $index) {\r
            <li [routerLink]="item.url" [routerLinkActive]="item.activeRouteClass" (click)="createNew()">\r
                <img [src]="item.icon" alt="logo">\r
                <p>{{item.label}}</p>\r
            </li>\r
            }\r
        </ul>\r
        }@else if(authService.loginRole === 'Organization') {\r
        <ul>\r
            @for (item of organizationRoutes ; track $index) {\r
            <li [routerLink]="item.url" [routerLinkActive]="item.activeRouteClass" (click)="createNew()">\r
                <img [src]="item.icon" alt="logo">\r
                <p>{{item.label}}</p>\r
            </li>\r
            }\r
        </ul>\r
        }@else {\r
        <ul>\r
            @for (item of salesRole; track $index) {\r
            <li [routerLink]="item.url" [routerLinkActive]="item.activeRouteClass">\r
                <img [src]="item.icon" alt="logo">\r
                <p>{{item.label}}</p>\r
            </li>\r
            }\r
        </ul>\r
        }\r
        <!-- <li routerLinkActive="active-route">\r
                <img src="assets/icons/sidebar/setting.svg" alt="setting">\r
                <p>Settings</p>\r
            </li> -->\r
    </div>\r
    <div class="actions">\r
        <img src="assets/icons/sidebar/logout.svg" alt="logout" (click)="logout()">\r
        <p (click)="logout()">Logout</p>\r
    </div>\r
</div>`, styles: ['/* src/app/doctor-conversation/dr-sidebar/dr.sidebar.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.dr-sidebar {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: space-between;\n  height: 100%;\n}\n.dr-sidebar .linkes {\n  margin-top: auto;\n}\n.dr-sidebar .linkes ul {\n  margin: 0px;\n  padding: 0px;\n  list-style: none;\n}\n.dr-sidebar .linkes ul li {\n  padding: 12px 0px;\n  text-align: center;\n  cursor: pointer;\n}\n.dr-sidebar .linkes ul li img {\n  padding: 12px;\n  border-radius: 4px;\n}\n.dr-sidebar .linkes ul li p {\n  margin: 0px;\n  font-size: 10px;\n  font-weight: 500;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2B2532;\n}\n.dr-sidebar .actions {\n  margin-top: auto;\n}\n.dr-sidebar .actions img {\n  padding: 12px;\n  border-radius: 4px;\n  cursor: pointer;\n}\n.dr-sidebar .actions p {\n  margin: 0px;\n  font-size: 10px;\n  font-weight: 500;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2B2532;\n  cursor: pointer;\n}\n.active-route img {\n  background-color: #ECE4FC;\n}\n.active-route p {\n  color: #4121B3 !important;\n}\n@media (max-width: 576px) {\n  .dr-sidebar {\n    flex-direction: row;\n    align-items: center;\n    justify-content: center;\n    height: auto;\n    margin-top: 10px !important;\n  }\n  .dr-sidebar .linkes ul {\n    display: flex;\n    flex-wrap: wrap;\n    justify-content: center;\n  }\n  .dr-sidebar .linkes ul li {\n    margin-right: 40px;\n  }\n  .dr-sidebar .actions img {\n    margin-right: 4px;\n  }\n  .dr-sidebar .linkes ul li {\n    padding: 0px;\n  }\n}\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrSidebarComponent, { className: "DrSidebarComponent", filePath: "src/app/doctor-conversation/dr-sidebar/dr.sidebar.component.ts", lineNumber: 14 });
})();

export {
  DrHeaderComponent,
  DrSidebarComponent
};
