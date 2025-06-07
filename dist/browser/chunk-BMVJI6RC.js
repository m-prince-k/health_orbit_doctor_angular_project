import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-BHQEO4K2.js";
import "./chunk-CIDBZ36H.js";

// src/app/home/admin/create-specialization/create-specialization.component.ts
var _CreateSpecializationComponent = class _CreateSpecializationComponent {
};
_CreateSpecializationComponent.\u0275fac = function CreateSpecializationComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CreateSpecializationComponent)();
};
_CreateSpecializationComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CreateSpecializationComponent, selectors: [["app-create-specialization"]], decls: 2, vars: 0, template: function CreateSpecializationComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "create-specialization works!");
    \u0275\u0275elementEnd();
  }
}, encapsulation: 2 });
var CreateSpecializationComponent = _CreateSpecializationComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CreateSpecializationComponent, [{
    type: Component,
    args: [{ selector: "app-create-specialization", imports: [], template: "<p>create-specialization works!</p>\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CreateSpecializationComponent, { className: "CreateSpecializationComponent", filePath: "src/app/home/admin/create-specialization/create-specialization.component.ts", lineNumber: 9 });
})();
export {
  CreateSpecializationComponent
};
