import {
  InitialsPipe
} from "./chunk-AH3SGFVH.js";
import {
  ConversationService
} from "./chunk-RTGDCVZP.js";
import {
  capitalizeValidator
} from "./chunk-KAOTVO76.js";
import {
  DateService
} from "./chunk-AZXVNF2Q.js";
import {
  CommonService
} from "./chunk-7BCVM662.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  MAT_DATE_LOCALE,
  MAT_DIALOG_DATA,
  MatAccordion,
  MatAutocomplete,
  MatAutocompleteModule,
  MatAutocompleteTrigger,
  MatChipGrid,
  MatChipInput,
  MatChipRemove,
  MatChipRow,
  MatChipsModule,
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
  MatDialog,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatError,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
  MatFormField,
  MatFormFieldModule,
  MatHint,
  MatInput,
  MatLabel,
  MatOption,
  MatProgressSpinner,
  MatSelect,
  MatSuffix,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  ReactiveFormsModule,
  SharedModule,
  ToasterService,
  Validators,
  ɵNgNoValidate
} from "./chunk-6KKJVXVL.js";
import {
  EncryptionService
} from "./chunk-HMEL6CAM.js";
import {
  CommonModule,
  DatePipe,
  HttpClient,
  NgClass,
  NgForOf,
  Router,
  TitleCasePipe,
  environment
} from "./chunk-6I2U4332.js";
import {
  ChangeDetectorRef,
  Component,
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Inject,
  Injectable,
  Input,
  Optional,
  Output,
  Subject,
  ViewChild,
  debounceTime,
  inject,
  model,
  setClassMetadata,
  signal,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction4,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-BHQEO4K2.js";
import {
  __async,
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-CIDBZ36H.js";

// src/app/shared/constant/options.modal.ts
var userOptions;
(function(userOptions2) {
  userOptions2["Add_Patient"] = "Add patient personal details";
  userOptions2["Add_Symptoms"] = "Add symptoms";
  userOptions2["Add_Appointment"] = "Add appointment details";
  userOptions2["Set_Appointment"] = "Set an Appointment";
  userOptions2["Follow_UP"] = "Start Followup Consultation";
  userOptions2["Show_HIstory"] = "Show Consultation History";
  userOptions2["submit_Followup"] = "submit followup";
  userOptions2["ADD_Patient_Details"] = "Add Patient Details";
})(userOptions || (userOptions = {}));
var optionValue;
(function(optionValue2) {
  optionValue2["Add_Patient_value"] = '<form>\n                    <p class="body m-0">Patient personal details :</p>\n                    <p class="body m-0"><label for="patientName">Patient Name - <input type="text" class="hiddenFormControl" id="patientName" name="patientName"/></label></p>\n                    <p class="body m-0"><label for="gender">Gender - <input type="text" class="hiddenFormControl" id="gender" name="gender"/></label></p>\n                    <p class="body m-0"><label for="age">Age - <input type="text" class="hiddenFormControl" id="age" name="age"/></label></p>\n                    <p class="body m-0"><label for="location">Location - <input type="text" class="hiddenFormControl" id="location" name="location"/></label></p>\n                    <p class="body m-0"><label for="patientType">Patient Type - <input type="text" class="hiddenFormControl" id="patientType" name="patientType"/></label></p>\n                </form>';
  optionValue2["Add_Symtomps"] = '<form><p class="body m-0"><label for="symptoms">Add symptoms (separated by comma) - <input type="text" class="hiddenFormControl" id="symptoms" name="symptoms"/></label></p></form>';
  optionValue2["Add_Appointment"] = '<form>\n                    <p class="body m-0">Patient appointment details :</p>\n                    <p class="body m-0"><label for="patientType">Patient Type - <input type="text" class="hiddenFormControl" id="patientType" name="patientType"/></label></p>\n                    <p class="body m-0"><label for="docterName">Doctor Name (Use &#64; to see the list of doctors) - <input type="text" class="hiddenFormControl" id="docterName" name="docterName"/></label></p>\n                    <p class="body m-0"><label for="timeSlot">Time Slot - <input type="text" class="hiddenFormControl" id="timeSlot" name="timeSlot"/></label></p>\n                </form>';
})(optionValue || (optionValue = {}));
var conversationOptions;
(function(conversationOptions2) {
  conversationOptions2["Start_New_Conversation"] = "Start New Consultation";
  conversationOptions2["Follow_Up_Conversation"] = "Follow up Conversation";
  conversationOptions2["Show_Consultation_History"] = "Show Consultation History";
})(conversationOptions || (conversationOptions = {}));

// src/app/shared/components/search-dropdown/search-dropdown.component.ts
var _c0 = ["symptomInput"];
function SearchDropdownComponent_For_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-chip-row", 9);
    \u0275\u0275listener("removed", function SearchDropdownComponent_For_7_Conditional_0_Template_mat_chip_row_removed_0_listener() {
      \u0275\u0275restoreView(_r2);
      const $index_r3 = \u0275\u0275nextContext().$index;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.remove($index_r3));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 10);
    \u0275\u0275text(3, " X ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const symptom_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", symptom_r5, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "remove " + symptom_r5);
  }
}
function SearchDropdownComponent_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SearchDropdownComponent_For_7_Conditional_0_Template, 4, 2, "mat-chip-row");
  }
  if (rf & 2) {
    const symptom_r5 = ctx.$implicit;
    \u0275\u0275conditional(symptom_r5 ? 0 : -1);
  }
}
function SearchDropdownComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("value", item_r6)("disabled", ctx_r3.symptomsArrayselected().includes(item_r6));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r6);
  }
}
var _SearchDropdownComponent = class _SearchDropdownComponent {
  constructor() {
    this.inputChangeSubject = new Subject();
    this.changedetectionRef = inject(ChangeDetectorRef);
    this.symtomsArray = [
      "Aid and chemical burns",
      "Allergies",
      "Animal and human bites",
      "Ankle problems",
      "Back problems",
      "Blisters",
      "Bowel incontinence",
      "Breast pain",
      "Breast swelling in men",
      "Breathlessness and cancer",
      "Burns and scalds",
      "Calf problems",
      "Cancer related fatigue",
      "Catarrh",
      "Chronic pain",
      "Constipation",
      "Cold sore",
      "Cough",
      "Cuts and grazes",
      "Chest pain",
      "Dehydration",
      "Diarrhoea",
      "Dizziness (lightheadedness)",
      "Dry mouth",
      "Earache",
      "Eating and digestion with cancer",
      "Elbow problems",
      "Farting",
      "Feeling of something in your throat (Globus)",
      "Fever in adults",
      "Fever in children",
      "Flu",
      "Foot problems",
      "Genital symptoms",
      "Hair loss and cancer",
      "High fever",
      "Headaches",
      "Hearing loss",
      "Hip problems",
      "Indigestion",
      "Insect bites and stings",
      "Itchy bottom",
      "Itching",
      "Knee problems",
      "Living well with COPD",
      "Living with chronic pain",
      "Migraine",
      "Mouth ulcer",
      "Neck problems",
      "Nipple discharge",
      "Nipple inversion (inside out nipple)",
      "Nosebleed",
      "Pain and cancer",
      "Skin rashes in children",
      "Shortness of breath",
      "Shoulder problems",
      "Skin rashes in children",
      "Soft tissue injury advice",
      "Sore throat",
      "Stomach ache and abdominal pain",
      "Sunburn",
      "Swollen glands",
      "Testicular lumps and swellings",
      "Thigh problems",
      "Tick bites",
      "Tinnitus",
      "Toothache",
      "Urinary incontinence",
      "Urinary incontinence in women",
      "Urinary tract infection (UTI)",
      "Urinary tract infection (UTI) in children",
      "Vaginal discharge",
      "Vertigo",
      "Vomiting in adults",
      "Vomiting in children and babies",
      "Warts and verrucas",
      "Warts and verrucas",
      "Wrist, hand and finger problems"
    ];
    this.selectedSymptoms = model("");
    this.symptomsArrayselected = signal([]);
    this.filteredSymptoms = [];
    this.inputChangeSubject.pipe(debounceTime(0)).subscribe((value) => this.filterSymptoms(value));
  }
  onInputChange(target) {
    const searchValue = target?.value || "";
    this.inputChangeSubject.next(searchValue);
  }
  filterSymptoms(searchValue) {
    const lastEnteredValue = searchValue.split(",").pop()?.trim().toLowerCase();
    if (lastEnteredValue) {
      this.filteredSymptoms = this.symtomsArray.filter((symptom) => symptom.toLowerCase().includes(lastEnteredValue));
    } else {
      this.filteredSymptoms = [...this.symtomsArray];
    }
  }
  ngOnInit() {
    this.getControl();
    this.filteredSymptoms = [...this.symtomsArray];
  }
  add(event) {
    const value = (event.value || "").trim();
    if (value) {
      this.symptomsArrayselected.update((symptom) => [...symptom, value]);
    }
    this.selectedSymptoms.set("");
    this.symptomInput.nativeElement.value = "";
  }
  remove(symptom) {
    this.symptomsArrayselected().splice(symptom, 1);
    if (!this.symptomsArrayselected().length) {
      this.control.setValue(null);
    }
  }
  selected(event) {
    this.symptomsArrayselected.update((symptom) => [...symptom, event.option.viewValue]);
    event.option.deselect();
    this.symptomInput.nativeElement.value = "";
    this.control.setValue(this.symptomsArrayselected());
  }
  getControl() {
    this.control = this.formgroup.get(this.formcontrolname);
  }
};
_SearchDropdownComponent.\u0275fac = function SearchDropdownComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SearchDropdownComponent)();
};
_SearchDropdownComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SearchDropdownComponent, selectors: [["app-search-dropdown"]], viewQuery: function SearchDropdownComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.symptomInput = _t.first);
  }
}, inputs: { formgroup: "formgroup", formcontrolname: "formcontrolname", selectedSymptoms: [1, "selectedSymptoms"] }, outputs: { selectedSymptoms: "selectedSymptomsChange" }, decls: 14, vars: 4, consts: [["chipGrid", ""], ["symptomInput", ""], ["auto", "matAutocomplete"], [3, "formGroup"], [1, "custom-form-field", "w-100", "p-0"], ["aria-label", "Fruit selection", 3, "formControlName"], ["placeholder", "Select or enter symptoms", 3, "matChipInputTokenEnd", "input", "matChipInputFor", "matAutocomplete"], [3, "optionSelected"], [3, "value", "disabled"], [3, "removed"], ["matChipRemove", ""]], template: function SearchDropdownComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "mat-form-field", 4)(2, "mat-label");
    \u0275\u0275text(3, "Symptoms (Please press Enter after typing your symptom or select one from the provided list)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-chip-grid", 5, 0);
    \u0275\u0275repeaterCreate(6, SearchDropdownComponent_For_7_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(8, "input", 6, 1);
    \u0275\u0275listener("matChipInputTokenEnd", function SearchDropdownComponent_Template_input_matChipInputTokenEnd_8_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.add($event));
    })("input", function SearchDropdownComponent_Template_input_input_8_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onInputChange($event.target));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "mat-autocomplete", 7, 2);
    \u0275\u0275listener("optionSelected", function SearchDropdownComponent_Template_mat_autocomplete_optionSelected_10_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.selected($event));
    });
    \u0275\u0275repeaterCreate(12, SearchDropdownComponent_For_13_Template, 2, 3, "mat-option", 8, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const chipGrid_r7 = \u0275\u0275reference(5);
    const auto_r8 = \u0275\u0275reference(11);
    \u0275\u0275property("formGroup", ctx.formgroup);
    \u0275\u0275advance(4);
    \u0275\u0275property("formControlName", ctx.formcontrolname);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx.symptomsArrayselected());
    \u0275\u0275advance(2);
    \u0275\u0275property("matChipInputFor", chipGrid_r7)("matAutocomplete", auto_r8);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx.filteredSymptoms);
  }
}, dependencies: [ReactiveFormsModule, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, CommonModule, MatAutocompleteModule, MatAutocomplete, MatOption, MatAutocompleteTrigger, MatChipsModule, MatChipGrid, MatChipInput, MatChipRemove, MatChipRow, MatFormFieldModule, MatFormField, MatLabel], encapsulation: 2 });
var SearchDropdownComponent = _SearchDropdownComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchDropdownComponent, [{
    type: Component,
    args: [{ selector: "app-search-dropdown", imports: [ReactiveFormsModule, CommonModule, MatAutocompleteModule, MatChipsModule, MatFormFieldModule], template: `<div [formGroup]="formgroup">\r
  <mat-form-field class="custom-form-field w-100 p-0">\r
    <mat-label>Symptoms (Please press Enter after typing your symptom or select one from the provided list)</mat-label>\r
    <mat-chip-grid #chipGrid aria-label="Fruit selection" [formControlName]="formcontrolname">\r
      @for (symptom of symptomsArrayselected(); track $index) {\r
      @if(symptom){\r
      <mat-chip-row (removed)="remove($index)">\r
        {{symptom}}\r
        <button matChipRemove [attr.aria-label]="'remove ' + symptom">\r
          X\r
        </button>\r
      </mat-chip-row>\r
      }\r
\r
      }\r
      <input placeholder="Select or enter symptoms" [matChipInputFor]="chipGrid" [matAutocomplete]="auto"\r
        (matChipInputTokenEnd)="add($event)" (input)="onInputChange($event.target)" #symptomInput  />\r
    </mat-chip-grid>\r
    <mat-autocomplete #auto="matAutocomplete" (optionSelected)="selected($event)">\r
      @for (item of filteredSymptoms; track $index) {\r
      <mat-option [value]="item" [disabled]="symptomsArrayselected().includes(item)">{{item}}</mat-option>\r
      }\r
    </mat-autocomplete>\r
  </mat-form-field>\r
</div>` }]
  }], () => [], { formgroup: [{
    type: Input
  }], formcontrolname: [{
    type: Input
  }], symptomInput: [{
    type: ViewChild,
    args: ["symptomInput"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SearchDropdownComponent, { className: "SearchDropdownComponent", filePath: "src/app/shared/components/search-dropdown/search-dropdown.component.ts", lineNumber: 16 });
})();

// src/app/shared/enum/addPatient.ts
var AddPaitent;
(function(AddPaitent2) {
  AddPaitent2["ADD_PATIENT"] = "new patient";
  AddPaitent2["PATIENT_DETAILS"] = "patient details";
  AddPaitent2["CONSULTATION"] = "consultation start";
})(AddPaitent || (AddPaitent = {}));
var ProcessStatus;
(function(ProcessStatus2) {
  ProcessStatus2["ADD_NEW_PATIENT"] = "Add New Patient";
  ProcessStatus2["START_CONSULTATION"] = "Start Consultation";
  ProcessStatus2["EDIT_PATIENT"] = "Edit Patient";
})(ProcessStatus || (ProcessStatus = {}));

// src/app/shared/components/patient-form/patient-form.service.ts
var _PatientFormService = class _PatientFormService {
  constructor() {
    this.ADD_PATIENT = "add-patient/separate";
    this.CHECK_EXISTING_PATIENT = "patient";
    this.EDIT_PATIENT = "update-patient";
    this.httpClient = inject(HttpClient);
  }
  addNewPatient(payload) {
    return this.httpClient.post(`${environment.url}${this.ADD_PATIENT}`, payload);
  }
  checkExistingPatient(atientId = "") {
    return this.httpClient.get(`${environment.url}${this.CHECK_EXISTING_PATIENT}/${atientId}`);
  }
  updateExistingPatient(payload) {
    return this.httpClient.post(`${environment.url}${this.EDIT_PATIENT}`, payload);
  }
};
_PatientFormService.\u0275fac = function PatientFormService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PatientFormService)();
};
_PatientFormService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PatientFormService, factory: _PatientFormService.\u0275fac, providedIn: "root" });
var PatientFormService = _PatientFormService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PatientFormService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/shared/directives/max-length.directive.ts
var _MaxLengthDirective = class _MaxLengthDirective {
  constructor(el) {
    this.el = el;
  }
  onInputChange(event) {
    const input = this.el.nativeElement;
    const value = input.value;
    const sanitizedValue = value.replace(/[^0-9]/g, "");
    if (sanitizedValue.length > this.maxLength) {
      input.value = sanitizedValue.slice(0, this.maxLength);
    } else {
      input.value = sanitizedValue;
    }
    if (input.value !== value) {
      event.stopPropagation();
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }
};
_MaxLengthDirective.\u0275fac = function MaxLengthDirective_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _MaxLengthDirective)(\u0275\u0275directiveInject(ElementRef));
};
_MaxLengthDirective.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _MaxLengthDirective, selectors: [["", "appMaxLength", ""]], hostBindings: function MaxLengthDirective_HostBindings(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275listener("input", function MaxLengthDirective_input_HostBindingHandler($event) {
      return ctx.onInputChange($event);
    });
  }
}, inputs: { maxLength: [0, "appMaxLength", "maxLength"] } });
var MaxLengthDirective = _MaxLengthDirective;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MaxLengthDirective, [{
    type: Directive,
    args: [{
      selector: "[appMaxLength]",
      standalone: true
    }]
  }], () => [{ type: ElementRef }], { maxLength: [{
    type: Input,
    args: ["appMaxLength"]
  }], onInputChange: [{
    type: HostListener,
    args: ["input", ["$event"]]
  }] });
})();

