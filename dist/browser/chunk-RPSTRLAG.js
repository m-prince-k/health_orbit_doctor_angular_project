import {
  PatientService
} from "./chunk-IQFQ6GZJ.js";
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
  MatProgressSpinner,
  MatSelect,
  MatTooltip,
  NgControlStatus,
  NgControlStatusGroup,
  SharedModule,
  ToasterService,
  Validators,
  ɵNgNoValidate
} from "./chunk-6KKJVXVL.js";
import {
  DatePipe,
  UpperCasePipe
} from "./chunk-6I2U4332.js";
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Inject,
  Input,
  Output,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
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
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-BHQEO4K2.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-CIDBZ36H.js";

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
var _AddCodesComponent = class _AddCodesComponent {
  constructor(data) {
    this.data = data;
    this.patientService = inject(PatientService);
    this.taosterService = inject(ToasterService);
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
            this.taosterService.showToaster({
              title: "Success",
              message: "New codes added successfully "
            }, "success-light");
            this.coseMode(true);
          }
        },
        error: (err) => {
          this.taosterService.showToaster({
            title: "Error",
            message: err.error.message
          }, "error-light");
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
};
_AddCodesComponent.\u0275fac = function AddCodesComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AddCodesComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA));
};
_AddCodesComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddCodesComponent, selectors: [["app-add-codes"]], decls: 38, vars: 10, consts: [[1, "addNewCodesWrapper", "p-3"], [1, "container-fluid"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "btn", 3, "click", "mat-dialog-close"], [3, "formGroup"], [1, "row"], [1, "col-12", "col-sm-12", "col-md-6", "col-lg-6", "my-2"], [1, "control-label"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "Enter patient Id", "type", "text", "formControlName", "patient_id", 3, "disabled"], [1, "error-msg"], ["matInput", "", "placeholder", "Enter code", "type", "text", "formControlName", "code"], [1, "col-12", "col-ms-12", "col-md-12", "col-lg-12", "my-2"], ["matInput", "", "placeholder", "Enter citation", "type", "text", "formControlName", "description"], [1, "col-12", "my-2"], ["matInput", "", "placeholder", "review", "type", "text", "formControlName", "notes", "rows", "1"], ["type", "button", 1, "btn", "submit-btn", "w-100", 3, "click"], ["formControlName", "type", "placeholder", "Select your template", 3, "disabled"], ["value", "cpt"], ["value", "icd"]], template: function AddCodesComponent_Template(rf, ctx) {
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
}, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatError, MatIcon, MatDialogClose, MatSelect, MatOption, UpperCasePipe], encapsulation: 2 });
var AddCodesComponent = _AddCodesComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AddCodesComponent, [{
    type: Component,
    args: [{ selector: "app-add-codes", imports: [SharedModule], template: `<div class="addNewCodesWrapper p-3">
    <div class="container-fluid">
        <h3 class="d-flex align-items-center justify-content-between">Add New {{data.codeType |uppercase}} Code
            <button class="btn" [mat-dialog-close]="false" (click)="coseMode(false)"><mat-icon>close</mat-icon></button>
        </h3>

        <form [formGroup]="addCodeForm">
            <div class="row">
                <div class="row">
                    <div class="col-12 col-sm-12 col-md-6 col-lg-6 my-2">
                        <mat-label class="control-label">Patient Id</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="Enter patient Id" type="text" formControlName="patient_id"
                                [disabled]="patientId ? true :false" />
                        </mat-form-field>
                        @if(addCodeForm.get('patient_id')?.hasError('required') &&
                        addCodeForm.get('patient_id')?.touched){
                        <mat-error class="error-msg">Please enter patient id</mat-error>
                        }
                    </div>
                    <div class="col-12 col-sm-12 col-md-6 col-lg-6 my-2">
                        <mat-label class="control-label">Code</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="Enter code" type="text" formControlName="code" />
                        </mat-form-field>
                        @if(addCodeForm.get('code')?.hasError('required') &&
                        addCodeForm.get('code')?.touched){
                        <mat-error class="error-msg">Please enter code</mat-error>
                        }
                    </div>
                </div>


                <div class="row">
                    <div class="col-12 col-ms-12 col-md-12 col-lg-12 my-2">
                        <mat-label class="control-label">Citation</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="Enter citation" type="text" formControlName="description" />
                        </mat-form-field>
                        @if(addCodeForm.get('description')?.hasError('required') &&
                        addCodeForm.get('description')?.touched){
                        <mat-error class="error-msg">Please enter citation</mat-error>
                        }
                    </div>
                    @if(!patientId){ <div class="col-12 col-ms-12 col-md-12 col-lg-12 my-2">
                        <mat-label class="control-label">Type</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <mat-select formControlName="type" placeholder="Select your template"
                                [disabled]="patientId ? true:false">
                                <mat-option value="cpt">CPT</mat-option>
                                <mat-option value="icd">ICD</mat-option>
                            </mat-select>
                        </mat-form-field>
                        @if(addCodeForm.get('type')?.hasError('required') &&
                        addCodeForm.get('type')?.touched){
                        <mat-error class="error-msg">Please select type</mat-error>
                        }
                    </div>
                    }
                </div>

                <div class="col-12 my-2">
                    <mat-label class="control-label">Review</mat-label>
                    <mat-form-field appearance="outline" class="form-field">
                        <textarea matInput placeholder="review" type="text" formControlName="notes" rows="1"></textarea>
                    </mat-form-field>
                </div>
            </div>
        </form>
        <button class="btn submit-btn w-100" type="button" (click)="addCode()">Save</button>
    </div>
</div>` }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddCodesComponent, { className: "AddCodesComponent", filePath: "src/app/shared/components/add-codes/add-codes.component.ts", lineNumber: 15 });
})();

