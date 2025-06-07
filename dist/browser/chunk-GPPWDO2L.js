import {
  ChartviewComponent
} from "./chunk-6F2E6POI.js";
import "./chunk-3MBIAXQN.js";
import {
  PatientHistoryComponent
} from "./chunk-SOTY6IYM.js";
import "./chunk-AZXVNF2Q.js";
import "./chunk-IQFQ6GZJ.js";
import "./chunk-7BCVM662.js";
import "./chunk-2GICYEBV.js";
import {
  SharedModule
} from "./chunk-6KKJVXVL.js";
import "./chunk-V7IHUSW6.js";
import "./chunk-HMEL6CAM.js";
import "./chunk-6I2U4332.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty
} from "./chunk-BHQEO4K2.js";
import "./chunk-CIDBZ36H.js";

// src/app/home/doctor/home/home.component.ts
var _HomeComponent = class _HomeComponent {
};
_HomeComponent.\u0275fac = function HomeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomeComponent)();
};
_HomeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], decls: 5, vars: 1, consts: [[1, "patientDashboard", "mt-4"], [1, "container-fluid"], [3, "chartAuth"], [1, "tableWrapper"]], template: function HomeComponent_Template(rf, ctx) {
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
}, dependencies: [SharedModule, ChartviewComponent, PatientHistoryComponent], styles: ["\n\n.patientDashboard[_ngcontent-%COMP%] {\n  max-width: 1800px;\n  margin: 0 auto;\n}"] });
var HomeComponent = _HomeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomeComponent, [{
    type: Component,
    args: [{ selector: "app-home", imports: [SharedModule, ChartviewComponent, PatientHistoryComponent], template: `<div class="patientDashboard mt-4">\r
    <div class="container-fluid">\r
        <app-chartview [chartAuth]="'Doctor'"></app-chartview>\r
        <div class="tableWrapper">\r
            <app-patient-history></app-patient-history>\r
        </div>\r
\r
    </div>\r
</div>`, styles: ["/* src/app/home/doctor/home/home.component.scss */\n.patientDashboard {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "src/app/home/doctor/home/home.component.ts", lineNumber: 12 });
})();
export {
  HomeComponent
};