// src/app/shared/components/patient-form/patient-form.component.ts
function PatientFormComponent_Conditional_0_Case_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient id is required");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_3_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Invalid patient id");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_3_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient id is too long");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_3_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient id is too short");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_3_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.responseMessage);
  }
}
function PatientFormComponent_Conditional_0_Case_3_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is required");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_3_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Invalid patient name");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_3_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is too long");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_3_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is too short");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_3_For_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const blood_r5 = ctx.$implicit;
    \u0275\u0275property("value", blood_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(blood_r5);
  }
}
function PatientFormComponent_Conditional_0_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "mat-form-field", 10)(2, "mat-label");
    \u0275\u0275text(3, " Patient Id");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 11);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_3_Template_input_keydown_4_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    })("input", function PatientFormComponent_Conditional_0_Case_3_Template_input_input_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.isExistingPatient = false;
      return \u0275\u0275resetView(ctx_r2.responseMessage = "");
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, PatientFormComponent_Conditional_0_Case_3_Conditional_5_Template, 2, 0, "mat-error", 12)(6, PatientFormComponent_Conditional_0_Case_3_Conditional_6_Template, 2, 0, "mat-error", 12)(7, PatientFormComponent_Conditional_0_Case_3_Conditional_7_Template, 2, 0, "mat-error", 12)(8, PatientFormComponent_Conditional_0_Case_3_Conditional_8_Template, 2, 0, "mat-error", 12)(9, PatientFormComponent_Conditional_0_Case_3_Conditional_9_Template, 2, 1, "p", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 9)(11, "div", 14)(12, "mat-form-field", 10)(13, "mat-label");
    \u0275\u0275text(14, " Patient Name (Enter first and last name)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 15);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_3_Template_input_keydown_15_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(16, PatientFormComponent_Conditional_0_Case_3_Conditional_16_Template, 2, 0, "mat-error", 12)(17, PatientFormComponent_Conditional_0_Case_3_Conditional_17_Template, 2, 0, "mat-error", 12)(18, PatientFormComponent_Conditional_0_Case_3_Conditional_18_Template, 2, 0, "mat-error", 12)(19, PatientFormComponent_Conditional_0_Case_3_Conditional_19_Template, 2, 0, "mat-error", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 9)(21, "div", 14)(22, "mat-form-field", 10)(23, "mat-label");
    \u0275\u0275text(24, " Gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "mat-select", 16);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_3_Template_mat_select_keydown_25_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementStart(26, "mat-option", 17);
    \u0275\u0275text(27, "Male");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "mat-option", 17);
    \u0275\u0275text(29, "Female");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "mat-option", 17);
    \u0275\u0275text(31, "Other");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(32, "div", 9)(33, "div", 14)(34, "mat-form-field", 10)(35, "mat-label");
    \u0275\u0275text(36, "Date of birth");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "input", 18);
    \u0275\u0275listener("dateChange", function PatientFormComponent_Conditional_0_Case_3_Template_input_dateChange_37_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onDateChange($event));
    })("focus", function PatientFormComponent_Conditional_0_Case_3_Template_input_focus_37_listener() {
      \u0275\u0275restoreView(_r2);
      const picker_r4 = \u0275\u0275reference(42);
      return \u0275\u0275resetView(picker_r4.open());
    })("keydown", function PatientFormComponent_Conditional_0_Case_3_Template_input_keydown_37_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "mat-hint");
    \u0275\u0275text(39, "YYYY/MM/DD");
    \u0275\u0275elementEnd();
    \u0275\u0275element(40, "mat-datepicker-toggle", 19)(41, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(43, "div", 9)(44, "div", 14)(45, "mat-form-field", 10)(46, "mat-label");
    \u0275\u0275text(47, "Age (Yrs)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function PatientFormComponent_Conditional_0_Case_3_Template_input_ngModelChange_48_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.age, $event) || (ctx_r2.age = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_3_Template_input_keydown_48_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(49, "div", 9)(50, "div", 14)(51, "mat-form-field", 10)(52, "mat-label");
    \u0275\u0275text(53, "Height (cm)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "input", 21);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_3_Template_input_keydown_54_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(55, "div", 9)(56, "div", 14)(57, "mat-form-field", 10)(58, "mat-label");
    \u0275\u0275text(59, "Weight (kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "input", 22);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_3_Template_input_keydown_60_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(61, "div", 9)(62, "div", 14)(63, "mat-form-field", 10)(64, "mat-label");
    \u0275\u0275text(65, "Blood Group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "mat-select", 23);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_3_Template_mat_select_keydown_66_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275repeaterCreate(67, PatientFormComponent_Conditional_0_Case_3_For_68_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(69, "div", 9)(70, "div", 14)(71, "mat-form-field", 10)(72, "mat-label");
    \u0275\u0275text(73, "Patient Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "mat-select", 24);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_3_Template_mat_select_keydown_74_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementStart(75, "mat-option", 17);
    \u0275\u0275text(76, "In-Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "mat-option", 17);
    \u0275\u0275text(78, "Out-Patient");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(79, "div", 9)(80, "div", 14);
    \u0275\u0275element(81, "app-search-dropdown", 25);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const picker_r4 = \u0275\u0275reference(42);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientId", "required", ctx_r2.addPatientForm) ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientId", "invalidId", ctx_r2.addPatientForm) ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientId", "maxlength", ctx_r2.addPatientForm) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientId", "minlength", ctx_r2.addPatientForm) ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isExistingPatient ? 9 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "required", ctx_r2.addPatientForm) ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "invalidName", ctx_r2.addPatientForm) ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "maxlength", ctx_r2.addPatientForm) ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "minlength", ctx_r2.addPatientForm) ? 19 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275property("value", "male");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", "female");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", "other");
    \u0275\u0275advance(7);
    \u0275\u0275property("matDatepicker", picker_r4)("min", ctx_r2.minDate)("max", ctx_r2.maxDate)("placeholder", ctx_r2.dobPlaceHolder);
    \u0275\u0275advance(3);
    \u0275\u0275property("for", picker_r4);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.age);
    \u0275\u0275advance(6);
    \u0275\u0275property("appMaxLength", 3);
    \u0275\u0275advance(6);
    \u0275\u0275property("appMaxLength", 3);
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r2.bloodGroup);
    \u0275\u0275advance(8);
    \u0275\u0275property("value", 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 2);
    \u0275\u0275advance(4);
    \u0275\u0275property("formgroup", ctx_r2.addPatientForm)("formcontrolname", "symptoms");
  }
}
function PatientFormComponent_Conditional_0_Case_4_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is required");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_4_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Invalid patient name");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_4_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is too long");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_4_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is too short");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 14)(2, "mat-form-field", 10)(3, "mat-label");
    \u0275\u0275text(4, " Patient Name (Enter first and last name)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 15);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_4_Conditional_0_Template_input_keydown_5_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, PatientFormComponent_Conditional_0_Case_4_Conditional_0_Conditional_6_Template, 2, 0, "mat-error", 12)(7, PatientFormComponent_Conditional_0_Case_4_Conditional_0_Conditional_7_Template, 2, 0, "mat-error", 12)(8, PatientFormComponent_Conditional_0_Case_4_Conditional_0_Conditional_8_Template, 2, 0, "mat-error", 12)(9, PatientFormComponent_Conditional_0_Case_4_Conditional_0_Conditional_9_Template, 2, 0, "mat-error", 12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "required", ctx_r2.addPatientForm) ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "invalidName", ctx_r2.addPatientForm) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "maxlength", ctx_r2.addPatientForm) ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "minlength", ctx_r2.addPatientForm) ? 9 : -1);
  }
}
function PatientFormComponent_Conditional_0_Case_4_Conditional_1_For_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const blood_r9 = ctx.$implicit;
    \u0275\u0275property("value", blood_r9);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(blood_r9);
  }
}
function PatientFormComponent_Conditional_0_Case_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 14)(2, "mat-form-field", 10)(3, "mat-label");
    \u0275\u0275text(4, " Gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-select", 16);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_4_Conditional_1_Template_mat_select_keydown_5_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementStart(6, "mat-option", 17);
    \u0275\u0275text(7, "Male");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "mat-option", 17);
    \u0275\u0275text(9, "Female");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-option", 17);
    \u0275\u0275text(11, "Other");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(12, "div", 9)(13, "div", 14)(14, "mat-form-field", 10)(15, "mat-label");
    \u0275\u0275text(16, "Date of birth");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "input", 18);
    \u0275\u0275listener("dateChange", function PatientFormComponent_Conditional_0_Case_4_Conditional_1_Template_input_dateChange_17_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onDateChange($event));
    })("focus", function PatientFormComponent_Conditional_0_Case_4_Conditional_1_Template_input_focus_17_listener() {
      \u0275\u0275restoreView(_r7);
      const picker_r8 = \u0275\u0275reference(22);
      return \u0275\u0275resetView(picker_r8.open());
    })("keydown", function PatientFormComponent_Conditional_0_Case_4_Conditional_1_Template_input_keydown_17_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "mat-hint");
    \u0275\u0275text(19, "YYYY/MM/DD");
    \u0275\u0275elementEnd();
    \u0275\u0275element(20, "mat-datepicker-toggle", 19)(21, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 9)(24, "div", 14)(25, "mat-form-field", 10)(26, "mat-label");
    \u0275\u0275text(27, "Age (Yrs)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "input", 26);
    \u0275\u0275twoWayListener("ngModelChange", function PatientFormComponent_Conditional_0_Case_4_Conditional_1_Template_input_ngModelChange_28_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.age, $event) || (ctx_r2.age = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_4_Conditional_1_Template_input_keydown_28_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(29, "div", 9)(30, "div", 14)(31, "mat-form-field", 10)(32, "mat-label");
    \u0275\u0275text(33, "Height (cm)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "input", 27);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_4_Conditional_1_Template_input_keydown_34_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(35, "div", 9)(36, "div", 14)(37, "mat-form-field", 10)(38, "mat-label");
    \u0275\u0275text(39, "Weight (kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "input", 28);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_4_Conditional_1_Template_input_keydown_40_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(41, "div", 9)(42, "div", 14)(43, "mat-form-field", 10)(44, "mat-label");
    \u0275\u0275text(45, "Blood Group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "mat-select", 23);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_4_Conditional_1_Template_mat_select_keydown_46_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275repeaterCreate(47, PatientFormComponent_Conditional_0_Case_4_Conditional_1_For_48_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(49, "div", 9)(50, "div", 14)(51, "mat-form-field", 10)(52, "mat-label");
    \u0275\u0275text(53, "Patient Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "mat-select", 24);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_4_Conditional_1_Template_mat_select_keydown_54_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementStart(55, "mat-option", 17);
    \u0275\u0275text(56, "In-Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "mat-option", 17);
    \u0275\u0275text(58, "Out-Patient");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(59, "div", 9)(60, "div", 14);
    \u0275\u0275element(61, "app-search-dropdown", 25);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const picker_r8 = \u0275\u0275reference(22);
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", "male");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", "female");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", "other");
    \u0275\u0275advance(7);
    \u0275\u0275property("matDatepicker", picker_r8)("min", ctx_r2.minDate)("max", ctx_r2.maxDate)("placeholder", ctx_r2.dobPlaceHolder);
    \u0275\u0275advance(3);
    \u0275\u0275property("for", picker_r8);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.age);
    \u0275\u0275advance(6);
    \u0275\u0275property("appMaxLength", 3);
    \u0275\u0275advance(6);
    \u0275\u0275property("appMaxLength", 3);
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r2.bloodGroup);
    \u0275\u0275advance(8);
    \u0275\u0275property("value", 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 2);
    \u0275\u0275advance(4);
    \u0275\u0275property("formgroup", ctx_r2.addPatientForm)("formcontrolname", "symptoms");
  }
}
function PatientFormComponent_Conditional_0_Case_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 14)(2, "mat-form-field", 10)(3, "mat-label");
    \u0275\u0275text(4, "Patient Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-select", 24);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_4_Conditional_2_Template_mat_select_keydown_5_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementStart(6, "mat-option", 17);
    \u0275\u0275text(7, "In-Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "mat-option", 17);
    \u0275\u0275text(9, "Out-Patient");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(10, "div", 9)(11, "div", 14);
    \u0275\u0275element(12, "app-search-dropdown", 25);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 2);
    \u0275\u0275advance(4);
    \u0275\u0275property("formgroup", ctx_r2.addPatientForm)("formcontrolname", "symptoms");
  }
}
function PatientFormComponent_Conditional_0_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PatientFormComponent_Conditional_0_Case_4_Conditional_0_Template, 10, 4, "div", 9)(1, PatientFormComponent_Conditional_0_Case_4_Conditional_1_Template, 62, 15)(2, PatientFormComponent_Conditional_0_Case_4_Conditional_2_Template, 13, 4);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r2.formStatus === ctx_r2.patientStatus.ADD_PATIENT ? 0 : ctx_r2.formStatus === ctx_r2.patientStatus.PATIENT_DETAILS ? 1 : ctx_r2.formStatus === ctx_r2.patientStatus.CONSULTATION ? 2 : -1);
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is required");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Invalid patient name");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is too long");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is too short");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 14)(2, "mat-form-field", 10)(3, "mat-label");
    \u0275\u0275text(4, " Patient Name (Enter first and last name)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 15);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_5_Conditional_0_Template_input_keydown_5_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, PatientFormComponent_Conditional_0_Case_5_Conditional_0_Conditional_6_Template, 2, 0, "mat-error", 12)(7, PatientFormComponent_Conditional_0_Case_5_Conditional_0_Conditional_7_Template, 2, 0, "mat-error", 12)(8, PatientFormComponent_Conditional_0_Case_5_Conditional_0_Conditional_8_Template, 2, 0, "mat-error", 12)(9, PatientFormComponent_Conditional_0_Case_5_Conditional_0_Conditional_9_Template, 2, 0, "mat-error", 12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "required", ctx_r2.addPatientForm) ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "invalidName", ctx_r2.addPatientForm) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "maxlength", ctx_r2.addPatientForm) ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "minlength", ctx_r2.addPatientForm) ? 9 : -1);
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient id is required");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Invalid patient id");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient id is too long");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient id is too short");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.responseMessage);
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is required");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Invalid patient name");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is too long");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is too short");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_1_For_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const blood_r14 = ctx.$implicit;
    \u0275\u0275property("value", blood_r14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(blood_r14);
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "mat-form-field", 10)(2, "mat-label");
    \u0275\u0275text(3, " Patient Id");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 29);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Template_input_keydown_4_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_5_Template, 2, 0, "mat-error", 12)(6, PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_6_Template, 2, 0, "mat-error", 12)(7, PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_7_Template, 2, 0, "mat-error", 12)(8, PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_8_Template, 2, 0, "mat-error", 12)(9, PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_9_Template, 2, 1, "p", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 9)(11, "div", 14)(12, "mat-form-field", 10)(13, "mat-label");
    \u0275\u0275text(14, " Patient Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 30);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Template_input_keydown_15_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(16, PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_16_Template, 2, 0, "mat-error", 12)(17, PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_17_Template, 2, 0, "mat-error", 12)(18, PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_18_Template, 2, 0, "mat-error", 12)(19, PatientFormComponent_Conditional_0_Case_5_Conditional_1_Conditional_19_Template, 2, 0, "mat-error", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 9)(21, "div", 14)(22, "mat-form-field", 10)(23, "mat-label");
    \u0275\u0275text(24, " Gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "mat-select", 16);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Template_mat_select_keydown_25_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementStart(26, "mat-option", 17);
    \u0275\u0275text(27, "Male");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "mat-option", 17);
    \u0275\u0275text(29, "Female");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "mat-option", 17);
    \u0275\u0275text(31, "Other");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(32, "div", 9)(33, "div", 14)(34, "mat-form-field", 10)(35, "mat-label");
    \u0275\u0275text(36, "Date of birth");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "input", 18);
    \u0275\u0275listener("dateChange", function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Template_input_dateChange_37_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onDateChange($event));
    })("focus", function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Template_input_focus_37_listener() {
      \u0275\u0275restoreView(_r12);
      const picker_r13 = \u0275\u0275reference(42);
      return \u0275\u0275resetView(picker_r13.open());
    })("keydown", function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Template_input_keydown_37_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "mat-hint");
    \u0275\u0275text(39, "YYYY/MM/DD");
    \u0275\u0275elementEnd();
    \u0275\u0275element(40, "mat-datepicker-toggle", 19)(41, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(43, "div", 9)(44, "div", 14)(45, "mat-form-field", 10)(46, "mat-label");
    \u0275\u0275text(47, "Age (Yrs)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "input", 31);
    \u0275\u0275twoWayListener("ngModelChange", function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Template_input_ngModelChange_48_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.age, $event) || (ctx_r2.age = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Template_input_keydown_48_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(49, "div", 9)(50, "div", 14)(51, "mat-form-field", 10)(52, "mat-label");
    \u0275\u0275text(53, "Height (cm)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "input", 32);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Template_input_keydown_54_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(55, "div", 9)(56, "div", 14)(57, "mat-form-field", 10)(58, "mat-label");
    \u0275\u0275text(59, "Weight (kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "input", 33);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Template_input_keydown_60_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(61, "div", 9)(62, "div", 14)(63, "mat-form-field", 10)(64, "mat-label");
    \u0275\u0275text(65, "Blood Group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "mat-select", 23);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_5_Conditional_1_Template_mat_select_keydown_66_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275repeaterCreate(67, PatientFormComponent_Conditional_0_Case_5_Conditional_1_For_68_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const picker_r13 = \u0275\u0275reference(42);
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientId", "required", ctx_r2.addPatientForm) ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientId", "invalidId", ctx_r2.addPatientForm) ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientId", "maxlength", ctx_r2.addPatientForm) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientId", "minlength", ctx_r2.addPatientForm) ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isExistingPatient ? 9 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "required", ctx_r2.addPatientForm) ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "invalidName", ctx_r2.addPatientForm) ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "maxlength", ctx_r2.addPatientForm) ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "minlength", ctx_r2.addPatientForm) ? 19 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275property("value", "male");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", "female");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", "other");
    \u0275\u0275advance(7);
    \u0275\u0275property("matDatepicker", picker_r13)("min", ctx_r2.minDate)("max", ctx_r2.maxDate)("placeholder", ctx_r2.dobPlaceHolder);
    \u0275\u0275advance(3);
    \u0275\u0275property("for", picker_r13);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.age);
    \u0275\u0275advance(6);
    \u0275\u0275property("appMaxLength", 3);
    \u0275\u0275advance(6);
    \u0275\u0275property("appMaxLength", 3);
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r2.bloodGroup);
  }
}
function PatientFormComponent_Conditional_0_Case_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 14)(2, "mat-form-field", 10)(3, "mat-label");
    \u0275\u0275text(4, "Patient Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-select", 24);
    \u0275\u0275listener("keydown", function PatientFormComponent_Conditional_0_Case_5_Conditional_2_Template_mat_select_keydown_5_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementStart(6, "mat-option", 17);
    \u0275\u0275text(7, "In-Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "mat-option", 17);
    \u0275\u0275text(9, "Out-Patient");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(10, "div", 9)(11, "div", 14);
    \u0275\u0275element(12, "app-search-dropdown", 25);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 2);
    \u0275\u0275advance(4);
    \u0275\u0275property("formgroup", ctx_r2.addPatientForm)("formcontrolname", "symptoms");
  }
}
function PatientFormComponent_Conditional_0_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PatientFormComponent_Conditional_0_Case_5_Conditional_0_Template, 10, 4, "div", 9)(1, PatientFormComponent_Conditional_0_Case_5_Conditional_1_Template, 69, 20)(2, PatientFormComponent_Conditional_0_Case_5_Conditional_2_Template, 13, 4);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r2.formStatus === ctx_r2.patientStatus.ADD_PATIENT ? 0 : ctx_r2.formStatus === ctx_r2.patientStatus.PATIENT_DETAILS ? 1 : ctx_r2.formStatus === ctx_r2.patientStatus.CONSULTATION ? 2 : -1);
  }
}
function PatientFormComponent_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function PatientFormComponent_Conditional_0_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.addPatientForm.reset());
    });
    \u0275\u0275text(1, "Clear All");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 7);
  }
}
function PatientFormComponent_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 8);
  }
}
function PatientFormComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "form", 2)(2, "div", 3);
    \u0275\u0275template(3, PatientFormComponent_Conditional_0_Case_3_Template, 82, 24)(4, PatientFormComponent_Conditional_0_Case_4_Template, 3, 1)(5, PatientFormComponent_Conditional_0_Case_5_Template, 3, 1);
    \u0275\u0275elementStart(6, "div", 4);
    \u0275\u0275template(7, PatientFormComponent_Conditional_0_Conditional_7_Template, 2, 0, "button", 5);
    \u0275\u0275elementStart(8, "button", 6);
    \u0275\u0275listener("click", function PatientFormComponent_Conditional_0_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.addNewPatientValidation());
    });
    \u0275\u0275template(9, PatientFormComponent_Conditional_0_Conditional_9_Template, 1, 0, "img", 7)(10, PatientFormComponent_Conditional_0_Conditional_10_Template, 1, 0, "img", 8);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.addPatientForm);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_2_0 = ctx_r2.processStatus) === ctx_r2.flowProcessStatus.EDIT_PATIENT ? 3 : tmp_2_0 === ctx_r2.flowProcessStatus.ADD_NEW_PATIENT ? 4 : tmp_2_0 === ctx_r2.flowProcessStatus.START_CONSULTATION ? 5 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.hasAnyValue() ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.addPatientForm.invalid);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.addPatientForm.valid ? 9 : 10);
  }
}
function PatientFormComponent_Conditional_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is required");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_1_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Invalid patient name");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is too long");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is too short");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 35)(2, "h1", 36);
    \u0275\u0275text(3, "Create Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 37);
    \u0275\u0275element(5, "img", 38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-dialog-content", 39)(7, "form", 40)(8, "div", 3)(9, "div", 9)(10, "div", 41)(11, "mat-label", 42);
    \u0275\u0275text(12, "Patient Name (Enter first and last name) ");
    \u0275\u0275elementStart(13, "span", 43);
    \u0275\u0275text(14, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "mat-form-field", 44);
    \u0275\u0275element(16, "input", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, PatientFormComponent_Conditional_1_Conditional_17_Template, 2, 0, "mat-error", 12)(18, PatientFormComponent_Conditional_1_Conditional_18_Template, 2, 0, "mat-error", 12)(19, PatientFormComponent_Conditional_1_Conditional_19_Template, 2, 0, "mat-error", 12)(20, PatientFormComponent_Conditional_1_Conditional_20_Template, 2, 0, "mat-error", 12);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(21, "div", 46)(22, "div", 47)(23, "button", 48)(24, "p", 49);
    \u0275\u0275listener("click", function PatientFormComponent_Conditional_1_Template_p_click_24_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.addPatient.reset());
    });
    \u0275\u0275text(25, "Clear All");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "button", 50);
    \u0275\u0275listener("click", function PatientFormComponent_Conditional_1_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.sendCreatePayload());
    });
    \u0275\u0275elementStart(27, "p", 51);
    \u0275\u0275text(28, "Create");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("formGroup", ctx_r2.addPatient);
    \u0275\u0275advance(10);
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "required", ctx_r2.addPatient) ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "invalidName", ctx_r2.addPatient) ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "maxlength", ctx_r2.addPatient) ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("patientName", "minlength", ctx_r2.addPatient) ? 20 : -1);
  }
}
function PatientFormComponent_Conditional_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is required");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_2_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Invalid patient name");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_2_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is too long");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_2_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 12);
    \u0275\u0275text(1, "Patient name is too short");
    \u0275\u0275elementEnd();
  }
}
function PatientFormComponent_Conditional_2_For_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const blood_r19 = ctx.$implicit;
    \u0275\u0275property("value", blood_r19);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(blood_r19);
  }
}
function PatientFormComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 35)(2, "h1", 36);
    \u0275\u0275text(3, "Update Patient Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 37);
    \u0275\u0275element(5, "img", 38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-dialog-content", 39)(7, "form", 40)(8, "div", 3)(9, "div", 9)(10, "div", 41)(11, "mat-label", 42);
    \u0275\u0275text(12, "Patient ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "mat-form-field", 44);
    \u0275\u0275element(14, "input", 52);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "div", 9)(16, "div", 41)(17, "mat-label", 42);
    \u0275\u0275text(18, "Patient Name (Enter first and last name) ");
    \u0275\u0275elementStart(19, "span", 43);
    \u0275\u0275text(20, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "mat-form-field", 44);
    \u0275\u0275element(22, "input", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, PatientFormComponent_Conditional_2_Conditional_23_Template, 2, 0, "mat-error", 12)(24, PatientFormComponent_Conditional_2_Conditional_24_Template, 2, 0, "mat-error", 12)(25, PatientFormComponent_Conditional_2_Conditional_25_Template, 2, 0, "mat-error", 12)(26, PatientFormComponent_Conditional_2_Conditional_26_Template, 2, 0, "mat-error", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 9)(28, "div", 3)(29, "div", 54)(30, "div", 41)(31, "mat-label", 42);
    \u0275\u0275text(32, "Gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "mat-form-field", 55)(34, "mat-select", 56)(35, "mat-option", 57);
    \u0275\u0275text(36, "Male");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "mat-option", 58);
    \u0275\u0275text(38, "Female");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "mat-option", 59);
    \u0275\u0275text(40, "Other");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(41, "div", 54)(42, "div", 41)(43, "mat-label", 42);
    \u0275\u0275text(44, "Blood Group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "mat-form-field", 55)(46, "mat-select", 60);
    \u0275\u0275repeaterCreate(47, PatientFormComponent_Conditional_2_For_48_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(49, "div", 9)(50, "div", 3)(51, "div", 54)(52, "div", 41)(53, "mat-label", 42);
    \u0275\u0275text(54, "Date of Birth");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "mat-form-field", 44)(56, "input", 61);
    \u0275\u0275listener("dateChange", function PatientFormComponent_Conditional_2_Template_input_dateChange_56_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onDateChange($event));
    })("focus", function PatientFormComponent_Conditional_2_Template_input_focus_56_listener() {
      \u0275\u0275restoreView(_r18);
      const picker_r20 = \u0275\u0275reference(61);
      return \u0275\u0275resetView(picker_r20.open());
    })("keydown", function PatientFormComponent_Conditional_2_Template_input_keydown_56_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onKeydown($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "mat-hint");
    \u0275\u0275text(58, "YYYY/MM/DD");
    \u0275\u0275elementEnd();
    \u0275\u0275element(59, "mat-datepicker-toggle", 19)(60, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(62, "div", 54)(63, "div", 41)(64, "mat-label", 42);
    \u0275\u0275text(65, "Age");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "mat-form-field", 44)(67, "input", 62);
    \u0275\u0275twoWayListener("ngModelChange", function PatientFormComponent_Conditional_2_Template_input_ngModelChange_67_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.age, $event) || (ctx_r2.age = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(68, "div", 9)(69, "div", 3)(70, "div", 54)(71, "div", 9)(72, "div", 41)(73, "mat-label", 42);
    \u0275\u0275text(74, "Height (cm)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "mat-form-field", 44);
    \u0275\u0275element(76, "input", 63);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(77, "div", 54)(78, "div", 41)(79, "mat-label", 42);
    \u0275\u0275text(80, "Weight (kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "mat-form-field", 44);
    \u0275\u0275element(82, "input", 64);
    \u0275\u0275elementEnd()()()()()()()();
    \u0275\u0275elementStart(83, "div", 46)(84, "div", 47)(85, "button", 48)(86, "p", 49);
    \u0275\u0275listener("click", function PatientFormComponent_Conditional_2_Template_p_click_86_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.editForm.reset());
    });
    \u0275\u0275text(87, "Clear All");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(88, "button", 50);
    \u0275\u0275listener("click", function PatientFormComponent_Conditional_2_Template_button_click_88_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.sendEditPayload());
    });
    \u0275\u0275elementStart(89, "p", 51);
    \u0275\u0275text(90, "Update");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const picker_r20 = \u0275\u0275reference(61);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("formGroup", ctx_r2.editForm);
    \u0275\u0275advance(16);
    \u0275\u0275conditional(ctx_r2.isInvalidInput("name", "required", ctx_r2.editForm) ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("name", "invalidName", ctx_r2.editForm) ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("name", "maxlength", ctx_r2.editForm) ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isInvalidInput("name", "minlength", ctx_r2.editForm) ? 26 : -1);
    \u0275\u0275advance(21);
    \u0275\u0275repeater(ctx_r2.bloodGroup);
    \u0275\u0275advance(9);
    \u0275\u0275property("matDatepicker", picker_r20)("min", ctx_r2.minDate)("max", ctx_r2.maxDate)("placeholder", ctx_r2.dobPlaceHolder);
    \u0275\u0275advance(3);
    \u0275\u0275property("for", picker_r20);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.age);
  }
}
var _PatientFormComponent = class _PatientFormComponent {
  constructor(mat_date_locale) {
    this.mat_date_locale = mat_date_locale;
    this.dobPlaceHolder = "YYYY/MM/DD";
    this.bloodGroup = [
      "A+",
      "A-",
      "B+",
      "B-",
      "AB+",
      "AB-",
      "O+",
      "O-"
    ];
    this.patientStatus = AddPaitent;
    this.flowProcessStatus = ProcessStatus;
    this.emitPatientDetails = new EventEmitter();
    this.refereshPatientList = new EventEmitter(false);
    this.emitThreadOption = new EventEmitter();
    this.patientService = inject(PatientFormService);
    this.router = inject(Router);
    this.conversationService = inject(ConversationService);
    this.encryptionService = inject(EncryptionService);
    this.toasterService = inject(ToasterService);
    this.dialougeService = inject(MatDialog);
    this.isExistingPatient = false;
    this.minDate = new Date(1900, 0, 1);
    this.maxDate = /* @__PURE__ */ new Date();
  }
  ngOnInit() {
    this.initForm();
    this.setFormValidation(this.formStatus);
    this.patchDetailsForEdit();
  }
  fetchExistingPatient(value) {
    this.patientService.checkExistingPatient(value).subscribe({
      next: (response) => {
        if (response && response?.status === 200) {
          this.isExistingPatient = true;
          this.responseMessage = response?.message;
        }
      },
      error: (error) => {
        if (error) {
        }
      },
      complete: () => {
      }
    });
  }
  setFormValidation(formStatus) {
    if (formStatus) {
      switch (formStatus) {
        case AddPaitent.ADD_PATIENT:
          this.addPatientForm.get("name")?.setValidators([Validators.required, Validators.minLength(3), Validators.maxLength(25)]);
          this.addPatientForm.updateValueAndValidity();
          break;
        case AddPaitent.PATIENT_DETAILS:
          this.addPatientForm.get("gender")?.setValidators([Validators.required]);
          this.addPatientForm.get("age")?.setValidators([Validators.required]);
          this.addPatientForm.get("height")?.setValidators([Validators.required]);
          this.addPatientForm.get("weight")?.setValidators([Validators.required]);
          this.addPatientForm.get("date")?.setValidators([Validators.required]);
          this.addPatientForm.get("blood")?.setValidators([Validators.required]);
          this.addPatientForm.updateValueAndValidity();
          break;
        case AddPaitent.CONSULTATION:
          this.addPatientForm.get("patient_type")?.setValidators([Validators.required]);
          this.addPatientForm.get("symptoms")?.setValidators([Validators.required]);
          this.addPatientForm.updateValueAndValidity();
          break;
        default:
          break;
      }
    }
  }
  patchDetailsForEdit() {
    if (this.componentType === "Form") {
      if (this.processStatus === this.flowProcessStatus.EDIT_PATIENT && this.patientDetails) {
        const payload = {
          name: this.patientDetails?.name,
          gender: this.patientDetails?.gender || "",
          height: this.patientDetails?.height || "",
          weight: this.patientDetails?.weight || "",
          date: this.patientDetails?.date || "",
          blood: this.patientDetails?.blood || "",
          patient_id: this.patientDetails?.patient_id || "",
          age: this.patientDetails?.age || "",
          id: this.patientDetails?.id || ""
        };
        this.addPatientForm.patchValue(payload);
        this.age = this.patientDetails?.age || 0;
      } else if (this.processStatus === ProcessStatus.START_CONSULTATION && this.formStatus === AddPaitent.PATIENT_DETAILS) {
        this.addPatientForm.get("name")?.setValue(this.conversationService.patientDetails$()?.name);
        this.addPatientForm.get("patient_id")?.setValue(this.conversationService.patientDetails$()?.patient_id);
      }
    } else {
      if (this.patientDetails) {
        this.editForm.patchValue({
          patient_id: this.patientDetails?.patient_id || "",
          gender: this.patientDetails?.gender || "",
          height: this.patientDetails?.height || "",
          weight: this.patientDetails?.weight || "",
          date: this.patientDetails?.date || "",
          blood: this.patientDetails?.blood || "",
          age: this.patientDetails?.age || "",
          id: this.patientDetails?.id || "",
          name: this.patientDetails?.name || ""
        });
      }
      this.age = this.patientDetails?.age || 0;
    }
  }
  handlePatientEdit() {
    this.patientService.updateExistingPatient(__spreadProps(__spreadValues({}, this.addPatientForm.value), { id: this.patientDetails?.id, age: this.age || 0 })).subscribe({
      next: (response) => {
        if (response && response?.status === 200) {
          this.refereshPatientList.emit(true);
        }
      },
      error: (error) => {
        if (error) {
        }
      }
    });
  }
  sendCreatePayload() {
    if (this.addPatient.invalid) {
      this.addPatient.markAllAsTouched();
      this.addPatient.markAsDirty();
      return;
    }
    if (this.isExistingPatient) {
      this.router.navigateByUrl("doctor/home/" + this.addPatientForm.get("patient_id")?.value);
    } else {
      const payload = {
        name: this.addPatient.get("patientName")?.value,
        patient_id: this.addPatient.get("patient_id")?.value || null
      };
      this.patientService.addNewPatient(payload).pipe().subscribe({
        next: (response) => {
          if (response) {
            if (response?.data?.is_existing) {
              this.isExistingPatient = true;
              this.responseMessage = response?.message;
              return;
            } else {
              this.refereshPatientList.emit(true);
            }
          }
        }
      });
    }
  }
  addNewPatientValidation() {
    switch (this.processStatus) {
      case ProcessStatus.START_CONSULTATION:
        this.handleAddPatientWithThread();
        break;
      case ProcessStatus.ADD_NEW_PATIENT:
        this.handleAddNewPatient();
        break;
      case ProcessStatus.EDIT_PATIENT:
        this.handlePatientEdit();
        break;
    }
  }
  handleAddPatientWithThread() {
    if (this.processStatus === ProcessStatus.START_CONSULTATION && this.formStatus === AddPaitent.ADD_PATIENT) {
      if (this.isExistingPatient) {
        this.router.navigateByUrl("doctor/home/" + this.addPatientForm.get("patient_id")?.value);
      } else {
        const payload = {
          name: this.addPatientForm.get("name")?.value,
          patient_id: this.addPatientForm.get("patient_id")?.value || null
        };
        this.patientService.addNewPatient(payload).pipe().subscribe({
          next: (response) => {
            if (response) {
              if (response?.data?.is_existing) {
                this.isExistingPatient = true;
                this.responseMessage = response?.message;
                return;
              } else {
                this.conversationService.patientDetails$.update((_a) => {
                  var prevValue = __objRest(_a, []);
                  return __spreadProps(__spreadValues(__spreadValues({}, prevValue), response?.data), {
                    name: this.addPatientForm.get("name")?.value,
                    patient_id: this.addPatientForm.get("patient_id")?.value,
                    id: response?.data?.id
                  });
                });
                this.conversationService.startConsultation(__spreadProps(__spreadValues({}, this.conversationService.patientDetails$()), { session_type: 1 })).subscribe({
                  next: (response2) => {
                    if (response2 && response2?.status === 200) {
                      localStorage.removeItem("last_consultation_id");
                      const last_consultation_id = this.encryptionService.encrypt(response2.data?.consultation_model_id);
                      localStorage.setItem("last_consultation_id", last_consultation_id);
                      const patientId = this.conversationService.patientDetails$()?.uuid ? this.conversationService.patientDetails$()?.uuid : this.encryptionService.getDecryptedData("patientId");
                      const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
                      localStorage.setItem("session_type", encryptSession);
                      this.conversationService.selectedLangugae.set("en");
                      this.router.navigate([`/doctor/new-consultation/${patientId}`]);
                    }
                  },
                  error: (error) => {
                    this.toasterService.showToaster({
                      title: "Error",
                      message: error?.error?.message || error.error
                    }, "error-light");
                  },
                  complete: () => {
                    this.addPatientForm.reset();
                  }
                });
              }
            }
          },
          error: (error) => {
            if (error?.status === 422) {
              this.isExistingPatient = true;
              this.responseMessage = error?.error?.message || error.error;
            }
          }
        });
      }
    } else if (this.processStatus === ProcessStatus.START_CONSULTATION && this.formStatus === AddPaitent.CONSULTATION) {
      if (this.addPatientForm.valid) {
        const payload = __spreadProps(__spreadValues({}, this.conversationService.patientDetails$()), { age: this.age || 0, symptoms: (this.addPatientForm.get("symptoms")?.value).join(""), patient_type: this.addPatientForm.get("patient_type")?.value, name: this.conversationService.patientDetails$()?.name, patient_id: this.conversationService.patientDetails$()?.patient_id, session_type: 1 });
        this.conversationService.addPatient(payload).subscribe({
          next: (response) => {
            if (response && response?.status === 200) {
              localStorage.removeItem("last_consultation_id");
              const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
              localStorage.setItem("last_consultation_id", last_consultation_id);
              const patientId = this.conversationService.patientDetails$()?.patient_id ? this.conversationService.patientDetails$()?.patient_id : this.encryptionService.getDecryptedData("patientId");
              const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
              localStorage.setItem("session_type", encryptSession);
              this.conversationService.selectedLangugae.set("en");
              this.router.navigate([`/doctor/home/${patientId}`]);
            }
          },
          error: (error) => {
            this.toasterService.showToaster({
              title: "Error",
              message: error?.error?.message || error.error
            }, "error-light");
          },
          complete: () => {
            this.addPatientForm.reset();
          }
        });
      }
    } else if (this.processStatus === ProcessStatus.START_CONSULTATION && this.formStatus === AddPaitent.PATIENT_DETAILS) {
      this.conversationService.patientDetails$.update((prevavlue) => prevavlue = __spreadProps(__spreadValues(__spreadValues({}, prevavlue), this.addPatientForm.value), { isEdited: true, age: this.age }));
      this.patientService.updateExistingPatient(__spreadProps(__spreadValues({}, this.addPatientForm.value), { age: this.age, id: this.conversationService.patientDetails$()?.id })).subscribe({
        next: (response) => {
          if (response && response?.status === 200) {
            this.conversationService.startstep.update((prevValue) => prevValue + 1);
          }
        },
        error: (error) => {
          if (error) {
          }
        }
      });
    }
  }
  handleAddNewPatient() {
    if (this.formStatus === AddPaitent.ADD_PATIENT) {
      if (this.isExistingPatient) {
        this.router.navigateByUrl("doctor/home/" + this.addPatientForm.get("patient_id")?.value);
      } else {
        const payload = {
          name: this.addPatientForm.get("name")?.value,
          patient_id: this.addPatientForm.get("patient_id")?.value
        };
        this.patientService.addNewPatient(payload).pipe().subscribe({
          next: (response) => {
            if (response) {
              if (response?.data?.is_existing) {
                this.isExistingPatient = true;
                this.responseMessage = response?.message;
                return;
              } else {
                this.router.navigateByUrl("/doctor/patient-list");
              }
            }
          },
          error: (error) => {
            if (error?.status === 422) {
              this.isExistingPatient = true;
              this.responseMessage = error?.error?.message || error.error;
            }
          }
        });
      }
    } else if (this.formStatus === AddPaitent.CONSULTATION) {
      if (this.addPatientForm.valid) {
        const payload = __spreadProps(__spreadValues({}, this.patientDetails), { age: this.age || 0, symptoms: (this.addPatientForm.get("symptoms")?.value).join(""), patient_type: this.addPatientForm.get("patient_type")?.value });
        this.conversationService.addPatient(payload).subscribe({
          next: (response) => {
            if (response && response?.status === 200) {
              localStorage.removeItem("last_consultation_id");
              const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
              localStorage.setItem("last_consultation_id", last_consultation_id);
              const patientId = this.patientDetails?.patient_id ? this.patientDetails?.patient_id : this.encryptionService.getDecryptedData("patientId");
              const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
              localStorage.setItem("session_type", encryptSession);
              this.conversationService.selectedLangugae.set("en");
              this.router.navigate([`/doctor/home/${patientId}`]);
            }
          },
          error: (error) => {
            this.toasterService.showToaster({
              title: "Error",
              message: error?.error?.message || error.error
            }, "error-light");
          },
          complete: () => {
            this.addPatientForm.reset();
          }
        });
      }
    }
  }
  initForm() {
    if (this.componentType === "Form") {
      this.addPatientForm = new FormGroup({
        name: new FormControl("", [Validators.required, capitalizeValidator()]),
        patient_id: new FormControl(),
        gender: new FormControl(),
        age: new FormControl({ value: "", disabled: true }),
        height: new FormControl(),
        weight: new FormControl(),
        date: new FormControl(),
        patient_type: new FormControl(),
        blood: new FormControl(),
        symptoms: new FormControl()
      });
    } else if (this.componentType === "AddPatientModalForm") {
      this.addPatient = new FormGroup({
        patientName: new FormControl("", [Validators.required, capitalizeValidator()]),
        patient_id: new FormControl()
      });
    } else {
      this.editForm = new FormGroup({
        patient_id: new FormControl(""),
        name: new FormControl("", [Validators.required, capitalizeValidator()]),
        gender: new FormControl(""),
        age: new FormControl({ value: "", disabled: true }),
        height: new FormControl(""),
        weight: new FormControl(""),
        date: new FormControl(),
        blood: new FormControl("")
      });
    }
  }
  hasAnyValue() {
    return Object.values(this.addPatientForm.controls).some((control) => control.value);
  }
  isInvalidInput(control, validby, formName) {
    return !!(formName.get(control)?.hasError(validby) && formName.get(control)?.touched);
  }
  switchPlaceholder() {
    switch (this.mat_date_locale) {
      case "en-US":
        this.dobPlaceHolder = "MM/DD/YYYY";
        return;
      case "en-GB":
        this.dobPlaceHolder = "DD/MM/YYYY";
        return;
      case "jp-JP":
      default:
        this.dobPlaceHolder = "YYYY/MM/DD";
    }
  }
  onKeydown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      const form = event.target.closest("form");
      const focusableElements = form?.querySelectorAll('input, select, textarea, button, [tabindex]:not([tabindex="-1"])');
      if (focusableElements) {
        const focusable = Array.prototype.slice.call(focusableElements);
        const index = focusable.indexOf(event.target);
        const nextElement = focusable[index + 1];
        if (nextElement) {
          nextElement.focus();
        }
      }
    }
  }
  calculateAge(birthDate) {
    const today = /* @__PURE__ */ new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    if (monthDifference < 0 || monthDifference === 0 && today.getDate() < birthDate.getDate()) {
      age--;
    }
    return age;
  }
  onDateChange(event) {
    const selectedDate = event.value;
    if (selectedDate) {
      this.age = this.calculateAge(selectedDate);
    }
  }
  sendEditPayload() {
    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      this.editForm.markAsDirty();
      return;
    }
    this.editFormValue = __spreadProps(__spreadValues({}, this.editForm.value), { age: this.age || 0, id: this.patientDetails?.id });
    this.emitPatientDetails.emit(this.editFormValue);
  }
};
_PatientFormComponent.\u0275fac = function PatientFormComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PatientFormComponent)(\u0275\u0275directiveInject(MAT_DATE_LOCALE));
};
_PatientFormComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PatientFormComponent, selectors: [["app-patient-form"]], inputs: { formStatus: "formStatus", processStatus: "processStatus", patientDetails: "patientDetails", componentType: "componentType" }, outputs: { emitPatientDetails: "emitPatientDetails", refereshPatientList: "refereshPatientList", emitThreadOption: "emitThreadOption" }, decls: 3, vars: 1, consts: [["picker", ""], [1, "editPatientModalWrapper"], [3, "formGroup"], [1, "row"], [1, "clear-all-inputs"], [1, "clear-all"], [1, "start-consultation", 3, "click", "disabled"], ["src", "../../../../assets/icons/dr-home/patient-session/go-active.svg", "alt", "go"], ["src", "../../../../assets/icons/dr-home/patient-session/go.svg", "alt", "go"], [1, "col-12"], ["color", "primary", 1, "custom-form-field", "w-100", "p-0"], ["type", "text", "name", "patientId", "id", "patientId", "placeholder", "GP-0103-HPRSC", "formControlName", "patient_id", "matInput", "", "id", "patientId", 1, "formControl", "patientId", 3, "keydown", "input"], [1, "error-msg"], [1, "subtitle-medium", 2, "color", "red"], [1, "form-group"], ["type", "text", "name", "patientName", "id", "patientName", "placeholder", "e.g. Rochelle Peterson *", "formControlName", "name", "id", "patientName", "matInput", "", 1, "formControl", "NewPatientplaceholder", 3, "keydown"], ["placeholder", "e.g Female *", "formControlName", "gender", "id", "gender", 1, "selectSymptomes", 3, "keydown"], [3, "value"], ["matInput", "", "formControlName", "date", "id", "dob", 3, "dateChange", "focus", "keydown", "matDatepicker", "min", "max", "placeholder"], ["matIconSuffix", "", 3, "for"], ["type", "number", "name", "age", "id", "age\n                                                ", "placeholder", "e.g. 42 *", "formControlName", "age", "matInput", "", 1, "formControl", "patientId", 3, "ngModelChange", "keydown", "ngModel"], ["type", "number", "name", "height", "id", "height\n                                            ", "placeholder", "e.g. 170 * ", "formControlName", "height", "matInput", "", 1, "formControl", "patientId", 3, "keydown", "appMaxLength"], ["type", "number", "name", "weight", "id", "weight\n                                        ", "placeholder", "e.g. 70  *", "formControlName", "weight", "matInput", "", 1, "formControl", "patientId", 3, "keydown", "appMaxLength"], ["placeholder", "e.g. O+", "formControlName", "blood", "id", "bloodGroup", 1, "selectSymptomes", 3, "keydown"], ["placeholder", "e.g In-patient *", "formControlName", "patient_type", "id", "patientType", 1, "selectSymptomes", 3, "keydown"], [3, "formgroup", "formcontrolname"], ["type", "number", "name", "age", "id", "age\n                                                    ", "placeholder", "e.g. 42 *", "formControlName", "age", "matInput", "", 1, "formControl", "patientId", 3, "ngModelChange", "keydown", "ngModel"], ["type", "number", "name", "height", "id", "height\n                                                ", "placeholder", "e.g. 170 * ", "formControlName", "height", "matInput", "", 1, "formControl", "patientId", 3, "keydown", "appMaxLength"], ["type", "number", "name", "weight", "id", "weight\n                                            ", "placeholder", "e.g. 70  *", "formControlName", "weight", "matInput", "", 1, "formControl", "patientId", 3, "keydown", "appMaxLength"], ["type", "text", "name", "patientId", "id", "patientId", "placeholder", "GP-0103-HPRSC", "formControlName", "patient_id", "matInput", "", "id", "patientId", 1, "formControl", "patientId", 3, "keydown"], ["type", "text", "name", "patientName", "id", "patientName", "placeholder", "e.g. Rochelle Peterson *", "formControlName", "name", "id", "patientName", "matInput", "", 1, "formControl", 3, "keydown"], ["type", "number", "name", "age", "id", "age\n                                                            ", "placeholder", "e.g. 42 *", "formControlName", "age", "matInput", "", 1, "formControl", "patientId", 3, "ngModelChange", "keydown", "ngModel"], ["type", "number", "name", "height", "id", "height\n                                                        ", "placeholder", "e.g. 170 * ", "formControlName", "height", "matInput", "", 1, "formControl", "patientId", 3, "keydown", "appMaxLength"], ["type", "number", "name", "weight", "id", "weight\n                                                    ", "placeholder", "e.g. 70  *", "formControlName", "weight", "matInput", "", 1, "formControl", "patientId", 3, "keydown", "appMaxLength"], [1, "clear-all", 3, "click"], [1, "modalHeader"], [1, "headline-medium"], ["mat-dialog-close", "", 1, "btn"], ["src", "../../../../assets/icons/close.svg", "alt", "close"], [1, "modalContent"], [1, "editForm", 3, "formGroup"], [1, "form-control-group"], [1, "custom-label", "body-medium"], [1, "text-danger"], ["appearance", "outline", 1, "custom-form-field"], ["type", "text", "name", "name", "id", "name", "matInput", "", "formControlName", "patientName", 1, "custom-form-control", "body"], [1, "modalFooter"], [1, "ctaWrapper"], [1, "clearAll"], [1, "mb-0", "body-medium", 3, "click"], [1, "updateCta", 3, "click"], [1, "mb-0", "body-medium"], ["type", "text", "name", "patient_id", "matInput", "", "id", "patient_id", "formControlName", "patient_id", 1, "custom-form-control", "body"], ["type", "text", "name", "name", "id", "name", "matInput", "", "formControlName", "name", 1, "custom-form-control", "body"], [1, "col-6"], [1, "custom-form-field"], ["formControlName", "gender", 1, "custom-form-control", "body"], ["value", "male"], ["value", "female"], ["value", "other"], ["formControlName", "blood", 1, "custom-form-control", "body"], ["matInput", "", "formControlName", "date", "id", "dob", 1, "custom-form-control", "body", 3, "dateChange", "focus", "keydown", "matDatepicker", "min", "max", "placeholder"], ["type", "number", "name", "age", "id", "age", "matInput", "", "formControlName", "age", 1, "custom-form-control", "body", 3, "ngModelChange", "ngModel"], ["type", "number", "name", "name", "id", "name", "matInput", "", "formControlName", "height", 1, "custom-form-control", "body"], ["type", "number", "name", "name", "id", "name", "matInput", "", "formControlName", "weight", 1, "custom-form-control", "body"]], template: function PatientFormComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PatientFormComponent_Conditional_0_Template, 11, 5, "ng-container")(1, PatientFormComponent_Conditional_1_Template, 29, 5, "div", 1)(2, PatientFormComponent_Conditional_2_Template, 91, 11, "div", 1);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.componentType === "Form" ? 0 : ctx.componentType === "AddPatientModalForm" ? 1 : 2);
  }
}, dependencies: [SearchDropdownComponent, MaxLengthDirective, SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatHint, MatError, MatSuffix, MatDialogClose, MatDialogContent, MatSelect, MatOption, MatDatepicker, MatDatepickerInput, MatDatepickerToggle], styles: ['\n\n.clear-all-inputs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n  justify-content: flex-end;\n  margin-top: 16px;\n}\n.clear-all-inputs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 0px;\n  border: none;\n  background: transparent;\n}\n.clear-all-inputs[_ngcontent-%COMP%]   .clear-all[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 23.8px;\n  color: #4121b3;\n  text-align: left;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalHeader[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border-bottom: 1px solid #E3DFE7;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalContent[_ngcontent-%COMP%] {\n  color: #000 !important;\n  font-family: "Poppins";\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalContent[_ngcontent-%COMP%]   .editForm[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalContent[_ngcontent-%COMP%]   .editForm[_ngcontent-%COMP%]   .form-control-group[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalContent[_ngcontent-%COMP%]   .editForm[_ngcontent-%COMP%]   .custom-label[_ngcontent-%COMP%] {\n  display: block;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalContent[_ngcontent-%COMP%]   .editForm[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalContent[_ngcontent-%COMP%]   .editForm[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalContent[_ngcontent-%COMP%]   .editForm[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper.mdc-text-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalContent[_ngcontent-%COMP%]   .editForm[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper.mdc-text-field--focused.mdc-text-field[_ngcontent-%COMP%] {\n  border: none !important;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalContent[_ngcontent-%COMP%]   .editForm[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper[_ngcontent-%COMP%]   .mat-mdc-form-field-flex[_ngcontent-%COMP%]   .mat-mdc-form-field-infix[_ngcontent-%COMP%] {\n  padding: 0 !important;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalContent[_ngcontent-%COMP%]   .editForm[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper[_ngcontent-%COMP%]   .mat-mdc-form-field-flex[_ngcontent-%COMP%]   .mat-mdc-form-field-infix[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalContent[_ngcontent-%COMP%]   .editForm[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper[_ngcontent-%COMP%]   .mat-mdc-form-field-flex[_ngcontent-%COMP%]   .mat-mdc-form-field-infix[_ngcontent-%COMP%]   .mat-mdc-select[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 1px solid #DBD6E1 !important;\n  outline: none;\n  border-radius: 8px;\n  background: #FCFCFD;\n  padding: 10px 12px;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalContent[_ngcontent-%COMP%]   .editForm[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper[_ngcontent-%COMP%]   .mat-mdc-form-field-flex[_ngcontent-%COMP%]   .mat-mdc-form-field-infix[_ngcontent-%COMP%]   .mdc-floating-label.mat-mdc-floating-label[_ngcontent-%COMP%] {\n  color: #2B2532;\n  font-family: "Poppins", sans-serif;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalContent[_ngcontent-%COMP%]   .editForm[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper[_ngcontent-%COMP%]   .mat-mdc-form-field-flex[_ngcontent-%COMP%]   .mat-mdc-form-field-infix[_ngcontent-%COMP%]   .mat-mdc-input-element[_ngcontent-%COMP%]::placeholder {\n  color: #554864;\n  font-family: "Poppins", sans-serif;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalContent[_ngcontent-%COMP%]   .editForm[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .custom-form-control[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 1px solid #DBD6E1 !important;\n  outline: none;\n  border-radius: 8px;\n  background: #FCFCFD;\n  padding: 10px 12px;\n  font-size: 1.4rem !important;\n  font-weight: 400 !important;\n  color: #000 !important;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%] {\n  border-top: 1px solid #E3DFE7;\n  padding: 15px 12px;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 10px;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .clearAll[_ngcontent-%COMP%], \n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .updateCta[_ngcontent-%COMP%] {\n  padding: 10px 20px;\n  border: none;\n  border-radius: 8px;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .clearAll[_ngcontent-%COMP%] {\n  color: #4121B3;\n  background: transparent;\n}\n.editPatientModalWrapper[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .updateCta[_ngcontent-%COMP%] {\n  color: #fff;\n  background: #4121B3;\n}\n.NewPatientplaceholder[_ngcontent-%COMP%] {\n  padding: 14px 0px 0px 0px;\n}\n@media screen and (max-width: 1367px) {\n  .NewPatientplaceholder[_ngcontent-%COMP%] {\n    padding: 16px 0px 0px 0px !important;\n  }\n  .clear-all-inputs[_ngcontent-%COMP%] {\n    margin-top: 4px !important;\n  }\n    .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix .mdc-floating-label.mat-mdc-floating-label {\n    font-size: 15px !important;\n    padding: 0px !important;\n    min-height: 0px;\n  }\n}\n@media screen and (max-width: 320px) {\n    .cdk-overlay-pane.mat-mdc-dialog-panel {\n    max-width: 10rem !important;\n  }\n    .mat-mdc-dialog-container .mat-mdc-dialog-content {\n    padding: 2px !important;\n  }\n  .editForm[_ngcontent-%COMP%] {\n    padding: 15px !important;\n  }\n}\n@media screen and (max-width: 425px) {\n    .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix .mdc-floating-label.mat-mdc-floating-label {\n    font-size: 12px !important;\n  }\n    .cdk-overlay-pane.mat-mdc-dialog-panel {\n    max-width: 10rem !important;\n  }\n    .mat-mdc-dialog-container .mat-mdc-dialog-content {\n    padding: 2px !important;\n  }\n  .editForm[_ngcontent-%COMP%] {\n    padding: 15px !important;\n  }\n  .clear-all-inputs[_ngcontent-%COMP%] {\n    display: flex;\n    justify-content: center;\n  }\n  .clear-all-inputs[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: 57px !important;\n  }\n  .clear-all-inputs[_ngcontent-%COMP%]   .clear-all[_ngcontent-%COMP%] {\n    font-size: 12px !important;\n  }\n}\n@media screen and (max-width: 568px) {\n    .cdk-overlay-pane.mat-mdc-dialog-panel {\n    max-width: 40rem !important;\n  }\n    .mat-mdc-dialog-container .mat-mdc-dialog-content {\n    padding: 2px !important;\n  }\n  .editForm[_ngcontent-%COMP%] {\n    padding: 15px !important;\n  }\n}'] });
var PatientFormComponent = _PatientFormComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PatientFormComponent, [{
    type: Component,
    args: [{ selector: "app-patient-form", imports: [SearchDropdownComponent, MaxLengthDirective, SharedModule], template: `@if(componentType === 'Form'){\r
<ng-container>\r
    <form [formGroup]="addPatientForm">\r
        <div class="row">\r
            @switch (processStatus) {\r
            @case (flowProcessStatus.EDIT_PATIENT) {\r
            <div class="col-12">\r
                <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                    <mat-label> Patient Id</mat-label>\r
                    <input type="text" name="patientId" id="patientId" class="formControl patientId"\r
                        placeholder="GP-0103-HPRSC" formControlName="patient_id" matInput id="patientId"\r
                        (keydown)="onKeydown($event)" (input)="isExistingPatient = false; responseMessage = '';">\r
                </mat-form-field>\r
                @if(isInvalidInput('patientId', 'required',addPatientForm)){\r
                <mat-error class="error-msg">Patient id is required</mat-error>\r
                }\r
                @if(isInvalidInput('patientId', 'invalidId',addPatientForm)){\r
                <mat-error class="error-msg">Invalid patient id</mat-error>\r
                }\r
                @if(isInvalidInput('patientId', 'maxlength',addPatientForm)){\r
                <mat-error class="error-msg">Patient id is too long</mat-error>\r
                }\r
                @if(isInvalidInput('patientId', 'minlength',addPatientForm)){\r
                <mat-error class="error-msg">Patient id is too short</mat-error>\r
                }\r
                @if(isExistingPatient){\r
                <p class="subtitle-medium" style="color: red;">{{responseMessage}}</p>\r
                }\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Patient Name (Enter first and last name)</mat-label>\r
                        <input type="text" name="patientName" id="patientName" class="formControl NewPatientplaceholder"\r
                            placeholder="e.g. Rochelle Peterson *" formControlName="name" id="patientName" matInput\r
                            (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                    @if(isInvalidInput('patientName', 'required' ,addPatientForm)){\r
                    <mat-error class="error-msg">Patient name is required</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'invalidName' ,addPatientForm)){\r
                    <mat-error class="error-msg">Invalid patient name</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'maxlength' ,addPatientForm)){\r
                    <mat-error class="error-msg">Patient name is too long</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'minlength' ,addPatientForm)){\r
                    <mat-error class="error-msg">Patient name is too short</mat-error>\r
                    }\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Gender</mat-label>\r
                        <mat-select placeholder="e.g Female *" class="selectSymptomes" formControlName="gender"\r
                            id="gender" (keydown)="onKeydown($event)">\r
                            <mat-option [value]="'male'">Male</mat-option>\r
                            <mat-option [value]="'female'">Female</mat-option>\r
                            <mat-option [value]="'other'">Other</mat-option>\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Date of birth</mat-label>\r
                        <input matInput [matDatepicker]="picker" formControlName="date"\r
                            (dateChange)="onDateChange($event)" [min]="minDate" [max]="maxDate" (focus)="picker.open()"\r
                            id="dob" (keydown)="onKeydown($event)" [placeholder]="dobPlaceHolder">\r
                        <mat-hint>YYYY/MM/DD</mat-hint>\r
                        <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>\r
                        <mat-datepicker #picker></mat-datepicker>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Age (Yrs)</mat-label>\r
                        <input type="number" name="age" id="age\r
                                                " class="formControl patientId" placeholder="e.g. 42 *"\r
                            formControlName="age" matInput [(ngModel)]="age" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Height (cm)</mat-label>\r
                        <input type="number" name="height" id="height\r
                                            " class="formControl patientId" placeholder="e.g. 170 * "\r
                            formControlName="height" matInput [appMaxLength]="3" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Weight (kg)</mat-label>\r
                        <input type="number" name="weight" id="weight\r
                                        " class="formControl patientId" placeholder="e.g. 70  *"\r
                            formControlName="weight" matInput [appMaxLength]="3" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Blood Group</mat-label>\r
                        <mat-select placeholder="e.g. O+" class="selectSymptomes" formControlName="blood"\r
                            id="bloodGroup" (keydown)="onKeydown($event)">\r
                            @for (blood of bloodGroup; track $index) {\r
                            <mat-option [value]="blood">{{blood}}</mat-option>\r
                            }\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Patient Type</mat-label>\r
                        <mat-select placeholder="e.g In-patient *" class="selectSymptomes"\r
                            formControlName="patient_type" id="patientType" (keydown)="onKeydown($event)">\r
                            <mat-option [value]="1">In-Patient</mat-option>\r
                            <mat-option [value]="2">Out-Patient</mat-option>\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <app-search-dropdown [formgroup]="addPatientForm"\r
                        [formcontrolname]="'symptoms'"></app-search-dropdown>\r
                </div>\r
            </div>\r
            }\r
            @case (flowProcessStatus.ADD_NEW_PATIENT) {\r
            @if(formStatus === patientStatus.ADD_PATIENT){\r
            <!-- <div class="col-12">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Patient Id</mat-label>\r
                        <input type="text" name="patientId" id="patientId" class="formControl patientId"\r
                            placeholder="GP-0103-HPRSC" formControlName="patient_id" matInput id="patientId"\r
                            (keydown)="onKeydown($event)" (input)="isExistingPatient = false; responseMessage = '';"> \r
                    </mat-form-field>\r
                    @if(isInvalidInput('patientId', 'required')){\r
                    <mat-error class="error-msg">Patient id is required</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientId', 'invalidId')){\r
                    <mat-error class="error-msg">Invalid patient id</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientId', 'maxlength')){\r
                    <mat-error class="error-msg">Patient id is too long</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientId', 'minlength')){\r
                    <mat-error class="error-msg">Patient id is too short</mat-error>\r
                    }\r
                    @if(isExistingPatient){\r
                    <p class="subtitle-medium" style="color: red;">{{responseMessage}}</p>\r
                    }\r
                </div> -->\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Patient Name (Enter first and last name)</mat-label>\r
                        <input type="text" name="patientName" id="patientName" class="formControl NewPatientplaceholder"\r
                            placeholder="e.g. Rochelle Peterson *" formControlName="name" id="patientName" matInput\r
                            (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                    @if(isInvalidInput('patientName', 'required',addPatientForm)){\r
                    <mat-error class="error-msg">Patient name is required</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'invalidName',addPatientForm)){\r
                    <mat-error class="error-msg">Invalid patient name</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'maxlength',addPatientForm)){\r
                    <mat-error class="error-msg">Patient name is too long</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'minlength',addPatientForm)){\r
                    <mat-error class="error-msg">Patient name is too short</mat-error>\r
                    }\r
                </div>\r
            </div>\r
\r
            }@else if(formStatus === patientStatus.PATIENT_DETAILS){\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Gender</mat-label>\r
                        <mat-select placeholder="e.g Female *" class="selectSymptomes" formControlName="gender"\r
                            id="gender" (keydown)="onKeydown($event)">\r
                            <mat-option [value]="'male'">Male</mat-option>\r
                            <mat-option [value]="'female'">Female</mat-option>\r
                            <mat-option [value]="'other'">Other</mat-option>\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Date of birth</mat-label>\r
                        <input matInput [matDatepicker]="picker" formControlName="date"\r
                            (dateChange)="onDateChange($event)" [min]="minDate" [max]="maxDate" (focus)="picker.open()"\r
                            id="dob" (keydown)="onKeydown($event)" [placeholder]="dobPlaceHolder">\r
                        <mat-hint>YYYY/MM/DD</mat-hint>\r
                        <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>\r
                        <mat-datepicker #picker></mat-datepicker>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Age (Yrs)</mat-label>\r
                        <input type="number" name="age" id="age\r
                                                    " class="formControl patientId" placeholder="e.g. 42 *"\r
                            formControlName="age" matInput [(ngModel)]="age" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Height (cm)</mat-label>\r
                        <input type="number" name="height" id="height\r
                                                " class="formControl patientId" placeholder="e.g. 170 * "\r
                            formControlName="height" matInput [appMaxLength]="3" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Weight (kg)</mat-label>\r
                        <input type="number" name="weight" id="weight\r
                                            " class="formControl patientId" placeholder="e.g. 70  *"\r
                            formControlName="weight" matInput [appMaxLength]="3" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Blood Group</mat-label>\r
                        <mat-select placeholder="e.g. O+" class="selectSymptomes" formControlName="blood"\r
                            id="bloodGroup" (keydown)="onKeydown($event)">\r
                            @for (blood of bloodGroup; track $index) {\r
                            <mat-option [value]="blood">{{blood}}</mat-option>\r
                            }\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Patient Type</mat-label>\r
                        <mat-select placeholder="e.g In-patient *" class="selectSymptomes"\r
                            formControlName="patient_type" id="patientType" (keydown)="onKeydown($event)">\r
                            <mat-option [value]="1">In-Patient</mat-option>\r
                            <mat-option [value]="2">Out-Patient</mat-option>\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <app-search-dropdown [formgroup]="addPatientForm"\r
                        [formcontrolname]="'symptoms'"></app-search-dropdown>\r
                </div>\r
            </div>\r
            }@else if(formStatus === patientStatus.CONSULTATION) {\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Patient Type</mat-label>\r
                        <mat-select placeholder="e.g In-patient *" class="selectSymptomes"\r
                            formControlName="patient_type" id="patientType" (keydown)="onKeydown($event)">\r
                            <mat-option [value]="1">In-Patient</mat-option>\r
                            <mat-option [value]="2">Out-Patient</mat-option>\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <app-search-dropdown [formgroup]="addPatientForm"\r
                        [formcontrolname]="'symptoms'"></app-search-dropdown>\r
                </div>\r
            </div>\r
            }\r
            }\r
\r
            @case (flowProcessStatus.START_CONSULTATION) {\r
            @if(formStatus === patientStatus.ADD_PATIENT){\r
            <!-- <div class="col-12">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Patient Id</mat-label>\r
                        <input type="text" name="patientId" id="patientId" class="formControl patientId"\r
                            placeholder="GP-0103-HPRSC" formControlName="patient_id" matInput id="patientId"\r
                            (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                    @if(isInvalidInput('patientId', 'required')){\r
                    <mat-error class="error-msg">Patient id is required</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientId', 'invalidId')){\r
                    <mat-error class="error-msg">Invalid patient id</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientId', 'maxlength')){\r
                    <mat-error class="error-msg">Patient id is too long</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientId', 'minlength')){\r
                    <mat-error class="error-msg">Patient id is too short</mat-error>\r
                    }\r
                    @if(isExistingPatient){\r
                    <p class="subtitle-medium" style="color: red;">{{responseMessage}}</p>\r
                    }\r
                </div> -->\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Patient Name (Enter first and last name)</mat-label>\r
                        <input type="text" name="patientName" id="patientName" class="formControl NewPatientplaceholder"\r
                            placeholder="e.g. Rochelle Peterson *" formControlName="name" id="patientName" matInput\r
                            (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                    @if(isInvalidInput('patientName', 'required',addPatientForm)){\r
                    <mat-error class="error-msg">Patient name is required</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'invalidName',addPatientForm)){\r
                    <mat-error class="error-msg">Invalid patient name</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'maxlength',addPatientForm)){\r
                    <mat-error class="error-msg">Patient name is too long</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'minlength',addPatientForm)){\r
                    <mat-error class="error-msg">Patient name is too short</mat-error>\r
                    }\r
                </div>\r
            </div>\r
\r
            }@else if(formStatus === patientStatus.PATIENT_DETAILS){\r
            <div class="col-12">\r
                <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                    <mat-label> Patient Id</mat-label>\r
                    <input type="text" name="patientId" id="patientId" class="formControl patientId"\r
                        placeholder="GP-0103-HPRSC" formControlName="patient_id" matInput id="patientId"\r
                        (keydown)="onKeydown($event)">\r
                </mat-form-field>\r
                @if(isInvalidInput('patientId', 'required' ,addPatientForm)){\r
                <mat-error class="error-msg">Patient id is required</mat-error>\r
                }\r
                @if(isInvalidInput('patientId', 'invalidId',addPatientForm)){\r
                <mat-error class="error-msg">Invalid patient id</mat-error>\r
                }\r
                @if(isInvalidInput('patientId', 'maxlength',addPatientForm)){\r
                <mat-error class="error-msg">Patient id is too long</mat-error>\r
                }\r
                @if(isInvalidInput('patientId', 'minlength',addPatientForm)){\r
                <mat-error class="error-msg">Patient id is too short</mat-error>\r
                }\r
                @if(isExistingPatient){\r
                <p class="subtitle-medium" style="color: red;">{{responseMessage}}</p>\r
                }\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Patient Name</mat-label>\r
                        <input type="text" name="patientName" id="patientName" class="formControl"\r
                            placeholder="e.g. Rochelle Peterson *" formControlName="name" id="patientName" matInput\r
                            (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                    @if(isInvalidInput('patientName', 'required',addPatientForm)){\r
                    <mat-error class="error-msg">Patient name is required</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'invalidName',addPatientForm)){\r
                    <mat-error class="error-msg">Invalid patient name</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'maxlength',addPatientForm)){\r
                    <mat-error class="error-msg">Patient name is too long</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'minlength',addPatientForm)){\r
                    <mat-error class="error-msg">Patient name is too short</mat-error>\r
                    }\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Gender</mat-label>\r
                        <mat-select placeholder="e.g Female *" class="selectSymptomes" formControlName="gender"\r
                            id="gender" (keydown)="onKeydown($event)">\r
                            <mat-option [value]="'male'">Male</mat-option>\r
                            <mat-option [value]="'female'">Female</mat-option>\r
                            <mat-option [value]="'other'">Other</mat-option>\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Date of birth</mat-label>\r
                        <input matInput [matDatepicker]="picker" formControlName="date"\r
                            (dateChange)="onDateChange($event)" [min]="minDate" [max]="maxDate" (focus)="picker.open()"\r
                            id="dob" (keydown)="onKeydown($event)" [placeholder]="dobPlaceHolder">\r
                        <mat-hint>YYYY/MM/DD</mat-hint>\r
                        <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>\r
                        <mat-datepicker #picker></mat-datepicker>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Age (Yrs)</mat-label>\r
                        <input type="number" name="age" id="age\r
                                                            " class="formControl patientId" placeholder="e.g. 42 *"\r
                            formControlName="age" matInput [(ngModel)]="age" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Height (cm)</mat-label>\r
                        <input type="number" name="height" id="height\r
                                                        " class="formControl patientId" placeholder="e.g. 170 * "\r
                            formControlName="height" matInput [appMaxLength]="3" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Weight (kg)</mat-label>\r
                        <input type="number" name="weight" id="weight\r
                                                    " class="formControl patientId" placeholder="e.g. 70  *"\r
                            formControlName="weight" matInput [appMaxLength]="3" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Blood Group</mat-label>\r
                        <mat-select placeholder="e.g. O+" class="selectSymptomes" formControlName="blood"\r
                            id="bloodGroup" (keydown)="onKeydown($event)">\r
                            @for (blood of bloodGroup; track $index) {\r
                            <mat-option [value]="blood">{{blood}}</mat-option>\r
                            }\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            }@else if(formStatus === patientStatus.CONSULTATION) {\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Patient Type</mat-label>\r
                        <mat-select placeholder="e.g In-patient *" class="selectSymptomes"\r
                            formControlName="patient_type" id="patientType" (keydown)="onKeydown($event)">\r
                            <mat-option [value]="1">In-Patient</mat-option>\r
                            <mat-option [value]="2">Out-Patient</mat-option>\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <app-search-dropdown [formgroup]="addPatientForm"\r
                        [formcontrolname]="'symptoms'"></app-search-dropdown>\r
                </div>\r
            </div>\r
            }\r
            }\r
            }\r
\r
            <div class="clear-all-inputs">\r
                @if (hasAnyValue()) {\r
                <button class="clear-all" (click)="addPatientForm.reset()">Clear All</button>\r
                }\r
                <button class="start-consultation" (click)="addNewPatientValidation()"\r
                    [disabled]="addPatientForm.invalid">\r
                    @if (addPatientForm.valid) {\r
                    <img src="../../../../assets/icons/dr-home/patient-session/go-active.svg" alt="go">\r
                    }@else {\r
                    <img src="../../../../assets/icons/dr-home/patient-session/go.svg" alt="go">\r
                    }\r
                </button>\r
            </div>\r
\r
        </div>\r
    </form>\r
</ng-container>\r
}@else if(componentType === 'AddPatientModalForm'){\r
<div class="editPatientModalWrapper">\r
    <div class="modalHeader">\r
        <h1 class="headline-medium">Create Patient</h1>\r
        <button class="btn" mat-dialog-close>\r
            <img src="../../../../assets/icons/close.svg" alt="close" />\r
        </button>\r
    </div>\r
    <mat-dialog-content class="modalContent">\r
        <form [formGroup]="addPatient" class="editForm">\r
            <div class="row">\r
                <div class="col-12">\r
                    <div class="form-control-group">\r
                        <mat-label class="custom-label body-medium">Patient Name (Enter first and last name) <span\r
                                class="text-danger">*</span></mat-label>\r
                        <mat-form-field appearance="outline" class="custom-form-field">\r
                            <input type="text" name="name" id="name" matInput class="custom-form-control body"\r
                                formControlName="patientName">\r
                            </mat-form-field>\r
                            @if(isInvalidInput('patientName', 'required',addPatient)){\r
                                <mat-error class="error-msg">Patient name is required</mat-error>\r
                                }\r
                                @if(isInvalidInput('patientName', 'invalidName',addPatient)){\r
                                <mat-error class="error-msg">Invalid patient name</mat-error>\r
                                }\r
                                @if(isInvalidInput('patientName', 'maxlength',addPatient)){\r
                                <mat-error class="error-msg">Patient name is too long</mat-error>\r
                                }\r
                                @if(isInvalidInput('patientName', 'minlength',addPatient)){\r
                                <mat-error class="error-msg">Patient name is too short</mat-error>\r
                                }\r
                    </div>\r
                </div>\r
            </div>\r
        </form>\r
    </mat-dialog-content>\r
    <div class="modalFooter">\r
        <div class="ctaWrapper">\r
            <button class="clearAll">\r
                <p class="mb-0 body-medium" (click)="addPatient.reset()">Clear All</p>\r
            </button>\r
            <button class="updateCta" (click)="sendCreatePayload()">\r
                <p class="mb-0 body-medium">Create</p>\r
            </button>\r
        </div>\r
    </div>\r
</div>\r
}@else {\r
\r
\r
<div class="editPatientModalWrapper">\r
    <div class="modalHeader">\r
        <h1 class="headline-medium">Update Patient Details</h1>\r
        <button class="btn" mat-dialog-close>\r
            <img src="../../../../assets/icons/close.svg" alt="close" />\r
        </button>\r
    </div>\r
    <mat-dialog-content class="modalContent">\r
        <form [formGroup]="editForm" class="editForm">\r
            <div class="row">\r
                <div class="col-12">\r
                    <div class="form-control-group">\r
                        <mat-label class="custom-label body-medium">Patient ID</mat-label>\r
                        <mat-form-field appearance="outline" class="custom-form-field">\r
                            <input type="text" name="patient_id" matInput id="patient_id"\r
                                class="custom-form-control body" formControlName="patient_id">\r
                        </mat-form-field>\r
                    </div>\r
                </div>\r
                <div class="col-12">\r
                    <div class="form-control-group">\r
                        <mat-label class="custom-label body-medium">Patient Name (Enter first and last name) <span\r
                                class="text-danger">*</span></mat-label>\r
                        <mat-form-field appearance="outline" class="custom-form-field">\r
                            <input type="text" name="name" id="name" matInput class="custom-form-control body"\r
                                formControlName="name">\r
                            </mat-form-field>\r
                            @if(isInvalidInput('name', 'required',editForm)){\r
                            <mat-error class="error-msg">Patient name is required</mat-error>\r
                            }\r
                            @if(isInvalidInput('name', 'invalidName',editForm)){\r
                            <mat-error class="error-msg">Invalid patient name</mat-error>\r
                            }\r
                            @if(isInvalidInput('name', 'maxlength',editForm)){\r
                            <mat-error class="error-msg">Patient name is too long</mat-error>\r
                            }\r
                            @if(isInvalidInput('name', 'minlength',editForm)){\r
                            <mat-error class="error-msg">Patient name is too short</mat-error>\r
                            }\r
                    </div>\r
                </div>\r
                <div class="col-12">\r
                    <div class="row">\r
                        <div class="col-6">\r
                            <div class="form-control-group">\r
                                <mat-label class="custom-label body-medium">Gender</mat-label>\r
                                <mat-form-field class="custom-form-field">\r
                                    <mat-select class="custom-form-control body" formControlName="gender">\r
                                        <mat-option value="male">Male</mat-option>\r
                                        <mat-option value="female">Female</mat-option>\r
                                        <mat-option value="other">Other</mat-option>\r
                                    </mat-select>\r
                                </mat-form-field>\r
                            </div>\r
                        </div>\r
                        <div class="col-6">\r
                            <div class="form-control-group">\r
                                <mat-label class="custom-label body-medium">Blood Group</mat-label>\r
                                <mat-form-field class="custom-form-field">\r
                                    <mat-select class="custom-form-control body" formControlName="blood">\r
                                        @for (blood of bloodGroup; track $index) {\r
                                        <mat-option [value]="blood">{{blood}}</mat-option>\r
                                        }\r
                                    </mat-select>\r
                                </mat-form-field>\r
                            </div>\r
\r
                        </div>\r
                    </div>\r
                </div>\r
                <div class="col-12">\r
                    <div class="row">\r
                        <div class="col-6">\r
                            <div class="form-control-group">\r
                                <mat-label class="custom-label body-medium">Date of Birth</mat-label>\r
                                <mat-form-field appearance="outline" class="custom-form-field">\r
                                    <input matInput [matDatepicker]="picker" formControlName="date"\r
                                        (dateChange)="onDateChange($event)" [min]="minDate" [max]="maxDate"\r
                                        (focus)="picker.open()" id="dob" (keydown)="onKeydown($event)"\r
                                        [placeholder]="dobPlaceHolder" class="custom-form-control body">\r
                                    <mat-hint>YYYY/MM/DD</mat-hint>\r
                                    <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>\r
                                    <mat-datepicker #picker></mat-datepicker>\r
                                </mat-form-field>\r
                            </div>\r
                        </div>\r
                        <div class="col-6">\r
                            <div class="form-control-group">\r
                                <mat-label class="custom-label body-medium">Age</mat-label>\r
                                <mat-form-field appearance="outline" class="custom-form-field">\r
                                    <input type="number" name="age" id="age" matInput class="custom-form-control body"\r
                                        formControlName="age" [(ngModel)]="age">\r
                                </mat-form-field>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
                <div class="col-12">\r
                    <div class="row">\r
                        <div class="col-6">\r
                            <div class="col-12">\r
                                <div class="form-control-group">\r
                                    <mat-label class="custom-label body-medium">Height (cm)</mat-label>\r
                                    <mat-form-field appearance="outline" class="custom-form-field">\r
                                        <input type="number" name="name" id="name" matInput\r
                                            class="custom-form-control body" formControlName="height">\r
                                    </mat-form-field>\r
                                </div>\r
                            </div>\r
                        </div>\r
                        <div class="col-6">\r
                            <div class="form-control-group">\r
                                <mat-label class="custom-label body-medium">Weight (kg)</mat-label>\r
                                <mat-form-field appearance="outline" class="custom-form-field">\r
                                    <input type="number" name="name" id="name" matInput class="custom-form-control body"\r
                                        formControlName="weight">\r
                                </mat-form-field>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
        </form>\r
    </mat-dialog-content>\r
    <div class="modalFooter">\r
        <div class="ctaWrapper">\r
            <button class="clearAll">\r
                <p class="mb-0 body-medium" (click)="editForm.reset()">Clear All</p>\r
            </button>\r
            <button class="updateCta" (click)="sendEditPayload()">\r
                <p class="mb-0 body-medium">Update</p>\r
            </button>\r
        </div>\r
    </div>\r
</div>\r
\r
}`, styles: ['/* src/app/shared/components/patient-form/patient-form.component.scss */\n.clear-all-inputs {\n  display: flex;\n  gap: 20px;\n  justify-content: flex-end;\n  margin-top: 16px;\n}\n.clear-all-inputs button {\n  padding: 0px;\n  border: none;\n  background: transparent;\n}\n.clear-all-inputs .clear-all {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 23.8px;\n  color: #4121b3;\n  text-align: left;\n}\n.editPatientModalWrapper .modalHeader {\n  padding: 10px 12px;\n  border-bottom: 1px solid #E3DFE7;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.editPatientModalWrapper .modalContent {\n  color: #000 !important;\n  font-family: "Poppins";\n}\n.editPatientModalWrapper .modalContent .editForm {\n  padding: 24px;\n}\n.editPatientModalWrapper .modalContent .editForm .form-control-group {\n  margin-bottom: 18px;\n}\n.editPatientModalWrapper .modalContent .editForm .custom-label {\n  display: block;\n}\n.editPatientModalWrapper .modalContent .editForm .custom-form-field {\n  width: 100%;\n}\n.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper {\n  width: 100%;\n}\n.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper.mdc-text-field {\n  width: 100%;\n}\n.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper.mdc-text-field--focused.mdc-text-field {\n  border: none !important;\n}\n.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix {\n  padding: 0 !important;\n}\n.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix input {\n  width: 100%;\n}\n.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix .mat-mdc-select {\n  width: 100%;\n  border: 1px solid #DBD6E1 !important;\n  outline: none;\n  border-radius: 8px;\n  background: #FCFCFD;\n  padding: 10px 12px;\n}\n.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix .mdc-floating-label.mat-mdc-floating-label {\n  color: #2B2532;\n  font-family: "Poppins", sans-serif;\n}\n.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix .mat-mdc-input-element::placeholder {\n  color: #554864;\n  font-family: "Poppins", sans-serif;\n}\n.editPatientModalWrapper .modalContent .editForm .custom-form-field .custom-form-control {\n  width: 100%;\n  border: 1px solid #DBD6E1 !important;\n  outline: none;\n  border-radius: 8px;\n  background: #FCFCFD;\n  padding: 10px 12px;\n  font-size: 1.4rem !important;\n  font-weight: 400 !important;\n  color: #000 !important;\n}\n.editPatientModalWrapper .modalFooter {\n  border-top: 1px solid #E3DFE7;\n  padding: 15px 12px;\n}\n.editPatientModalWrapper .modalFooter .ctaWrapper {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 10px;\n}\n.editPatientModalWrapper .modalFooter .ctaWrapper .clearAll,\n.editPatientModalWrapper .modalFooter .ctaWrapper .updateCta {\n  padding: 10px 20px;\n  border: none;\n  border-radius: 8px;\n}\n.editPatientModalWrapper .modalFooter .ctaWrapper .clearAll {\n  color: #4121B3;\n  background: transparent;\n}\n.editPatientModalWrapper .modalFooter .ctaWrapper .updateCta {\n  color: #fff;\n  background: #4121B3;\n}\n.NewPatientplaceholder {\n  padding: 14px 0px 0px 0px;\n}\n@media screen and (max-width: 1367px) {\n  .NewPatientplaceholder {\n    padding: 16px 0px 0px 0px !important;\n  }\n  .clear-all-inputs {\n    margin-top: 4px !important;\n  }\n  ::ng-deep .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix .mdc-floating-label.mat-mdc-floating-label {\n    font-size: 15px !important;\n    padding: 0px !important;\n    min-height: 0px;\n  }\n}\n@media screen and (max-width: 320px) {\n  ::ng-deep .cdk-overlay-pane.mat-mdc-dialog-panel {\n    max-width: 10rem !important;\n  }\n  ::ng-deep .mat-mdc-dialog-container .mat-mdc-dialog-content {\n    padding: 2px !important;\n  }\n  .editForm {\n    padding: 15px !important;\n  }\n}\n@media screen and (max-width: 425px) {\n  ::ng-deep .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix .mdc-floating-label.mat-mdc-floating-label {\n    font-size: 12px !important;\n  }\n  ::ng-deep .cdk-overlay-pane.mat-mdc-dialog-panel {\n    max-width: 10rem !important;\n  }\n  ::ng-deep .mat-mdc-dialog-container .mat-mdc-dialog-content {\n    padding: 2px !important;\n  }\n  .editForm {\n    padding: 15px !important;\n  }\n  .clear-all-inputs {\n    display: flex;\n    justify-content: center;\n  }\n  .clear-all-inputs img {\n    width: 57px !important;\n  }\n  .clear-all-inputs .clear-all {\n    font-size: 12px !important;\n  }\n}\n@media screen and (max-width: 568px) {\n  ::ng-deep .cdk-overlay-pane.mat-mdc-dialog-panel {\n    max-width: 40rem !important;\n  }\n  ::ng-deep .mat-mdc-dialog-container .mat-mdc-dialog-content {\n    padding: 2px !important;\n  }\n  .editForm {\n    padding: 15px !important;\n  }\n}\n'] }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DATE_LOCALE]
  }] }], { formStatus: [{
    type: Input
  }], processStatus: [{
    type: Input
  }], patientDetails: [{
    type: Input
  }], componentType: [{
    type: Input,
    args: [{ required: true }]
  }], emitPatientDetails: [{
    type: Output
  }], refereshPatientList: [{
    type: Output
  }], emitThreadOption: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PatientFormComponent, { className: "PatientFormComponent", filePath: "src/app/shared/components/patient-form/patient-form.component.ts", lineNumber: 30 });
})();

