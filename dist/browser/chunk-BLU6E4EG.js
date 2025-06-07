import {
  ConversationMessageComponent,
  ConversationThreadComponent
} from "./chunk-HC2POIWZ.js";
import {
  AddPaitent,
  DrConsultationComponent,
  PatientFormComponent,
  ProcessStatus,
  SearchDropdownComponent,
  conversationOptions,
  optionValue,
  userOptions
} from "./chunk-R24MDOZA.js";
import {
  InitialsPipe
} from "./chunk-AH3SGFVH.js";
import {
  ConversationService
} from "./chunk-RTGDCVZP.js";
import "./chunk-KAOTVO76.js";
import "./chunk-AZXVNF2Q.js";
import "./chunk-7BCVM662.js";
import "./chunk-2GICYEBV.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  FormsModule,
  MAT_DATE_LOCALE,
  MatAutocompleteModule,
  MatChipsModule,
  MatDatepickerModule,
  MatDialog,
  MatFormField,
  MatInputModule,
  MatLabel,
  MatMenuModule,
  MatOption,
  MatSelect,
  MatSelectModule,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  SharedModule,
  ToasterService,
  Validators,
  ɵNgNoValidate
} from "./chunk-6KKJVXVL.js";
import "./chunk-V7IHUSW6.js";
import {
  AuthService,
  EncryptionService
} from "./chunk-HMEL6CAM.js";
import {
  CommonModule,
  NgStyle,
  Router,
  TitleCasePipe
} from "./chunk-6I2U4332.js";
import {
  Component,
  EventEmitter,
  Inject,
  Input,
  NgZone,
  Observable,
  Output,
  Subject,
  catchError,
  debounceTime,
  distinctUntilChanged,
  effect,
  finalize,
  inject,
  map,
  of,
  setClassMetadata,
  switchMap,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3
} from "./chunk-BHQEO4K2.js";
import {
  __spreadValues
} from "./chunk-CIDBZ36H.js";

