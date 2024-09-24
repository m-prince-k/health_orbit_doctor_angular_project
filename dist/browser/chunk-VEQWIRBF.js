import {
  DoctorListComponent
} from "./chunk-YT43XK2U.js";
import "./chunk-L27ZEPCN.js";
import "./chunk-GAUSGWVC.js";
import {
  ChartviewComponent
} from "./chunk-LXWIWNZT.js";
import "./chunk-JO6DYWRP.js";
import "./chunk-UA3TCM6P.js";
import "./chunk-PBF3JQ7X.js";
import {
  SharedModule
} from "./chunk-QXCWWFIZ.js";
import "./chunk-J2BVG4PY.js";
import "./chunk-XR75TZKI.js";
import "./chunk-QGOMQCPU.js";
import {
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty
} from "./chunk-IAZ5COUM.js";
import "./chunk-KBUIKKCC.js";

// src/app/home/organisation/dashboard/dashboard.component.ts
var DashboardComponent = class _DashboardComponent {
  static {
    this.\u0275fac = function DashboardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 5, vars: 2, consts: [[1, "organisationDashboard"], [1, "container-fluid"], [3, "chartAuth"], [1, "tableWrapper"], [3, "isDashboard"]], template: function DashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275element(2, "app-chartview", 2);
        \u0275\u0275elementStart(3, "div", 3);
        \u0275\u0275element(4, "app-doctor-list", 4);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("chartAuth", "Organisation");
        \u0275\u0275advance(2);
        \u0275\u0275property("isDashboard", true);
      }
    }, dependencies: [SharedModule, ChartviewComponent, DoctorListComponent], styles: ["\n\n.organisationDashboard[_ngcontent-%COMP%] {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n/*# sourceMappingURL=dashboard.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "src\\app\\home\\organisation\\dashboard\\dashboard.component.ts", lineNumber: 13 });
})();
export {
  DashboardComponent
};
//# sourceMappingURL=chunk-VEQWIRBF.js.map
