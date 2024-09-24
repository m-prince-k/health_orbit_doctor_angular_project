import {
  AuthService
} from "./chunk-GAUSGWVC.js";
import {
  MatButton,
  MatIcon,
  MatMenu,
  MatMenuItem,
  MatMenuTrigger,
  SharedModule
} from "./chunk-QXCWWFIZ.js";
import {
  Router,
  RouterLink,
  RouterLinkActive
} from "./chunk-XR75TZKI.js";
import {
  NgClass
} from "./chunk-QGOMQCPU.js";
import {
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-IAZ5COUM.js";

// src/app/home/header/header.component.ts
var _c0 = (a0) => ({ "show": a0 });
function HeaderComponent_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 14)(1, "a", 16);
    \u0275\u0275listener("click", function HeaderComponent_Conditional_5_For_2_Template_a_click_1_listener() {
      const link_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.gotoRoute(link_r4));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const link_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", link_r4.link);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(link_r4.label);
  }
}
function HeaderComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ul", 6);
    \u0275\u0275repeaterCreate(1, HeaderComponent_Conditional_5_For_2_Template, 3, 2, "li", 14, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(3, "li", 14)(4, "button", 15);
    \u0275\u0275listener("click", function HeaderComponent_Conditional_5_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.hideMobileMenu());
    });
    \u0275\u0275text(5, "X");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r4.isShowMobileMenu ? "show" : "");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r4.doctorLink);
  }
}
function HeaderComponent_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 14)(1, "a", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const link_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", link_r7.link);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(link_r7.label);
  }
}
function HeaderComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ul", 6);
    \u0275\u0275repeaterCreate(1, HeaderComponent_Conditional_6_For_2_Template, 3, 2, "li", 14, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(3, "li", 14)(4, "button", 15);
    \u0275\u0275listener("click", function HeaderComponent_Conditional_6_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.hideMobileMenu());
    });
    \u0275\u0275text(5, "X");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(1, _c0, ctx_r4.isShowMobileMenu));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r4.superAdminLink);
  }
}
function HeaderComponent_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 14)(1, "a", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const link_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", link_r9.link);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(link_r9.label);
  }
}
function HeaderComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ul", 6);
    \u0275\u0275repeaterCreate(1, HeaderComponent_Conditional_7_For_2_Template, 3, 2, "li", 14, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(3, "li", 14)(4, "button", 15);
    \u0275\u0275listener("click", function HeaderComponent_Conditional_7_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.hideMobileMenu());
    });
    \u0275\u0275text(5, "X");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(1, _c0, ctx_r4.isShowMobileMenu));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r4.organisationLink);
  }
}
var HeaderComponent = class _HeaderComponent {
  constructor() {
    this.authService = inject(AuthService);
    this.routerService = inject(Router);
    this.isShowMobileMenu = false;
    this.doctorLink = [
      {
        label: "Home",
        link: "/home/patient/dashboard"
      },
      {
        label: "New Patient",
        link: "/home/patient/patient-create"
      },
      {
        label: "History",
        link: "/home/patient/patient-history"
      }
    ];
    this.superAdminLink = [
      {
        label: "Home",
        link: "/home/organisation/dashboard"
      },
      {
        label: "Organisation List",
        link: "/home/organisation/organisation-list"
      },
      {
        label: "Doctor List",
        link: "/home/doctor/doctor-list"
      },
      {
        label: "Prompt List",
        link: "/home/organisation/prompt-list"
      },
      {
        label: "Specialization List",
        link: "/home/organisation/specialization-list"
      }
    ];
    this.organisationLink = [
      {
        label: "Home",
        link: "/home/doctor/dashboard"
      },
      {
        label: "Prompt List",
        link: "/home/doctor/prompt-list"
      },
      {
        label: "Doctor list",
        link: "/home/doctor/doctor-list"
      }
    ];
  }
  ngOnInit() {
  }
  hideMobileMenu() {
    this.isShowMobileMenu = false;
  }
  showMobileMenu() {
    this.isShowMobileMenu = true;
  }
  logout() {
    this.authService.logoutUser().subscribe({
      next: (response) => {
        if (response) {
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          localStorage.removeItem("roleId");
          localStorage.removeItem("userData");
          this.routerService.navigateByUrl("/");
        }
      }
    });
    this.authService.clearAllCookies();
    this.authService.clearSessionData();
    this.authService.clearLocalStorage();
    this.routerService.navigate(["/login"]);
  }
  gotoRoute(link) {
    const specificRoute = "/home/patient/patient-create";
    if (this.routerService.url === specificRoute && link?.link === specificRoute) {
      window.location.reload();
    } else {
      this.routerService.navigate([link?.link]);
    }
  }
  UserSetting() {
    const url = this.authService.loginRole.toLowerCase();
    this.routerService.navigate([`/profile/${url}`]);
  }
  static {
    this.\u0275fac = function HeaderComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HeaderComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HeaderComponent, selectors: [["app-header"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 24, vars: 5, consts: [["menuUser", "matMenu"], [1, "header-wrapper"], [1, "brand-logo"], [3, "routerLink"], ["src", "../../../assets/HealtOrbitlogo.svg", "alt", "logo"], [1, "menuWrapper", "d-flex"], [1, "navlist", 3, "ngClass"], [1, "cta-wrapper", "d-flex", "align-items-center"], [1, "mobileBtn", 3, "click"], ["src", "../../../assets/hamburger.svg", "alt", "mobile btn", "width", "40", "height", "40", 1, "iconbtn", "img-fluid"], ["mat-button", "", 3, "matMenuTriggerFor"], [2, "font-size", "30px", "width", "30px", "height", "30px", 3, "matMenuTriggerFor"], ["mat-menu-item", "", 3, "click"], [1, "me-2"], [1, "navlistItem"], [1, "btn", "close-btn", 3, "click"], ["routerLinkActive", "active", 1, "navLink", 3, "click", "routerLink"], ["routerLinkActive", "active", 1, "navLink", 3, "routerLink"]], template: function HeaderComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "a", 3);
        \u0275\u0275element(3, "img", 4);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(4, "div", 5);
        \u0275\u0275template(5, HeaderComponent_Conditional_5_Template, 6, 1, "ul", 6)(6, HeaderComponent_Conditional_6_Template, 6, 3, "ul", 6)(7, HeaderComponent_Conditional_7_Template, 6, 3, "ul", 6);
        \u0275\u0275elementStart(8, "div", 7)(9, "button", 8);
        \u0275\u0275listener("click", function HeaderComponent_Template_button_click_9_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.showMobileMenu());
        });
        \u0275\u0275element(10, "img", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "button", 10)(12, "mat-icon", 11);
        \u0275\u0275text(13, "account_circle");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "mat-menu", null, 0)(16, "button", 12);
        \u0275\u0275listener("click", function HeaderComponent_Template_button_click_16_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.UserSetting());
        });
        \u0275\u0275elementStart(17, "mat-icon", 13);
        \u0275\u0275text(18, "manage_accounts");
        \u0275\u0275elementEnd();
        \u0275\u0275text(19);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "button", 12);
        \u0275\u0275listener("click", function HeaderComponent_Template_button_click_20_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.logout());
        });
        \u0275\u0275elementStart(21, "mat-icon", 13);
        \u0275\u0275text(22, "logout");
        \u0275\u0275elementEnd();
        \u0275\u0275text(23, " Logout");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        const menuUser_r10 = \u0275\u0275reference(15);
        \u0275\u0275advance(2);
        \u0275\u0275property("routerLink", ctx.authService.loginRole === "Admin" ? "/home/organisation/dashboard" : ctx.authService.loginRole === "Organization" ? "/home/doctor/dashboard" : "/home/patient/dashboard");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.authService.loginRole === "Doctor" ? 5 : ctx.authService.loginRole === "Admin" ? 6 : 7);
        \u0275\u0275advance(6);
        \u0275\u0275property("matMenuTriggerFor", menuUser_r10);
        \u0275\u0275advance();
        \u0275\u0275property("matMenuTriggerFor", menuUser_r10);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", ctx.authService.loginRole, "");
      }
    }, dependencies: [SharedModule, NgClass, MatButton, MatIcon, RouterLink, RouterLinkActive, MatMenu, MatMenuItem, MatMenuTrigger], styles: ['\n\n.header-wrapper[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  box-shadow: 0 0 22px 5px rgba(0, 0, 0, 0.1);\n}\n.header-wrapper[_ngcontent-%COMP%]   .menuWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%] {\n  list-style: none;\n  display: flex;\n  align-items: center;\n  padding: 0;\n  margin-left: auto;\n  margin-bottom: 0;\n  transition: all 0.3s ease-in;\n}\n@media screen and (max-width: 768px) {\n  .header-wrapper[_ngcontent-%COMP%]   .menuWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%] {\n    position: fixed;\n    top: 0;\n    bottom: 0;\n    left: 0;\n    z-index: 99;\n    background: #fff;\n    z-index: 99;\n    width: 50%;\n    padding: 24px;\n    display: block;\n    transform: translateX(-100%);\n  }\n}\n.header-wrapper[_ngcontent-%COMP%]   .menuWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navlistItem[_ngcontent-%COMP%] {\n  position: relative;\n}\n.header-wrapper[_ngcontent-%COMP%]   .menuWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navlistItem[_ngcontent-%COMP%]   .navLink[_ngcontent-%COMP%] {\n  padding: 12px;\n  text-decoration: none;\n  display: inline-block;\n  transition: all 0.3s ease-in;\n  border-radius: 8px;\n  width: 100%;\n  color: #000;\n}\n.header-wrapper[_ngcontent-%COMP%]   .menuWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navlistItem[_ngcontent-%COMP%]   .navLink[_ngcontent-%COMP%]:hover::after {\n  width: 50%;\n}\n.header-wrapper[_ngcontent-%COMP%]   .menuWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navlistItem[_ngcontent-%COMP%]   .navLink.active[_ngcontent-%COMP%]::after {\n  width: 50%;\n}\n.header-wrapper[_ngcontent-%COMP%]   .menuWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navlistItem[_ngcontent-%COMP%]   .navLink[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: 100%;\n  z-index: 99;\n  display: block;\n  width: 0;\n  background: #4B49AC;\n  height: 2px;\n  transition: width 0.3s ease-in;\n}\n.header-wrapper[_ngcontent-%COMP%]   .menuWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navlistItem[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  display: none;\n}\n@media screen and (max-width: 768px) {\n  .header-wrapper[_ngcontent-%COMP%]   .menuWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navlistItem[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n    display: block;\n    position: fixed;\n    top: 1%;\n    right: 0;\n    z-index: 999;\n  }\n}\n@media screen and (max-width: 768px) {\n  .header-wrapper[_ngcontent-%COMP%]   .menuWrapper[_ngcontent-%COMP%]   .logout-btn[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n}\n.header-wrapper[_ngcontent-%COMP%]   .menuWrapper[_ngcontent-%COMP%]   .logout-btn.mobile[_ngcontent-%COMP%] {\n  display: none !important;\n}\n@media screen and (max-width: 768px) {\n  .header-wrapper[_ngcontent-%COMP%]   .menuWrapper[_ngcontent-%COMP%]   .logout-btn.mobile[_ngcontent-%COMP%] {\n    display: block !important;\n  }\n}\n.header-wrapper[_ngcontent-%COMP%]   .mobileBtn[_ngcontent-%COMP%] {\n  display: none;\n  background: transparent;\n  border: none;\n  width: 40px;\n  height: 40px;\n  cursor: pointer;\n}\n@media screen and (max-width: 768px) {\n  .header-wrapper[_ngcontent-%COMP%]   .mobileBtn[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n.show[_ngcontent-%COMP%] {\n  transform: translateX(0) !important;\n}\n/*# sourceMappingURL=header.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HeaderComponent, { className: "HeaderComponent", filePath: "src\\app\\home\\header\\header.component.ts", lineNumber: 13 });
})();

export {
  HeaderComponent
};
//# sourceMappingURL=chunk-2AUQZPCD.js.map