// src/app/doctor-conversation/dr-new-conversation/summary/data-node/data-node.component.ts
var _c02 = ["summaryOuput"];
var _c1 = (a0, a1, a2, a3) => ({ "headline-bold copyTitleButton": a0, "body-bold": a1, "subtitle-medium": a2, "subtitle": a3 });
function DataNodeComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 3)(1, "img", 6);
    \u0275\u0275listener("click", function DataNodeComponent_Conditional_0_Conditional_4_Template_img_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copyDataBasedOnSection());
    });
    \u0275\u0275elementEnd()();
  }
}
function DataNodeComponent_Conditional_0_Conditional_5_th_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 9)(1, "p", 10);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const key_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r1.node.value[0][key_r3] == null ? null : ctx_r1.node.value[0][key_r3].primary_key) || key_r3);
  }
}
function DataNodeComponent_Conditional_0_Conditional_5_tr_5_td_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 12);
    \u0275\u0275listener("blur", function DataNodeComponent_Conditional_0_Conditional_5_tr_5_td_1_Template_td_blur_0_listener($event) {
      const key_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const item_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onValueBlur($event, item_r6[key_r5].value, 0));
    })("click", function DataNodeComponent_Conditional_0_Conditional_5_tr_5_td_1_Template_td_click_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.emitHighlight($event));
    });
    \u0275\u0275elementStart(1, "p", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const key_r5 = ctx.$implicit;
    const item_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("editable", ctx_r1.isEditable);
    \u0275\u0275property("contentEditable", ctx_r1.isEditable);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((item_r6[key_r5] == null ? null : item_r6[key_r5].value == null ? null : item_r6[key_r5].value[0]) || "N/A");
  }
}
function DataNodeComponent_Conditional_0_Conditional_5_tr_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275template(1, DataNodeComponent_Conditional_0_Conditional_5_tr_5_td_1_Template, 3, 4, "td", 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.extractKeys(ctx_r1.node.value));
  }
}
function DataNodeComponent_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 4)(1, "thead")(2, "tr");
    \u0275\u0275template(3, DataNodeComponent_Conditional_0_Conditional_5_th_3_Template, 3, 1, "th", 7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "tbody");
    \u0275\u0275template(5, DataNodeComponent_Conditional_0_Conditional_5_tr_5_Template, 2, 1, "tr", 8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.extractKeys(ctx_r1.node.value));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.node.value);
  }
}
function DataNodeComponent_Conditional_0_Conditional_6_Conditional_2_For_2_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-data-node", 15);
  }
  if (rf & 2) {
    const key_r7 = ctx.$implicit;
    const data_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("node", data_r8[key_r7])("depth", ctx_r1.depth + 1)("isEditable", ctx_r1.isEditable);
  }
}
function DataNodeComponent_Conditional_0_Conditional_6_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DataNodeComponent_Conditional_0_Conditional_6_Conditional_2_For_2_For_1_Template, 1, 3, "app-data-node", 15, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const data_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275repeater(ctx_r1.checkObjectAndExtractKeys(data_r8));
  }
}
function DataNodeComponent_Conditional_0_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, DataNodeComponent_Conditional_0_Conditional_6_Conditional_2_For_2_Template, 2, 0, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.node.value);
  }
}
function DataNodeComponent_Conditional_0_Conditional_6_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 18);
    \u0275\u0275listener("blur", function DataNodeComponent_Conditional_0_Conditional_6_Conditional_3_For_2_Template_li_blur_0_listener($event) {
      const $index_r10 = \u0275\u0275restoreView(_r9).$index;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onValueBlur($event, ctx_r1.node.value, $index_r10));
    })("click", function DataNodeComponent_Conditional_0_Conditional_6_Conditional_3_For_2_Template_li_click_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.emitHighlight($event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const date_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("editable", ctx_r1.isEditable);
    \u0275\u0275property("contentEditable", ctx_r1.isEditable);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(date_r11);
  }
}
function DataNodeComponent_Conditional_0_Conditional_6_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function DataNodeComponent_Conditional_0_Conditional_6_Conditional_3_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.addNewItem(ctx_r1.node.value, "string"));
    });
    \u0275\u0275elementStart(1, "p", 13);
    \u0275\u0275text(2, "+ Add New Item");
    \u0275\u0275elementEnd()();
  }
}
function DataNodeComponent_Conditional_0_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, DataNodeComponent_Conditional_0_Conditional_6_Conditional_3_For_2_Template, 2, 4, "li", 16, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275template(3, DataNodeComponent_Conditional_0_Conditional_6_Conditional_3_Conditional_3_Template, 3, 0, "button", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.node.value);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isEditable ? 3 : -1);
  }
}
function DataNodeComponent_Conditional_0_Conditional_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275listener("blur", function DataNodeComponent_Conditional_0_Conditional_6_Conditional_4_Template_p_blur_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onValueBlur($event, ctx_r1.node, "value"));
    })("click", function DataNodeComponent_Conditional_0_Conditional_6_Conditional_4_Template_p_click_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.emitHighlight($event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("editable", ctx_r1.isEditable);
    \u0275\u0275property("contentEditable", ctx_r1.isEditable);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.node.value);
  }
}
function DataNodeComponent_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5, 0);
    \u0275\u0275template(2, DataNodeComponent_Conditional_0_Conditional_6_Conditional_2_Template, 3, 0, "ul")(3, DataNodeComponent_Conditional_0_Conditional_6_Conditional_3_Template, 4, 1, "ul")(4, DataNodeComponent_Conditional_0_Conditional_6_Conditional_4_Template, 2, 4, "p", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.checkString(ctx_r1.node.value) && !ctx_r1.checkArrayString(ctx_r1.node.value) ? 2 : ctx_r1.checkArrayString(ctx_r1.node.value) ? 3 : ctx_r1.checkString(ctx_r1.node.value) && !ctx_r1.checkArrayString(ctx_r1.node.value) ? 4 : -1);
  }
}
function DataNodeComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "p", 2);
    \u0275\u0275text(3);
    \u0275\u0275template(4, DataNodeComponent_Conditional_0_Conditional_4_Template, 2, 0, "button", 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, DataNodeComponent_Conditional_0_Conditional_5_Template, 6, 2, "table", 4)(6, DataNodeComponent_Conditional_0_Conditional_6_Template, 5, 1, "div", 5);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(4, _c1, ctx_r1.depth === 0, ctx_r1.depth === 1, ctx_r1.depth === 2, ctx_r1.depth > 2));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.node.primary_key, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.depth < 1 && !ctx_r1.isEditable ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.node.type === "1" ? 5 : 6);
  }
}
var _DataNodeComponent = class _DataNodeComponent {
  constructor() {
    this.depth = 0;
    this.isEditable = false;
    this.toasterService = inject(ToasterService);
    this.emitHighlightedText = new EventEmitter();
  }
  ngOnChanges() {
    this.node = this.node;
  }
  ngOnInit() {
  }
  extractKeys(data) {
    if (!Array.isArray(data) || data.length === 0)
      return [];
    return Object.keys(data[0]);
  }
  checkObjectAndExtractKeys(target) {
    let keysArray = [];
    if (target && typeof target === "object") {
      keysArray = Object.keys(target);
    }
    return keysArray;
  }
  checkString(target) {
    return typeof target === "string";
  }
  checkArrayString(target) {
    return Array.isArray(target) && target.every((item) => typeof item === "string");
  }
  // Handle content edit blur event
  // Handle content edit blur event
  onValueBlur(event, parent, index) {
    const newValue = event.target.innerText.trim();
    if (newValue === "") {
      if (Array.isArray(parent)) {
        parent.splice(index, 1);
      } else if (index === "value") {
        delete parent.value;
      } else {
        parent.splice(index, 1);
      }
    } else {
      if (index === "value") {
        parent.value = newValue;
      } else {
        if (typeof parent[index] === "string") {
          parent[index] = newValue;
        } else {
          parent[index].value = newValue;
        }
      }
    }
  }
  // Add new item to array or object
  addNewItem(parent, type) {
    if (Array.isArray(parent)) {
      if (type === "string") {
        parent.push("New Item");
      } else {
        parent.push({
          primary_key: "New Item",
          value: ""
        });
      }
    } else if (parent && parent.value) {
      if (Array.isArray(parent.value)) {
        parent.value.push(
          type === "string" ? "New Item" : { primary_key: "New Item", value: "" }
          // Add object for arrays of objects
        );
      } else {
        parent.value = ["New Item"];
      }
    }
  }
  emitHighlight(event) {
    this.emitHighlightedText.emit(event);
  }
  copyDataBasedOnSection() {
    return __async(this, null, function* () {
      const summaryContainer = this.summaryOuputContainer.nativeElement;
      const textArea = document.createElement("textarea");
      if (textArea) {
        textArea.value = this.summaryOuputContainer.nativeElement.innerText;
        document.body.appendChild(textArea);
        yield navigator.clipboard.writeText(textArea.value).then(() => {
          this.toasterService.showToaster({
            title: "Success",
            message: "Copy to Clipboard"
          }, "success-light");
        });
        document.body.removeChild(textArea);
      }
    });
  }
};
_DataNodeComponent.\u0275fac = function DataNodeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DataNodeComponent)();
};
_DataNodeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DataNodeComponent, selectors: [["app-data-node"]], viewQuery: function DataNodeComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c02, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.summaryOuputContainer = _t.first);
  }
}, inputs: { node: "node", depth: "depth", isEditable: "isEditable" }, outputs: { emitHighlightedText: "emitHighlightedText" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 1, consts: [["summaryOuput", ""], [1, "summaryHeader", "d-flex", "align-items-center", "gap-4", "mb-3"], [1, "title", "mb-0", 2, "color", "#A5666C", 3, "ngClass"], [1, "btn", "p-0", "copyButton"], [1, "table", "table-bordered", "custom-table"], [1, "summaryOutput"], ["src", "assets/icons/document-copy.svg", "alt", "copyContent", 3, "click"], ["style", "color: #A5666C;", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [2, "color", "#A5666C"], [1, "body-bold", "mb-0"], [3, "editable", "contentEditable", "blur", "click", 4, "ngFor", "ngForOf"], [3, "blur", "click", "contentEditable"], [1, "body", "mb-0"], [1, "body", "templateString", "mb-2", 3, "editable", "contentEditable"], [3, "node", "depth", "isEditable"], [1, "body", "mb-2", 3, "editable", "contentEditable"], [1, "btn"], [1, "body", "mb-2", 3, "blur", "click", "contentEditable"], [1, "btn", 3, "click"], [1, "body", "templateString", "mb-2", 3, "blur", "click", "contentEditable"]], template: function DataNodeComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DataNodeComponent_Conditional_0_Template, 7, 9, "ng-container");
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.node ? 0 : -1);
  }
}, dependencies: [_DataNodeComponent, CommonModule, NgClass, NgForOf], styles: ["\n\n.copyTitleButton[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.copyTitleButton[_ngcontent-%COMP%]   .copyButton[_ngcontent-%COMP%] {\n  opacity: 0;\n}\n.copyTitleButton[_ngcontent-%COMP%]:hover   .copyButton[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.editable[_ngcontent-%COMP%] {\n  padding: 8px;\n  margin: 8px 0;\n  border: 1px solid #DBD6E1;\n  border-radius: 8px;\n  background: #FCFCFD;\n}\n.templateString[_ngcontent-%COMP%] {\n  white-space: pre-line;\n}"] });
var DataNodeComponent = _DataNodeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataNodeComponent, [{
    type: Component,
    args: [{ selector: "app-data-node", imports: [CommonModule], template: `@if(node){\r
<ng-container>\r
    <div class="summaryHeader d-flex align-items-center gap-4 mb-3">\r
        <p [ngClass]="{\r
            'headline-bold copyTitleButton': depth === 0,\r
            'body-bold': depth === 1,\r
            'subtitle-medium': depth === 2,\r
            'subtitle': depth > 2\r
          }" class="title mb-0" style="color: #A5666C;">\r
            {{ node.primary_key }}\r
            @if(depth < 1 && !isEditable){ \r
                <button class="btn p-0 copyButton">\r
                <img src="assets/icons/document-copy.svg" alt="copyContent" (click)="copyDataBasedOnSection()" />\r
                </button>\r
                }\r
        </p>\r
       \r
    </div>\r
    @if(node.type === "1"){\r
        <table class="table table-bordered custom-table">\r
            <thead>\r
              <tr>\r
                <th *ngFor="let key of extractKeys(node.value)" style="color: #A5666C;">\r
                  <p class="body-bold mb-0">{{ node.value[0][key]?.primary_key || key }}</p>\r
                </th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              <tr *ngFor="let item of node.value">\r
                <td *ngFor="let key of extractKeys(node.value)" [class.editable]="isEditable"\r
                [contentEditable]="isEditable"\r
                (blur)="onValueBlur($event, item[key].value, 0)"\r
                (click)="emitHighlight($event)">\r
                  <p class="body mb-0">{{ item[key]?.value?.[0] || 'N/A' }}</p>\r
                </td>\r
              </tr>\r
            </tbody>\r
          </table>\r
          \r
    }@else {\r
        <div class="summaryOutput" #summaryOuput>\r
            @if(!checkString(node.value) && !checkArrayString(node.value)){\r
            <ul>\r
                @for (data of node.value; track $index) {\r
                @for (key of checkObjectAndExtractKeys(data); track $index) {\r
                <app-data-node [node]="data[key]" [depth]="depth + 1" [isEditable]="isEditable"></app-data-node>\r
                }\r
                }\r
            </ul>\r
            }@else if(checkArrayString(node.value)){\r
            <ul>\r
                @for (date of node.value; track $index) {\r
                <li class="body mb-2" [class.editable]="isEditable" [contentEditable]="isEditable"\r
                    (blur)="onValueBlur($event, node.value, $index)" (click)="emitHighlight($event)">{{date}}</li>\r
                }\r
                @if(isEditable){\r
                <button class="btn" (click)="addNewItem(node.value, 'string')">\r
                    <p class="body mb-0">+ Add New Item</p>\r
                </button>\r
                }\r
            </ul>\r
            }@else if(checkString(node.value) && !checkArrayString(node.value)) {\r
            <p class="body templateString mb-2" [class.editable]="isEditable" [contentEditable]="isEditable"\r
                (blur)="onValueBlur($event, node, 'value')" (click)="emitHighlight($event)">{{node.value}}</p>\r
            }\r
        </div>\r
    }\r
</ng-container>\r
\r
}`, styles: ["/* src/app/doctor-conversation/dr-new-conversation/summary/data-node/data-node.component.scss */\n.copyTitleButton {\n  cursor: pointer;\n}\n.copyTitleButton .copyButton {\n  opacity: 0;\n}\n.copyTitleButton:hover .copyButton {\n  opacity: 1;\n}\n.editable {\n  padding: 8px;\n  margin: 8px 0;\n  border: 1px solid #DBD6E1;\n  border-radius: 8px;\n  background: #FCFCFD;\n}\n.templateString {\n  white-space: pre-line;\n}\n"] }]
  }], null, { node: [{
    type: Input
  }], depth: [{
    type: Input
  }], isEditable: [{
    type: Input
  }], emitHighlightedText: [{
    type: Output
  }], summaryOuputContainer: [{
    type: ViewChild,
    args: ["summaryOuput"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DataNodeComponent, { className: "DataNodeComponent", filePath: "src/app/doctor-conversation/dr-new-conversation/summary/data-node/data-node.component.ts", lineNumber: 20 });
})();

// src/app/doctor-conversation/dr-new-conversation/summary/summary.component.ts
function SummaryComponent_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-data-node", 1);
    \u0275\u0275listener("emitHighlightedText", function SummaryComponent_Conditional_0_For_2_Template_app_data_node_emitHighlightedText_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.emitHighlight($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const key_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("node", ctx_r1.summaryData[key_r3])("depth", 0)("isEditable", ctx_r1.isEditable);
  }
}
function SummaryComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275repeaterCreate(1, SummaryComponent_Conditional_0_For_2_Template, 1, 3, "app-data-node", 0, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.summaryKeys);
  }
}
var _SummaryComponent = class _SummaryComponent {
  constructor() {
    this.isEditable = false;
    this.emitHighlightedText = new EventEmitter();
  }
  ngOnChanges() {
    this.summaryKeys = Object.keys(this.summaryData);
  }
  ngOnInit() {
    this.summaryKeys = Object.keys(this.summaryData);
  }
  emitHighlight(event) {
    this.emitHighlightedText.emit(event);
  }
};
_SummaryComponent.\u0275fac = function SummaryComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SummaryComponent)();
};
_SummaryComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SummaryComponent, selectors: [["app-summary"]], inputs: { summaryData: "summaryData", isEditable: "isEditable" }, outputs: { emitHighlightedText: "emitHighlightedText" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 1, consts: [[3, "node", "depth", "isEditable"], [3, "emitHighlightedText", "node", "depth", "isEditable"]], template: function SummaryComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SummaryComponent_Conditional_0_Template, 3, 0, "ng-container");
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.summaryData ? 0 : -1);
  }
}, dependencies: [DataNodeComponent], encapsulation: 2 });
var SummaryComponent = _SummaryComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SummaryComponent, [{
    type: Component,
    args: [{ selector: "app-summary", imports: [DataNodeComponent], template: '@if(summaryData){\r\n<ng-container>\r\n  @for (key of summaryKeys; track $index) {\r\n  <app-data-node [node]="summaryData[key]" [depth]="0" [isEditable]="isEditable"\r\n    (emitHighlightedText)="emitHighlight($event)"></app-data-node>\r\n  }\r\n</ng-container>\r\n}' }]
  }], null, { summaryData: [{
    type: Input
  }], isEditable: [{
    type: Input
  }], emitHighlightedText: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SummaryComponent, { className: "SummaryComponent", filePath: "src/app/doctor-conversation/dr-new-conversation/summary/summary.component.ts", lineNumber: 10 });
})();

