import {
  DoctorListComponent
} from "./chunk-WTGAOWQK.js";
import "./chunk-SYJCUXWC.js";
import {
  ChartviewComponent
} from "./chunk-6F2E6POI.js";
import "./chunk-3MBIAXQN.js";
import "./chunk-KAOTVO76.js";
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

// src/app/home/organisation/dashboard/dashboard.component.ts
var _DashboardComponent = class _DashboardComponent {
};
_DashboardComponent.\u0275fac = function DashboardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DashboardComponent)();
};
_DashboardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], decls: 5, vars: 2, consts: [[1, "organisationDashboard"], [1, "container-fluid"], [3, "chartAuth"], [1, "tableWrapper"], [3, "isDashboard"]], template: function DashboardComponent_Template(rf, ctx) {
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
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardComponent, [{
    type: Component,
    args: [{ selector: "app-dashboard", imports: [SharedModule, ChartviewComponent, DoctorListComponent], template: `<div class="organisationDashboard">\r
    <div class="container-fluid">\r
        <app-chartview [chartAuth]="'Organisation'"></app-chartview>\r
        <div class="tableWrapper">\r
            <app-doctor-list [isDashboard]="true"></app-doctor-list>\r
        </div>\r
    </div>\r
</div>`, styles: ["/* src/app/home/organisation/dashboard/dashboard.component.scss */\n.organisationDashboard {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "src/app/home/organisation/dashboard/dashboard.component.ts", lineNumber: 12 });
})();
export {
  DashboardComponent
};
