import {
  DoctorService
} from "./chunk-JO6DYWRP.js";
import {
  Role
} from "./chunk-X55ZLKDK.js";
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
  MatDialog,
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
  ActivatedRoute,
  Router
} from "./chunk-XR75TZKI.js";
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2
} from "./chunk-IAZ5COUM.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-KBUIKKCC.js";

// src/app/home/admin/create-prompt/create-prompt.component.ts
function CreatePromptComponent_Conditional_9_Conditional_5_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275property("value", item_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r3 == null ? null : item_r3.key);
  }
}
function CreatePromptComponent_Conditional_9_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, CreatePromptComponent_Conditional_9_Conditional_5_For_1_Template, 2, 2, "mat-option", 16, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r1.promptList);
  }
}
function CreatePromptComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "mat-label", 8);
    \u0275\u0275text(2, "Select prompt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-form-field", 9)(4, "mat-select", 15);
    \u0275\u0275listener("selectionChange", function CreatePromptComponent_Conditional_9_Template_mat_select_selectionChange_4_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSelectionChange($event));
    });
    \u0275\u0275template(5, CreatePromptComponent_Conditional_9_Conditional_5_Template, 2, 0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.promptList && ctx_r1.promptList.length ? 5 : -1);
  }
}
function CreatePromptComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 11);
    \u0275\u0275text(1, "Prompt name is required");
    \u0275\u0275elementEnd();
  }
}
function CreatePromptComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 11);
    \u0275\u0275text(1, "Prompt text is required");
    \u0275\u0275elementEnd();
  }
}
function CreatePromptComponent_Conditional_29_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275property("value", item_r4.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r4.title);
  }
}
function CreatePromptComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, CreatePromptComponent_Conditional_29_For_1_Template, 2, 2, "mat-option", 16, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r1.promptTemplate);
  }
}
function CreatePromptComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 11);
    \u0275\u0275text(1, "Template type is required");
    \u0275\u0275elementEnd();
  }
}
function CreatePromptComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function CreatePromptComponent_Conditional_31_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updatePrompt(ctx_r1.promptData.promptdata.id));
    });
    \u0275\u0275text(1, "Update");
    \u0275\u0275elementEnd();
  }
}
function CreatePromptComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function CreatePromptComponent_Conditional_32_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createPrompt());
    });
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
var CreatePromptComponent = class _CreatePromptComponent {
  constructor(data) {
    this.data = data;
    this.apiService = inject(DoctorService);
    this.router = inject(Router);
    this.activatedRoute = inject(ActivatedRoute);
    this.toasterService = inject(ToastrService);
    this.modalService = inject(MatDialog);
    this.patientService = inject(PatientService);
    this.dialogRef = inject(MatDialogRef, { optional: true });
    this.doctorService = inject(DoctorService);
    this.promptList = [];
    this.pagination = {
      search_key: "",
      search_column: "",
      order: "desc",
      page: 1
    };
    this.showPrompt = false;
    if (this.data) {
      this.promptData = this.data;
    }
  }
  ngOnInit() {
    this.initForm();
    const role = localStorage.getItem("role");
    if (role === Role.organisation) {
      this.showPrompt = true;
      this.loadPromptHIstoryForOrg(this.pagination);
    } else {
      this.loadPromptHIstory(this.pagination);
    }
    this.retrievePromptType();
    if (this.promptData?.isEdit) {
      this.patchValue();
    }
  }
  retrievePromptType() {
    this.apiService.retrievePromptType().pipe().subscribe({
      next: (response) => {
        if (response.data.length) {
          this.promptTemplate = response.data;
        }
      }
    });
  }
  patchValue() {
    this.createPromptForm.get("key")?.setValue(this.promptData.promptdata.promptName);
    this.createPromptForm.get("value")?.setValue(this.promptData.promptdata.text);
    this.createPromptForm.get("type")?.setValue(+this.promptData.promptdata.typeId);
  }
  initForm() {
    this.createPromptForm = new FormGroup({
      key: new FormControl("", [Validators.required]),
      value: new FormControl("", [Validators.required]),
      type: new FormControl("", [Validators.required])
    });
  }
  createPrompt() {
    if (this.createPromptForm.valid) {
      const payload = __spreadProps(__spreadValues({}, this.createPromptForm.value), {
        type: this.createPromptForm.get("type").value
      });
      this.apiService.createPrompt(payload).subscribe({
        next: (response) => {
          if (response && response.status === 200) {
            this.toasterService.success("Prompt Added Successfully");
            this.closeModel(true);
          }
        },
        error: (err) => {
          this.toasterService.success(err?.error?.message);
        }
      });
    } else {
      this.createPromptForm.markAllAsTouched();
      this.createPromptForm.markAsDirty();
    }
  }
  updatePrompt(promptId) {
    if (this.createPromptForm.valid) {
      const payload = __spreadProps(__spreadValues({}, this.createPromptForm.value), { prompt_id: promptId });
      this.apiService.updatePrompt(promptId, payload).subscribe({
        next: (response) => {
          if (response && response.status === 200) {
            this.toasterService.success("Prompt Updated Successfully");
            this.closeModel(true);
          }
        },
        error: (err) => {
          this.toasterService.success(err?.error?.message);
        }
      });
    } else {
      this.createPromptForm.markAllAsTouched();
      this.createPromptForm.markAsDirty();
    }
  }
  closeModel(value) {
    this.dialogRef?.close(value);
  }
  loadPromptHIstory(payload) {
    this.doctorService.retrievePromptList(payload).subscribe({
      next: (response) => {
        if (response) {
          this.promptList = response?.data;
        }
      }
    });
  }
  loadPromptHIstoryForOrg(payload) {
    this.doctorService.retrievePromptforOrg(payload).subscribe({
      next: (response) => {
        if (response) {
          this.promptList = response?.data;
        }
      }
    });
  }
  onSelectionChange(event) {
    const value = event.value;
    this.createPromptForm.get("value")?.setValue(value?.value);
    this.createPromptForm.get("type")?.setValue(+value?.type);
    this.createPromptForm.get("type")?.disable();
  }
  static {
    this.\u0275fac = function CreatePromptComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CreatePromptComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA, 8));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CreatePromptComponent, selectors: [["app-create-prompt"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 33, vars: 10, consts: [[1, "createPromptWrapper"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "btn", 3, "click", "mat-dialog-close"], [1, "container-fluid"], [1, "promptForm", 3, "formGroup"], [1, "row"], [1, "col-12", "my-3"], [1, "form-group"], [1, "control-label"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "Prompt name", "formControlName", "key", "autocomplete", "off"], [1, "error-msg", "mt-2"], ["matInput", "", "placeholder", "Prompt text", "formControlName", "value", "autocomplete", "off", "rows", "4"], ["formControlName", "type", "placeholder", "Select your template type"], [1, "btn", "submit-btn", "w-100"], ["placeholder", "Select your prompt", 3, "selectionChange"], [3, "value"], [1, "btn", "submit-btn", "w-100", 3, "click"]], template: function CreatePromptComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275elementStart(3, "button", 2);
        \u0275\u0275listener("click", function CreatePromptComponent_Template_button_click_3_listener() {
          return ctx.closeModel(false);
        });
        \u0275\u0275elementStart(4, "mat-icon");
        \u0275\u0275text(5, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(6, "div", 3)(7, "form", 4)(8, "div", 5);
        \u0275\u0275template(9, CreatePromptComponent_Conditional_9_Template, 6, 1, "div", 6);
        \u0275\u0275elementStart(10, "div", 6)(11, "div", 7)(12, "mat-label", 8);
        \u0275\u0275text(13, "Template name");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "mat-form-field", 9);
        \u0275\u0275element(15, "input", 10);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(16, CreatePromptComponent_Conditional_16_Template, 2, 0, "mat-error", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "div", 6)(18, "div", 7)(19, "mat-label", 8);
        \u0275\u0275text(20, "Prompt text");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "mat-form-field", 9);
        \u0275\u0275element(22, "textarea", 12);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(23, CreatePromptComponent_Conditional_23_Template, 2, 0, "mat-error", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "div", 6)(25, "mat-label", 8);
        \u0275\u0275text(26, "Template type");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "mat-form-field", 9)(28, "mat-select", 13);
        \u0275\u0275template(29, CreatePromptComponent_Conditional_29_Template, 2, 0);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(30, CreatePromptComponent_Conditional_30_Template, 2, 0, "mat-error", 11);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(31, CreatePromptComponent_Conditional_31_Template, 2, 0, "button", 14)(32, CreatePromptComponent_Conditional_32_Template, 2, 0, "button", 14);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_4_0;
        let tmp_5_0;
        let tmp_7_0;
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2("", ctx.promptData.isEdit ? "Update" : "Create", " Prompt ", ctx.promptData.isEdit ? "Details" : "", " ");
        \u0275\u0275advance();
        \u0275\u0275property("mat-dialog-close", true);
        \u0275\u0275advance(4);
        \u0275\u0275property("formGroup", ctx.createPromptForm);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.showPrompt ? 9 : -1);
        \u0275\u0275advance(7);
        \u0275\u0275conditional(((tmp_4_0 = ctx.createPromptForm.get("key")) == null ? null : tmp_4_0.hasError("required")) && ((tmp_4_0 = ctx.createPromptForm.get("key")) == null ? null : tmp_4_0.touched) ? 16 : -1);
        \u0275\u0275advance(7);
        \u0275\u0275conditional(((tmp_5_0 = ctx.createPromptForm.get("value")) == null ? null : tmp_5_0.hasError("required")) && ((tmp_5_0 = ctx.createPromptForm.get("value")) == null ? null : tmp_5_0.touched) ? 23 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275conditional(ctx.promptTemplate && ctx.promptTemplate.length ? 29 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(((tmp_7_0 = ctx.createPromptForm.get("type")) == null ? null : tmp_7_0.hasError("required")) && ((tmp_7_0 = ctx.createPromptForm.get("type")) == null ? null : tmp_7_0.touched) ? 30 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.promptData && ctx.promptData.isEdit ? 31 : 32);
      }
    }, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatError, MatIcon, MatDialogClose, MatSelect, MatOption], styles: ["\n\n.createPromptWrapper[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n/*# sourceMappingURL=create-prompt.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CreatePromptComponent, { className: "CreatePromptComponent", filePath: "src\\app\\home\\admin\\create-prompt\\create-prompt.component.ts", lineNumber: 18 });
})();

export {
  CreatePromptComponent
};
//# sourceMappingURL=chunk-ZAWVWZWO.js.map