// src/app/doctor-conversation/dr-consultation/dr-consultation.component.ts
function DrConsultationComponent_Conditional_12_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 16);
    \u0275\u0275listener("click", function DrConsultationComponent_Conditional_12_For_1_Template_li_click_0_listener() {
      const consultation_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.getConsultation(consultation_r2));
    });
    \u0275\u0275elementStart(1, "div", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 18);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const consultation_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", (consultation_r2 == null ? null : consultation_r2.id) === (ctx_r2.modelDataValue == null ? null : ctx_r2.modelDataValue.id) ? "active" : "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(consultation_r2 == null ? null : consultation_r2.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((consultation_r2 == null ? null : consultation_r2.created_at) || "");
  }
}
function DrConsultationComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrConsultationComponent_Conditional_12_For_1_Template, 5, 3, "li", 15, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.consultationData);
  }
}
function DrConsultationComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "mat-spinner", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 40);
  }
}
function DrConsultationComponent_Conditional_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 26)(2, "div", 27)(3, "div", 28)(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 29)(8, "p", 17);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 30)(11, "span", 31);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275text(13, " | ");
    \u0275\u0275elementStart(14, "span", 32);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275text(17, " , ");
    \u0275\u0275elementStart(18, "span", 33);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(20, "div", 34)(21, "div", 35)(22, "div", 7);
    \u0275\u0275text(23, "Blood");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 36);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 37)(27, "div", 7);
    \u0275\u0275text(28, "Height");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 36);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 38)(32, "div", 7);
    \u0275\u0275text(33, "Weight");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 36);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 39)(37, "div", 40)(38, "div", 7);
    \u0275\u0275text(39, "Last Visit:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 36);
    \u0275\u0275text(41);
    \u0275\u0275pipe(42, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 41)(44, "div", 7);
    \u0275\u0275text(45, "Patient Type:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div", 36);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(48, "div", 42)(49, "p", 43);
    \u0275\u0275text(50, "Doctor Name: ");
    \u0275\u0275elementStart(51, "span", 43);
    \u0275\u0275text(52);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 11, ctx_r2.patientData == null ? null : ctx_r2.patientData.name));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate((ctx_r2.patientData == null ? null : ctx_r2.patientData.name) ? ctx_r2.patientData == null ? null : ctx_r2.patientData.name : "Patient name");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("ID: ", (ctx_r2.patientData == null ? null : ctx_r2.patientData.patient_id) ? ctx_r2.patientData == null ? null : ctx_r2.patientData.patient_id : "Patient-Id", "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((ctx_r2.patientData == null ? null : ctx_r2.patientData.gender) ? ctx_r2.patientData == null ? null : ctx_r2.patientData.gender : \u0275\u0275pipeBind1(16, 13, "gender"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", (ctx_r2.patientData == null ? null : ctx_r2.patientData.age) ? ctx_r2.patientData == null ? null : ctx_r2.patientData.age : "0", " Years");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate((ctx_r2.patientData == null ? null : ctx_r2.patientData.blood) ? ctx_r2.patientData == null ? null : ctx_r2.patientData.blood : "--");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", (ctx_r2.patientData == null ? null : ctx_r2.patientData.height) ? ctx_r2.patientData == null ? null : ctx_r2.patientData.height : "-- ", "cm");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", (ctx_r2.patientData == null ? null : ctx_r2.patientData.weight) ? ctx_r2.patientData == null ? null : ctx_r2.patientData.weight : "-- ", "kg");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", (ctx_r2.patientData == null ? null : ctx_r2.patientData.lastvisit) ? \u0275\u0275pipeBind2(42, 15, ctx_r2.patientData == null ? null : ctx_r2.patientData.lastvisit, "short") : "---", " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate((ctx_r2.patientData == null ? null : ctx_r2.patientData.patient_type) ? ctx_r2.patientData == null ? null : ctx_r2.patientData.patient_type : "---");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r2.doctorData == null ? null : ctx_r2.doctorData.full_name, "");
  }
}
function DrConsultationComponent_Conditional_17_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-expansion-panel", 22)(1, "mat-expansion-panel-header")(2, "mat-panel-title");
    \u0275\u0275text(3, "Summary");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerStart(4);
    \u0275\u0275elementStart(5, "div", 44);
    \u0275\u0275element(6, "app-summary", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(6);
    \u0275\u0275property("summaryData", ctx_r2.summaryData);
  }
}
function DrConsultationComponent_Conditional_17_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1, "No data available at the moment.");
    \u0275\u0275elementEnd();
  }
}
function DrConsultationComponent_Conditional_17_Conditional_5_Template(rf, ctx) {
}
function DrConsultationComponent_Conditional_17_Conditional_6_Template(rf, ctx) {
}
function DrConsultationComponent_Conditional_17_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 26)(2, "div", 46)(3, "span", 47);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "initials");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 17)(7, "span");
    \u0275\u0275text(8, "Doctor\u2019s Note");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(9, "textarea", 48);
    \u0275\u0275listener("input", function DrConsultationComponent_Conditional_17_Conditional_8_Template_textarea_input_9_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.getNotesvalue($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 18);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, ctx_r2.doctorData == null ? null : ctx_r2.doctorData.full_name));
    \u0275\u0275advance(5);
    \u0275\u0275property("value", ctx_r2.notesValue);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 5, ctx_r2.currentTime, "shortTime"));
  }
}
function DrConsultationComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrConsultationComponent_Conditional_17_Conditional_0_Template, 53, 18, "div", 20);
    \u0275\u0275elementStart(1, "div", 21)(2, "mat-accordion");
    \u0275\u0275template(3, DrConsultationComponent_Conditional_17_Conditional_3_Template, 7, 2, "mat-expansion-panel", 22)(4, DrConsultationComponent_Conditional_17_Conditional_4_Template, 2, 0, "p", 23)(5, DrConsultationComponent_Conditional_17_Conditional_5_Template, 0, 0)(6, DrConsultationComponent_Conditional_17_Conditional_6_Template, 0, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 24);
    \u0275\u0275template(8, DrConsultationComponent_Conditional_17_Conditional_8_Template, 13, 8, "div", 25);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r2.patientData ? 0 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.summaryData ? 3 : 4);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.ICDCodes && ctx_r2.ICDCodes.length ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.CPTCodes && ctx_r2.CPTCodes.length ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.notesValue ? 8 : -1);
  }
}
function DrConsultationComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "mat-spinner", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 40);
  }
}
var _DrConsultationComponent = class _DrConsultationComponent {
  constructor(conversationService, encryptionService, modelData) {
    this.conversationService = conversationService;
    this.encryptionService = encryptionService;
    this.modelData = modelData;
    this.dialogRef = inject(MatDialogRef, { optional: true });
    this.consultationData = [];
    this.summaryData = "";
    this.CPTCodes = [];
    this.ICDCodes = [];
    this.tableColumn = ["Code", "Description"];
    this.notesValue = "";
    this.currentTime = "";
    this.show_details_disabled = false;
    this.destroy$ = new Subject();
    this.commonService = inject(CommonService);
    this.dateService = inject(DateService);
    this.dateOptions = {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true
    };
    this.doctorData = {
      patient_type: [],
      symptoms: [],
      current_medication: []
    };
    this.patientData = {
      name: "",
      patient_id: "",
      gender: "",
      age: "",
      blood: "",
      height: "",
      weight: "",
      lastvisit: "",
      patient_type: ""
    };
  }
  ngOnInit() {
    this.callOnInit();
    this.currentTime = (/* @__PURE__ */ new Date()).toISOString();
    if (this.modelData && this.modelData.modalType === "show_all") {
      const last_consultation_id = this.encryptionService.encrypt(this.consultationData[0]?.id);
      localStorage.setItem("last_consultation_id", last_consultation_id);
    }
  }
  getNotesvalue(event) {
    const inputElement = event.target;
    this.notesValue = inputElement.value;
  }
  close(value) {
    this.dialogRef?.close(value);
  }
  showDetail() {
    const encryptedSessionType = this.encryptionService.encrypt(conversationOptions.Show_Consultation_History);
    localStorage.setItem("session_type", encryptedSessionType);
    this.close({ data: this.modelDataValue, consultation: this.modelData });
  }
  callOnInit() {
    const patient_model_id = this.modelData.modalType === "dr-home" || this.modelData.modalType === "follow-up" ? this.modelData.id : this.encryptionService.getDecryptedData("patient_model_id");
    if (patient_model_id) {
      const payload = {
        patient_model_id
      };
      this.conversationService.getAllConsultation(payload).pipe(takeUntil(this.destroy$)).subscribe({
        next: (res) => {
          if (res && res.status === 200) {
            this.consultationData = res.data;
            this.consultationData = this.consultationData.map((consultation) => {
              return __spreadProps(__spreadValues({}, consultation), {
                created_at: this.dateService.formatToFullDateWithTime(consultation.created_at.replace(" ", "T"))
              });
            });
            if (this.modelData && this.modelData.modalType === "consultationCard") {
              this.getConsultationData(this.modelData.data);
            } else if (this.modelData && this.modelData?.modalType === "show_all") {
              this.getConsultationData(this.consultationData[0]);
            } else if (this.modelData && this.modelData?.modalType === "dr-home") {
              this.getConsultationData(this.modelData?.last_consultation_id);
            } else if (this.modelData && this.modelData?.modalType === "follow-up") {
              this.getConsultationData(this.consultationData[0]);
            }
          }
        },
        complete: () => {
        }
      });
    }
  }
  getConsultation(data) {
    this.getConsultationData(data);
  }
  flattenNestedObject(parsedObj) {
    let result = {};
    if (!parsedObj || typeof parsedObj !== "object")
      return [];
    function recursive(parentKey, parentObj, childObj) {
      let tempArray = [];
      for (const key2 in childObj) {
        if (Object.prototype.hasOwnProperty.call(childObj, key2)) {
          const childValue = childObj[key2]?.["value"];
          if (Array.isArray(childValue)) {
            for (const value of childValue) {
              if (typeof value === "object") {
                recursive(key2, childObj, value);
              }
            }
          }
          tempArray.push(childObj[key2]);
          parentObj[parentKey]["value"] = tempArray;
        }
      }
    }
    for (const key in parsedObj) {
      if (Object.prototype.hasOwnProperty.call(parsedObj, key)) {
        if (Array.isArray(parsedObj[key]?.["value"])) {
          const nestedObject = parsedObj[key]["value"];
          if (nestedObject.length) {
            for (const nestedobj of nestedObject) {
              if (typeof nestedobj === "object") {
                recursive(key, parsedObj, nestedobj);
              }
            }
          }
        }
        result[key] = parsedObj[key];
      }
    }
    return Object.values(result);
  }
  checkObject(target) {
    return typeof target === "object";
  }
  checkArray(taregt) {
    return Array.isArray(taregt);
  }
  getConsultationData(data) {
    if (data) {
      this.modelDataValue = null;
      this.ICDCodes = [];
      this.CPTCodes = [];
      if (typeof data !== "number") {
        const last_consultation_id = this.encryptionService.encrypt(data?.id);
        localStorage.setItem("last_consultation_id", last_consultation_id);
      } else {
        const last_consultation_id = this.encryptionService.encrypt(data);
        localStorage.setItem("last_consultation_id", last_consultation_id);
      }
      this.show_details_disabled = true;
      this.conversationService.getAllConsultationDetail(this.encryptionService.getDecryptedData("last_consultation_id")).pipe(takeUntil(this.destroy$)).subscribe({
        next: (res) => {
          if (res && res.status === 200) {
            this.show_details_disabled = false;
            const { patient_name, patient_id, gender, age, blood, height, weight, lastvisit, patient_type, created_by, sessions } = res.data;
            this.patientData = { name: patient_name, patient_id, gender, age, blood, height, weight, lastvisit, patient_type };
            this.modelDataValue = res.data;
            const sessionData = sessions[0];
            this.doctorData = created_by;
            this.doctorData.patient_type = [{ name: patient_type }];
            this.doctorData.symptoms = sessionData.symptoms && sessionData.symptoms.split(",").map((el) => ({ name: el }));
            try {
              const parsedSummary = JSON.parse(sessionData.edited_summary || sessionData.summary);
              this.summaryData = parsedSummary;
            } catch (e) {
              this.summaryData = sessionData?.edited_summary || sessionData?.summary;
            }
            this.notesValue = sessionData.note;
            if (sessionData.codes) {
              const code = JSON.parse(sessionData.codes);
              this.ICDCodes = code.icd;
              this.CPTCodes = code.cpt;
            }
          }
        },
        error: (err) => {
          this.show_details_disabled = false;
        },
        complete: () => {
          this.show_details_disabled = false;
        }
      });
    }
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
};
_DrConsultationComponent.\u0275fac = function DrConsultationComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DrConsultationComponent)(\u0275\u0275directiveInject(ConversationService), \u0275\u0275directiveInject(EncryptionService), \u0275\u0275directiveInject(MAT_DIALOG_DATA, 8));
};
_DrConsultationComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrConsultationComponent, selectors: [["app-dr-consultation"]], decls: 25, vars: 4, consts: [[1, "dr-consultation", "d-flex", "flex-column"], [1, "close"], [3, "click"], ["src", "assets/icons/close.svg", "alt", "close"], [1, "d-flex", "flex-column", 2, "height", "75vh"], [1, "consultation-data", "custom-scroll"], [1, "consultations-items"], [1, "title"], [1, "custom-scroll"], [1, "d-flex", "justify-content-center", "mt-4"], [1, "consultations-detail", "custom-scroll"], [1, "footer", "mt-auto"], ["type", "button", 1, "cancel", 3, "click"], ["type", "button", 1, "start", 3, "click", "disabled"], [1, "body", "m-0"], [3, "ngClass"], [3, "click", "ngClass"], [1, "name"], [1, "time"], [3, "diameter"], [1, "patient-profile", "mt-2"], [1, "summary", "py-4", "w-100"], [3, "expanded"], [1, "text-center", "body", "m-0"], [1, "notes-and-options"], [1, "add-notes"], [1, "header"], [1, "profile"], ["ngClass", "profile-circule-0", 1, "pic"], [1, "detail"], [1, "id-gender-age"], [1, "id"], [1, "gender"], [1, "age"], [1, "blood-height-weight"], [1, "blood"], [1, "value"], [1, "height"], [1, "weight"], [1, "visit-type"], [1, "visit"], [1, "type"], [1, "doctor-name"], [1, "body-medium"], [1, "p-3", "summary-wrapper"], [3, "summaryData"], [1, "doctor"], [1, "notes-dr-pic"], ["name", "add-notes", "cols", "4", "readonly", "", 3, "input", "value"]], template: function DrConsultationComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "span");
    \u0275\u0275text(3, "Consultation History");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 2);
    \u0275\u0275listener("click", function DrConsultationComponent_Template_button_click_4_listener() {
      return ctx.close(false);
    });
    \u0275\u0275element(5, "img", 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 4)(7, "div", 5)(8, "div", 6)(9, "div", 7);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "ul", 8);
    \u0275\u0275template(12, DrConsultationComponent_Conditional_12_Template, 2, 0)(13, DrConsultationComponent_Conditional_13_Template, 2, 1, "div", 9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 10)(15, "div", 7);
    \u0275\u0275text(16, "Consultation Detail");
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, DrConsultationComponent_Conditional_17_Template, 9, 5)(18, DrConsultationComponent_Conditional_18_Template, 2, 1, "div", 9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 11)(20, "button", 12);
    \u0275\u0275listener("click", function DrConsultationComponent_Template_button_click_20_listener() {
      return ctx.close(false);
    });
    \u0275\u0275text(21, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 13);
    \u0275\u0275listener("click", function DrConsultationComponent_Template_button_click_22_listener() {
      return ctx.showDetail();
    });
    \u0275\u0275elementStart(23, "p", 14);
    \u0275\u0275text(24, "Show Details");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1("Consultations (", ctx.consultationData.length, " Items)");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.consultationData && ctx.consultationData.length ? 12 : 13);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx.modelDataValue ? 17 : 18);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx.show_details_disabled);
  }
}, dependencies: [SharedModule, NgClass, MatProgressSpinner, MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, TitleCasePipe, DatePipe, InitialsPipe, SummaryComponent], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-consultation[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  position: relative;\n  overflow: hidden;\n}\n.dr-consultation[_ngcontent-%COMP%]   .close[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px;\n  border-bottom: 1px solid #E3DFE7;\n  position: sticky;\n  top: 0px;\n  left: 0px;\n  background-color: #fff;\n}\n.dr-consultation[_ngcontent-%COMP%]   .close[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #000000;\n}\n.dr-consultation[_ngcontent-%COMP%]   .close[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background-color: transparent;\n  border-radius: 4px;\n  padding: 0px;\n  transition: all ease 0.5s;\n  border: none;\n  outline: none;\n}\n.dr-consultation[_ngcontent-%COMP%]   .close[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background-color: rgba(128, 128, 128, 0.1411764706);\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%] {\n  display: flex;\n  padding: 24px 4px 0px 24px;\n  overflow: auto;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-items[_ngcontent-%COMP%] {\n  flex: 0 0 250px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-items[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  max-height: 100%;\n  overflow-y: auto;\n  margin: 0px;\n  padding: 0px;\n  list-style: none;\n  margin-right: 16px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-items[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 6px;\n  border-radius: 4px;\n  cursor: pointer;\n  font-family: Poppins;\n  text-align: left;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-items[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover {\n  background-color: #F2F0F4;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-items[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #2B2532;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-items[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #827198;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-items[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%] {\n  height: 60vh;\n  overflow-y: auto;\n  flex: 1;\n  padding-right: 6px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%] {\n  margin-top: 18px;\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 20px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  border: 1px solid #fff;\n  background:\n    linear-gradient(\n      #D7A6E3,\n      #A494F2,\n      #592DE8);\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .dr-name[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-size: 1.4rem;\n  font-weight: 500;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .dr-spaciality[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 24px;\n  letter-spacing: 0.5px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-type[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .medication-type[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .symptoms-type[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  margin-bottom: 12px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #DDB035;\n  background-color: #FCECB2;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .symptoms-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #F5C6C5;\n  background-color: #FAE4E4;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .medication-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #A1D1F9;\n  background-color: #E9F4FE;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%] {\n  background-color: #FCFCFD;\n  border: 1px solid #EAE7EE;\n  border-radius: 12px;\n  padding: 19px 24px;\n  max-width: 422px;\n  transition: all ease 0.5s;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .detail[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  margin: 0px;\n  color: #000000;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .detail[_ngcontent-%COMP%]   .id-gender-age[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  text-align: left;\n  color: #554864;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-top: 4px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%] {\n  width: 116.67px;\n  height: 61px;\n  border-radius: 12px;\n  padding: 6px 10px;\n  background-color: #F7F4FE;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  color: #554864;\n  text-align: left;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  text-align: left;\n  color: #000000;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%] {\n  display: flex;\n  margin: 12px 0px;\n  gap: 20px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  text-align: left;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #554864;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.dr-consultation[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: end;\n  padding: 6px 12px;\n  border-top: 1px solid #E3DFE7;\n  position: sticky;\n  bottom: 0px;\n  right: 0px;\n  background-color: #fff;\n}\n.dr-consultation[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  background: transparent;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121B3;\n}\n.dr-consultation[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .start[_ngcontent-%COMP%] {\n  background: #4121B3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n}\n.chip-style[_ngcontent-%COMP%] {\n  border: 1px solid;\n  border-radius: 64px;\n  padding: 8px 18px;\n  font-size: 1.2rem;\n}\n.chip-style[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.type-list-data[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 8px;\n}\n.title[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  text-align: left;\n  color: #A5666C;\n}\n.add-notes[_ngcontent-%COMP%] {\n  border: 1px solid #EAE7EE;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #FAF9FB;\n  margin: 16px 0px;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%] {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  text-align: left;\n  color: #A5666C;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .copy[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .edit[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.add-notes[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2B2532;\n  padding: 8px;\n  border: 1px solid #EAE7EE;\n  border-radius: 4px;\n  background-color: #FAF9FB;\n  outline: none;\n  min-height: 100px;\n}\n.add-notes[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.summary[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n  box-shadow: none;\n  border: 1px solid #E3DFE7;\n  border-radius: 12px;\n}\n.summary[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #E3DFE7;\n  border-bottom-right-radius: 0px;\n  border-bottom-left-radius: 0px;\n}\n.summary[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #554864;\n}\n  .mat-expansion-panel-body {\n  padding: 16px !important;\n}\n.notes-dr-pic[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  border: 1px solid #fff;\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n  font-size: 10px;\n}\n.profile-circule[_ngcontent-%COMP%], \n.profile-circule-0[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-family: Poppins;\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: center;\n}\n.profile-circule-0[_ngcontent-%COMP%] {\n  color: #FCFCFD;\n  background:\n    linear-gradient(\n      142.13deg,\n      #D7A6E3 14.78%,\n      #A494F2 33.06%,\n      #592DE8 90.34%);\n}'] });
var DrConsultationComponent = _DrConsultationComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DrConsultationComponent, [{
    type: Component,
    args: [{ selector: "app-dr-consultation", imports: [SharedModule, InitialsPipe, SummaryComponent], template: `<div class="dr-consultation d-flex flex-column">\r
    <div class="close">\r
        <span>Consultation History</span>\r
        <button (click)="close(false);"><img src="assets/icons/close.svg" alt="close"></button>\r
    </div>\r
    <div class="d-flex flex-column" style="height: 75vh;">\r
        <div class="consultation-data custom-scroll">\r
            <div class="consultations-items">\r
                <div class="title">Consultations ({{consultationData.length}} Items)</div>\r
                <ul class="custom-scroll">\r
                    @if (consultationData&&consultationData.length) {\r
                    @for (consultation of consultationData; track $index) {\r
                    <li [ngClass]="(consultation?.id===modelDataValue?.id)?'active':''"\r
                        (click)="getConsultation(consultation)">\r
                        <div class="name">{{consultation?.title}}</div>\r
                        <div class="time">{{consultation?.created_at || ''}}</div>\r
                    </li>\r
                    }\r
                    }@else {\r
                    <div class="d-flex justify-content-center mt-4"><mat-spinner [diameter]="40"></mat-spinner></div>\r
                    }\r
                </ul>\r
            </div>\r
            <div class="consultations-detail custom-scroll">\r
                <div class="title">Consultation Detail</div>\r
                @if (modelDataValue) {\r
              \r
                @if (patientData) {\r
                <div class="patient-profile mt-2">\r
                    <div class="header">\r
                        <div class="profile">\r
                            <div class="pic" ngClass="profile-circule-0">\r
                                <span>{{ patientData?.name | initials}}</span>\r
                            </div>\r
                            <div class="detail">\r
                                <p class="name">{{ patientData?.name?patientData?.name:'Patient name' }}</p>\r
                                <p class="id-gender-age">\r
                                    <span class="id">ID: {{ patientData?.patient_id?patientData?.patient_id:'Patient-Id'\r
                                        }}</span> |\r
                                    <span class="gender">{{ patientData?.gender?patientData?.gender:'gender' | titlecase\r
                                        }}</span> ,\r
                                    <span class="age">{{ patientData?.age?patientData?.age:'0' }} Years</span>\r
                                </p>\r
                            </div>\r
                        </div>\r
                    </div>\r
                    <div class="blood-height-weight">\r
                        <div class="blood">\r
                            <div class="title">Blood</div>\r
                            <div class="value">{{ patientData?.blood?patientData?.blood:'--' }}</div>\r
                        </div>\r
                        <div class="height">\r
                            <div class="title">Height</div>\r
                            <div class="value">{{ patientData?.height?patientData?.height:'-- '}}cm</div>\r
                        </div>\r
                        <div class="weight">\r
                            <div class="title">Weight</div>\r
                            <div class="value">{{ patientData?.weight?patientData?.weight:'-- '}}kg</div>\r
                        </div>\r
                    </div>\r
                    <div class="visit-type">\r
                        <div class="visit">\r
                            <div class="title">Last Visit:</div>\r
                            <div class="value">\r
                                {{patientData?.lastvisit ?  (patientData?.lastvisit |date:'short'):'---' }}\r
                            </div>\r
                        </div>\r
                        <div class="type">\r
                            <div class="title">Patient Type:</div>\r
                            <div class="value">{{ patientData?.patient_type?patientData?.patient_type:'---' }}</div>\r
                        </div>\r
                    </div>\r
                    <div class="doctor-name">\r
                        <p class="body-medium">Doctor Name: <span class="body-medium"> {{doctorData?.full_name}}</span></p>\r
                    </div>\r
                </div>\r
                }\r
                <div class="summary py-4 w-100">\r
                    <mat-accordion>\r
                        @if (summaryData) {\r
                        <mat-expansion-panel [expanded]="true">\r
                            <mat-expansion-panel-header>\r
                                <mat-panel-title>Summary</mat-panel-title>\r
                            </mat-expansion-panel-header>\r
                        \r
                            <ng-container>\r
                                <div class="p-3 summary-wrapper">\r
                                   <app-summary [summaryData]="summaryData"></app-summary>\r
                                </div>\r
                            </ng-container>\r
\r
                        </mat-expansion-panel>\r
                        }@else {\r
                            <p class="text-center body m-0">No data available at the moment.</p>\r
\r
                        }\r
                        @if (ICDCodes && ICDCodes.length) {\r
                       \r
                        }\r
                        @if(CPTCodes && CPTCodes.length){\r
                      \r
                        }\r
                    </mat-accordion>\r
                    <div class="notes-and-options">\r
                        @if(notesValue){\r
                        <div class="add-notes">\r
                            <div class="header">\r
                                <div class="doctor">\r
                                    <!-- <img src="assets/image/profile/drprofile.jpg" alt=""> -->\r
                                    <span class="notes-dr-pic">{{doctorData?.full_name | initials}}</span>\r
                                    <div class="name"><span>Doctor\u2019s Note</span></div>\r
                                </div>\r
                            </div>\r
                            <textarea name="add-notes" (input)="getNotesvalue($event)" cols="4" readonly\r
                                [value]="notesValue"></textarea>\r
                            <p class="time">{{currentTime|date:'shortTime'}}</p>\r
                        </div>\r
                        }\r
                    </div>\r
                    \r
                </div>\r
                }@else {\r
                <div class="d-flex justify-content-center mt-4"><mat-spinner [diameter]="40"></mat-spinner></div>\r
                }\r
            </div>\r
        </div>\r
\r
        <div class="footer mt-auto">\r
            <button class="cancel" type="button" (click)="close(false);">Cancel</button>\r
            <button class="start" type="button" (click)="showDetail()" [disabled]="show_details_disabled">\r
                <p class="body m-0">Show Details</p>\r
            </button>\r
        </div>\r
    </div>\r
</div>`, styles: ['/* src/app/doctor-conversation/dr-consultation/dr-consultation.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.dr-consultation {\n  border-radius: 8px;\n  position: relative;\n  overflow: hidden;\n}\n.dr-consultation .close {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px;\n  border-bottom: 1px solid #E3DFE7;\n  position: sticky;\n  top: 0px;\n  left: 0px;\n  background-color: #fff;\n}\n.dr-consultation .close span {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #000000;\n}\n.dr-consultation .close button {\n  background-color: transparent;\n  border-radius: 4px;\n  padding: 0px;\n  transition: all ease 0.5s;\n  border: none;\n  outline: none;\n}\n.dr-consultation .close button:hover {\n  background-color: rgba(128, 128, 128, 0.1411764706);\n}\n.dr-consultation .consultation-data {\n  display: flex;\n  padding: 24px 4px 0px 24px;\n  overflow: auto;\n}\n.dr-consultation .consultation-data .consultations-items {\n  flex: 0 0 250px;\n}\n.dr-consultation .consultation-data .consultations-items ul {\n  max-height: 100%;\n  overflow-y: auto;\n  margin: 0px;\n  padding: 0px;\n  list-style: none;\n  margin-right: 16px;\n}\n.dr-consultation .consultation-data .consultations-items ul li {\n  padding: 6px;\n  border-radius: 4px;\n  cursor: pointer;\n  font-family: Poppins;\n  text-align: left;\n}\n.dr-consultation .consultation-data .consultations-items ul li:hover {\n  background-color: #F2F0F4;\n}\n.dr-consultation .consultation-data .consultations-items ul li .name {\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #2B2532;\n}\n.dr-consultation .consultation-data .consultations-items ul li .time {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #827198;\n}\n.dr-consultation .consultation-data .consultations-items ul .active {\n  background-color: #F2F0F4;\n}\n.dr-consultation .consultation-data .consultations-detail {\n  height: 60vh;\n  overflow-y: auto;\n  flex: 1;\n  padding-right: 6px;\n}\n.dr-consultation .consultation-data .consultations-detail .doctor-profile {\n  margin-top: 18px;\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n}\n.dr-consultation .consultation-data .consultations-detail .doctor-profile .profile-pic {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 20px;\n}\n.dr-consultation .consultation-data .consultations-detail .doctor-profile .profile-pic .pic span {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  border: 1px solid #fff;\n  background:\n    linear-gradient(\n      #D7A6E3,\n      #A494F2,\n      #592DE8);\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n}\n.dr-consultation .consultation-data .consultations-detail .doctor-profile .profile-pic .profile .dr-name {\n  margin: 0px;\n  font-size: 1.4rem;\n  font-weight: 500;\n}\n.dr-consultation .consultation-data .consultations-detail .doctor-profile .profile-pic .profile .dr-spaciality {\n  margin: 0px;\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 24px;\n  letter-spacing: 0.5px;\n}\n.dr-consultation .consultation-data .consultations-detail .doctor-profile .patient-type,\n.dr-consultation .consultation-data .consultations-detail .doctor-profile .medication-type,\n.dr-consultation .consultation-data .consultations-detail .doctor-profile .symptoms-type {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  margin-bottom: 12px;\n}\n.dr-consultation .consultation-data .consultations-detail .doctor-profile .patient-type-list .type-list {\n  border-color: #DDB035;\n  background-color: #FCECB2;\n}\n.dr-consultation .consultation-data .consultations-detail .doctor-profile .symptoms-type-list .type-list {\n  border-color: #F5C6C5;\n  background-color: #FAE4E4;\n}\n.dr-consultation .consultation-data .consultations-detail .doctor-profile .medication-type-list .type-list {\n  border-color: #A1D1F9;\n  background-color: #E9F4FE;\n}\n.dr-consultation .consultation-data .consultations-detail .patient-profile {\n  background-color: #FCFCFD;\n  border: 1px solid #EAE7EE;\n  border-radius: 12px;\n  padding: 19px 24px;\n  max-width: 422px;\n  transition: all ease 0.5s;\n}\n.dr-consultation .consultation-data .consultations-detail .patient-profile .header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.dr-consultation .consultation-data .consultations-detail .patient-profile .header .profile {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.dr-consultation .consultation-data .consultations-detail .patient-profile .header .profile .detail .name {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  margin: 0px;\n  color: #000000;\n}\n.dr-consultation .consultation-data .consultations-detail .patient-profile .header .profile .detail .id-gender-age {\n  font-size: 1.2rem;\n  font-weight: 400;\n  text-align: left;\n  color: #554864;\n}\n.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight {\n  display: flex;\n  gap: 8px;\n  margin-top: 4px;\n}\n.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .blood,\n.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .weight,\n.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .height {\n  width: 116.67px;\n  height: 61px;\n  border-radius: 12px;\n  padding: 6px 10px;\n  background-color: #F7F4FE;\n}\n.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .blood .title,\n.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .weight .title,\n.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .height .title {\n  font-size: 1.2rem;\n  font-weight: 500;\n  color: #554864;\n  text-align: left;\n}\n.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .blood .value,\n.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .weight .value,\n.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .height .value {\n  font-size: 1.8rem;\n  font-weight: 500;\n  text-align: left;\n  color: #000000;\n}\n.dr-consultation .consultation-data .consultations-detail .patient-profile .visit-type {\n  display: flex;\n  margin: 12px 0px;\n  gap: 20px;\n}\n.dr-consultation .consultation-data .consultations-detail .patient-profile .visit-type .visit,\n.dr-consultation .consultation-data .consultations-detail .patient-profile .visit-type .type {\n  font-size: 1.2rem;\n  font-weight: 500;\n  text-align: left;\n}\n.dr-consultation .consultation-data .consultations-detail .patient-profile .visit-type .visit .title,\n.dr-consultation .consultation-data .consultations-detail .patient-profile .visit-type .type .title {\n  color: #554864;\n}\n.dr-consultation .consultation-data .consultations-detail .patient-profile .visit-type .visit .value,\n.dr-consultation .consultation-data .consultations-detail .patient-profile .visit-type .type .value {\n  color: #A5666C;\n}\n.dr-consultation .footer {\n  display: flex;\n  justify-content: end;\n  padding: 6px 12px;\n  border-top: 1px solid #E3DFE7;\n  position: sticky;\n  bottom: 0px;\n  right: 0px;\n  background-color: #fff;\n}\n.dr-consultation .footer .cancel {\n  background: transparent;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121B3;\n}\n.dr-consultation .footer .start {\n  background: #4121B3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n}\n.chip-style {\n  border: 1px solid;\n  border-radius: 64px;\n  padding: 8px 18px;\n  font-size: 1.2rem;\n}\n.chip-style span {\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.type-list-data {\n  margin-bottom: 18px;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 8px;\n}\n.title {\n  font-size: 1.2rem;\n  font-weight: 500;\n  text-align: left;\n  color: #A5666C;\n}\n.add-notes {\n  border: 1px solid #EAE7EE;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #FAF9FB;\n  margin: 16px 0px;\n}\n.add-notes .header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.add-notes .header .doctor {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.add-notes .header .doctor img {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.add-notes .header .doctor .name {\n  font-size: 1.2rem;\n  font-weight: 500;\n  text-align: left;\n  color: #A5666C;\n}\n.add-notes .header .delete img {\n  cursor: pointer;\n}\n.add-notes .header .copy img {\n  cursor: pointer;\n}\n.add-notes .header .edit img {\n  cursor: pointer;\n}\n.add-notes textarea {\n  width: 100%;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2B2532;\n  padding: 8px;\n  border: 1px solid #EAE7EE;\n  border-radius: 4px;\n  background-color: #FAF9FB;\n  outline: none;\n  min-height: 100px;\n}\n.add-notes .time {\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.summary mat-expansion-panel {\n  margin-bottom: 12px;\n  box-shadow: none;\n  border: 1px solid #E3DFE7;\n  border-radius: 12px;\n}\n.summary mat-expansion-panel mat-expansion-panel-header {\n  border-bottom: 1px solid #E3DFE7;\n  border-bottom-right-radius: 0px;\n  border-bottom-left-radius: 0px;\n}\n.summary mat-expansion-panel mat-expansion-panel-header mat-panel-title {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #554864;\n}\n::ng-deep .mat-expansion-panel-body {\n  padding: 16px !important;\n}\n.notes-dr-pic {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  border: 1px solid #fff;\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n  font-size: 10px;\n}\n.profile-circule,\n.profile-circule-0,\n.dr-consultation .consultation-data .consultations-detail .patient-profile .header .profile .pic {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-family: Poppins;\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: center;\n}\n.profile-circule-0 {\n  color: #FCFCFD;\n  background:\n    linear-gradient(\n      142.13deg,\n      #D7A6E3 14.78%,\n      #A494F2 33.06%,\n      #592DE8 90.34%);\n}\n'] }]
  }], () => [{ type: ConversationService }, { type: EncryptionService }, { type: void 0, decorators: [{
    type: Optional
  }, {
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrConsultationComponent, { className: "DrConsultationComponent", filePath: "src/app/doctor-conversation/dr-consultation/dr-consultation.component.ts", lineNumber: 19 });
})();

export {
  userOptions,
  optionValue,
  conversationOptions,
  SearchDropdownComponent,
  AddPaitent,
  ProcessStatus,
  PatientFormService,
  PatientFormComponent,
  SummaryComponent,
  DrConsultationComponent
};
