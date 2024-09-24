import {
  ChartviewComponent
} from "./chunk-LXWIWNZT.js";
import "./chunk-JO6DYWRP.js";
import {
  PatientHistoryComponent
} from "./chunk-LRAXKTS3.js";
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

// src/app/home/doctor/home/home.component.ts
var HomeComponent = class _HomeComponent {
  static {
    this.\u0275fac = function HomeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HomeComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 5, vars: 1, consts: [[1, "patientDashboard", "mt-4"], [1, "container-fluid"], [3, "chartAuth"], [1, "tableWrapper"]], template: function HomeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275element(2, "app-chartview", 2);
        \u0275\u0275elementStart(3, "div", 3);
        \u0275\u0275element(4, "app-patient-history");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("chartAuth", "Doctor");
      }
    }, dependencies: [SharedModule, ChartviewComponent, PatientHistoryComponent], styles: ["\n\n.patientDashboard[_ngcontent-%COMP%] {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n/*# sourceMappingURL=home.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "src\\app\\home\\doctor\\home\\home.component.ts", lineNumber: 13 });
})();
export {
  HomeComponent
};
//# sourceMappingURL=chunk-DSGBURZF.js.map