// src/app/shared/components/suggestion-box/suggestion-box.component.ts
var _c0 = (a0) => ({ height: a0 });
function SuggestionBoxComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 2)(1, "div", 4);
    \u0275\u0275element(2, "img", 5)(3, "input", 6);
    \u0275\u0275elementStart(4, "img", 7);
    \u0275\u0275listener("click", function SuggestionBoxComponent_Conditional_3_Template_img_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeSuggestionBox());
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.searchForm);
  }
}
function SuggestionBoxComponent_Conditional_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "img", 12);
    \u0275\u0275listener("click", function SuggestionBoxComponent_Conditional_4_Conditional_0_Template_img_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeSuggestionBox());
    });
    \u0275\u0275elementEnd()();
  }
}
function SuggestionBoxComponent_Conditional_4_Conditional_3_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "initials");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const patient_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, patient_r5.name));
  }
}
function SuggestionBoxComponent_Conditional_4_Conditional_3_For_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const patient_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", patient_r5.name, " ");
  }
}
function SuggestionBoxComponent_Conditional_4_Conditional_3_For_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275elementStart(1, "span", 24);
    \u0275\u0275text(2, "|");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 25);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const patient_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ID: ", patient_r5.patient_id ? patient_r5.patient_id : "--", "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate3("", patient_r5.gender ? patient_r5.gender : "--", ", ", patient_r5.age ? patient_r5.age + "Yrs" : "--", " ", patient_r5.location, "");
  }
}
function SuggestionBoxComponent_Conditional_4_Conditional_3_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 15);
    \u0275\u0275listener("click", function SuggestionBoxComponent_Conditional_4_Conditional_3_For_1_Template_li_click_0_listener() {
      const patient_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.showExistingPatient(patient_r5));
    });
    \u0275\u0275elementStart(1, "div", 16)(2, "div", 17);
    \u0275\u0275template(3, SuggestionBoxComponent_Conditional_4_Conditional_3_For_1_Conditional_3_Template, 3, 3, "p", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 19)(5, "p", 20);
    \u0275\u0275template(6, SuggestionBoxComponent_Conditional_4_Conditional_3_For_1_Conditional_6_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 21)(8, "span", 22);
    \u0275\u0275template(9, SuggestionBoxComponent_Conditional_4_Conditional_3_For_1_Conditional_9_Template, 5, 4);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(10, "img", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("skeleton", ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isLoading ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("skeleton", ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isLoading ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("skeleton", ctx_r1.isLoading);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.isLoading ? 9 : -1);
  }
}
function SuggestionBoxComponent_Conditional_4_Conditional_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275element(0, "hr", 26);
    \u0275\u0275elementStart(1, "div", 14)(2, "div", 27)(3, "p", 28);
    \u0275\u0275text(4, 'A patient with the same detail already exists. If you want to create new patient, click on "Add patient details".');
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 29)(6, "li", 30)(7, "button", 31);
    \u0275\u0275listener("click", function SuggestionBoxComponent_Conditional_4_Conditional_3_Conditional_2_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.showAddForm());
    });
    \u0275\u0275text(8, "Add patient details");
    \u0275\u0275elementEnd()()()()();
  }
}
function SuggestionBoxComponent_Conditional_4_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 27)(2, "p", 32);
    \u0275\u0275text(3, "Sure! It seems like there is no patient registered with this ID ");
    \u0275\u0275elementStart(4, "span", 33);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ' To "');
    \u0275\u0275elementStart(7, "span", 34);
    \u0275\u0275text(8, "Add New Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, '", please enter the patient details.');
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "ul", 29)(11, "li", 30)(12, "button", 31);
    \u0275\u0275listener("click", function SuggestionBoxComponent_Conditional_4_Conditional_3_Conditional_3_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.showAddForm());
    });
    \u0275\u0275text(13, "Add patient details");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.conversationService.patientId$());
  }
}
function SuggestionBoxComponent_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, SuggestionBoxComponent_Conditional_4_Conditional_3_For_1_Template, 11, 9, "li", 13, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275template(2, SuggestionBoxComponent_Conditional_4_Conditional_3_Conditional_2_Template, 9, 0)(3, SuggestionBoxComponent_Conditional_4_Conditional_3_Conditional_3_Template, 14, 1, "div", 14);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r1.filteredResult);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.filteredResult && ctx_r1.filteredResult.length ? 2 : 3);
  }
}
function SuggestionBoxComponent_Conditional_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-patient-form", 35);
    \u0275\u0275listener("emitPatientDetails", function SuggestionBoxComponent_Conditional_4_Conditional_4_Template_app_patient_form_emitPatientDetails_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.submitPatientDetails($event));
    })("emitThreadOption", function SuggestionBoxComponent_Conditional_4_Conditional_4_Template_app_patient_form_emitThreadOption_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.chooseOption($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formStatus", ctx_r1.patientFormStatus)("processStatus", ctx_r1.processStatus)("componentType", "Form");
  }
}
function SuggestionBoxComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SuggestionBoxComponent_Conditional_4_Conditional_0_Template, 2, 0, "div", 8);
    \u0275\u0275elementStart(1, "div", 9)(2, "ul", 10);
    \u0275\u0275template(3, SuggestionBoxComponent_Conditional_4_Conditional_3_Template, 4, 1)(4, SuggestionBoxComponent_Conditional_4_Conditional_4_Template, 1, 3, "app-patient-form", 11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.isShowForm ? 0 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r1.isShowForm ? 3 : 4);
  }
}
function SuggestionBoxComponent_Conditional_5_Conditional_4_Conditional_28_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 30)(1, "button", 31);
    \u0275\u0275listener("click", function SuggestionBoxComponent_Conditional_5_Conditional_4_Conditional_28_For_1_Template_button_click_1_listener() {
      const option_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.chooseOption(option_r11.value));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r11 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r11.label);
  }
}
function SuggestionBoxComponent_Conditional_5_Conditional_4_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, SuggestionBoxComponent_Conditional_5_Conditional_4_Conditional_28_For_1_Template, 3, 1, "li", 30, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r1.existingUserOptionsList);
  }
}
function SuggestionBoxComponent_Conditional_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39)(1, "div", 40)(2, "div", 41);
    \u0275\u0275element(3, "div", 42);
    \u0275\u0275elementStart(4, "div", 43)(5, "p", 44);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 45);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 45);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 46);
    \u0275\u0275element(13, "div", 42);
    \u0275\u0275elementStart(14, "div", 43)(15, "p", 47);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p", 45);
    \u0275\u0275text(18, "Physical Medicine and Rehabilitation");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(19, "p", 48);
    \u0275\u0275text(20, "Well, ");
    \u0275\u0275elementStart(21, "span", 34);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275text(23, " has a followup session with ");
    \u0275\u0275elementStart(24, "span", 34);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275text(26, ". Would like start the followup session?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "ul", 29);
    \u0275\u0275template(28, SuggestionBoxComponent_Conditional_5_Conditional_4_Conditional_28_Template, 2, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.existingPatient == null ? null : ctx_r1.existingPatient.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", \u0275\u0275pipeBind1(9, 9, ctx_r1.existingPatient == null ? null : ctx_r1.existingPatient.gender), ", ", ctx_r1.existingPatient == null ? null : ctx_r1.existingPatient.age, " Yrs, ", ctx_r1.existingPatient == null ? null : ctx_r1.existingPatient.location, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("ID : ", ctx_r1.existingPatient == null ? null : ctx_r1.existingPatient.patient_id, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.existingPatient == null ? null : ctx_r1.existingPatient.doctor_name);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.existingPatient == null ? null : ctx_r1.existingPatient.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.existingPatient == null ? null : ctx_r1.existingPatient.doctor_name);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.existingUserOptionsList && ctx_r1.existingUserOptionsList.length ? 28 : -1);
  }
}
function SuggestionBoxComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 36)(2, "img", 37);
    \u0275\u0275listener("click", function SuggestionBoxComponent_Conditional_5_Template_img_click_2_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.backtoSearch());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "img", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SuggestionBoxComponent_Conditional_5_Conditional_4_Template, 29, 11, "div", 39);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.existingPatient ? 4 : -1);
  }
}
function SuggestionBoxComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "img", 49);
    \u0275\u0275elementEnd();
  }
}
var _SuggestionBoxComponent = class _SuggestionBoxComponent {
  constructor(mat_date_locale) {
    this.mat_date_locale = mat_date_locale;
    this.isShowResult = false;
    this.isAddNewPatient = false;
    this.isUserFound = false;
    this.isShowForm = false;
    this.isLoading = false;
    this.bloodGroup = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
    this.symtomsArray = [
      "Acid and chemical burns",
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
      "Hay fever",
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
    this.emitoption = new EventEmitter();
    this.close = new EventEmitter(false);
    this.patientData = [
      {
        patientName: "Corbin Carroll",
        patientId: "GP-0162-HPRSC",
        patientDetails: "Male, 32 Yrs, California"
      },
      {
        patientName: "Corbin Carroll",
        patientId: "GP-0181-HPRSC",
        patientDetails: "Male, 32 Yrs, California"
      },
      {
        patientName: "Corbin Carroll",
        patientId: "GP-0111-HPRSC",
        patientDetails: "Male, 32 Yrs, California"
      },
      {
        patientName: "Corbin Carroll",
        patientId: "GP-0126-HPRSC",
        patientDetails: "Male, 32 Yrs, California"
      }
    ];
    this.filteredResult = [];
    this.optionsList = [
      {
        label: "Start New Consultation",
        value: "Start New Consultation"
      }
      // {
      //   label: 'Add symptoms',
      //   value: 'Add symptoms'
      // }, {
      //   label: 'Add appointment detail',
      //   value: 'Add appointment detail'
      // },
      // {
      //   label:'Add Insurance policy',
      //   value:'Add Insurance policy'
      // }
    ];
    this.existingUserOptionsList = [
      {
        label: "No! Start New Consultation",
        value: "Start New Consultation"
      }
      // {
      //   label: 'Yes! Start the Followup Session',
      //   value: 'Follow up Conversation'
      // },
    ];
    this.patientCache = {};
    this.cachedResults = [];
    this.conversationService = inject(ConversationService);
    this.router = inject(Router);
    this.encryptionService = inject(EncryptionService);
    this.toasterService = inject(ToasterService);
    this.minDate = new Date(1900, 0, 1);
    this.maxDate = /* @__PURE__ */ new Date();
    this.switchPlaceholder();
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
  ngOnInit() {
    this.initForm();
    if (this.userOption === "Start Consultation") {
      this.fetchPatient("");
    }
    this.searchForm.get("searchControl")?.valueChanges.pipe(
      debounceTime(100),
      // Reduced debounce time for faster response
      distinctUntilChanged(),
      // Ensure API is only called when the search term changes
      switchMap((searchValue) => {
        if (searchValue) {
          this.isLoading = true;
          return this.searchPatients(searchValue).pipe(
            finalize(() => this.isLoading = false)
            // Hide loader after API call
          );
        } else {
          this.isShowResult = false;
          this.isAddNewPatient = false;
          this.filteredResult = [];
          return of(this.filteredResult);
        }
      })
    ).subscribe();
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
  isSearchingForName(value) {
    const namePattern = /^[a-zA-Z\s]*$/;
    if (namePattern.test(value)) {
      this.addPatientForm.get("patientName")?.setValue(value);
      this.addPatientForm.get("patientId")?.setValue("");
    } else {
      this.addPatientForm.get("patientName")?.setValue("");
      this.addPatientForm.get("patientId")?.setValue(value);
    }
  }
  isInvalidInput(control, validby) {
    return !!(this.addPatientForm.get(control)?.hasError(validby) && this.addPatientForm.get(control)?.touched);
  }
  initForm() {
    this.searchForm = new FormGroup({
      searchControl: new FormControl("")
    });
  }
  // onDateChange(event: MatDatepickerInputEvent<Date>): void {
  //   const selectedDate = event.value;
  //   if (selectedDate) {
  //     this.age = this.calculateAge(selectedDate);
  //   }
  // }
  // calculateAge(birthDate: Date): number {
  //   const today = new Date();
  //   let age = today.getFullYear() - birthDate.getFullYear();
  //   const monthDifference = today.getMonth() - birthDate.getMonth();
  //   if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
  //     age--;
  //   }
  //   return age;
  // }
  submitPatientDetails(patientDetails) {
    if (patientDetails) {
      this.emitoption.emit(conversationOptions.Start_New_Conversation);
      this.conversationService.conversationType.set(conversationOptions.Start_New_Conversation);
      this.conversationService.patientDetails$.set(__spreadValues({}, patientDetails));
    }
  }
  searchPatients(searchValue) {
    return new Observable((observer) => {
      const backupResult = this.filteredResult;
      if (searchValue) {
        if (this.patientCache[searchValue]) {
          this.filteredResult = this.patientCache[searchValue];
          setTimeout(() => this.isLoading = false, 1e3);
        } else {
          this.fetchPatient(searchValue).subscribe({
            next: (response) => {
              this.patientCache[searchValue] = response?.data || [];
              this.filteredResult = this.patientCache[searchValue];
            },
            error: (error) => {
              this.filteredResult = [];
              observer.error(error);
            },
            complete: () => {
              setTimeout(() => this.isLoading = false, 1e3);
            }
          });
        }
      } else {
        this.filteredResult = backupResult;
        setTimeout(() => this.isLoading = false, 1e3);
      }
    });
  }
  fetchPatient(searchValue) {
    return this.conversationService.searchPatient({ search_key: searchValue }).pipe(map((response) => {
      if (response) {
        const lastConsultationId = this.encryptionService.encrypt(response?.data?.lastconsultation_id);
        localStorage.setItem("last_consultation_id", lastConsultationId);
        if (!response?.data?.length) {
          this.isAddNewPatient = true;
          this.isShowResult = true;
        } else {
          this.isShowResult = true;
        }
      }
      setTimeout(() => this.isLoading = false, 1e3);
      return response;
    }), catchError((error) => {
      this.isShowResult = true;
      return of({ data: [] });
    }));
  }
  showExistingPatient(patientDetails) {
    this.isUserFound = false;
    this.isShowResult = false;
    this.existingPatient = patientDetails;
    this.conversationService.patientId$.set(this.existingPatient.patient_id);
    this.conversationService.existingPatientDetails$.set(this.existingPatient);
    const consultationPayload = {
      patient_id: patientDetails?.patient_id,
      uuid: patientDetails?.uuid,
      name: patientDetails?.name,
      gender: patientDetails?.gender,
      age: patientDetails?.age,
      location: "",
      doctor_id: +localStorage.getItem("doctorId"),
      time_slot: "",
      height: patientDetails?.height,
      weight: patientDetails?.weight,
      symptoms: "",
      patient_type: "",
      blood: patientDetails?.bloodGroup,
      avatar: null,
      current_medication: null,
      policy_enrolled: false,
      assign_to: null,
      session_type: 1,
      disableValidation: 0
    };
    this.conversationService.startConsultation(consultationPayload).subscribe({
      next: (response) => {
        if (response && response?.status === 200) {
          localStorage.removeItem("last_consultation_id");
          const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
          localStorage.setItem("last_consultation_id", last_consultation_id);
          const patientId = patientDetails?.uuid ? patientDetails?.uuid : this.encryptionService.getDecryptedData("patientId");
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
      }
    });
  }
  startConsultation(patientDetails, sessionType) {
    const payload = {
      patient_id: patientDetails?.patient_id,
      uuid: patientDetails?.uuid,
      name: patientDetails?.name,
      gender: patientDetails?.gender,
      age: patientDetails?.age,
      location: "",
      doctor_id: +localStorage.getItem("doctorId"),
      time_slot: "",
      height: patientDetails?.height,
      weight: patientDetails?.weight,
      symptoms: "",
      patient_type: "",
      blood: patientDetails?.bloodGroup,
      avatar: null,
      current_medication: null,
      policy_enrolled: false,
      assign_to: null,
      session_type: sessionType,
      disableValidation: 0
    };
    this.conversationService.startConsultation(payload).subscribe({
      next: (response) => {
        if (response && response?.status === 200) {
          localStorage.removeItem("last_consultation_id");
          const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
          localStorage.setItem("last_consultation_id", last_consultation_id);
          const patientId = patientDetails?.uuid ? patientDetails?.uuid : this.encryptionService.getDecryptedData("patientId");
          const encryptSession = this.encryptionService.encrypt(sessionType === 1 ? conversationOptions.Start_New_Conversation : conversationOptions.Follow_Up_Conversation);
          localStorage.setItem("session_type", encryptSession);
          this.conversationService.selectedLangugae.set("en");
          if (sessionType === 1) {
            this.router.navigate([`/doctor/new-consultation/${patientId}`]);
          } else {
            this.router.navigate([`/doctor/home/${patientId}`]);
          }
        }
      },
      error: (error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error?.error?.message || error.error
        }, "error-light");
      },
      complete: () => {
      }
    });
  }
  searchPatient(event) {
    const patientId = event.target.value;
    if (patientId) {
      this.patientId = patientId;
      this.conversationService.patientId$.set(this.patientId);
      this.filteredResult = this.patientData.filter((patientData) => {
        if (patientData.patientId.toLocaleLowerCase().includes(patientId.toLowerCase())) {
          return patientData;
        }
      });
      if (this.filteredResult.length) {
        this.isShowResult = true;
      } else {
        this.isAddNewPatient = true;
        this.isShowResult = true;
      }
    } else {
      this.isShowResult = false;
      this.isAddNewPatient = false;
    }
  }
  chooseOption(option) {
    if (option === conversationOptions.Start_New_Conversation) {
      this.isShowResult = true;
      this.isUserFound = false;
      this.filteredResult = [];
      this.emitoption.emit(conversationOptions.Start_New_Conversation);
      this.conversationService.conversationType.set(conversationOptions.Start_New_Conversation);
    } else {
      this.emitoption.emit(option);
      this.conversationService.conversationType.set(conversationOptions.Follow_Up_Conversation);
    }
  }
  closeSuggestionBox() {
    this.close.emit(false);
  }
  backtoSearch() {
    this.isUserFound = false;
    this.isShowResult = true;
  }
  clearAll() {
    this.addPatientForm.reset();
  }
  showAddForm() {
    this.isShowForm = true;
    this.isUserFound = false;
    this.patientFormStatus = AddPaitent.ADD_PATIENT;
    this.processStatus = ProcessStatus.START_CONSULTATION;
  }
  // hasAnyValue(): boolean {
  //   return Object.values(this.addPatientForm.controls).some(control => control.value);
  // }
  checkHeight(event) {
  }
};
_SuggestionBoxComponent.\u0275fac = function SuggestionBoxComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SuggestionBoxComponent)(\u0275\u0275directiveInject(MAT_DATE_LOCALE));
};
_SuggestionBoxComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SuggestionBoxComponent, selectors: [["app-suggestion-box"]], inputs: { isShowResult: "isShowResult", isUserFound: "isUserFound", isShowForm: "isShowForm", userOption: "userOption", patientFormStatus: "patientFormStatus", processStatus: "processStatus" }, outputs: { emitoption: "emitoption", close: "close" }, decls: 7, vars: 5, consts: [[1, "suggestionBoxBorderWrapper", 3, "ngStyle"], [1, "suggestionBoxWrapper", "h-100"], [3, "formGroup"], [1, "noResultWrapper"], [1, "searchWrapper"], ["src", "../../../../assets/icons/search.svg", "alt", "search"], ["type", "text", "name", "search", "id", "search", "placeholder", "Search patient by ID Or Name", "formControlName", "searchControl", 1, "search", "body"], ["src", "../../../../assets/icons/close.svg", "alt", "search", 3, "click"], [1, "d-flex", "align-items-center", "justify-content-end"], [1, "resultWrapper", "custom-scroll"], [1, "resultList"], [3, "formStatus", "processStatus", "componentType"], ["src", "../../../../assets/icons/close.svg", "alt", "backbtn", 3, "click"], [1, "resultListItem"], [1, "container"], [1, "resultListItem", 3, "click"], [1, "d-flex", "align-items-center", "resultItem"], [1, "userAvatar"], [1, "m-0", "body-bold"], [1, "userInfo"], [1, "patientName", "body-medium"], [1, "patientInfo", "subtitle"], [1, "patientId"], ["src", "assets/icons/rightArrow.svg", "alt", "goright", 1, "arrowIcon"], [1, "divider", "px-2"], [1, "patientDetails"], ["data-content", "OR", 1, "hr-text"], [1, "addNewPatientWrapper"], [1, "body", "w-100"], [1, "optionList"], [1, "optionlistItem"], [1, "optioncta", "body-medium", 3, "click"], [1, "body", "w-75"], [1, "patientId", "body-bold"], [1, "body-bold"], [3, "emitPatientDetails", "emitThreadOption", "formStatus", "processStatus", "componentType"], ["id", "backToSearch", 1, "btn", "d-flex", "align-items-center", "justify-content-between"], ["src", "../../../../assets/icons/backbtn.svg", "alt", "backbtn", 3, "click"], ["src", "../../../../assets/icons/close.svg", "alt", "backbtn"], [1, "patientFoundWrapper"], [1, "resultCard"], [1, "patientCard", "d-flex", "align-items-start"], [1, "profileImg"], [1, "details"], [1, "headline-medium", "m-0"], [1, "subtitle", "m-0"], [1, "doctorCard", "d-flex", "align-items-center"], [1, "body-medium", "m-0"], [1, "body"], ["src", "../../../../assets/icons/noResult.svg", "alt", "no result"]], template: function SuggestionBoxComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 0)(2, "div", 1);
    \u0275\u0275template(3, SuggestionBoxComponent_Conditional_3_Template, 5, 1, "form", 2)(4, SuggestionBoxComponent_Conditional_4_Template, 5, 2)(5, SuggestionBoxComponent_Conditional_5_Template, 5, 1, "ng-container")(6, SuggestionBoxComponent_Conditional_6_Template, 2, 0, "div", 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(3, _c0, !ctx.isShowForm ? "453px" : "auto"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx.isShowForm ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.isShowResult && !ctx.isUserFound ? 4 : ctx.isUserFound && !ctx.isShowResult ? 5 : !ctx.isUserFound && !ctx.isShowResult ? 6 : -1);
  }
}, dependencies: [
  CommonModule,
  NgStyle,
  TitleCasePipe,
  ReactiveFormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  FormGroupDirective,
  FormControlName,
  FormsModule,
  MatMenuModule,
  MatAutocompleteModule,
  MatSelectModule,
  MatInputModule,
  MatDatepickerModule,
  InitialsPipe,
  MatChipsModule,
  PatientFormComponent
], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%] {\n  border: 2px solid #827198;\n  padding: 8px;\n  border-radius: 8px;\n  background: #fff;\n  width: 100%;\n  height: 100%;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .suggestionBoxWrapper[_ngcontent-%COMP%] {\n  background: #FCFCFD;\n  width: 100%;\n  padding: 12px;\n  border-radius: 8px;\n  overflow: hidden;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .suggestionBoxWrapper[_ngcontent-%COMP%]   .clear-all-inputs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n  justify-content: flex-end;\n  margin-top: 16px;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .suggestionBoxWrapper[_ngcontent-%COMP%]   .clear-all-inputs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 0px;\n  border: none;\n  background: transparent;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .suggestionBoxWrapper[_ngcontent-%COMP%]   .clear-all-inputs[_ngcontent-%COMP%]   .clear-all[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 23.8px;\n  color: #4121B3;\n  text-align: left;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .searchWrapper[_ngcontent-%COMP%], \n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .search[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .searchWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .search[_ngcontent-%COMP%] {\n  padding: 9px;\n  border: none;\n  background: #FCFCFD;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .search[_ngcontent-%COMP%]:focus, \n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .search[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  border: none;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultWrapper[_ngcontent-%COMP%] {\n  height: calc(100% - 90px);\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .noResultWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: calc(100% - 45px);\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%] {\n  padding: 0;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .resultListItem[_ngcontent-%COMP%] {\n  list-style: none;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 6px;\n  margin: 12px 0;\n  border: 1px solid transparent;\n  cursor: pointer;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .resultListItem[_ngcontent-%COMP%]   .arrowIcon[_ngcontent-%COMP%] {\n  display: none;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .resultListItem[_ngcontent-%COMP%]:hover {\n  background: #F7F4FE;\n  border-radius: 12px;\n  border: 1px solid #D6C4F7;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .resultListItem[_ngcontent-%COMP%]:hover   .arrowIcon[_ngcontent-%COMP%] {\n  display: block;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .resultListItem[_ngcontent-%COMP%]   .resultItem[_ngcontent-%COMP%] {\n  flex: 0 0 calc(100% - 27px);\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .userAvatar[_ngcontent-%COMP%] {\n  flex: 0 0 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  position: relative;\n  background-color: #DDDBDD;\n  margin-right: 10px;\n  overflow: hidden;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .userAvatar[_ngcontent-%COMP%]:is(.skeleton)::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background-image:\n    linear-gradient(\n      90deg,\n      rgba(255, 255, 255, 0) 0,\n      rgba(255, 255, 255, 0.2) 20%,\n      rgba(255, 255, 255, 0.5) 60%,\n      rgba(255, 255, 255, 0));\n  z-index: 999;\n  animation: _ngcontent-%COMP%_shimmer 5s infinite;\n  transform: translateX(-100%);\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .userAvatar[_ngcontent-%COMP%]:not(.skeleton) {\n  border: 1px solid #EAE7EE;\n  background: rgba(64, 170, 223, 0.2);\n  background-image:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n  color: #fff;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .userInfo[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 0 0 50%;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .userInfo[_ngcontent-%COMP%]   .patientName[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  background-color: #DDDBDD;\n  height: 10px;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .userInfo[_ngcontent-%COMP%]   .patientName[_ngcontent-%COMP%]:is(.skeleton) {\n  margin-bottom: 8px;\n  width: 50%;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .userInfo[_ngcontent-%COMP%]   .patientName[_ngcontent-%COMP%]:is(.skeleton)::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background-image:\n    linear-gradient(\n      90deg,\n      rgba(255, 255, 255, 0) 0,\n      rgba(255, 255, 255, 0.2) 20%,\n      rgba(255, 255, 255, 0.5) 60%,\n      rgba(255, 255, 255, 0));\n  z-index: 999;\n  animation: _ngcontent-%COMP%_shimmer 5s infinite;\n  transform: translateX(-100%);\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .userInfo[_ngcontent-%COMP%]   .patientName[_ngcontent-%COMP%]:not(.skeleton) {\n  height: 100%;\n  background-color: transparent;\n  margin-bottom: 0;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .userInfo[_ngcontent-%COMP%]   .patientInfo[_ngcontent-%COMP%] {\n  color: #554864;\n  position: relative;\n  overflow: hidden;\n  background-color: #DDDBDD;\n  height: 10px;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .userInfo[_ngcontent-%COMP%]   .patientInfo[_ngcontent-%COMP%]:is(.skeleton) {\n  margin-bottom: 8px;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .userInfo[_ngcontent-%COMP%]   .patientInfo[_ngcontent-%COMP%]:is(.skeleton)::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background-image:\n    linear-gradient(\n      90deg,\n      rgba(255, 255, 255, 0) 0,\n      rgba(255, 255, 255, 0.2) 20%,\n      rgba(255, 255, 255, 0.5) 60%,\n      rgba(255, 255, 255, 0));\n  z-index: 999;\n  animation: _ngcontent-%COMP%_shimmer 5s infinite;\n  transform: translateX(-100%);\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .userInfo[_ngcontent-%COMP%]   .patientInfo[_ngcontent-%COMP%]:not(.skeleton) {\n  height: 100%;\n  background-color: transparent;\n  margin-bottom: 0;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .resultList[_ngcontent-%COMP%]   .userInfo[_ngcontent-%COMP%]   .patientInfo[_ngcontent-%COMP%]   .divider[_ngcontent-%COMP%] {\n  color: #AFA3BC;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .patientFoundWrapper[_ngcontent-%COMP%]   .resultCard[_ngcontent-%COMP%] {\n  background: #F2F0F4;\n  border: 1px solid #EAE7EE;\n  width: 50%;\n  border-radius: 12px;\n  margin-bottom: 8px;\n  margin-top: 24px;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .patientFoundWrapper[_ngcontent-%COMP%]   .resultCard[_ngcontent-%COMP%]   .patientCard[_ngcontent-%COMP%], \n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .patientFoundWrapper[_ngcontent-%COMP%]   .resultCard[_ngcontent-%COMP%]   .doctorCard[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .patientFoundWrapper[_ngcontent-%COMP%]   .resultCard[_ngcontent-%COMP%]   .patientCard[_ngcontent-%COMP%]   .profileImg[_ngcontent-%COMP%], \n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .patientFoundWrapper[_ngcontent-%COMP%]   .resultCard[_ngcontent-%COMP%]   .doctorCard[_ngcontent-%COMP%]   .profileImg[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  background: red;\n  margin-right: 8px;\n}\n.suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .patientFoundWrapper[_ngcontent-%COMP%]   .resultCard[_ngcontent-%COMP%]   .patientCard[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #EAE7EE;\n}\n.optionList[_ngcontent-%COMP%] {\n  padding: 0;\n  list-style: none;\n}\n.optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%] {\n  margin: 9px 0;\n}\n.optionList[_ngcontent-%COMP%]   .optioncta[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  padding: 0;\n  color: #4B26D2;\n}\n.formControl[_ngcontent-%COMP%] {\n  all: unset;\n  width: 100%;\n}\n.formControl[_ngcontent-%COMP%]::placeholder {\n  color: #AFA3BC;\n}\n.submitCta[_ngcontent-%COMP%] {\n  all: unset;\n}\n.error-msg[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.hr-text[_ngcontent-%COMP%] {\n  line-height: 1em;\n  position: relative;\n  outline: 0;\n  border: 0;\n  color: black;\n  text-align: center;\n  height: 1.5em;\n  opacity: 0.5;\n}\n.hr-text[_ngcontent-%COMP%]:before {\n  content: "";\n  background:\n    linear-gradient(\n      to right,\n      transparent,\n      #818078,\n      transparent);\n  position: absolute;\n  left: 0;\n  top: 50%;\n  width: 100%;\n  height: 1px;\n}\n.hr-text[_ngcontent-%COMP%]:after {\n  content: attr(data-content);\n  position: relative;\n  display: inline-block;\n  color: black;\n  padding: 0 0.5em;\n  line-height: 1.5em;\n  color: #818078;\n  background-color: #fcfcfa;\n}\n@media screen and (max-width: 1367px) {\n  .suggestionBoxBorderWrapper[_ngcontent-%COMP%] {\n    padding: 0px !important;\n  }\n  .suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .suggestionBoxWrapper[_ngcontent-%COMP%] {\n    padding: 0px 10px 0px 10px !important;\n    overflow: visible !important;\n  }\n  .clear-all-inputs[_ngcontent-%COMP%] {\n    margin-top: 4px !important;\n  }\n    .mat-mdc-form-field-infix {\n    padding: 2px 0px 2px 10px !important;\n  }\n}\n@media screen and (max-width: 375px) {\n    .mat-mdc-form-field-infix {\n    padding: 2px !important;\n  }\n}\n@media screen and (max-width: 375px) {\n  .suggestionBoxBorderWrapper[_ngcontent-%COMP%]   .suggestionBoxWrapper[_ngcontent-%COMP%] {\n    padding: 0px !important;\n  }\n}\n@keyframes _ngcontent-%COMP%_shimmer {\n  100% {\n    transform: translateX(100%);\n  }\n}'] });
var SuggestionBoxComponent = _SuggestionBoxComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SuggestionBoxComponent, [{
    type: Component,
    args: [{ selector: "app-suggestion-box", imports: [
      CommonModule,
      ReactiveFormsModule,
      FormsModule,
      MatMenuModule,
      MatAutocompleteModule,
      MatSelectModule,
      TitleCasePipe,
      MatInputModule,
      MatDatepickerModule,
      InitialsPipe,
      MatChipsModule,
      PatientFormComponent
    ], template: `<ng-container>\r
    <div class="suggestionBoxBorderWrapper" [ngStyle]="{height: !isShowForm ? '453px' : 'auto'}">\r
        <!-- <div class="suggestionBoxBorderWrapper"\r
        [ngClass]="{ suggestionBoxFixedHeight: !isShowForm, suggestionBoxAutoHeight: isShowForm }"> -->\r
        <div class="suggestionBoxWrapper h-100">\r
            @if(!isShowForm){\r
            <form [formGroup]="searchForm">\r
                <div class="searchWrapper">\r
                    <img src="../../../../assets/icons/search.svg" alt="search">\r
                    <input type="text" name="search" id="search" class="search body"\r
                        placeholder="Search patient by ID Or Name" formControlName="searchControl">\r
                    <img src="../../../../assets/icons/close.svg" alt="search" (click)="closeSuggestionBox()">\r
                </div>\r
            </form>\r
            }\r
            @if(isShowResult && !isUserFound){\r
            @if (isShowForm) {\r
            <div class="d-flex align-items-center justify-content-end">\r
                <img src="../../../../assets/icons/close.svg" alt="backbtn" (click)="closeSuggestionBox()">\r
            </div>\r
            }\r
            <div class="resultWrapper custom-scroll">\r
                <ul class="resultList">\r
                    @if(!isShowForm){\r
                    <!-- @if (filteredResult && filteredResult.length) { -->\r
                    @for (patient of filteredResult; track $index) {\r
                    <li class="resultListItem" (click)="showExistingPatient(patient)">\r
                        <div class="d-flex align-items-center resultItem">\r
                            <div class="userAvatar" [class.skeleton]="isLoading">\r
                                @if(!isLoading){\r
                                <p class="m-0 body-bold">{{patient.name | initials}}</p>\r
                                }\r
                            </div>\r
                            <div class="userInfo">\r
                                <p class="patientName body-medium" [class.skeleton]="isLoading">\r
                                    @if(!isLoading){\r
                                    {{patient.name}}\r
                                    }\r
                                </p>\r
                                <p class="patientInfo subtitle" [class.skeleton]="isLoading">\r
                                    <span class="patientId">@if(!isLoading){\r
                                        ID: {{patient.patient_id ? patient.patient_id : '--'}}<span\r
                                            class="divider px-2">|</span><span class="patientDetails">{{patient.gender ?\r
                                            patient.gender : '--'}}, {{patient.age ? patient.age + 'Yrs' : '--'}}\r
                                            {{patient.location}}</span>\r
                                        }</span>\r
                                </p>\r
                            </div>\r
                        </div>\r
                        <img src="assets/icons/rightArrow.svg" alt="goright" class="arrowIcon" />\r
                    </li>\r
                    }\r
                    @if (filteredResult && filteredResult.length) {\r
                    <hr class="hr-text" data-content="OR">\r
                    <div class="container">\r
                        <div class="addNewPatientWrapper">\r
                            <!-- <p class="body w-75">Sure! It seems like there is no patient registered with this ID or Name <span\r
                                    class="patientId body-bold">{{conversationService.patientId$()}}</span> To "<span\r
                                    class="body-bold">Add New\r
                                    Patient</span>", please enter the patient details.</p> -->\r
                            <p class="body w-100">A patient with the same detail already exists. If you want to create\r
                                new patient, click on "Add patient details".</p>\r
                            <ul class="optionList">\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta body-medium" (click)="showAddForm()">Add patient\r
                                        details</button>\r
                                </li>\r
                            </ul>\r
                        </div>\r
                    </div>\r
                    }@else {\r
                    <div class="container">\r
                        <div class="addNewPatientWrapper">\r
                            <p class="body w-75">Sure! It seems like there is no patient registered with this ID <span\r
                                    class="patientId body-bold">{{conversationService.patientId$()}}</span> To "<span\r
                                    class="body-bold">Add New\r
                                    Patient</span>", please enter the patient details.</p>\r
                            <ul class="optionList">\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta body-medium" (click)="showAddForm()">Add patient\r
                                        details</button>\r
                                </li>\r
                            </ul>\r
                        </div>\r
                    </div>\r
                    }\r
\r
                    }@else {\r
                    <!-- }@else { -->\r
                    <app-patient-form [formStatus]="patientFormStatus" [processStatus]="processStatus"\r
                        (emitPatientDetails)="submitPatientDetails($event)" (emitThreadOption)="chooseOption($event)"\r
                        [componentType]="'Form'"></app-patient-form>\r
                    <!-- } -->\r
                    }\r
                </ul>\r
            </div>\r
            }@else if(isUserFound && !isShowResult) {\r
            <ng-container>\r
                <button class="btn d-flex align-items-center justify-content-between" id="backToSearch">\r
                    <img src="../../../../assets/icons/backbtn.svg" alt="backbtn" (click)="backtoSearch()">\r
                    <img src="../../../../assets/icons/close.svg" alt="backbtn">\r
                </button>\r
                @if(existingPatient){\r
                <div class="patientFoundWrapper">\r
                    <div class="resultCard">\r
                        <div class="patientCard d-flex align-items-start">\r
                            <div class="profileImg">\r
\r
                            </div>\r
                            <div class="details">\r
                                <p class="headline-medium m-0">{{existingPatient?.name}}</p>\r
                                <p class="subtitle m-0">{{existingPatient?.gender | titlecase }},\r
                                    {{existingPatient?.age}} Yrs,\r
                                    {{existingPatient?.location}}</p>\r
                                <p class="subtitle m-0">ID : {{existingPatient?.patient_id}}</p>\r
                            </div>\r
                        </div>\r
                        <div class="doctorCard d-flex align-items-center">\r
                            <div class="profileImg">\r
\r
                            </div>\r
                            <div class="details">\r
                                <p class="body-medium m-0">{{existingPatient?.doctor_name}}</p>\r
                                <p class="subtitle m-0">Physical Medicine and Rehabilitation</p>\r
                            </div>\r
                        </div>\r
\r
                    </div>\r
                    <p class="body">Well, <span class="body-bold">{{existingPatient?.name}}</span> has a followup\r
                        session with <span class="body-bold">{{existingPatient?.doctor_name}}</span>. Would like start\r
                        the followup session?</p>\r
\r
                    <ul class="optionList">\r
                        @if (existingUserOptionsList && existingUserOptionsList.length) {\r
                        @for (option of existingUserOptionsList; track $index) {\r
                        <li class="optionlistItem">\r
                            <button class="optioncta body-medium"\r
                                (click)="chooseOption(option.value)">{{option.label}}</button>\r
                        </li>\r
                        }\r
                        }\r
                    </ul>\r
                </div>\r
                }\r
            </ng-container>\r
            }@else if(!isUserFound && !isShowResult) {\r
            <div class="noResultWrapper">\r
                <img src="../../../../assets/icons/noResult.svg" alt="no result">\r
            </div>\r
            }\r
\r
        </div>\r
    </div>\r
</ng-container>`, styles: ['/* src/app/shared/components/suggestion-box/suggestion-box.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.suggestionBoxBorderWrapper {\n  border: 2px solid #827198;\n  padding: 8px;\n  border-radius: 8px;\n  background: #fff;\n  width: 100%;\n  height: 100%;\n}\n.suggestionBoxBorderWrapper .suggestionBoxWrapper {\n  background: #FCFCFD;\n  width: 100%;\n  padding: 12px;\n  border-radius: 8px;\n  overflow: hidden;\n}\n.suggestionBoxBorderWrapper .suggestionBoxWrapper .clear-all-inputs {\n  display: flex;\n  gap: 20px;\n  justify-content: flex-end;\n  margin-top: 16px;\n}\n.suggestionBoxBorderWrapper .suggestionBoxWrapper .clear-all-inputs button {\n  padding: 0px;\n  border: none;\n  background: transparent;\n}\n.suggestionBoxBorderWrapper .suggestionBoxWrapper .clear-all-inputs .clear-all {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 23.8px;\n  color: #4121B3;\n  text-align: left;\n}\n.suggestionBoxBorderWrapper .searchWrapper,\n.suggestionBoxBorderWrapper .search {\n  width: 100%;\n}\n.suggestionBoxBorderWrapper .searchWrapper {\n  display: flex;\n  align-items: center;\n}\n.suggestionBoxBorderWrapper .search {\n  padding: 9px;\n  border: none;\n  background: #FCFCFD;\n}\n.suggestionBoxBorderWrapper .search:focus,\n.suggestionBoxBorderWrapper .search:focus-visible {\n  outline: none;\n  border: none;\n}\n.suggestionBoxBorderWrapper .resultWrapper {\n  height: calc(100% - 90px);\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n.suggestionBoxBorderWrapper .noResultWrapper {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: calc(100% - 45px);\n}\n.suggestionBoxBorderWrapper .resultList {\n  padding: 0;\n}\n.suggestionBoxBorderWrapper .resultList .resultListItem {\n  list-style: none;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 6px;\n  margin: 12px 0;\n  border: 1px solid transparent;\n  cursor: pointer;\n}\n.suggestionBoxBorderWrapper .resultList .resultListItem .arrowIcon {\n  display: none;\n}\n.suggestionBoxBorderWrapper .resultList .resultListItem:hover {\n  background: #F7F4FE;\n  border-radius: 12px;\n  border: 1px solid #D6C4F7;\n}\n.suggestionBoxBorderWrapper .resultList .resultListItem:hover .arrowIcon {\n  display: block;\n}\n.suggestionBoxBorderWrapper .resultList .resultListItem .resultItem {\n  flex: 0 0 calc(100% - 27px);\n}\n.suggestionBoxBorderWrapper .resultList .userAvatar {\n  flex: 0 0 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  position: relative;\n  background-color: #DDDBDD;\n  margin-right: 10px;\n  overflow: hidden;\n}\n.suggestionBoxBorderWrapper .resultList .userAvatar:is(.skeleton)::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background-image:\n    linear-gradient(\n      90deg,\n      rgba(255, 255, 255, 0) 0,\n      rgba(255, 255, 255, 0.2) 20%,\n      rgba(255, 255, 255, 0.5) 60%,\n      rgba(255, 255, 255, 0));\n  z-index: 999;\n  animation: shimmer 5s infinite;\n  transform: translateX(-100%);\n}\n.suggestionBoxBorderWrapper .resultList .userAvatar:not(.skeleton) {\n  border: 1px solid #EAE7EE;\n  background: rgba(64, 170, 223, 0.2);\n  background-image:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n  color: #fff;\n}\n.suggestionBoxBorderWrapper .resultList .userInfo {\n  position: relative;\n  flex: 0 0 50%;\n}\n.suggestionBoxBorderWrapper .resultList .userInfo .patientName {\n  position: relative;\n  overflow: hidden;\n  background-color: #DDDBDD;\n  height: 10px;\n}\n.suggestionBoxBorderWrapper .resultList .userInfo .patientName:is(.skeleton) {\n  margin-bottom: 8px;\n  width: 50%;\n}\n.suggestionBoxBorderWrapper .resultList .userInfo .patientName:is(.skeleton)::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background-image:\n    linear-gradient(\n      90deg,\n      rgba(255, 255, 255, 0) 0,\n      rgba(255, 255, 255, 0.2) 20%,\n      rgba(255, 255, 255, 0.5) 60%,\n      rgba(255, 255, 255, 0));\n  z-index: 999;\n  animation: shimmer 5s infinite;\n  transform: translateX(-100%);\n}\n.suggestionBoxBorderWrapper .resultList .userInfo .patientName:not(.skeleton) {\n  height: 100%;\n  background-color: transparent;\n  margin-bottom: 0;\n}\n.suggestionBoxBorderWrapper .resultList .userInfo .patientInfo {\n  color: #554864;\n  position: relative;\n  overflow: hidden;\n  background-color: #DDDBDD;\n  height: 10px;\n}\n.suggestionBoxBorderWrapper .resultList .userInfo .patientInfo:is(.skeleton) {\n  margin-bottom: 8px;\n}\n.suggestionBoxBorderWrapper .resultList .userInfo .patientInfo:is(.skeleton)::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background-image:\n    linear-gradient(\n      90deg,\n      rgba(255, 255, 255, 0) 0,\n      rgba(255, 255, 255, 0.2) 20%,\n      rgba(255, 255, 255, 0.5) 60%,\n      rgba(255, 255, 255, 0));\n  z-index: 999;\n  animation: shimmer 5s infinite;\n  transform: translateX(-100%);\n}\n.suggestionBoxBorderWrapper .resultList .userInfo .patientInfo:not(.skeleton) {\n  height: 100%;\n  background-color: transparent;\n  margin-bottom: 0;\n}\n.suggestionBoxBorderWrapper .resultList .userInfo .patientInfo .divider {\n  color: #AFA3BC;\n}\n.suggestionBoxBorderWrapper .patientFoundWrapper .resultCard {\n  background: #F2F0F4;\n  border: 1px solid #EAE7EE;\n  width: 50%;\n  border-radius: 12px;\n  margin-bottom: 8px;\n  margin-top: 24px;\n}\n.suggestionBoxBorderWrapper .patientFoundWrapper .resultCard .patientCard,\n.suggestionBoxBorderWrapper .patientFoundWrapper .resultCard .doctorCard {\n  padding: 20px 24px;\n}\n.suggestionBoxBorderWrapper .patientFoundWrapper .resultCard .patientCard .profileImg,\n.suggestionBoxBorderWrapper .patientFoundWrapper .resultCard .doctorCard .profileImg {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  background: red;\n  margin-right: 8px;\n}\n.suggestionBoxBorderWrapper .patientFoundWrapper .resultCard .patientCard {\n  border-bottom: 1px solid #EAE7EE;\n}\n.optionList {\n  padding: 0;\n  list-style: none;\n}\n.optionList .optionlistItem {\n  margin: 9px 0;\n}\n.optionList .optioncta {\n  background: none;\n  border: none;\n  padding: 0;\n  color: #4B26D2;\n}\n.formControl {\n  all: unset;\n  width: 100%;\n}\n.formControl::placeholder {\n  color: #AFA3BC;\n}\n.submitCta {\n  all: unset;\n}\n.error-msg {\n  font-size: 12px;\n}\n.hr-text {\n  line-height: 1em;\n  position: relative;\n  outline: 0;\n  border: 0;\n  color: black;\n  text-align: center;\n  height: 1.5em;\n  opacity: 0.5;\n}\n.hr-text:before {\n  content: "";\n  background:\n    linear-gradient(\n      to right,\n      transparent,\n      #818078,\n      transparent);\n  position: absolute;\n  left: 0;\n  top: 50%;\n  width: 100%;\n  height: 1px;\n}\n.hr-text:after {\n  content: attr(data-content);\n  position: relative;\n  display: inline-block;\n  color: black;\n  padding: 0 0.5em;\n  line-height: 1.5em;\n  color: #818078;\n  background-color: #fcfcfa;\n}\n@media screen and (max-width: 1367px) {\n  .suggestionBoxBorderWrapper {\n    padding: 0px !important;\n  }\n  .suggestionBoxBorderWrapper .suggestionBoxWrapper {\n    padding: 0px 10px 0px 10px !important;\n    overflow: visible !important;\n  }\n  .clear-all-inputs {\n    margin-top: 4px !important;\n  }\n  ::ng-deep .mat-mdc-form-field-infix {\n    padding: 2px 0px 2px 10px !important;\n  }\n}\n@media screen and (max-width: 375px) {\n  ::ng-deep .mat-mdc-form-field-infix {\n    padding: 2px !important;\n  }\n}\n@media screen and (max-width: 375px) {\n  .suggestionBoxBorderWrapper .suggestionBoxWrapper {\n    padding: 0px !important;\n  }\n}\n@keyframes shimmer {\n  100% {\n    transform: translateX(100%);\n  }\n}\n'] }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DATE_LOCALE]
  }] }], { isShowResult: [{
    type: Input
  }], isUserFound: [{
    type: Input
  }], isShowForm: [{
    type: Input
  }], userOption: [{
    type: Input
  }], emitoption: [{
    type: Output
  }], close: [{
    type: Output
  }], patientFormStatus: [{
    type: Input
  }], processStatus: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SuggestionBoxComponent, { className: "SuggestionBoxComponent", filePath: "src/app/shared/components/suggestion-box/suggestion-box.component.ts", lineNumber: 76 });
})();

