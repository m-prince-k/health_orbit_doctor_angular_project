import {
  HeaderComponent
} from "./chunk-2AUQZPCD.js";
import {
  AuthService
} from "./chunk-GAUSGWVC.js";
import {
  SharedModule
} from "./chunk-QXCWWFIZ.js";
import "./chunk-J2BVG4PY.js";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-XR75TZKI.js";
import "./chunk-QGOMQCPU.js";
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
} from "./chunk-IAZ5COUM.js";
import "./chunk-KBUIKKCC.js";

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
var SidebarComponent = class _SidebarComponent {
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
  static {
    this.\u0275fac = function SidebarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SidebarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SidebarComponent, selectors: [["app-sidebar"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 4, vars: 1, consts: [[1, "sideBarWrapper"], [1, "navlist"], [1, "navlistItem"], ["routerLinkActive", "active", 1, "navLink", 3, "routerLink"]], template: function SidebarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275template(1, SidebarComponent_Conditional_1_Template, 3, 0, "ul", 1)(2, SidebarComponent_Conditional_2_Template, 3, 0, "ul", 1)(3, SidebarComponent_Conditional_3_Template, 3, 0, "ul", 1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.authService.loginRole === "Doctor" ? 1 : ctx.authService.loginRole === "Admin" ? 2 : 3);
      }
    }, dependencies: [SharedModule, RouterLink, RouterLinkActive], styles: ["\n\n.sideBarWrapper[_ngcontent-%COMP%] {\n  width: 250px;\n  height: 100vh;\n  padding: 16px;\n  background: #F5F7FF;\n}\n.sideBarWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n}\n.sideBarWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navlistItem[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\n.sideBarWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navLink[_ngcontent-%COMP%] {\n  text-decoration: none;\n  padding: 12px;\n  display: inline-block;\n  transition: all 0.3s ease-in;\n  border-radius: 8px;\n  width: 100%;\n  color: #000;\n}\n.sideBarWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navLink[_ngcontent-%COMP%]:hover {\n  background: #442BC6;\n  color: #fff;\n}\n.sideBarWrapper[_ngcontent-%COMP%]   .navlist[_ngcontent-%COMP%]   .navLink.active[_ngcontent-%COMP%] {\n  background: #442BC6;\n  color: #fff;\n}\n.sideBarWrapper[_ngcontent-%COMP%]   .mobileBtn[_ngcontent-%COMP%] {\n  display: none;\n  background: transparent;\n  border: none;\n  width: 40px;\n  height: 40px;\n  cursor: pointer;\n}\n@media screen and (max-width: 768px) {\n  .sideBarWrapper[_ngcontent-%COMP%]   .mobileBtn[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n/*# sourceMappingURL=sidebar.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SidebarComponent, { className: "SidebarComponent", filePath: "src\\app\\home\\sidebar\\sidebar\\sidebar.component.ts", lineNumber: 13 });
})();

// src/app/home/home.component.ts
var HomeComponent = class _HomeComponent {
  constructor() {
    this.isOpen = true;
  }
  static {
    this.\u0275fac = function HomeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HomeComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 7, vars: 0, consts: [[1, "homeLayout"], [1, "header"], [1, "body", "container-fluid", "p-0"], [1, "main-content-area"], [1, "content-wrapper"]], template: function HomeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275element(2, "app-header");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 2)(4, "div", 3)(5, "div", 4);
        \u0275\u0275element(6, "router-outlet");
        \u0275\u0275elementEnd()()()();
      }
    }, dependencies: [HeaderComponent, SharedModule, RouterOutlet], styles: ["\n\n.homeLayout[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 999;\n}\n/*# sourceMappingURL=home.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "src\\app\\home\\home.component.ts", lineNumber: 14 });
})();
export {
  HomeComponent
};
//# sourceMappingURL=chunk-KOP3ZVJD.js.map