// src/app/shared/components/transcript-thred/transcript-thred.component.ts
function TranscriptThredComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 20);
    \u0275\u0275listener("click", function TranscriptThredComponent_Conditional_13_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showCitationsfn());
    });
    \u0275\u0275text(1, "View Citations");
    \u0275\u0275elementEnd();
  }
}
function TranscriptThredComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 19);
  }
  if (rf & 2) {
    \u0275\u0275property("diameter", 50);
  }
}
var _TranscriptThredComponent = class _TranscriptThredComponent {
  constructor() {
    this.optimizedTranscriptValue = "";
    this.isContentEditable = false;
    this.transcriptValue = "";
    this.isLoading = false;
    this.showCitations = new EventEmitter();
    this.copyToClipBoard = new EventEmitter();
  }
  ngOnInit() {
  }
  panelOpenState() {
  }
  showCitationsfn() {
    this.showCitations.emit();
  }
  copyToClipBoardfn(type) {
    this.copyToClipBoard.emit(type);
  }
};
_TranscriptThredComponent.\u0275fac = function TranscriptThredComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TranscriptThredComponent)();
};
_TranscriptThredComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TranscriptThredComponent, selectors: [["transcript-thred"]], inputs: { optimizedTranscriptValue: "optimizedTranscriptValue", isContentEditable: "isContentEditable", transcriptValue: "transcriptValue", isLoading: "isLoading", transcriptData: "transcriptData", citation: "citation" }, outputs: { showCitations: "showCitations", copyToClipBoard: "copyToClipBoard" }, features: [\u0275\u0275ProvidersFeature([DatePipe])], decls: 25, vars: 8, consts: [[1, "row", "mt-3", "transcript_box"], [1, "col-12", "title_header"], [1, "time"], [1, "audio_file"], ["controls", ""], [3, "src"], [1, "transcriptWrapper", "h-100", "col-12", "col-sm-12", "col-md-6", "col-lg-6"], [1, "row"], [1, "col-6"], [1, "control-label"], [1, "col-6", "d-flex", "align-items-center", "justify-content-end"], ["type", "button", 1, "btn"], ["matTooltip", "copy", 1, "btn", "copy-btn", "p-0", "mb-1", 3, "click"], ["src", "../../../../assets/copy.svg", "alt", "copy"], [1, "original-transcript", 3, "innerHTML", "id"], [1, "optimizedtranscriptWrapper", "h-100", "col-12", "col-sm-12", "col-md-6", "col-lg-6"], [1, "control-label", "d-flex", "align-items-center"], [1, "loaderWrapper"], [1, "optimized-transcript", "suggestionBox", 3, "innerHTML", "contentEditable"], ["strokeWidth", "6", 1, "loader", 3, "diameter"], ["type", "button", 1, "btn", 3, "click"]], template: function TranscriptThredComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 3)(5, "audio", 4);
    \u0275\u0275element(6, "source", 5);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 6)(8, "div", 7)(9, "div", 8)(10, "mat-label", 9);
    \u0275\u0275text(11, "Transcript");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 10);
    \u0275\u0275template(13, TranscriptThredComponent_Conditional_13_Template, 2, 0, "a", 11);
    \u0275\u0275elementStart(14, "button", 12);
    \u0275\u0275listener("click", function TranscriptThredComponent_Template_button_click_14_listener() {
      return ctx.copyToClipBoardfn("transcript");
    });
    \u0275\u0275element(15, "img", 13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(16, "div", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 15)(18, "div", 7)(19, "div", 8)(20, "mat-label", 16);
    \u0275\u0275text(21, "Optimized Transcript ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 17);
    \u0275\u0275element(23, "div", 18);
    \u0275\u0275template(24, TranscriptThredComponent_Conditional_24_Template, 1, 1, "mat-spinner", 19);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx.transcriptData == null ? null : ctx.transcriptData.created_at, " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("src", ctx.transcriptData == null ? null : ctx.transcriptData.file_url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx.citation && ctx.citation.length ? 13 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("innerHTML", ctx.transcriptValue, \u0275\u0275sanitizeHtml)("id", "trnascriptBox-" + (ctx.transcriptData == null ? null : ctx.transcriptData.index));
    \u0275\u0275advance(7);
    \u0275\u0275property("innerHTML", ctx.optimizedTranscriptValue, \u0275\u0275sanitizeHtml)("contentEditable", ctx.isContentEditable);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.isLoading ? 24 : -1);
  }
}, dependencies: [SharedModule, MatLabel, MatTooltip, MatProgressSpinner], styles: ["\n\n.transcript_box[_ngcontent-%COMP%] {\n  background-color: rgba(196, 154, 255, 0.1);\n  padding: 20px;\n  border-radius: 4px;\n  border: 1px solid #ddd;\n}\n.transcript_box[_ngcontent-%COMP%]   .title_header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-bottom: 1px solid #ddd;\n  padding-bottom: 10px;\n  margin-bottom: 10px;\n}\n.transcript_box[_ngcontent-%COMP%]   .loaderWrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.transcript_box[_ngcontent-%COMP%]   .loaderWrapper[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n}\n.transcript_box[_ngcontent-%COMP%]   .original-transcript[_ngcontent-%COMP%] {\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  overflow-y: auto;\n  min-height: 272px;\n  max-height: 272px;\n  padding: 20px;\n  background-color: #fff;\n}\n.transcript_box[_ngcontent-%COMP%]   .optimizedtranscriptWrapper[_ngcontent-%COMP%]   .optimizedtranscriptControl[_ngcontent-%COMP%] {\n  position: relative;\n}\n.transcript_box[_ngcontent-%COMP%]   .suggestionBox[_ngcontent-%COMP%] {\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  overflow-y: auto;\n  min-height: 272px;\n  max-height: 272px;\n  position: relative;\n  padding: 20px;\n  background-color: #fff;\n}\n.transcript_box[_ngcontent-%COMP%]   .highlight[_ngcontent-%COMP%] {\n  color: red !important;\n}"], changeDetection: 0 });
var TranscriptThredComponent = _TranscriptThredComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TranscriptThredComponent, [{
    type: Component,
    args: [{ selector: "transcript-thred", imports: [SharedModule], providers: [DatePipe], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="row mt-3 transcript_box">\r
    <div class="col-12 title_header">\r
        <div class="time">\r
            {{transcriptData?.created_at}}\r
        </div>\r
        <div class="audio_file">\r
            <audio controls>\r
                <source [src]="transcriptData?.file_url">\r
            </audio>\r
        </div>\r
    </div>\r
    <div class="transcriptWrapper h-100 col-12 col-sm-12 col-md-6 col-lg-6">\r
        <div class="row">\r
            <div class="col-6">\r
                <mat-label class="control-label">Transcript</mat-label>\r
            </div>\r
            <div class="col-6 d-flex align-items-center justify-content-end">\r
                @if(citation && citation.length){\r
                <a class="btn" type="button" (click)="showCitationsfn()">View\r
                    Citations</a>\r
                }\r
                <button class="btn copy-btn p-0 mb-1" (click)="copyToClipBoardfn('transcript')" matTooltip="copy">\r
                    <img src="../../../../assets/copy.svg" alt="copy">\r
                </button>\r
            </div>\r
        </div>\r
        <div [innerHTML]="transcriptValue" class="original-transcript" [id]="'trnascriptBox-' + transcriptData?.index"></div>\r
    </div>\r
    <div class="optimizedtranscriptWrapper h-100 col-12 col-sm-12 col-md-6 col-lg-6">\r
        <div class="row">\r
            <div class="col-6">\r
                <mat-label class="control-label d-flex align-items-center">Optimized Transcript\r
                    <!-- <mat-icon class="ms-1" style="font-size: 16px;">info_outline</mat-icon> -->\r
                </mat-label>\r
            </div>\r
        </div>\r
        <div class="loaderWrapper">\r
            <div class="optimized-transcript suggestionBox" [innerHTML]="optimizedTranscriptValue"\r
                [contentEditable]="isContentEditable">\r
            </div>\r
            @if(isLoading){\r
            <mat-spinner class="loader" strokeWidth="6" [diameter]="50"></mat-spinner>\r
            }\r
        </div>\r
    </div>\r
</div>`, styles: ["/* src/app/shared/components/transcript-thred/transcript-thred.component.scss */\n.transcript_box {\n  background-color: rgba(196, 154, 255, 0.1);\n  padding: 20px;\n  border-radius: 4px;\n  border: 1px solid #ddd;\n}\n.transcript_box .title_header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-bottom: 1px solid #ddd;\n  padding-bottom: 10px;\n  margin-bottom: 10px;\n}\n.transcript_box .loaderWrapper {\n  position: relative;\n}\n.transcript_box .loaderWrapper .loader {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n}\n.transcript_box .original-transcript {\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  overflow-y: auto;\n  min-height: 272px;\n  max-height: 272px;\n  padding: 20px;\n  background-color: #fff;\n}\n.transcript_box .optimizedtranscriptWrapper .optimizedtranscriptControl {\n  position: relative;\n}\n.transcript_box .suggestionBox {\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  overflow-y: auto;\n  min-height: 272px;\n  max-height: 272px;\n  position: relative;\n  padding: 20px;\n  background-color: #fff;\n}\n.transcript_box .highlight {\n  color: red !important;\n}\n"] }]
  }], () => [], { optimizedTranscriptValue: [{
    type: Input
  }], isContentEditable: [{
    type: Input
  }], transcriptValue: [{
    type: Input
  }], isLoading: [{
    type: Input
  }], transcriptData: [{
    type: Input
  }], showCitations: [{
    type: Output
  }], copyToClipBoard: [{
    type: Output
  }], citation: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TranscriptThredComponent, { className: "TranscriptThredComponent", filePath: "src/app/shared/components/transcript-thred/transcript-thred.component.ts", lineNumber: 13 });
})();

export {
  AddCodesComponent,
  TranscriptThredComponent
};
