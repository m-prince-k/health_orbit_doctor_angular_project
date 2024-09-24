import {
  ToastrService
} from "./chunk-UA3TCM6P.js";
import {
  PatientService
} from "./chunk-PBF3JQ7X.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  MAT_DIALOG_DATA,
  MatDialogClose,
  MatDialogRef,
  MatError,
  MatFormField,
  MatIcon,
  MatInput,
  MatLabel,
  MatOption,
  MatSelect,
  NgControlStatus,
  NgControlStatusGroup,
  SharedModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-QXCWWFIZ.js";
import {
  UpperCasePipe
} from "./chunk-QGOMQCPU.js";
import {
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-IAZ5COUM.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-KBUIKKCC.js";

// src/app/shared/components/add-codes/add-codes.component.ts
function AddCodesComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 10);
    \u0275\u0275text(1, "Please enter patient id");
    \u0275\u0275elementEnd();
  }
}
function AddCodesComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 10);
    \u0275\u0275text(1, "Please enter code");
    \u0275\u0275elementEnd();
  }
}
function AddCodesComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 10);
    \u0275\u0275text(1, "Please enter citation");
    \u0275\u0275elementEnd();
  }
}
function AddCodesComponent_Conditional_30_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 10);
    \u0275\u0275text(1, "Please select type");
    \u0275\u0275elementEnd();
  }
}
function AddCodesComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "mat-label", 7);
    \u0275\u0275text(2, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-form-field", 8)(4, "mat-select", 17)(5, "mat-option", 18);
    \u0275\u0275text(6, "CPT");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-option", 19);
    \u0275\u0275text(8, "ICD");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(9, AddCodesComponent_Conditional_30_Conditional_9_Template, 2, 0, "mat-error", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.patientId ? true : false);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(((tmp_2_0 = ctx_r0.addCodeForm.get("type")) == null ? null : tmp_2_0.hasError("required")) && ((tmp_2_0 = ctx_r0.addCodeForm.get("type")) == null ? null : tmp_2_0.touched) ? 9 : -1);
  }
}
var AddCodesComponent = class _AddCodesComponent {
  constructor(data) {
    this.data = data;
    this.patientService = inject(PatientService);
    this.taosterService = inject(ToastrService);
    this.dialogRef = inject(MatDialogRef, { optional: true });
    if (this.data.patientId) {
      this.patientId = this.data.patientId;
      this.patentModel_id = this.data?.patentModel_id;
    }
  }
  ngOnInit() {
    this.initForm();
    if (this.patientId) {
      this.addCodeForm.get("patient_id")?.setValue(this.patientId);
      this.addCodeForm.get("type")?.setValue(this.data.codeType);
      this.addCodeForm.get("patient_id")?.disable();
    }
  }
  initForm() {
    this.addCodeForm = new FormGroup({
      patient_id: new FormControl("", [Validators.required]),
      code: new FormControl("", [Validators.required]),
      description: new FormControl("", [Validators.required]),
      type: new FormControl("", [Validators.required]),
      notes: new FormControl("")
    });
  }
  addCode() {
    if (this.addCodeForm.valid) {
      let payload = __spreadProps(__spreadValues({}, this.addCodeForm.value), { patient_id: this.patentModel_id || this.patientId });
      this.patientService.addNewCodes(payload).pipe().subscribe({
        next: (response) => {
          if (response) {
            this.taosterService.success("New codes added successfully ");
            this.coseMode(true);
          }
        },
        error: (err) => {
          this.taosterService.error(err.error.message);
        }
      });
    } else {
      this.addCodeForm.markAsDirty();
      this.addCodeForm.markAllAsTouched();
    }
  }
  coseMode(value) {
    this.dialogRef?.close(value);
  }
  static {
    this.\u0275fac = function AddCodesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AddCodesComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddCodesComponent, selectors: [["app-add-codes"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 38, vars: 10, consts: [[1, "addNewCodesWrapper", "p-3"], [1, "container-fluid"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "btn", 3, "click", "mat-dialog-close"], [3, "formGroup"], [1, "row"], [1, "col-12", "col-sm-12", "col-md-6", "col-lg-6", "my-2"], [1, "control-label"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "Enter patient Id", "type", "text", "formControlName", "patient_id", 3, "disabled"], [1, "error-msg"], ["matInput", "", "placeholder", "Enter code", "type", "text", "formControlName", "code"], [1, "col-12", "col-ms-12", "col-md-12", "col-lg-12", "my-2"], ["matInput", "", "placeholder", "Enter citation", "type", "text", "formControlName", "description"], [1, "col-12", "my-2"], ["matInput", "", "placeholder", "review", "type", "text", "formControlName", "notes", "rows", "1"], ["type", "button", 1, "btn", "submit-btn", "w-100", 3, "click"], ["formControlName", "type", "placeholder", "Select your template", 3, "disabled"], ["value", "cpt"], ["value", "icd"]], template: function AddCodesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h3", 2);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "uppercase");
        \u0275\u0275elementStart(5, "button", 3);
        \u0275\u0275listener("click", function AddCodesComponent_Template_button_click_5_listener() {
          return ctx.coseMode(false);
        });
        \u0275\u0275elementStart(6, "mat-icon");
        \u0275\u0275text(7, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(8, "form", 4)(9, "div", 5)(10, "div", 5)(11, "div", 6)(12, "mat-label", 7);
        \u0275\u0275text(13, "Patient Id");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "mat-form-field", 8);
        \u0275\u0275element(15, "input", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275template(16, AddCodesComponent_Conditional_16_Template, 2, 0, "mat-error", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "div", 6)(18, "mat-label", 7);
        \u0275\u0275text(19, "Code");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "mat-form-field", 8);
        \u0275\u0275element(21, "input", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275template(22, AddCodesComponent_Conditional_22_Template, 2, 0, "mat-error", 10);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "div", 5)(24, "div", 12)(25, "mat-label", 7);
        \u0275\u0275text(26, "Citation");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "mat-form-field", 8);
        \u0275\u0275element(28, "input", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275template(29, AddCodesComponent_Conditional_29_Template, 2, 0, "mat-error", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275template(30, AddCodesComponent_Conditional_30_Template, 10, 2, "div", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "div", 14)(32, "mat-label", 7);
        \u0275\u0275text(33, "Review");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "mat-form-field", 8);
        \u0275\u0275element(35, "textarea", 15);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(36, "button", 16);
        \u0275\u0275listener("click", function AddCodesComponent_Template_button_click_36_listener() {
          return ctx.addCode();
        });
        \u0275\u0275text(37, "Save");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_4_0;
        let tmp_5_0;
        let tmp_6_0;
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("Add New ", \u0275\u0275pipeBind1(4, 8, ctx.data.codeType), " Code ");
        \u0275\u0275advance(2);
        \u0275\u0275property("mat-dialog-close", false);
        \u0275\u0275advance(3);
        \u0275\u0275property("formGroup", ctx.addCodeForm);
        \u0275\u0275advance(7);
        \u0275\u0275property("disabled", ctx.patientId ? true : false);
        \u0275\u0275advance();
        \u0275\u0275conditional(((tmp_4_0 = ctx.addCodeForm.get("patient_id")) == null ? null : tmp_4_0.hasError("required")) && ((tmp_4_0 = ctx.addCodeForm.get("patient_id")) == null ? null : tmp_4_0.touched) ? 16 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275conditional(((tmp_5_0 = ctx.addCodeForm.get("code")) == null ? null : tmp_5_0.hasError("required")) && ((tmp_5_0 = ctx.addCodeForm.get("code")) == null ? null : tmp_5_0.touched) ? 22 : -1);
        \u0275\u0275advance(7);
        \u0275\u0275conditional(((tmp_6_0 = ctx.addCodeForm.get("description")) == null ? null : tmp_6_0.hasError("required")) && ((tmp_6_0 = ctx.addCodeForm.get("description")) == null ? null : tmp_6_0.touched) ? 29 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.patientId ? 30 : -1);
      }
    }, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatError, MatIcon, MatDialogClose, MatSelect, MatOption, UpperCasePipe] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddCodesComponent, { className: "AddCodesComponent", filePath: "src\\app\\shared\\components\\add-codes\\add-codes.component.ts", lineNumber: 16 });
})();

export {
  AddCodesComponent
};
//# sourceMappingURL=chunk-EN3UIB24.js.map
