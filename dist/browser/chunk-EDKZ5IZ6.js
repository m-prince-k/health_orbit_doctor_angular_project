import {
  CommonService,
  ConversationService,
  InitialsPipe,
  MAT_DIALOG_DATA,
  MatAccordion,
  MatDialogRef,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
  MatProgressSpinner,
  SharedModule
} from "./chunk-QXCWWFIZ.js";
import {
  EncryptionService
} from "./chunk-XR75TZKI.js";
import {
  DatePipe,
  NgClass,
  TitleCasePipe
} from "./chunk-QGOMQCPU.js";
import {
  Subject,
  inject,
  takeUntil,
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
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-IAZ5COUM.js";

// src/app/doctor-conversation/dr-consultation/dr-consultation.component.ts
function DrConsultationComponent_Conditional_12_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 17);
    \u0275\u0275listener("click", function DrConsultationComponent_Conditional_12_For_1_Template_li_click_0_listener() {
      const consultation_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.getConsultation(consultation_r2));
    });
    \u0275\u0275elementStart(1, "div", 18);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 19);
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
    \u0275\u0275textInterpolate(consultation_r2 == null ? null : consultation_r2.created_at);
  }
}
function DrConsultationComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrConsultationComponent_Conditional_12_For_1_Template, 5, 3, "li", 16, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.consultationData);
  }
}
function DrConsultationComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "mat-spinner", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 40);
  }
}
function DrConsultationComponent_Conditional_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 26)(2, "div", 27)(3, "div", 28)(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 29)(8, "p", 18);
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
    \u0275\u0275textInterpolate1(" ", (ctx_r2.patientData == null ? null : ctx_r2.patientData.lastvisit) ? \u0275\u0275pipeBind2(42, 15, ctx_r2.patientData == null ? null : ctx_r2.patientData.lastvisit, "shortDate") : "---", " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate((ctx_r2.patientData == null ? null : ctx_r2.patientData.patient_type) ? ctx_r2.patientData == null ? null : ctx_r2.patientData.patient_type : "---");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r2.doctorData == null ? null : ctx_r2.doctorData.full_name, "");
  }
}
function DrConsultationComponent_Conditional_17_Conditional_3_For_6_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r4.primary_key);
  }
}
function DrConsultationComponent_Conditional_17_Conditional_3_For_6_Conditional_0_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subItem_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(subItem_r5);
  }
}
function DrConsultationComponent_Conditional_17_Conditional_3_For_6_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, DrConsultationComponent_Conditional_17_Conditional_3_For_6_Conditional_0_Conditional_1_For_2_Template, 2, 1, "li", 46, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(item_r4.value);
  }
}
function DrConsultationComponent_Conditional_17_Conditional_3_For_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrConsultationComponent_Conditional_17_Conditional_3_For_6_Conditional_0_Conditional_0_Template, 2, 1, "p", 45)(1, DrConsultationComponent_Conditional_17_Conditional_3_For_6_Conditional_0_Conditional_1_Template, 3, 0, "ul");
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275conditional(item_r4.primary_key ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r4.value ? 1 : -1);
  }
}
function DrConsultationComponent_Conditional_17_Conditional_3_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrConsultationComponent_Conditional_17_Conditional_3_For_6_Conditional_0_Template, 2, 2);
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275conditional(item_r4 ? 0 : -1);
  }
}
function DrConsultationComponent_Conditional_17_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-expansion-panel", 22)(1, "mat-expansion-panel-header")(2, "mat-panel-title");
    \u0275\u0275text(3, "Summary");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 44);
    \u0275\u0275repeaterCreate(5, DrConsultationComponent_Conditional_17_Conditional_3_For_6_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r2.summaryData);
  }
}
function DrConsultationComponent_Conditional_17_Conditional_4_Template(rf, ctx) {
}
function DrConsultationComponent_Conditional_17_Conditional_5_Template(rf, ctx) {
}
function DrConsultationComponent_Conditional_17_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1, "No data available at the moment.");
    \u0275\u0275elementEnd();
  }
}
function DrConsultationComponent_Conditional_17_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 26)(2, "div", 47)(3, "span", 48);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "initials");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 18)(7, "span");
    \u0275\u0275text(8, "Doctor\u2019s Note");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(9, "textarea", 49);
    \u0275\u0275listener("input", function DrConsultationComponent_Conditional_17_Conditional_8_Template_textarea_input_9_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.getNotesvalue($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 19);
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
    \u0275\u0275template(0, DrConsultationComponent_Conditional_17_Conditional_0_Template, 53, 18, "div", 21);
    \u0275\u0275elementStart(1, "div", 11)(2, "mat-accordion");
    \u0275\u0275template(3, DrConsultationComponent_Conditional_17_Conditional_3_Template, 7, 1, "mat-expansion-panel", 22)(4, DrConsultationComponent_Conditional_17_Conditional_4_Template, 0, 0)(5, DrConsultationComponent_Conditional_17_Conditional_5_Template, 0, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, DrConsultationComponent_Conditional_17_Conditional_6_Template, 2, 0, "p", 23);
    \u0275\u0275elementStart(7, "div", 24);
    \u0275\u0275template(8, DrConsultationComponent_Conditional_17_Conditional_8_Template, 13, 8, "div", 25);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r2.patientData ? 0 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.summaryData ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.ICDCodes && ctx_r2.ICDCodes.length ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.CPTCodes && ctx_r2.CPTCodes.length ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.summaryData && !ctx_r2.ICDCodes.length && !ctx_r2.CPTCodes.length ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.notesValue ? 8 : -1);
  }
}
function DrConsultationComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "mat-spinner", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 40);
  }
}
var DrConsultationComponent = class _DrConsultationComponent {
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
    console.log(this.modelDataValue, this.modelData);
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
            if (this.modelData && this.modelData.modalType === "consultationCard") {
              console.log(this.modelData.data?.id, "this.modelData.data?.id");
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
      console.log(this.encryptionService.getDecryptedData("last_consultation_id"));
      this.show_details_disabled = true;
      this.conversationService.getAllConsultationDetail(this.encryptionService.getDecryptedData("last_consultation_id")).pipe(takeUntil(this.destroy$)).subscribe({
        next: (res) => {
          if (res && res.status === 200) {
            console.log(res, "res");
            this.show_details_disabled = false;
            const { patient_name, patient_id, gender, age, blood, height, weight, lastvisit, patient_type, created_by, sessions } = res.data;
            this.patientData = { name: patient_name, patient_id, gender, age, blood, height, weight, lastvisit, patient_type };
            this.modelDataValue = res.data;
            const sessionData = sessions[0];
            this.doctorData = created_by;
            this.doctorData.patient_type = [{ name: patient_type }];
            this.doctorData.symptoms = sessionData.symptoms && sessionData.symptoms.split(",").map((el) => ({ name: el }));
            console.log(sessionData.summary);
            try {
              const parsedSummary = JSON.parse(sessionData.summary);
              const summayNewFormat = [parsedSummary["subjective"] || parsedSummary["chief_complaint"], parsedSummary["objective"] || parsedSummary["history_of_present_illness"] || parsedSummary["current_visit_interview_summary"], parsedSummary["assessment"] || null, parsedSummary["plan"] || null, parsedSummary["plan"]?.sections?.medications || null, parsedSummary["plan"]?.sections?.monitoring_and_follow_up || null, parsedSummary["plan"]?.sections?.additional_recommendations || null, parsedSummary["mental_status_examination"] || null, parsedSummary["iCD_10_diagnosis"] || null, parsedSummary["plan_of_care"] || null];
              this.summaryData = summayNewFormat;
              console.log(this.summaryData);
            } catch (e) {
              this.summaryData = sessionData.summary;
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
  static {
    this.\u0275fac = function DrConsultationComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DrConsultationComponent)(\u0275\u0275directiveInject(ConversationService), \u0275\u0275directiveInject(EncryptionService), \u0275\u0275directiveInject(MAT_DIALOG_DATA, 8));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrConsultationComponent, selectors: [["app-dr-consultation"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 25, vars: 4, consts: [[1, "dr-consultation", "d-flex", "flex-column"], [1, "close"], [3, "click"], ["src", "assets/icons/close.svg", "alt", "close"], [1, "d-flex", "flex-column", 2, "height", "75vh"], [1, "consultation-data", "custom-scroll"], [1, "consultations-items"], [1, "title"], [1, "custom-scroll"], [1, "d-flex", "justify-content-center", "mt-4"], [1, "consultations-detail", "custom-scroll"], [1, "summary", "py-4", "w-100"], [1, "footer", "mt-auto"], ["type", "button", 1, "cancel", 3, "click"], ["type", "button", 1, "start", 3, "click", "disabled"], [1, "body", "m-0"], [3, "ngClass"], [3, "click", "ngClass"], [1, "name"], [1, "time"], [3, "diameter"], [1, "patient-profile", "mt-2"], [3, "expanded"], [1, "text-center", "body", "m-0"], [1, "notes-and-options"], [1, "add-notes"], [1, "header"], [1, "profile"], ["ngClass", "profile-circule-0", 1, "pic"], [1, "detail"], [1, "id-gender-age"], [1, "id"], [1, "gender"], [1, "age"], [1, "blood-height-weight"], [1, "blood"], [1, "value"], [1, "height"], [1, "weight"], [1, "visit-type"], [1, "visit"], [1, "type"], [1, "doctor-name"], [1, "body-medium"], [1, "p-3"], [1, "subtitle-medium", "title", 2, "color", "#A5666C"], [1, "body"], [1, "doctor"], [1, "notes-dr-pic"], ["name", "add-notes", "cols", "4", "readonly", "", 3, "input", "value"]], template: function DrConsultationComponent_Template(rf, ctx) {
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
        \u0275\u0275template(17, DrConsultationComponent_Conditional_17_Template, 9, 6, "div", 11)(18, DrConsultationComponent_Conditional_18_Template, 2, 1, "div", 9);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "div", 12)(20, "button", 13);
        \u0275\u0275listener("click", function DrConsultationComponent_Template_button_click_20_listener() {
          return ctx.close(false);
        });
        \u0275\u0275text(21, "Cancel");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "button", 14);
        \u0275\u0275listener("click", function DrConsultationComponent_Template_button_click_22_listener() {
          return ctx.showDetail();
        });
        \u0275\u0275elementStart(23, "p", 15);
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
    }, dependencies: [SharedModule, NgClass, MatProgressSpinner, MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, TitleCasePipe, DatePipe, InitialsPipe], styles: ["\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-consultation[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  position: relative;\n  overflow: hidden;\n}\n.dr-consultation[_ngcontent-%COMP%]   .close[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px;\n  border-bottom: 1px solid #E3DFE7;\n  position: sticky;\n  top: 0px;\n  left: 0px;\n  background-color: #fff;\n}\n.dr-consultation[_ngcontent-%COMP%]   .close[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #000000;\n}\n.dr-consultation[_ngcontent-%COMP%]   .close[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background-color: transparent;\n  border-radius: 4px;\n  padding: 0px;\n  transition: all ease 0.5s;\n  border: none;\n  outline: none;\n}\n.dr-consultation[_ngcontent-%COMP%]   .close[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background-color: rgba(128, 128, 128, 0.1411764706);\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%] {\n  display: flex;\n  padding: 24px 4px 0px 24px;\n  overflow: auto;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-items[_ngcontent-%COMP%] {\n  flex: 0 0 250px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-items[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  max-height: 100%;\n  overflow-y: auto;\n  margin: 0px;\n  padding: 0px;\n  list-style: none;\n  margin-right: 16px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-items[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 6px;\n  border-radius: 4px;\n  cursor: pointer;\n  font-family: Poppins;\n  text-align: left;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-items[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover {\n  background-color: #F2F0F4;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-items[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #2B2532;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-items[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #827198;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-items[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%] {\n  height: 60vh;\n  overflow-y: auto;\n  flex: 1;\n  padding-right: 6px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%] {\n  margin-top: 18px;\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 20px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  border: 1px solid #fff;\n  background:\n    linear-gradient(\n      #D7A6E3,\n      #A494F2,\n      #592DE8);\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .dr-name[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-size: 1.4rem;\n  font-weight: 500;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .dr-spaciality[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 24px;\n  letter-spacing: 0.5px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-type[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .medication-type[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .symptoms-type[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  margin-bottom: 12px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #DDB035;\n  background-color: #FCECB2;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .symptoms-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #F5C6C5;\n  background-color: #FAE4E4;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .medication-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #A1D1F9;\n  background-color: #E9F4FE;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%] {\n  background-color: #FCFCFD;\n  border: 1px solid #EAE7EE;\n  border-radius: 12px;\n  padding: 19px 24px;\n  max-width: 422px;\n  transition: all ease 0.5s;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .detail[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  margin: 0px;\n  color: #000000;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .detail[_ngcontent-%COMP%]   .id-gender-age[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  text-align: left;\n  color: #554864;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-top: 4px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%] {\n  width: 116.67px;\n  height: 61px;\n  border-radius: 12px;\n  padding: 6px 10px;\n  background-color: #F7F4FE;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  color: #554864;\n  text-align: left;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  text-align: left;\n  color: #000000;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%] {\n  display: flex;\n  margin: 12px 0px;\n  gap: 20px;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  text-align: left;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #554864;\n}\n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.dr-consultation[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: end;\n  padding: 6px 12px;\n  border-top: 1px solid #E3DFE7;\n  position: sticky;\n  bottom: 0px;\n  right: 0px;\n  background-color: #fff;\n}\n.dr-consultation[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  background: transparent;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121B3;\n}\n.dr-consultation[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .start[_ngcontent-%COMP%] {\n  background: #4121B3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n}\n.chip-style[_ngcontent-%COMP%] {\n  border: 1px solid;\n  border-radius: 64px;\n  padding: 8px 18px;\n  font-size: 1.2rem;\n}\n.chip-style[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.type-list-data[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 8px;\n}\n.title[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  text-align: left;\n  color: #A5666C;\n}\n.add-notes[_ngcontent-%COMP%] {\n  border: 1px solid #EAE7EE;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #FAF9FB;\n  margin: 16px 0px;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%] {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  text-align: left;\n  color: #A5666C;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .copy[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .edit[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.add-notes[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2B2532;\n  padding: 8px;\n  border: 1px solid #EAE7EE;\n  border-radius: 4px;\n  background-color: #FAF9FB;\n  outline: none;\n  min-height: 100px;\n}\n.add-notes[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.summary[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n  box-shadow: none;\n  border: 1px solid #E3DFE7;\n  border-radius: 12px;\n}\n.summary[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #E3DFE7;\n  border-bottom-right-radius: 0px;\n  border-bottom-left-radius: 0px;\n}\n.summary[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #554864;\n}\n  .mat-expansion-panel-body {\n  padding: 16px !important;\n}\n.notes-dr-pic[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  border: 1px solid #fff;\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n  font-size: 10px;\n}\n.profile-circule[_ngcontent-%COMP%], \n.profile-circule-0[_ngcontent-%COMP%], \n.dr-consultation[_ngcontent-%COMP%]   .consultation-data[_ngcontent-%COMP%]   .consultations-detail[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-family: Poppins;\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: center;\n}\n.profile-circule-0[_ngcontent-%COMP%] {\n  color: #FCFCFD;\n  background:\n    linear-gradient(\n      142.13deg,\n      #D7A6E3 14.78%,\n      #A494F2 33.06%,\n      #592DE8 90.34%);\n}\n/*# sourceMappingURL=dr-consultation.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrConsultationComponent, { className: "DrConsultationComponent", filePath: "src\\app\\doctor-conversation\\dr-consultation\\dr-consultation.component.ts", lineNumber: 17 });
})();

export {
  DrConsultationComponent
};
//# sourceMappingURL=chunk-EDKZ5IZ6.js.map