// src/app/doctor-conversation/dr-history/dr.history.component.ts
function DrHistoryComponent_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 6);
    \u0275\u0275element(5, "img", 7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const history_r1 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(history_r1 == null ? null : history_r1.name);
  }
}
var _DrHistoryComponent = class _DrHistoryComponent {
  constructor() {
    this.historyList = [
      { id: 1, name: "Show today\u2019s appointments " },
      { id: 2, name: "Show medical history of patientID " },
      { id: 3, name: "Consultation summary of patient ID GP-10023-HPRSC Consultation summary of patient ID GP-10023-HPRSC " },
      { id: 4, name: "Add new appointment for ID GP-0103-HPRSC Add new appointment for ID GP-0103-HPRSC " },
      { id: 5, name: "Show all the active inpatients " },
      { id: 6, name: "Add new appointment for ID GP-0103-HPRSC " }
    ];
  }
  ngOnInit() {
  }
};
_DrHistoryComponent.\u0275fac = function DrHistoryComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DrHistoryComponent)();
};
_DrHistoryComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrHistoryComponent, selectors: [["app-dr-history"]], decls: 8, vars: 0, consts: [[1, "dr-history"], [1, "header"], [1, "name"], [1, "content"], [1, "info-text"], [1, "text"], [1, "info"], ["src", "assets/icons/sidebar/more.svg", "alt", "more"]], template: function DrHistoryComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span");
    \u0275\u0275text(4, "History");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "div", 3);
    \u0275\u0275repeaterCreate(6, DrHistoryComponent_For_7_Template, 6, 1, "div", 4, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx.historyList);
  }
}, dependencies: [SharedModule], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-history[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  color: #17121B;\n  margin-top: 12px;\n}\n.dr-history[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%] {\n  margin-top: 12px;\n}\n.dr-history[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .info-text[_ngcontent-%COMP%] {\n  display: flex;\n  width: 216px;\n  border: 1px solid #EAE7EE;\n  padding: 10px 14px;\n  border-radius: 12px;\n  margin-bottom: 8px;\n}\n.dr-history[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .info-text[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  margin-right: 8px;\n  white-space: nowrap;\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.dr-history[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .info-text[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%] {\n  cursor: pointer;\n}'] });
var DrHistoryComponent = _DrHistoryComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DrHistoryComponent, [{
    type: Component,
    args: [{ selector: "app-dr-history", imports: [SharedModule], template: '<div class="dr-history">\n    <div class="header">\n        <div class="name"><span>History</span></div>\n    </div>\n    <div class="content">\n        @for (history of historyList; track $index) {\n        <div class="info-text">\n            <div class="text"><span>{{history?.name}}</span></div>\n            <div class="info"><img src="assets/icons/sidebar/more.svg" alt="more"></div>\n        </div>\n        }\n    </div>\n</div>', styles: ['/* src/app/doctor-conversation/dr-history/dr.history.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.dr-history .header .name {\n  font-size: 1.8rem;\n  font-weight: 500;\n  color: #17121B;\n  margin-top: 12px;\n}\n.dr-history .content {\n  margin-top: 12px;\n}\n.dr-history .content .info-text {\n  display: flex;\n  width: 216px;\n  border: 1px solid #EAE7EE;\n  padding: 10px 14px;\n  border-radius: 12px;\n  margin-bottom: 8px;\n}\n.dr-history .content .info-text .text {\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  margin-right: 8px;\n  white-space: nowrap;\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.dr-history .content .info-text .info {\n  cursor: pointer;\n}\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrHistoryComponent, { className: "DrHistoryComponent", filePath: "src/app/doctor-conversation/dr-history/dr.history.component.ts", lineNumber: 10 });
})();

// src/app/doctor-conversation/create-conversation/create-conversation.component.ts
function CreateConversationComponent_Conditional_4_For_9_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1, "Coming Soon");
    \u0275\u0275elementEnd();
  }
}
function CreateConversationComponent_Conditional_4_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275listener("click", function CreateConversationComponent_Conditional_4_For_9_Template_button_click_0_listener() {
      const ctx_r1 = \u0275\u0275restoreView(_r1);
      const option_r3 = ctx_r1.$implicit;
      const $index_r4 = ctx_r1.$index;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.startSession($index_r4, option_r3.label));
    });
    \u0275\u0275elementStart(1, "div", 14)(2, "p", 15);
    \u0275\u0275text(3);
    \u0275\u0275template(4, CreateConversationComponent_Conditional_4_For_9_Conditional_4_Template, 2, 0, "span", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 17);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const option_r3 = ctx.$implicit;
    const $index_r4 = ctx.$index;
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("highlight", ctx_r4.isHighlightOption.includes($index_r4))("active", ctx_r4.activeIndex === $index_r4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", option_r3.label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(option_r3.isComingSoon ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r3.description);
  }
}
function CreateConversationComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "h1", 8);
    \u0275\u0275text(2, "Hi ");
    \u0275\u0275elementStart(3, "span", 9);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 10);
    \u0275\u0275text(6, "How can I help you, today?");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 11);
    \u0275\u0275repeaterCreate(8, CreateConversationComponent_Conditional_4_For_9_Template, 7, 7, "button", 12, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r4.authService.userData$().full_name);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r4.userOption);
  }
}
function CreateConversationComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-conversation-thread", 3);
    \u0275\u0275element(1, "app-conversation-message", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("messages", ctx_r4.dummyMessages);
  }
}
function CreateConversationComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "app-suggestion-box", 19);
    \u0275\u0275listener("emitoption", function CreateConversationComponent_Conditional_6_Template_app_suggestion_box_emitoption_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.selectOption($event));
    })("close", function CreateConversationComponent_Conditional_6_Template_app_suggestion_box_close_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closeSession($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("isShowForm", ctx_r4.isShowForm)("isShowResult", ctx_r4.isShowResult)("patientFormStatus", ctx_r4.patientFormStatus)("processStatus", ctx_r4.processStatus)("userOption", ctx_r4.userSelectOption);
  }
}
function CreateConversationComponent_Conditional_7_Conditional_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function CreateConversationComponent_Conditional_7_Conditional_2_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.clearAll());
    });
    \u0275\u0275text(1, "Clear All");
    \u0275\u0275elementEnd();
  }
}
function CreateConversationComponent_Conditional_7_Conditional_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 30);
  }
}
function CreateConversationComponent_Conditional_7_Conditional_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 31);
  }
}
function CreateConversationComponent_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "form", 21)(2, "div", 22)(3, "mat-form-field", 23)(4, "mat-label");
    \u0275\u0275text(5, "Patient Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-select", 24)(7, "mat-option", 25);
    \u0275\u0275text(8, "In-Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-option", 25);
    \u0275\u0275text(10, "Out-Patient");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(11, "div", 22);
    \u0275\u0275element(12, "app-search-dropdown", 26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 27);
    \u0275\u0275template(14, CreateConversationComponent_Conditional_7_Conditional_2_Conditional_14_Template, 2, 0, "button", 28);
    \u0275\u0275elementStart(15, "button", 29);
    \u0275\u0275listener("click", function CreateConversationComponent_Conditional_7_Conditional_2_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.createFollowUpCard());
    });
    \u0275\u0275template(16, CreateConversationComponent_Conditional_7_Conditional_2_Conditional_16_Template, 1, 0, "img", 30)(17, CreateConversationComponent_Conditional_7_Conditional_2_Conditional_17_Template, 1, 0, "img", 31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r4.followUpForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 2);
    \u0275\u0275advance(3);
    \u0275\u0275property("formgroup", ctx_r4.followUpForm)("formcontrolname", "symptoms");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r4.hasAnyValue() ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r4.isFollowUpConversation);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.followUpForm.valid ? 16 : 17);
  }
}
function CreateConversationComponent_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275listener("click", function CreateConversationComponent_Conditional_7_Conditional_3_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.startConversation());
    });
    \u0275\u0275elementStart(1, "p", 34);
    \u0275\u0275text(2, "Select any option from above to get started");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "button", 35);
    \u0275\u0275element(4, "img", 36);
    \u0275\u0275elementEnd();
  }
}
function CreateConversationComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 20);
    \u0275\u0275template(2, CreateConversationComponent_Conditional_7_Conditional_2_Template, 18, 8, "ng-container")(3, CreateConversationComponent_Conditional_7_Conditional_3_Template, 5, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("display", ctx_r4.isFollowUpForm ? "block" : "flex");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.isFollowUpForm ? 2 : 3);
  }
}
function CreateConversationComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "app-dr-history");
    \u0275\u0275elementEnd();
  }
}
var _CreateConversationComponent = class _CreateConversationComponent {
  constructor() {
    this.doctorName = "Esther";
    this.isHistory = false;
    this.isSessionStart = false;
    this.isThreadStart = false;
    this.totalSteps = 10;
    this.startStep = 1;
    this.patientDetails = {};
    this.isFollowUpForm = false;
    this.isHighlightOption = [];
    this.isFollowUpConversation = false;
    this.isShowForm = false;
    this.isShowResult = false;
    this.symtomsArray = [
      "Acid and chemical burns",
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
      "Cancer-related fatigue",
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
      "Hay fever",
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
    this.conversationService = inject(ConversationService);
    this.encryptionService = inject(EncryptionService);
    this.router = inject(Router);
    this.modalService = inject(MatDialog);
    this.ngZone = inject(NgZone);
    this.toasterService = inject(ToasterService);
    this.authService = inject(AuthService);
    this.dummyMessages = [];
    this.userSymtopms = [];
    this.userOption = [
      {
        label: "Add New Patient",
        description: "Get started with daily patient consultations easily while our AI assistant will\xA0take notes"
      },
      {
        label: "Start Consultation",
        description: "Get started with daily patient consultations easily while our AI assistant will\xA0take notes",
        isComingSoon: false
      },
      {
        label: "Quick Referral Letter",
        description: "Our AI agent will help you generate a referral letter tailored to your needs in just about 3 clicks!",
        isComingSoon: true
      },
      {
        label: "Nurse Copilot",
        description: "Our AI agent will speak to your new patients and pre-fill all the data required to add a new patient",
        isComingSoon: true
      },
      {
        label: "Clinical Trials",
        description: "Get AI recommendations for the most recent research publications & clinical trials in your area",
        isComingSoon: true
      },
      {
        label: "Summarize",
        description: "Insights on the trends across patients that have visited you recently.",
        isComingSoon: true
      }
    ];
    this.destroy$ = new Subject();
    this.resetConversation();
    this.setupUserOptionEffect();
    this.setupConversationEffect();
    this.conversationService.existingPatientDetails$.set(null);
  }
  setupUserOptionEffect() {
    effect(() => {
      const userSelectedOption = this.conversationService.userChoice$();
      if (!userSelectedOption)
        return;
      const textAreaElement = document.querySelector(".promptinput");
      switch (userSelectedOption) {
        case userOptions.Add_Patient:
        case userOptions.Add_Symptoms:
        case userOptions.Add_Appointment:
          const optionValueMap = {
            [userOptions.Add_Patient]: optionValue.Add_Patient_value,
            [userOptions.Add_Symptoms]: optionValue.Add_Symtomps,
            [userOptions.Add_Appointment]: optionValue.Add_Appointment
          };
          if (textAreaElement) {
            textAreaElement.innerHTML = optionValueMap[userSelectedOption];
            this.adjustHeight(textAreaElement);
          }
          break;
        case userOptions.Show_HIstory:
          this.handleShowHistory();
          break;
        case userOptions.ADD_Patient_Details:
          this.isSessionStart = true;
          this.isShowForm = true;
          this.isShowResult = true;
          this.isHighlightOption = [];
          this.patientFormStatus = AddPaitent.PATIENT_DETAILS;
          this.processStatus = ProcessStatus.START_CONSULTATION;
          break;
        case userOptions.Follow_UP:
          this.delayUserResponse().then(() => {
            this.dummyMessages.push({
              sender: "user",
              type: "",
              message: "Start Followup Consultation for " + this.conversationService.existingPatientDetails$()?.name
            });
            this.isFollowUpForm = true;
          }).then(() => this.scrollToBottom());
          break;
        case userOptions.Set_Appointment:
          this.conversationService.disableControl$();
          this.isSessionStart = true;
          this.isShowForm = true;
          this.isShowResult = true;
          this.processStatus = ProcessStatus.START_CONSULTATION;
          this.patientFormStatus = AddPaitent.CONSULTATION;
          break;
        case userOptions.submit_Followup:
          this.delayBotResponse().then(() => {
            const decryptDoctorDetails = this.encryptionService.getDecryptedData("userData");
            const patientId = this.conversationService.existingPatientDetails$()?.patientId;
            this.submitPatient = {
              patient_id: patientId,
              name: this.conversationService.existingPatientDetails$()?.patientName,
              gender: this.conversationService.existingPatientDetails$()?.gender,
              age: this.conversationService.existingPatientDetails$()?.age,
              location: "",
              symptoms: this.conversationService.existingPatientDetails$()?.symptoms.join(","),
              patient_type: this.conversationService.existingPatientDetails$()?.patientType,
              doctor_id: decryptDoctorDetails?.id,
              time_slot: "",
              height: this.conversationService.existingPatientDetails$()?.height,
              weight: this.conversationService.existingPatientDetails$()?.weight,
              blood: this.conversationService.existingPatientDetails$()?.bloodGroup,
              avatar: null,
              current_medication: null,
              policy_enrolled: false,
              assign_to: null,
              session_type: this.conversationService.conversationType() === conversationOptions.Start_New_Conversation ? 1 : 2,
              disableValidation: 0
            };
            if (patientId) {
              this.savePatientDetails(patientId);
              this.submitPatientWithDetails(this.submitPatient);
              return;
            }
          });
          break;
        default:
          break;
      }
    });
  }
  setupConversationEffect() {
    effect(() => {
      if (this.conversationService.startstep() && this.conversationService.conversationType() === conversationOptions.Start_New_Conversation) {
        this.startNewConversation();
      } else if (this.conversationService.startstep() && this.conversationService.conversationType() === conversationOptions.Follow_Up_Conversation) {
        this.followConversation();
      }
    });
  }
  savePatientDetails(patientId) {
    const encryptedPatientId = this.encryptionService.encrypt(patientId);
    localStorage.setItem("patientId", encryptedPatientId);
    const encryptedSessionType = this.encryptionService.encrypt(this.conversationService.conversationType());
    localStorage.setItem("session_type", encryptedSessionType);
  }
  handleShowHistory() {
    const dialogRef = this.modalService.open(DrConsultationComponent, {
      width: "80vw",
      height: "80vh",
      disableClose: true,
      data: { modalType: "follow-up", id: this.conversationService.existingPatientDetails$()?.id }
    });
    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res) => {
      this.conversationService.disableControl$.update((prevValue) => prevValue = false);
      const patientId = this.conversationService.existingPatientDetails$()?.patient_id;
      this.conversationService.userChoice$.update((prevValue) => prevValue = "");
      if (res) {
        this.router.navigateByUrl(`/doctor/home/${patientId}`);
      }
    });
  }
  startNewConversation() {
    switch (this.conversationService.startstep()) {
      case 2:
        this.delayBotResponse().then(() => {
          this.dummyMessages.push({
            sender: "bot",
            type: "botSuccess",
            message: "New patient is added successfully!"
          });
          this.conversationService.startstep.update((prevValue) => prevValue + 1);
        });
        this.scrollToBottom();
        break;
      case 3:
        this.delayBotResponse().then(() => {
          const decryptDoctorDetails2 = this.encryptionService.getDecryptedData("userData");
          const p_detail = this.conversationService.patientDetails$();
          this.dummyMessages.push({
            sender: "bot",
            type: "patientProfile",
            patientId: p_detail?.patient_id,
            patientName: p_detail?.name,
            gender: p_detail?.gender,
            age: p_detail?.age,
            height: p_detail?.height,
            weight: p_detail?.weight,
            patientType: p_detail?.patientType,
            blood: p_detail?.bloodGroup,
            symptoms: p_detail?.symptoms,
            doctorName: decryptDoctorDetails2?.full_name && decryptDoctorDetails2?.full_name,
            doctorSpel: decryptDoctorDetails2?.specialities && decryptDoctorDetails2?.specialities.map((data) => data?.name),
            followUp: false
          });
          this.scrollToBottom();
        });
        break;
      case 4:
        this.isSessionStart = false;
        this.isThreadStart = true;
        this.delayBotResponse().then(() => {
          this.dummyMessages.push({
            sender: "bot",
            type: "botSuccess",
            message: "Patient Details  updated successfully!"
          });
          this.conversationService.startstep.update((prevValue) => prevValue + 1);
          this.scrollToBottom();
        });
        break;
      case 5:
        const decryptDoctorDetails = this.encryptionService.getDecryptedData("userData");
        const patientDetails = this.conversationService.patientDetails$();
        this.delayBotResponse().then(() => {
          this.dummyMessages.push({
            sender: "bot",
            type: "patientProfile",
            patientId: patientDetails?.patient_id,
            patientName: patientDetails?.name,
            gender: patientDetails?.gender,
            age: patientDetails?.age,
            height: patientDetails?.height,
            weight: patientDetails?.weight,
            patientType: patientDetails?.patientType,
            blood: patientDetails?.blood,
            symptoms: patientDetails?.symptoms,
            doctorName: decryptDoctorDetails?.full_name && decryptDoctorDetails?.full_name,
            doctorSpel: decryptDoctorDetails?.specialities && decryptDoctorDetails?.specialities.map((data) => data?.name),
            followUp: false,
            isEdited: true
          });
          this.scrollToBottom();
        });
        break;
      default:
        return;
    }
  }
  followConversation() {
    const existingPatientDetail = this.conversationService.existingPatientDetails$();
    if (existingPatientDetail) {
      switch (this.conversationService.startstep()) {
        case 2:
          this.delayBotResponse().then(() => {
            this.dummyMessages.push({
              sender: "bot",
              type: "patientProfile",
              profileImg: "",
              patientName: existingPatientDetail.name,
              gender: existingPatientDetail.gender,
              age: existingPatientDetail.age,
              location: existingPatientDetail.location,
              patientId: existingPatientDetail.patient_id,
              doctorName: existingPatientDetail?.doctor_name,
              patientType: existingPatientDetail?.patient_type,
              doctorSpel: existingPatientDetail?.specialization,
              height: existingPatientDetail?.height,
              weight: existingPatientDetail?.weight,
              blood: existingPatientDetail?.blood,
              symptoms: existingPatientDetail?.symptoms && existingPatientDetail?.symptoms?.split(","),
              lastvisit: existingPatientDetail?.lastvisit,
              followUp: true,
              profileOption: ["Show Consultation History", "Start Followup Consultation"]
            });
          }).then(() => this.scrollToBottom());
          ;
          break;
        case 3:
          break;
      }
    }
  }
  ngOnInit() {
    this.doctorName = this.encryptionService.getDecryptedData("userData")?.full_name;
    this.isFollowUpForm = false;
    this.initFollowUpForm();
  }
  resetConversation() {
    this.conversationService.startstep.set(1);
    this.isFollowUpForm = false;
    this.dummyMessages = [];
    this.conversationService.startNewSession$.set("0");
    this.conversationService.disableControl$.set(false);
    this.conversationService.patientDetails$.set({});
    this.conversationService.conversationMessage$.set([]);
    this.conversationService.conversationType.set("");
    this.conversationService.showSummary$.set(false);
    this.conversationService.createSummary$.set(false);
    this.conversationService.selectedLangugae.set("en");
    this.conversationService.selectConversation$.set(1);
    this.conversationService.userChoice$.set(null);
    const encryptedSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
    localStorage.setItem("session_type", encryptedSession);
  }
  initFollowUpForm() {
    this.followUpForm = new FormGroup({
      patientType: new FormControl("", [Validators.required]),
      symptoms: new FormControl("", [Validators.required])
    });
  }
  startSession(index, optionType) {
    this.userSelectOption = optionType;
    if (optionType === "Quick Referral Letter" || optionType === "Clinical Trials" || optionType === "Summarize" || optionType === "Nurse Copilot")
      return;
    if (optionType === "Add New Patient") {
      this.isSessionStart = true;
      this.isShowForm = true;
      this.isShowResult = true;
      this.isHighlightOption = [];
      this.activeIndex = index;
      this.patientFormStatus = AddPaitent.ADD_PATIENT;
      this.processStatus = ProcessStatus.ADD_NEW_PATIENT;
    } else {
      this.isSessionStart = true;
      this.activeIndex = index;
      this.isShowForm = false;
      this.isShowResult = false;
      this.isHighlightOption = [];
    }
  }
  closeSession(isClose) {
    this.isSessionStart = isClose;
    this.activeIndex = null;
  }
  selectOption(option) {
    if (option === conversationOptions.Start_New_Conversation) {
      this.conversationService.userChoice$.set(option);
      this.isSessionStart = false;
      this.isThreadStart = true;
      this.delayUserResponse().then(() => {
        this.dummyMessages.push({ sender: "user", message: `Add patient Detail & Start New Consultation for Patient ID : ${this.conversationService.patientDetails$()?.patient_id}`, type: "" });
        this.conversationService.startstep.update((prevValue) => prevValue + 1);
      });
    }
  }
  startConversation() {
    this.isHighlightOption = [0, 1];
  }
  // adjust scroll area height 
  adjustTextareaSize(event) {
    const textarea = event.target;
    this.adjustHeight(textarea);
  }
  adjustHeight(target) {
    target.style.height = "auto";
    target.style.height = `${target.scrollHeight}px`;
  }
  resetTextArea() {
    document.querySelector(".promptinput").innerHTML = "";
  }
  resetTextAreaHeight() {
    document.querySelector(".promptinput").style.height = "auto";
  }
  retrievePatientDetails() {
    const formControl = document.querySelectorAll(".hiddenFormControl");
    formControl.forEach((control, index) => {
      const key = control.getAttribute("id");
      if (key) {
        this.patientDetails[key] = control?.value;
      }
    });
    return `
          Patient Personal details :
          Patient Name - ${this.patientDetails.patientName}

          Gender - ${this.patientDetails.gender}

          Age - ${this.patientDetails.age}

          Location - ${this.patientDetails.location}
          Patient Type - ${this.patientDetails.patientType}
    `;
  }
  retireveSympotms() {
    const formValue = document.querySelector(".hiddenFormControl")?.value;
    if (formValue) {
      this.userSymtopms = formValue.split(",");
    }
    this.patientDetails["symptoms"] = this.userSymtopms;
    return `Add symptoms (separated by comma) - ${formValue}`;
  }
  retrieveDoctorDetails() {
    const formControl = document.querySelectorAll(".hiddenFormControl");
    formControl.forEach((control, index) => {
      const key = control.getAttribute("id");
      if (key) {
        this.patientDetails[key] = control?.value;
      }
    });
    return `
          Patient appointment details :
          Patient Type - ${this.patientDetails.patientType}

          Doctor Name - ${this.patientDetails.docterName}

          Time Slot - ${this.patientDetails.timeSlot}

    `;
  }
  showSuccessMsg() {
    this.conversationService.startstep.update((prevValue) => prevValue + 1);
  }
  // delayUserResponse
  delayUserResponse() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve();
      }, 1e3);
    });
  }
  // delay bot response
  delayBotResponse() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve();
      }, 2e3);
    });
  }
  // Submit Patient 
  submitPatientWithDetails(submitPatientPayload) {
    const patientId = this.encryptionService.getDecryptedData("patientId");
    this.conversationService.addPatient(this.submitPatient).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        if (response) {
          if (response?.status === 200) {
            localStorage.removeItem("last_consultation_id");
            const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
            localStorage.setItem("last_consultation_id", last_consultation_id);
          }
        }
      },
      error: (error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error?.error?.message || error.error
        }, "error-light");
        window.location.reload();
      },
      complete: () => {
        this.dummyMessages.push({
          sender: "bot",
          type: "success",
          message: "",
          patientName: this.patientDetails.patientName
        });
        this.router.navigateByUrl(`/doctor/home/${patientId}`);
        this.conversationService.startstep.set(1);
        this.conversationService.userChoice$.set("");
        this.conversationService.disableControl$.set(false);
      }
    });
  }
  hasAnyValue() {
    return Object.values(this.followUpForm.controls).some((control) => control.value);
  }
  clearAll() {
    this.followUpForm.reset();
  }
  scrollToBottom() {
    this.ngZone.runOutsideAngular(() => {
      setTimeout(() => {
        const scrollWrapperHeight = document.querySelector(".startWrapper")?.scrollHeight;
        const scrollWrapper = document.querySelector(".startWrapper");
        if (scrollWrapperHeight && scrollWrapper) {
          scrollWrapper.scrollTop = scrollWrapperHeight;
          this.ngZone.run(() => {
          });
        }
      }, 500);
    });
  }
  createFollowUpCard() {
    if (this.followUpForm.valid) {
      this.isFollowUpConversation = true;
      this.conversationService.conversationType.update((prevValue) => prevValue = conversationOptions.Follow_Up_Conversation);
      const existingPatientDetails = this.conversationService.existingPatientDetails$();
      if (existingPatientDetails) {
        this.delayBotResponse().then(() => {
          const existingPatientCard = {
            sender: "bot",
            type: "patientProfile",
            profileImg: "",
            patientName: existingPatientDetails.name,
            gender: existingPatientDetails.gender,
            age: existingPatientDetails.age,
            location: existingPatientDetails.location,
            patientId: existingPatientDetails.patient_id,
            doctorName: existingPatientDetails?.doctor_name,
            patientType: this.followUpForm.get("patientType")?.value,
            doctorSpel: existingPatientDetails?.specialization,
            height: existingPatientDetails?.height,
            weight: existingPatientDetails?.weight,
            blood: existingPatientDetails?.blood,
            symptoms: this.followUpForm.get("symptoms")?.value,
            followUp: true,
            submitFollowUp: true
          };
          this.dummyMessages.push(existingPatientCard);
          this.conversationService.existingPatientDetails$.update((prevValue) => prevValue = existingPatientCard);
          this.isFollowUpForm = false;
          this.scrollToBottom();
        });
      }
    }
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.destroy$.unsubscribe();
  }
};
_CreateConversationComponent.\u0275fac = function CreateConversationComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CreateConversationComponent)();
};
_CreateConversationComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CreateConversationComponent, selectors: [["app-create-conversation"]], decls: 9, vars: 3, consts: [[1, "startWrapper-history"], [1, "startWrapper", "custom-scroll"], [1, "welcomeScreen"], [2, "width", "100%"], [1, "suggestionBox"], [1, "container", 2, "width", "100%", "padding", "5px", "margin-top", "auto"], [1, "history"], [1, "responsive-container", "d-flex", "justify-content-center", "align-items-center", "flex-column", "p-2"], [1, "welcomeMsg", "font72-700", "m-0", "pb-1", "pt-4"], [1, "doctorName"], [1, "welcomeDescription", "font35-500", "m-0"], [1, "optionsWrapper"], [1, "optionBtn", 3, "highlight", "active"], [1, "optionBtn", 3, "click"], [1, "optionContent"], [1, "body-medium", "optionTitle"], [1, "comingSoon", "subtitle-medium"], [1, "subtitle", "m-0"], [3, "messages"], [3, "emitoption", "close", "isShowForm", "isShowResult", "patientFormStatus", "processStatus", "userOption"], [1, "promptBox"], [3, "formGroup"], [1, "form-group"], ["color", "primary", 1, "custom-form-field", "w-100", "p-0"], ["placeholder", "e.g In-patient *", "formControlName", "patientType", 1, "selectSymptomes"], [3, "value"], [3, "formgroup", "formcontrolname"], [1, "clear-all-inputs"], [1, "clear-all"], [1, "start-consultation", 3, "click", "disabled"], ["src", "../../../../assets/icons/dr-home/patient-session/go-active.svg", "alt", "go"], ["src", "../../../../assets/icons/dr-home/patient-session/go.svg", "alt", "go"], [1, "clear-all", 3, "click"], ["id", "promptinput", 1, "promptinput", 3, "click"], [1, "m-0", "body"], [1, "btn", "p-0"], ["src", "../../../assets/icons/dr-home/patient-session/go.svg", "alt", "generatebtn", 1, "btnimg"]], template: function CreateConversationComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
    \u0275\u0275elementContainerStart(2);
    \u0275\u0275elementStart(3, "div", 2);
    \u0275\u0275template(4, CreateConversationComponent_Conditional_4_Template, 10, 1)(5, CreateConversationComponent_Conditional_5_Template, 2, 1, "app-conversation-thread", 3)(6, CreateConversationComponent_Conditional_6_Template, 2, 5, "div", 4)(7, CreateConversationComponent_Conditional_7_Template, 4, 3, "div", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, CreateConversationComponent_Conditional_8_Template, 2, 0, "div", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275conditional(!ctx.isThreadStart ? 4 : 5);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.isSessionStart ? 6 : 7);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.isHistory ? 8 : -1);
  }
}, dependencies: [SharedModule, \u0275NgNoValidate, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatFormField, MatLabel, MatSelect, MatOption, SuggestionBoxComponent, DrHistoryComponent, ConversationThreadComponent, ConversationMessageComponent, SearchDropdownComponent], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.startWrapper-history[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  height: 100%;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%] {\n  flex: 1;\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  height: calc(100vh - 100px);\n  position: relative;\n  overflow-y: auto;\n  scroll-behavior: smooth;\n}\n@media screen and (max-width: 576px) {\n  .startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%] {\n    height: 100%;\n  }\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .welcomeScreen[_ngcontent-%COMP%] {\n  max-width: 1000px;\n  margin: 0 auto;\n  display: flex;\n  align-items: center;\n  flex-direction: column;\n  height: 100%;\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .welcomeScreen[_ngcontent-%COMP%] {\n    max-width: 100%;\n  }\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .welcomeMsg[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      to right,\n      #592DE8,\n      #B8858A);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  margin-bottom: 4px;\n}\n@media screen and (max-width: 568px) {\n  .startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .welcomeMsg[_ngcontent-%COMP%] {\n    font-size: 3.2rem;\n    text-align: center;\n  }\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .welcomeDescription[_ngcontent-%COMP%] {\n  color: #827198;\n}\n@media screen and (max-width: 568px) {\n  .startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .welcomeDescription[_ngcontent-%COMP%] {\n    font-size: 2rem;\n    text-align: center;\n  }\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .optionsWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-top: 50px;\n}\n@media screen and (max-width: 576px) {\n  .startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .optionsWrapper[_ngcontent-%COMP%] {\n    margin-top: 12px;\n  }\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .optionsWrapper[_ngcontent-%COMP%]   .optionBtn[_ngcontent-%COMP%] {\n  border: none;\n  background: #FCFCFD;\n  padding: 24px;\n  border-radius: 12px;\n  border: 1px solid #EAE7EE;\n  text-align: left;\n  flex: 0 0 320px;\n  max-width: 100%;\n  transition: all 0.3s ease-in-out;\n  border: 3px solid transparent;\n  color: #000;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  align-items: flex-start;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .optionsWrapper[_ngcontent-%COMP%]   .optionBtn[_ngcontent-%COMP%]   .optionContent[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: normal;\n  height: 100%;\n}\n@media screen and (max-width: 568px) {\n  .startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .optionsWrapper[_ngcontent-%COMP%]   .optionBtn[_ngcontent-%COMP%] {\n    flex: 0 0 calc(100% - 50px);\n    text-align: left;\n  }\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .optionsWrapper[_ngcontent-%COMP%]   .optionBtn.active[_ngcontent-%COMP%] {\n  background-color: #592DE8;\n  color: #fff;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .optionsWrapper[_ngcontent-%COMP%]   .optionBtn.highlight[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_highlightoption 1s ease-in infinite;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .optionsWrapper[_ngcontent-%COMP%]   .optionBtn[_ngcontent-%COMP%]   .optionTitle[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .optionsWrapper[_ngcontent-%COMP%]   .optionBtn[_ngcontent-%COMP%]   .optionTitle[_ngcontent-%COMP%]   .comingSoon[_ngcontent-%COMP%] {\n  padding: 3px 13px;\n  background-color: #ECE4FC;\n  border-radius: 64px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%] {\n  border: 2px solid #827198;\n  width: 100%;\n  background: #fff;\n  border-radius: 8px;\n  padding: 10px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-right: 8px;\n  margin-top: auto;\n  margin-bottom: 24px;\n  position: sticky;\n  bottom: 24px;\n  z-index: 999;\n  gap: 10px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .promptinput[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  width: 100%;\n  padding: 8px 12px;\n  margin-right: 8px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .promptinput[_ngcontent-%COMP%]:focus {\n  border: none;\n  outline: none;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .generateButton[_ngcontent-%COMP%] {\n  right: 10px;\n  border: none;\n  border-radius: 8px;\n  background: #4121B3;\n  color: #fff;\n  flex: 0 0 auto;\n  display: flex;\n  align-items: center;\n  padding: 10px 20px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .generateButton[_ngcontent-%COMP%]:disabled {\n  filter: grayscale(1);\n  opacity: 0.2;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .generateButton[_ngcontent-%COMP%]   .btnimg[_ngcontent-%COMP%] {\n  margin-right: 8px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .suggestionBox[_ngcontent-%COMP%] {\n  position: sticky;\n  margin-top: auto;\n  z-index: 999;\n  width: 100%;\n  bottom: 24px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .history[_ngcontent-%COMP%] {\n  flex: 0 0 240px;\n  padding: 0px 0px 0px 16px;\n  background: #fff;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .clear-all-inputs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n  justify-content: flex-end;\n  margin-top: 16px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .clear-all-inputs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 0px;\n  border: none;\n  background: transparent;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .clear-all-inputs[_ngcontent-%COMP%]   .clear-all[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 600;\n  line-height: 23.8px;\n  color: #4121B3;\n  text-align: left;\n}\n@keyframes _ngcontent-%COMP%_highlightoption {\n  from {\n    border: 3px solid transparent;\n  }\n  to {\n    border: 3px solid #592DE8;\n  }\n}'] });
var CreateConversationComponent = _CreateConversationComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CreateConversationComponent, [{
    type: Component,
    args: [{ selector: "app-create-conversation", imports: [SharedModule, SuggestionBoxComponent, DrHistoryComponent, ConversationThreadComponent, ConversationMessageComponent, SearchDropdownComponent], template: `<div class="startWrapper-history">\r
    <div class="startWrapper custom-scroll">\r
        <ng-container>\r
            <div class="welcomeScreen">\r
                @if(!isThreadStart){\r
                <!-- <div class="d-flex justify-content-center align-items-center flex-column p-2">\r
                    <h1 class="welcomeMsg font72-700 m-0 pb-1 pt-4">Hi <span\r
                            class="doctorName">{{authService.userData$().full_name}}</span></h1>\r
                    <p class="welcomeDescription font35-500 m-0">How can I help you, today?</p>\r
                </div> -->\r
                <div class="responsive-container d-flex justify-content-center align-items-center flex-column p-2">\r
                    <h1 class="welcomeMsg font72-700 m-0 pb-1 pt-4">Hi <span\r
                            class="doctorName">{{authService.userData$().full_name}}</span></h1>\r
                    <p class="welcomeDescription font35-500 m-0">How can I help you, today?</p>\r
                </div>\r
\r
                <div class="optionsWrapper">\r
                    @for (option of userOption; track $index) {\r
                    <button class="optionBtn" [class.highlight]="isHighlightOption.includes($index)"\r
                        (click)="startSession($index, option.label)" [class.active]="activeIndex === $index">\r
                        <div class="optionContent">\r
                            <p class="body-medium optionTitle">\r
                                {{option.label}}\r
                                @if(option.isComingSoon){\r
                                <span class="comingSoon subtitle-medium">Coming Soon</span>\r
                                }\r
                            </p>\r
                            <p class="subtitle m-0">{{option.description}}</p>\r
                        </div>\r
                    </button>\r
                    }\r
                </div>\r
\r
                <!-- <div class="optionsWrapper">\r
                    @for (option of userOption; track $index) {\r
                    <button class="optionBtn" [class.highlight]="isHighlightOption.includes($index)"\r
                        (click)="startSession($index, option.label)" [class.active]="activeIndex === $index">\r
                        <p class="body-medium optionTitle">\r
                            {{option.label}}\r
                            @if(option.isComingSoon){\r
                            <span class="comingSoon subtitle-medium">Coming Soon</span>\r
                            }\r
                        </p>\r
                        <p class="subtitle m-0">{{option.description}}</p>\r
                    </button>\r
                    }\r
                </div> -->\r
\r
                }@else {\r
                <app-conversation-thread style="width: 100%;">\r
                    <app-conversation-message [messages]="dummyMessages"></app-conversation-message>\r
                </app-conversation-thread>\r
                }\r
                @if(isSessionStart){\r
                <div class="suggestionBox">\r
                    <app-suggestion-box (emitoption)="selectOption($event)" (close)="closeSession($event)"\r
                        [isShowForm]="isShowForm" [isShowResult]="isShowResult" [patientFormStatus]="patientFormStatus"\r
                        [processStatus]="processStatus" [userOption]="userSelectOption"></app-suggestion-box>\r
                </div>\r
                }@else {\r
                <div class="container" style="width:100%;padding:5px; margin-top: auto;">\r
                    <div class="promptBox" [style.display]="isFollowUpForm ? 'block':'flex'">\r
                        @if(isFollowUpForm){\r
                        <ng-container>\r
                            <form [formGroup]="followUpForm">\r
                                <div class="form-group">\r
                                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                                        <mat-label>Patient Type</mat-label>\r
                                        <mat-select placeholder="e.g In-patient *" class="selectSymptomes"\r
                                            formControlName="patientType">\r
                                            <mat-option [value]="1">In-Patient</mat-option>\r
                                            <mat-option [value]="2">Out-Patient</mat-option>\r
                                        </mat-select>\r
                                    </mat-form-field>\r
                                </div>\r
                                <div class="form-group">\r
                                    <app-search-dropdown [formgroup]="followUpForm"\r
                                        [formcontrolname]="'symptoms'"></app-search-dropdown>\r
                                </div>\r
                            </form>\r
                            <div class="clear-all-inputs">\r
                                @if (hasAnyValue()) {\r
                                <button class="clear-all" (click)="clearAll()">Clear All</button>\r
                                }\r
                                <button class="start-consultation" (click)="createFollowUpCard()"\r
                                    [disabled]="isFollowUpConversation">\r
                                    @if (followUpForm.valid) {\r
                                    <img src="../../../../assets/icons/dr-home/patient-session/go-active.svg" alt="go">\r
                                    }@else {\r
                                    <img src="../../../../assets/icons/dr-home/patient-session/go.svg" alt="go">\r
                                    }\r
                                </button>\r
                            </div>\r
                        </ng-container>\r
                        }@else {\r
                        <div id="promptinput" class="promptinput" (click)="startConversation()">\r
                            <p class="m-0 body">Select any option from above to get started</p>\r
                        </div>\r
                        <button class="btn p-0">\r
                            <img src="../../../assets/icons/dr-home/patient-session/go.svg" alt="generatebtn"\r
                                class="btnimg">\r
                        </button>\r
                        }\r
                    </div>\r
                </div>\r
                }\r
\r
            </div>\r
        </ng-container>\r
    </div>\r
    <!-- <div class="actions">\r
        <img src="assets/icons/sidebar/toggale.svg" alt="toggale" (click)="isHistory=!isHistory">\r
        <img src="assets/icons/sidebar/add-square.svg" alt="add">\r
    </div> -->\r
    @if(isHistory){\r
    <div class="history"><app-dr-history></app-dr-history></div>\r
    }\r
</div>`, styles: ['/* src/app/doctor-conversation/create-conversation/create-conversation.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.startWrapper-history {\n  display: flex;\n  position: relative;\n  height: 100%;\n}\n.startWrapper-history .startWrapper {\n  flex: 1;\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  height: calc(100vh - 100px);\n  position: relative;\n  overflow-y: auto;\n  scroll-behavior: smooth;\n}\n@media screen and (max-width: 576px) {\n  .startWrapper-history .startWrapper {\n    height: 100%;\n  }\n}\n.startWrapper-history .startWrapper .welcomeScreen {\n  max-width: 1000px;\n  margin: 0 auto;\n  display: flex;\n  align-items: center;\n  flex-direction: column;\n  height: 100%;\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .startWrapper-history .startWrapper .welcomeScreen {\n    max-width: 100%;\n  }\n}\n.startWrapper-history .startWrapper .welcomeMsg {\n  background:\n    linear-gradient(\n      to right,\n      #592DE8,\n      #B8858A);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  margin-bottom: 4px;\n}\n@media screen and (max-width: 568px) {\n  .startWrapper-history .startWrapper .welcomeMsg {\n    font-size: 3.2rem;\n    text-align: center;\n  }\n}\n.startWrapper-history .startWrapper .welcomeDescription {\n  color: #827198;\n}\n@media screen and (max-width: 568px) {\n  .startWrapper-history .startWrapper .welcomeDescription {\n    font-size: 2rem;\n    text-align: center;\n  }\n}\n.startWrapper-history .startWrapper .optionsWrapper {\n  display: flex;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-top: 50px;\n}\n@media screen and (max-width: 576px) {\n  .startWrapper-history .startWrapper .optionsWrapper {\n    margin-top: 12px;\n  }\n}\n.startWrapper-history .startWrapper .optionsWrapper .optionBtn {\n  border: none;\n  background: #FCFCFD;\n  padding: 24px;\n  border-radius: 12px;\n  border: 1px solid #EAE7EE;\n  text-align: left;\n  flex: 0 0 320px;\n  max-width: 100%;\n  transition: all 0.3s ease-in-out;\n  border: 3px solid transparent;\n  color: #000;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  align-items: flex-start;\n}\n.startWrapper-history .startWrapper .optionsWrapper .optionBtn .optionContent {\n  display: flex;\n  flex-direction: column;\n  align-items: normal;\n  height: 100%;\n}\n@media screen and (max-width: 568px) {\n  .startWrapper-history .startWrapper .optionsWrapper .optionBtn {\n    flex: 0 0 calc(100% - 50px);\n    text-align: left;\n  }\n}\n.startWrapper-history .startWrapper .optionsWrapper .optionBtn.active {\n  background-color: #592DE8;\n  color: #fff;\n}\n.startWrapper-history .startWrapper .optionsWrapper .optionBtn.highlight {\n  animation: highlightoption 1s ease-in infinite;\n}\n.startWrapper-history .startWrapper .optionsWrapper .optionBtn .optionTitle {\n  margin-bottom: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.startWrapper-history .startWrapper .optionsWrapper .optionBtn .optionTitle .comingSoon {\n  padding: 3px 13px;\n  background-color: #ECE4FC;\n  border-radius: 64px;\n}\n.startWrapper-history .startWrapper .promptBox {\n  border: 2px solid #827198;\n  width: 100%;\n  background: #fff;\n  border-radius: 8px;\n  padding: 10px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-right: 8px;\n  margin-top: auto;\n  margin-bottom: 24px;\n  position: sticky;\n  bottom: 24px;\n  z-index: 999;\n  gap: 10px;\n}\n.startWrapper-history .startWrapper .promptBox .promptinput {\n  background: transparent;\n  border: none;\n  width: 100%;\n  padding: 8px 12px;\n  margin-right: 8px;\n}\n.startWrapper-history .startWrapper .promptBox .promptinput:focus {\n  border: none;\n  outline: none;\n}\n.startWrapper-history .startWrapper .promptBox .generateButton {\n  right: 10px;\n  border: none;\n  border-radius: 8px;\n  background: #4121B3;\n  color: #fff;\n  flex: 0 0 auto;\n  display: flex;\n  align-items: center;\n  padding: 10px 20px;\n}\n.startWrapper-history .startWrapper .promptBox .generateButton:disabled {\n  filter: grayscale(1);\n  opacity: 0.2;\n}\n.startWrapper-history .startWrapper .promptBox .generateButton .btnimg {\n  margin-right: 8px;\n}\n.startWrapper-history .startWrapper .suggestionBox {\n  position: sticky;\n  margin-top: auto;\n  z-index: 999;\n  width: 100%;\n  bottom: 24px;\n}\n.startWrapper-history .history {\n  flex: 0 0 240px;\n  padding: 0px 0px 0px 16px;\n  background: #fff;\n}\n.startWrapper-history .actions {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n}\n.startWrapper-history .actions img {\n  cursor: pointer;\n}\n.startWrapper-history .clear-all-inputs {\n  display: flex;\n  gap: 20px;\n  justify-content: flex-end;\n  margin-top: 16px;\n}\n.startWrapper-history .clear-all-inputs button {\n  padding: 0px;\n  border: none;\n  background: transparent;\n}\n.startWrapper-history .clear-all-inputs .clear-all {\n  font-size: 1.4rem;\n  font-weight: 600;\n  line-height: 23.8px;\n  color: #4121B3;\n  text-align: left;\n}\n@keyframes highlightoption {\n  from {\n    border: 3px solid transparent;\n  }\n  to {\n    border: 3px solid #592DE8;\n  }\n}\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CreateConversationComponent, { className: "CreateConversationComponent", filePath: "src/app/doctor-conversation/create-conversation/create-conversation.component.ts", lineNumber: 28 });
})();
export {
  CreateConversationComponent
};
