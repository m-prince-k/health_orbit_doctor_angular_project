import {
  DoctorListComponent
} from "./chunk-TIAQS55Z.js";
import "./chunk-DY7RPT5Q.js";
import {
  ChartviewComponent
} from "./chunk-4WULNZNU.js";
import "./chunk-L4EHAPSA.js";
import "./chunk-GJ2CK5PD.js";
import "./chunk-LJXU3UNR.js";
import "./chunk-TPMY74XM.js";
import "./chunk-DI32CTKY.js";
import {
  SharedModule
} from "./chunk-B2CTN77N.js";
import "./chunk-U2OHEHOU.js";
import "./chunk-FIL5LHZH.js";
import "./chunk-RGVM6YLI.js";
import "./chunk-IM4TJEU5.js";
import {
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty
} from "./chunk-5IRMTUZH.js";
import "./chunk-CIDBZ36H.js";

// src/app/home/organisation/dashboard/dashboard.component.ts
var _DashboardComponent = class _DashboardComponent {
};
_DashboardComponent.\u0275fac = function DashboardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DashboardComponent)();
};
_DashboardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 5, vars: 2, consts: [[1, "organisationDashboard"], [1, "container-fluid"], [3, "chartAuth"], [1, "tableWrapper"], [3, "isDashboard"]], template: function DashboardComponent_Template(rf, ctx) {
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
}, dependencies: [SharedModule, ChartviewComponent, DoctorListComponent], styles: ["\n\n.organisationDashboard[_ngcontent-%COMP%] {\n  max-width: 1800px;\n  margin: 0 auto;\n}"] });
var DashboardComponent = _DashboardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "src\\app\\home\\organisation\\dashboard\\dashboard.component.ts", lineNumber: 13 });
})();
export {
  DashboardComponent
};
