import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  SharedModule
} from "./chunk-6KKJVXVL.js";
import {
  Component,
  Inject,
  Optional,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-BHQEO4K2.js";

// src/app/shared/components/confirm/confirm.component.ts
var _ConfirmComponent = class _ConfirmComponent {
  constructor(confirmData) {
    this.confirmData = confirmData;
    this.dialogRef = inject(MatDialogRef, { optional: true });
  }
  ngOnInit() {
  }
  closeModel(value) {
    this.dialogRef?.close(value);
  }
};
_ConfirmComponent.\u0275fac = function ConfirmComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ConfirmComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA, 8));
};
_ConfirmComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConfirmComponent, selectors: [["app-confirm"]], decls: 17, vars: 4, consts: [[1, "patient-consent"], [1, "heading"], [1, "title"], [1, "close-btn"], ["src", "assets/icons/dr-home/patient-session/close.svg", "alt", "close", 3, "click"], [1, "model-body", "text-center"], ["src", "assets/icons/danger.svg", 1, "mb-3"], [1, "body-medium", "mb-0"], [1, "model-footer"], ["type", "button", 1, "cancel", 3, "click"], [1, "body", "m-0"], ["type", "button", 1, "start", 3, "click"]], template: function ConfirmComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 3)(5, "img", 4);
    \u0275\u0275listener("click", function ConfirmComponent_Template_img_click_5_listener() {
      return ctx.closeModel(false);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "div", 5);
    \u0275\u0275element(7, "img", 6);
    \u0275\u0275elementStart(8, "p", 7);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 8)(11, "button", 9);
    \u0275\u0275listener("click", function ConfirmComponent_Template_button_click_11_listener() {
      return ctx.closeModel(true);
    });
    \u0275\u0275elementStart(12, "p", 10);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "button", 11);
    \u0275\u0275listener("click", function ConfirmComponent_Template_button_click_14_listener() {
      return ctx.closeModel(false);
    });
    \u0275\u0275elementStart(15, "p", 10);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.confirmData.title);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx.confirmData.message);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx.confirmData.secondaryBtnText);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.confirmData.primaryBtnText);
  }
}, dependencies: [SharedModule], styles: ["\n\n.patient-consent[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px;\n}\n.patient-consent[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n}\n.patient-consent[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 24px;\n  border-top: 1px solid #E3DFE7;\n  border-bottom: 1px solid #E3DFE7;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%]   .danger-img[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%]   .consent[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-footer[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  justify-content: flex-end;\n  padding: 12px 18px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-footer[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  background: transparent;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121B3;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-footer[_ngcontent-%COMP%]   .start[_ngcontent-%COMP%] {\n  background: #4121B3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n}"] });
var ConfirmComponent = _ConfirmComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConfirmComponent, [{
    type: Component,
    args: [{ selector: "app-confirm", imports: [SharedModule], template: '<div class="patient-consent">\r\n    <div class="heading">\r\n        <div class="title">{{confirmData.title}}</div>\r\n        <div class="close-btn"><img src="assets/icons/dr-home/patient-session/close.svg" alt="close"\r\n                (click)="closeModel(false)">\r\n        </div>\r\n    </div>\r\n    <div class="model-body text-center">\r\n        <img src="assets/icons/danger.svg" class="mb-3"/>\r\n        <p class="body-medium mb-0">{{confirmData.message}}</p>\r\n    </div>\r\n    <div class="model-footer">\r\n        <button class="cancel" type="button" (click)="closeModel(true)">\r\n            <p class="body m-0">{{confirmData.secondaryBtnText}}</p>\r\n        </button>\r\n        <button class="start" type="button" (click)="closeModel(false)">\r\n            <p class="body m-0">{{confirmData.primaryBtnText}}</p>\r\n        </button>\r\n    </div>\r\n</div>', styles: ["/* src/app/shared/components/confirm/confirm.component.scss */\n.patient-consent .heading {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px;\n}\n.patient-consent .heading .title {\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n}\n.patient-consent .heading .close-btn {\n  cursor: pointer;\n}\n.patient-consent .model-body {\n  text-align: center;\n  padding: 24px;\n  border-top: 1px solid #E3DFE7;\n  border-bottom: 1px solid #E3DFE7;\n}\n.patient-consent .model-body .danger-img {\n  margin-bottom: 12px;\n}\n.patient-consent .model-body .description {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n}\n.patient-consent .model-body .consent mat-checkbox {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n}\n.patient-consent .model-footer {\n  display: flex;\n  gap: 10px;\n  justify-content: flex-end;\n  padding: 12px 18px;\n}\n.patient-consent .model-footer .cancel {\n  background: transparent;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121B3;\n}\n.patient-consent .model-footer .start {\n  background: #4121B3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n}\n"] }]
  }], () => [{ type: void 0, decorators: [{
    type: Optional
  }, {
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConfirmComponent, { className: "ConfirmComponent", filePath: "src/app/shared/components/confirm/confirm.component.ts", lineNumber: 19 });
})();

export {
  ConfirmComponent
};
