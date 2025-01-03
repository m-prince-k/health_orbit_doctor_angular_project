import {
  DrHeaderComponent,
  DrSidebarComponent
} from "./chunk-UAGJK623.js";
import "./chunk-7ZS5SWF6.js";
import "./chunk-72P3C2Y3.js";
import "./chunk-W6KELX2K.js";
import "./chunk-G3IF7JRF.js";
import "./chunk-DI32CTKY.js";
import {
  SharedModule
} from "./chunk-B2CTN77N.js";
import "./chunk-U2OHEHOU.js";
import {
  AuthService
} from "./chunk-FIL5LHZH.js";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-RGVM6YLI.js";
import "./chunk-IM4TJEU5.js";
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
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-5IRMTUZH.js";
import "./chunk-CIDBZ36H.js";

// src/app/home/sidebar/sidebar/sidebar.component.ts
function SidebarComponent_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 2)(1, "a", 3);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const link_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", link_r1.link);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(link_r1.label);
  }
}
function SidebarComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 1);
    \u0275\u0275repeaterCreate(1, SidebarComponent_Conditional_1_For_2_Template, 3, 2, "li", 2, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.doctorLink);
  }
}
function SidebarComponent_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 2)(1, "a", 3);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const link_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", link_r3.link);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(link_r3.label);
  }
}
function SidebarComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 1);
    \u0275\u0275repeaterCreate(1, SidebarComponent_Conditional_2_For_2_Template, 3, 2, "li", 2, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.superAdminLink);
  }
}
function SidebarComponent_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 2)(1, "a", 3);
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
function SidebarComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 1);
    \u0275\u0275repeaterCreate(1, SidebarComponent_Conditional_3_For_2_Template, 3, 2, "li", 2, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.organisationLink);
  }
}
var _SidebarComponent = class _SidebarComponent {
  constructor() {
    this.authService = inject(AuthService);
    this.routerService = inject(Router);
    this.doctorLink = [
      {
        label: "New Encounter",
        link: "/home/patient/patient-create"
      },
      {
        label: "History",
        link: "/home/patient/patient-history"
      }
    ];
    this.superAdminLink = [
      {
        label: "Create Organisation",
        link: "/home/organisation/create-organisation"
      },
      {
        label: "Organisation List",
        link: "/home/organisation/organisation-list"
      },
      {
        label: "Doctor List",
        link: "/home/doctor/doctor-list"
      }
    ];
    this.organisationLink = [
      {
        label: "Create Doctor",
        link: "/home/doctor/create-doctor"
      },
      {
        label: "Doctor list",
        link: "/home/doctor/doctor-list"
      }
    ];
  }
};
_SidebarComponent.\u0275fac = function SidebarComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SidebarComponent)();
};
_SidebarComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SidebarComponent, selectors: [["app-sidebar"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 4, vars: 1, consts: [[1, "sideBarWrapper"], [1, "navlist"], [1, "navlistItem"], ["routerLinkActive", "active", 1, "navLink", 3, "routerLink"]], template: function SidebarComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275template(1, SidebarComponent_Conditional_1_Template, 3, 0, "ul", 1)(2, SidebarComponent_Conditional_2_Template, 3, 0, "ul", 1)(3, SidebarComponent_Conditional_3_Template, 3, 0, "ul", 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.authService.loginRole === "Doctor" ? 1 : ctx.authService.loginRole === "Admin" ? 2 : 3);
  }
}, dependencies: [SharedModule, RouterLink, RouterLinkActive], styles: ["\n\n.sideBarWrapper[_ngcontent-%COMP%] {\n  width: 250px;\n  height: 100vh;\n  padding: 16px;\n  background: #F5F7FF;\n}\n.sideBarWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n}\n.sideBarWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navlistItem[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\n.sideBarWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navLink[_ngcontent-%COMP%] {\n  text-decoration: none;\n  padding: 12px;\n  display: inline-block;\n  transition: all 0.3s ease-in;\n  border-radius: 8px;\n  width: 100%;\n  color: #000;\n}\n.sideBarWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navLink[_ngcontent-%COMP%]:hover {\n  background: #442BC6;\n  color: #fff;\n}\n.sideBarWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navLink.active[_ngcontent-%COMP%] {\n  background: #442BC6;\n  color: #fff;\n}\n.sideBarWrapper[_ngcontent-%COMP%]   .mobileBtn[_ngcontent-%COMP%] {\n  display: none;\n  background: transparent;\n  border: none;\n  width: 40px;\n  height: 40px;\n  cursor: pointer;\n}\n@media screen and (max-width: 768px) {\n  .sideBarWrapper[_ngcontent-%COMP%]   .mobileBtn[_ngcontent-%COMP%] {\n    display: block;\n  }\n}"] });
var SidebarComponent = _SidebarComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SidebarComponent, { className: "SidebarComponent", filePath: "src\\app\\home\\sidebar\\sidebar\\sidebar.component.ts", lineNumber: 13 });
})();

// src/app/home/home.component.ts
var _HomeComponent = class _HomeComponent {
  constructor() {
    this.isOpen = true;
  }
};
_HomeComponent.\u0275fac = function HomeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomeComponent)();
};
_HomeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 7, vars: 0, consts: [[1, "doctorWrapper", "h-100"], [1, "mainLayoutWrapper"], [1, "sideBar"], [1, "routerWrapper"]], template: function HomeComponent_Template(rf, ctx) {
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
}, dependencies: [SharedModule, RouterOutlet, DrHeaderComponent, DrSidebarComponent], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.doctorWrapper[_ngcontent-%COMP%]   .mainLayoutWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  height: calc(100% - 80px);\n}\n.doctorWrapper[_ngcontent-%COMP%]   .mainLayoutWrapper[_ngcontent-%COMP%]   .sideBar[_ngcontent-%COMP%] {\n  flex: 0 0 110px;\n}\n.doctorWrapper[_ngcontent-%COMP%]   .mainLayoutWrapper[_ngcontent-%COMP%]   .routerWrapper[_ngcontent-%COMP%] {\n  flex: 1 1 100%;\n}'] });
var HomeComponent = _HomeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "src\\app\\home\\home.component.ts", lineNumber: 16 });
})();
export {
  HomeComponent
};
