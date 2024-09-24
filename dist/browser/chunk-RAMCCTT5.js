import {
  DrConsultationComponent
} from "./chunk-EDKZ5IZ6.js";
import {
  RecodingService
} from "./chunk-7NWMJV4U.js";
import {
  AddCodesComponent
} from "./chunk-EN3UIB24.js";
import {
  ToastrService
} from "./chunk-UA3TCM6P.js";
import {
  PatientService
} from "./chunk-PBF3JQ7X.js";
import {
  CommonService,
  ConversationService,
  InitialsPipe,
  MatAccordion,
  MatCell,
  MatCellDef,
  MatCheckbox,
  MatColumnDef,
  MatDialog,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
  MatFormField,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatHint,
  MatLabel,
  MatMenu,
  MatMenuItem,
  MatMenuTrigger,
  MatOption,
  MatProgressBar,
  MatProgressSpinner,
  MatRow,
  MatRowDef,
  MatSelect,
  MatSlideToggleModule,
  MatSort,
  MatSortHeader,
  MatTable,
  MatTooltip,
  NgControlStatus,
  NgModel,
  SharedModule,
  conversationOptions
} from "./chunk-QXCWWFIZ.js";
import "./chunk-J2BVG4PY.js";
import {
  ActivatedRoute,
  DomSanitizer,
  EncryptionService,
  Router,
  RouterLink
} from "./chunk-XR75TZKI.js";
import {
  DatePipe,
  NgClass,
  NgIf,
  NgStyle,
  TitleCasePipe
} from "./chunk-QGOMQCPU.js";
import {
  ChangeDetectorRef,
  EventEmitter,
  NgZone,
  Renderer2,
  Subject,
  effect,
  inject,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵStandaloneFeature,
  ɵɵadvance,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-IAZ5COUM.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-KBUIKKCC.js";

// src/app/doctor-conversation/dr-patient-profile/dr.patient.profile.component.ts
function DrPatientProfileComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 10)(2, "span", 20);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 21)(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 22)(9, "p", 23);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 24);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 25)(15, "div", 26)(16, "div", 27)(17, "span");
    \u0275\u0275text(18, "Blood");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 28)(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 26)(23, "div", 27)(24, "span");
    \u0275\u0275text(25, "Height");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 28)(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 26)(30, "div", 27)(31, "span");
    \u0275\u0275text(32, "Weight");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 28)(34, "span");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 9, (ctx_r0.patientData == null ? null : ctx_r0.patientData.name) ? ctx_r0.patientData == null ? null : ctx_r0.patientData.name : "N A"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate((ctx_r0.patientData == null ? null : ctx_r0.patientData.name) ? ctx_r0.patientData == null ? null : ctx_r0.patientData.name : "Patient Name");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3("", (ctx_r0.patientData == null ? null : ctx_r0.patientData.gender) ? ctx_r0.patientData == null ? null : ctx_r0.patientData.gender : \u0275\u0275pipeBind1(11, 11, "Gender"), ", ", (ctx_r0.patientData == null ? null : ctx_r0.patientData.age) ? ctx_r0.patientData == null ? null : ctx_r0.patientData.age : "0", " Years, ", ctx_r0.patientData == null ? null : ctx_r0.patientData.state, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("ID: ", (ctx_r0.patientData == null ? null : ctx_r0.patientData.patient_id) ? ctx_r0.patientData == null ? null : ctx_r0.patientData.patient_id : "Patient Id", "");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate((ctx_r0.patientData == null ? null : ctx_r0.patientData.blood) ? ctx_r0.patientData == null ? null : ctx_r0.patientData.blood : "--");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", (ctx_r0.patientData == null ? null : ctx_r0.patientData.height) ? ctx_r0.patientData == null ? null : ctx_r0.patientData.height : "-- ", "cm");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", (ctx_r0.patientData == null ? null : ctx_r0.patientData.weight) ? ctx_r0.patientData == null ? null : ctx_r0.patientData.weight : "-- ", "kg");
  }
}
function DrPatientProfileComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275listener("click", function DrPatientProfileComponent_Conditional_6_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.showConsultationModel("show_all", "show_all"));
    });
    \u0275\u0275text(1, "Show all");
    \u0275\u0275elementEnd();
  }
}
function DrPatientProfileComponent_Conditional_8_For_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 34);
  }
}
function DrPatientProfileComponent_Conditional_8_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275listener("click", function DrPatientProfileComponent_Conditional_8_For_1_Template_div_click_0_listener() {
      const ctx_r3 = \u0275\u0275restoreView(_r3);
      const consultation_r5 = ctx_r3.$implicit;
      const \u0275$index_78_r6 = ctx_r3.$index;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.getConsultation(consultation_r5, \u0275$index_78_r6, "consultationCard"));
    });
    \u0275\u0275elementStart(1, "div", 32)(2, "span", 33);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, DrPatientProfileComponent_Conditional_8_For_1_Conditional_4_Template, 1, 0, "span", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 35);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const consultation_r5 = ctx.$implicit;
    const \u0275$index_78_r6 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", consultation_r5.id === ctx_r0.activeConsultation ? "co-active" : "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(consultation_r5 == null ? null : consultation_r5.created_at);
    \u0275\u0275advance();
    \u0275\u0275conditional(\u0275$index_78_r6 === 0 ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(consultation_r5 == null ? null : consultation_r5.title);
  }
}
function DrPatientProfileComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrPatientProfileComponent_Conditional_8_For_1_Template, 7, 4, "div", 30, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r0.consultationData);
  }
}
function DrPatientProfileComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 32)(2, "span", 33);
    \u0275\u0275text(3, "Date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 35);
    \u0275\u0275text(5, "Consultation");
    \u0275\u0275elementEnd()();
  }
}
function DrPatientProfileComponent_Conditional_20_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const spaciality_r7 = ctx.$implicit;
    const \u0275$index_121_r8 = ctx.$index;
    const \u0275$count_121_r9 = ctx.$count;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", (spaciality_r7 == null ? null : spaciality_r7.name) ? spaciality_r7 == null ? null : spaciality_r7.name : "spacialities...", "", \u0275$index_121_r8 === \u0275$count_121_r9 - 1 ? "" : ",", " ");
  }
}
function DrPatientProfileComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrPatientProfileComponent_Conditional_20_For_1_Template, 2, 2, "span", null, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r0.doctorData == null ? null : ctx_r0.doctorData.spaciality);
  }
}
function DrPatientProfileComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "spacialities...");
    \u0275\u0275elementEnd();
  }
}
function DrPatientProfileComponent_Conditional_30_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r10 == null ? null : item_r10.name);
  }
}
function DrPatientProfileComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrPatientProfileComponent_Conditional_30_For_1_Template, 2, 1, "span", 17, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r0.doctorData == null ? null : ctx_r0.doctorData.symptoms);
  }
}
function DrPatientProfileComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1, "---");
    \u0275\u0275elementEnd();
  }
}
function DrPatientProfileComponent_Conditional_32_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "img", 38);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r11 == null ? null : item_r11.name);
  }
}
function DrPatientProfileComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 36);
    \u0275\u0275text(1, "Current Medication");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 37);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_32_For_4_Template, 4, 1, "span", 17, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.doctorData == null ? null : ctx_r0.doctorData.current_medication);
  }
}
var DrPatientProfileComponent = class _DrPatientProfileComponent {
  constructor() {
    this.policyEnrolledData = {
      pic: "assets/image/profile/drprofile.jpg",
      name: "One Medical - Primary healthcare",
      type: "Cedars Sinai",
      validity: "06 Aug, 2024",
      price: "$10.4"
    };
    this.conversationService = inject(ConversationService);
    this.encryptionService = inject(EncryptionService);
    this.modalService = inject(MatDialog);
    this.commonService = inject(CommonService);
    this.router = inject(Router);
    this.destroy$ = new Subject();
    this.dateOptions = {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric"
    };
    this.consultationData = [];
    this.showDetail = new EventEmitter();
  }
  ngOnChanges(changes) {
    const session_type = this.encryptionService.getDecryptedData("session_type");
    if (session_type === conversationOptions.Follow_Up_Conversation && session_type) {
      this.activeConsultation = this.consultationData[0]?.id;
    } else {
      this.activeConsultation = this.consultationData[0]?.id;
    }
  }
  ngOnInit() {
    this.activeConsultation = +this.encryptionService.getDecryptedData("last_consultation_id");
    console.log(this.activeConsultation, "activeConsultation");
    console.log(this.doctorData, "   hhhhhhhh");
  }
  getConsultation(data, index, modalType) {
    console.log(data, "profile consulatation data", this.encryptionService.getDecryptedData("patient_model_id"));
    const last_consultation_id = this.encryptionService.encrypt(data?.id);
    localStorage.setItem("last_consultation_id", last_consultation_id);
    this.activeConsultation = data.id;
    this.conversationService.getAllConsultationDetail(data.id).pipe(takeUntil(this.destroy$)).subscribe((res) => {
      if (res && res.status === 200) {
        console.log(res?.data);
        this.showDetail.emit(res?.data);
      }
    });
  }
  showConsultationModel(data, modalType) {
    const dialogRef = this.modalService.open(DrConsultationComponent, {
      width: "80vw",
      height: "80vh",
      disableClose: true,
      data: { modalType, data }
    });
    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res) => {
      if (res) {
        console.log(res?.data);
        this.activeConsultation = res?.data?.id;
        this.showDetail.emit(res?.data);
      }
    });
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  static {
    this.\u0275fac = function DrPatientProfileComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DrPatientProfileComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrPatientProfileComponent, selectors: [["dr-patient-profile"]], inputs: { patientData: "patientData", consultationData: "consultationData", doctorData: "doctorData" }, outputs: { showDetail: "showDetail" }, standalone: true, features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature], decls: 33, vars: 11, consts: [[1, "dr-patient-profile"], [1, "patient-profile"], [1, "consultation"], [1, "heading"], [1, "co-title"], [1, "co-title1"], [1, "consultation-list"], [1, "co-list", "co-active"], [1, "doctor-profile", "custom-scroll"], [1, "profile-pic"], [1, "pic"], [1, "body-medium"], [1, "profile"], [1, "dr-name"], [1, "dr-spaciality"], [1, "patient-type"], [1, "patient-type-list", "type-list-data"], [1, "type-list", "chip-style"], [1, "symptoms-type"], [1, "symptoms-type-list", "type-list-data"], [1, "font24-500"], [1, "name"], [1, "p-id"], [1, "gender"], [1, "ids"], [1, "meta-data"], [1, "meta"], [1, "meta-name"], [1, "meta-value"], [1, "co-title1", 3, "click"], [1, "co-list", 3, "ngClass"], [1, "co-list", 3, "click", "ngClass"], [1, "co-date"], [1, "date"], [1, "status-icon"], [1, "co-name"], [1, "medication-type"], [1, "medication-type-list", "type-list-data"], ["src", "assets/icons/dr-home/info-circle.svg", "alt", "info", 1, "ms-2"]], template: function DrPatientProfileComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275template(1, DrPatientProfileComponent_Conditional_1_Template, 36, 13, "div", 1);
        \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "div", 4);
        \u0275\u0275text(5, "Consultation(s)");
        \u0275\u0275elementEnd();
        \u0275\u0275template(6, DrPatientProfileComponent_Conditional_6_Template, 2, 0, "div", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 6);
        \u0275\u0275template(8, DrPatientProfileComponent_Conditional_8_Template, 2, 0)(9, DrPatientProfileComponent_Conditional_9_Template, 6, 0, "div", 7);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 8)(11, "div", 9)(12, "div", 10)(13, "span", 11);
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "initials");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "div", 12)(17, "p", 13);
        \u0275\u0275text(18);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "p", 14);
        \u0275\u0275template(20, DrPatientProfileComponent_Conditional_20_Template, 2, 0)(21, DrPatientProfileComponent_Conditional_21_Template, 2, 0, "span");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(22, "p", 15);
        \u0275\u0275text(23, "Patient type");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "div", 16)(25, "span", 17);
        \u0275\u0275text(26);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "p", 18);
        \u0275\u0275text(28, "Symptoms");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "div", 19);
        \u0275\u0275template(30, DrPatientProfileComponent_Conditional_30_Template, 2, 0)(31, DrPatientProfileComponent_Conditional_31_Template, 2, 0, "span", 17);
        \u0275\u0275elementEnd();
        \u0275\u0275template(32, DrPatientProfileComponent_Conditional_32_Template, 5, 0);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.patientData ? 1 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275conditional((ctx.consultationData == null ? null : ctx.consultationData.length) > 3 ? 6 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.consultationData.length ? 8 : 9);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 9, (ctx.doctorData == null ? null : ctx.doctorData.name) ? ctx.doctorData == null ? null : ctx.doctorData.name : "N A"));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate((ctx.doctorData == null ? null : ctx.doctorData.name) ? ctx.doctorData == null ? null : ctx.doctorData.name : "Doctor Name");
        \u0275\u0275advance(2);
        \u0275\u0275conditional((ctx.doctorData == null ? null : ctx.doctorData.spaciality == null ? null : ctx.doctorData.spaciality.length) ? 20 : 21);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate((ctx.doctorData == null ? null : ctx.doctorData.patient_type) ? ctx.doctorData == null ? null : ctx.doctorData.patient_type : "---");
        \u0275\u0275advance(4);
        \u0275\u0275conditional((ctx.doctorData == null ? null : ctx.doctorData.symptoms == null ? null : ctx.doctorData.symptoms.length) ? 30 : 31);
        \u0275\u0275advance(2);
        \u0275\u0275conditional((ctx.doctorData == null ? null : ctx.doctorData.current_medication == null ? null : ctx.doctorData.current_medication.length) ? 32 : -1);
      }
    }, dependencies: [SharedModule, NgClass, TitleCasePipe, InitialsPipe], styles: ["\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n  position: relative;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%] {\n  width: fit-content;\n  top: -38px;\n  position: absolute;\n  right: 40%;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 75px;\n  height: 75px;\n  display: block;\n  border-radius: 50%;\n  border: 2px solid #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  background: linear-gradient(#271465, #BCA1F4);\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 16px;\n  font-size: 1.8rem;\n  font-weight: 500;\n  color: #000000;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .p-id[_ngcontent-%COMP%] {\n  color: #554864;\n  font-size: 1.2rem;\n  font-weight: 400;\n  text-align: center;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .p-id[_ngcontent-%COMP%]   .gender[_ngcontent-%COMP%] {\n  margin: 0px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .p-id[_ngcontent-%COMP%]   .ids[_ngcontent-%COMP%] {\n  margin: 0px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n  justify-content: center;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%] {\n  padding: 10px;\n  width: 110px;\n  border-radius: 12px;\n  background-color: #fff;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%]   .meta-name[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  letter-spacing: 0.5px;\n  line-height: 18px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%]   .meta-value[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%] {\n  margin-top: 20px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .co-title[_ngcontent-%COMP%] {\n  color: #A5666C;\n  font-size: 1.2rem;\n  font-weight: 700;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .co-title1[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #592DE8;\n  cursor: pointer;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .co-info[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  overflow-x: auto;\n  padding-bottom: 6px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #F2F0F4;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #888;\n  border-radius: 12px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #555;\n  cursor: pointer;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 12px;\n  height: 6px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%] {\n  cursor: pointer;\n  border: 1px solid #EAE7EE;\n  padding: 12px 10px;\n  border-radius: 12px;\n  min-width: 180px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-date[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-date[_ngcontent-%COMP%]   .date[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  letter-spacing: 0.5px;\n  line-height: 18px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-date[_ngcontent-%COMP%]   .status-icon[_ngcontent-%COMP%] {\n  background-color: #95E848;\n  width: 8px;\n  height: 8px;\n  display: block;\n  border-radius: 50%;\n  border: 1px solid #fff;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-name[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 24px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-value[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #554864;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-active[_ngcontent-%COMP%] {\n  background-color: #4121B3;\n  color: #fff !important;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-active[_ngcontent-%COMP%]   .co-value[_ngcontent-%COMP%] {\n  color: #fff !important;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%] {\n  margin-top: 18px;\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n  max-height: 336px;\n  overflow-y: auto;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 20px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  border: 1px solid #fff;\n  background:\n    linear-gradient(\n      #D7A6E3,\n      #A494F2,\n      #592DE8);\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .dr-name[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-size: 1.4rem;\n  font-weight: 500;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .dr-spaciality[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 24px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-type[_ngcontent-%COMP%], \n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .medication-type[_ngcontent-%COMP%], \n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .symptoms-type[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  margin-bottom: 12px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #DDB035;\n  background-color: #FCECB2;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .symptoms-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #F5C6C5;\n  background-color: #FAE4E4;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .medication-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #A1D1F9;\n  background-color: #E9F4FE;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%] {\n  margin-top: 20px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .en-title[_ngcontent-%COMP%] {\n  color: #A5666C;\n  font-size: 1.2rem;\n  font-weight: 700;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  border: 1px solid #fff;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .detail-data[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  display: flex;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .detail-data[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  margin-right: 8px;\n  white-space: nowrap;\n  font-size: 1.4rem;\n  font-weight: 500;\n  max-width: 220px;\n  color: #000000;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .detail-data[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #4B26D2;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .detail-data[_ngcontent-%COMP%]   .validity[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .price[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 700;\n  line-height: 27px;\n  text-align: right;\n}\n.chip-style[_ngcontent-%COMP%] {\n  border: 1px solid;\n  border-radius: 64px;\n  padding: 8px 18px;\n  font-size: 1.2rem;\n}\n.chip-style[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.type-list-data[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 8px;\n}\n/*# sourceMappingURL=dr.patient.profile.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrPatientProfileComponent, { className: "DrPatientProfileComponent", filePath: "src\\app\\doctor-conversation\\dr-patient-profile\\dr.patient.profile.component.ts", lineNumber: 20 });
})();

// src/app/doctor-conversation/dr-patient-session/dr.patient.session.component.ts
var _c0 = ["PatientConsentModel"];
var _c1 = ["audioControl"];
function DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ((ctx_r1.uploadedFile == null ? null : ctx_r1.uploadedFile.size) / (1024 * 1024)).toFixed(2), "mb");
  }
}
function DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", (ctx_r1.uploadedSize / (1024 * 1024)).toFixed(2), " of ", ((ctx_r1.uploadedFile == null ? null : ctx_r1.uploadedFile.size) / (1024 * 1024)).toFixed(2), "mb");
  }
}
function DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 21);
    \u0275\u0275listener("click", function DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_13_Template_img_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goTonext());
    });
    \u0275\u0275elementEnd();
  }
}
function DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 22);
    \u0275\u0275listener("click", function DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_14_Template_img_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goTonext());
    });
    \u0275\u0275elementEnd();
  }
}
function DrPatientSessionComponent_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 9)(2, "div", 10)(3, "div", 11)(4, "span", 12);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_6_Template, 2, 1, "span", 13)(7, DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_7_Template, 2, 2, "span", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 14);
    \u0275\u0275element(9, "mat-progress-bar", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 16)(11, "img", 17);
    \u0275\u0275listener("click", function DrPatientSessionComponent_Conditional_0_Conditional_7_Template_img_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteFile());
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 18);
    \u0275\u0275template(13, DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_13_Template, 1, 0, "img", 19)(14, DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_14_Template, 1, 0, "img", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.uploadedFile == null ? null : ctx_r1.uploadedFile.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.uploadProgress == 100 ? 6 : 7);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.uploadProgress);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.uploadProgress == 100 ? 13 : 14);
  }
}
function DrPatientSessionComponent_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "img", 24);
    \u0275\u0275listener("click", function DrPatientSessionComponent_Conditional_0_Conditional_8_Template_img_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.startRecording());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "div", 25);
    \u0275\u0275listener("click", function DrPatientSessionComponent_Conditional_0_Conditional_8_Template_div_click_2_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showConsenModal());
    });
    \u0275\u0275elementStart(3, "input", 26, 1);
    \u0275\u0275listener("change", function DrPatientSessionComponent_Conditional_0_Conditional_8_Template_input_change_3_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onFileSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "label");
    \u0275\u0275element(6, "img", 27);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "Upload File");
    \u0275\u0275elementEnd()()();
  }
}
function DrPatientSessionComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 4);
    \u0275\u0275element(2, "img", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 6);
    \u0275\u0275text(4, "Hello Doctor, you\u2019re all set to start a new session");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 7);
    \u0275\u0275text(6, "You can record the conversation or upload a pre-recorded session.");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, DrPatientSessionComponent_Conditional_0_Conditional_7_Template, 15, 4, "div", 8)(8, DrPatientSessionComponent_Conditional_0_Conditional_8_Template, 9, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r1.uploadedFile ? 7 : 8);
  }
}
function DrPatientSessionComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "div", 28);
    \u0275\u0275element(3, "img", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 30);
    \u0275\u0275element(5, "img", 31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 32)(7, "div", 33);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 34);
    \u0275\u0275text(10, "Recording session");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 35)(12, "div", 36)(13, "img", 37);
    \u0275\u0275listener("click", function DrPatientSessionComponent_Conditional_1_Template_img_click_13_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.recordingService.isPaused ? ctx_r1.resumeRec() : ctx_r1.pauseRec());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 38)(15, "img", 39);
    \u0275\u0275listener("click", function DrPatientSessionComponent_Conditional_1_Template_img_click_15_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.stopRec());
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.recordingService.displayTime);
    \u0275\u0275advance(5);
    \u0275\u0275property("src", ctx_r1.recordingService.isPaused ? "assets/icons/dr-home/patient-session/play.svg" : "assets/icons/dr-home/patient-session/pause.svg", \u0275\u0275sanitizeUrl);
  }
}
function DrPatientSessionComponent_ng_template_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 52)(1, "mat-label", 57);
    \u0275\u0275text(2, "Do you have patient consent for recording the session ?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 48)(4, "input", 58);
    \u0275\u0275listener("change", function DrPatientSessionComponent_ng_template_2_Conditional_14_Template_input_change_4_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.consentPatient($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "div", 50)(6, "div", 51);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", !ctx_r1.isConversationSelected ? "disabled" : null);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", !ctx_r1.isConversationSelected);
  }
}
function DrPatientSessionComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 41)(2, "div", 42);
    \u0275\u0275text(3, "Session Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 43)(5, "img", 44);
    \u0275\u0275listener("click", function DrPatientSessionComponent_ng_template_2_Template_img_click_5_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMode(false));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "div", 45)(7, "div", 46)(8, "mat-label", 47);
    \u0275\u0275text(9, "Does the patient participate in the conversation ?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 48)(11, "input", 49);
    \u0275\u0275listener("change", function DrPatientSessionComponent_ng_template_2_Template_input_change_11_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectConversation($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "div", 50)(13, "div", 51);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, DrPatientSessionComponent_ng_template_2_Conditional_14_Template, 7, 2, "div", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 53)(16, "button", 54);
    \u0275\u0275listener("click", function DrPatientSessionComponent_ng_template_2_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMode(false));
    });
    \u0275\u0275elementStart(17, "p", 55);
    \u0275\u0275text(18, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "button", 56);
    \u0275\u0275listener("click", function DrPatientSessionComponent_ng_template_2_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.Start());
    });
    \u0275\u0275elementStart(20, "p", 55);
    \u0275\u0275text(21, "Start");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(14);
    \u0275\u0275conditional(ctx_r1.isRecording ? 14 : -1);
  }
}
var DrPatientSessionComponent = class _DrPatientSessionComponent {
  constructor(modalService, toasterService) {
    this.modalService = modalService;
    this.toasterService = toasterService;
    this.startRecord = true;
    this.recordingService = inject(RecodingService);
    this.isConversationSelected = false;
    this.uploadProgress = 0;
    this.uploadedSize = 0;
    this.is_consent_checked = false;
    this.isRecording = false;
    this.conversationService = inject(ConversationService);
    this.isTranscriptGenerated = new EventEmitter(false);
    this.isPatientInConversation = false;
    this.destroy$ = new Subject();
    this.supportedFileExtensions = [
      "mp3",
      // MP3
      "aac",
      // AAC
      "m4a",
      // AAC, ALAC
      "ogg",
      // Ogg Vorbis
      "wav",
      // WAV
      "flac",
      // FLAC
      "opus",
      // Opus
      "aiff",
      // AIFF
      "aif",
      // AIFF (alternative extension)
      "mpeg",
      "x-m4a",
      "mp4"
    ];
  }
  ngOnInit() {
  }
  startRecording() {
    this.isRecording = true;
    if (this.isRecording) {
      this.dialogRef = this.modalService.open(this.PatientConsentModel, {
        width: "550px",
        disableClose: true
      });
      this.dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res) => {
        if (res) {
          this.startRecord = false;
          this.recordingService.startRecording();
        }
      });
    }
  }
  selectConversation(event) {
    if (event?.target?.checked) {
      this.isConversationSelected = true;
      this.conversationService.selectConversation$.set(2);
    } else {
      this.isConversationSelected = false;
      this.conversationService.selectConversation$.set(1);
    }
  }
  consentPatient(event) {
    this.isPatientInConversation = event?.target?.checked;
  }
  closeMode(value) {
    if (value) {
      if (this.isConversationSelected && !this.isPatientInConversation && this.isRecording) {
        this.toasterService.error("Patient consent is required");
      } else {
        this.dialogRef.close(value);
      }
    } else {
      this.dialogRef.close(value);
      this.isConversationSelected = false;
      this.isPatientInConversation = false;
    }
  }
  consentChecked(event) {
    this.is_consent_checked = event.checked;
  }
  Start() {
    if (this.isRecording) {
      this.closeMode(true);
    } else {
      this.closeMode(true);
    }
  }
  pauseRec() {
    this.recordingService.isPaused = true;
    this.recordingService.pauseRecording();
  }
  resumeRec() {
    this.recordingService.isPaused = false;
    this.recordingService.resumeRecording();
  }
  stopRec() {
    this.startRecord = true;
    this.recordingService.stopRecording();
    this.recordingService.audioBlob$.subscribe({
      next: (recordedAudio) => {
        if (recordedAudio) {
          this.isTranscriptGenerated.emit(recordedAudio);
          this.recordingService.audioBlob$.next(null);
        }
      }
    });
  }
  onFileSelected(event) {
    this.uploadedFile = null;
    this.uploadProgress = 0;
    this.uploadedSize = 0;
    const file = event.target.files[0];
    console.log(file, "file");
    const fileExtension = file.type.split("/")[1];
    if (this.supportedFileExtensions.indexOf(fileExtension) === -1) {
      this.toasterService.error("Unsupported file format");
      return;
    } else {
      const maxSizeInBytes = 25 * 1024 * 1024;
      const fileReader = new FileReader();
      if (file.size > maxSizeInBytes) {
        this.toasterService.error("File size exceeds 25 MB");
      } else {
        this.uploadedFile = file;
        fileReader.readAsDataURL(file);
        fileReader.onload = (event2) => {
          this.uploadProgress = Math.round(100 * event2.loaded / event2.total);
          this.uploadedSize = event2.loaded;
        };
      }
    }
  }
  deleteFile() {
    this.uploadedFile = null;
    this.uploadProgress = 0;
  }
  goTonext() {
    this.isTranscriptGenerated.emit(this.uploadedFile);
  }
  showConsenModal() {
    this.isRecording = false;
    this.dialogRef = this.modalService.open(this.PatientConsentModel, {
      width: "550px",
      disableClose: false
    });
    this.dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res) => {
      if (res) {
        if (this.audioControl.nativeElement) {
          const targetElement = this.audioControl.nativeElement;
          targetElement.addEventListener("click", (event) => event.stopPropagation());
          targetElement.click();
        }
      }
    });
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  static {
    this.\u0275fac = function DrPatientSessionComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DrPatientSessionComponent)(\u0275\u0275directiveInject(MatDialog), \u0275\u0275directiveInject(ToastrService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrPatientSessionComponent, selectors: [["dr-patient-session"]], viewQuery: function DrPatientSessionComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7);
        \u0275\u0275viewQuery(_c1, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.PatientConsentModel = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.audioControl = _t.first);
      }
    }, outputs: { isTranscriptGenerated: "isTranscriptGenerated" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 4, vars: 2, consts: [["PatientConsentModel", ""], ["audioControl", ""], [1, "record-page"], [1, "record-started-page"], [1, "frame"], ["src", "assets/icons/dr-home/patient-session/frame-view.png", "alt", "frame"], [1, "dr-tile"], [1, "dr-description", "mb-3"], [1, "dr-file-uploaded"], [1, "file-data"], [1, "file"], [1, "name-size"], [1, "name"], [1, "size"], [1, "progress"], ["mode", "determinate", 3, "value"], [1, "delete"], ["src", "assets/icons/dr-home/patient-session/trash.svg", "alt", "trash", 3, "click"], [1, "upload"], ["src", "assets/icons/dr-home/patient-session/Vector.svg", "alt", "Vector"], ["src", "assets/icons/dr-home/patient-session/Vector1.svg", "alt", "Vector1"], ["src", "assets/icons/dr-home/patient-session/Vector.svg", "alt", "Vector", 3, "click"], ["src", "assets/icons/dr-home/patient-session/Vector1.svg", "alt", "Vector1", 3, "click"], [1, "dr-record-btn"], ["src", "assets/icons/dr-home/patient-session/Frame.svg", "alt", "Frame", 3, "click"], [1, "dr-file", 3, "click"], ["type", "file", "id", "recorded_file", 3, "change"], ["src", "assets/icons/dr-home/patient-session/paperclip.svg", "alt", "paperclip"], [1, "audio_wave"], ["src", "assets/icons/dr-home/patient-session/audio_wave.png", "alt", "audio_wave"], [1, "wave"], ["src", "assets/icons/dr-home/patient-session/wave.png", "alt", "wave"], [1, "timing-status"], [1, "timing"], [1, "status"], [1, "action-btn"], [1, "pause"], ["alt", "pause", 3, "click", "src"], [1, "stop"], ["src", "assets/icons/dr-home/patient-session/stop.svg", "alt", "stop", 3, "click"], [1, "patient-consent"], [1, "heading"], [1, "title"], [1, "close-btn"], ["src", "assets/icons/dr-home/patient-session/close.svg", "alt", "close", 3, "click"], [1, "model-body", "text-start"], [1, "d-flex", "gap-4", "mb-3", "justify-content-between"], [1, "body"], ["id", "button-1", 1, "button", "r", "m-0"], ["type", "checkbox", 1, "checkbox", 3, "change"], [1, "knobs"], [1, "layer"], [1, "d-flex", "gap-4", "justify-content-between", 3, "ngClass"], [1, "model-footer"], ["type", "button", 1, "cancel", 3, "click"], [1, "body", "m-0"], ["type", "button", 1, "start", 3, "click"], [1, "body", "text-left"], ["type", "checkbox", 1, "checkbox", 3, "change", "disabled"]], template: function DrPatientSessionComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, DrPatientSessionComponent_Conditional_0_Template, 9, 1, "div", 2)(1, DrPatientSessionComponent_Conditional_1_Template, 16, 2, "div", 3)(2, DrPatientSessionComponent_ng_template_2_Template, 22, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.startRecord ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.startRecord ? 1 : -1);
      }
    }, dependencies: [SharedModule, NgClass, MatLabel, MatProgressBar, MatSlideToggleModule], styles: ["\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.record-page[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  height: 100%;\n  text-align: center;\n}\n.record-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-width: 250px;\n  max-height: 250px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-tile[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n  margin-bottom: 10px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-description[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  margin-bottom: 10px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-record-btn[_ngcontent-%COMP%] {\n  margin: 20px 0px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-record-btn[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 84px;\n  height: 84px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file[_ngcontent-%COMP%] {\n  border: 1px solid #EAE7EE;\n  background-color: #FCFCFD;\n  border-radius: 64px;\n  padding: 8px 18px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  margin-right: 8px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  display: none;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%] {\n  padding: 12px 18px;\n  background-color: #FCFCFD;\n  border: 1px solid #EAE7EE;\n  border-radius: 64px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .name-size[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  margin-bottom: 8px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .name-size[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #554864;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .name-size[_ngcontent-%COMP%]   .size[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #827198;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .progress[_ngcontent-%COMP%] {\n  height: 100%;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .progress[_ngcontent-%COMP%]   mat-progress-bar[_ngcontent-%COMP%] {\n  border-radius: 6px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .upload[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.patient-consent[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px;\n}\n.patient-consent[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n}\n.patient-consent[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 24px;\n  border-top: 1px solid #E3DFE7;\n  border-bottom: 1px solid #E3DFE7;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%]   .danger-img[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%]   .consent[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-footer[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  justify-content: flex-end;\n  padding: 12px 18px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-footer[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  background: transparent;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121B3;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-footer[_ngcontent-%COMP%]   .start[_ngcontent-%COMP%] {\n  background: #4121B3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n}\n.record-started-page[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  height: 100%;\n  text-align: center;\n}\n.record-started-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%] {\n  position: relative;\n}\n.record-started-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%]   .audio_wave[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -40px;\n  right: 35%;\n}\n.record-started-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%]   .audio_wave[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  object-fit: fill;\n}\n.record-started-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%]   .wave[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 200px;\n  object-fit: fill;\n}\n.record-started-page[_ngcontent-%COMP%]   .timing-status[_ngcontent-%COMP%]   .timing[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  line-height: 28.8px;\n  color: #DF3529;\n}\n.record-started-page[_ngcontent-%COMP%]   .timing-status[_ngcontent-%COMP%]   .status[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  color: #2B2532;\n}\n.record-started-page[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  margin-top: 20px;\n}\n.record-started-page[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]   .pause[_ngcontent-%COMP%] {\n  width: 68px;\n  height: 68px;\n  cursor: pointer;\n}\n.record-started-page[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]   .stop[_ngcontent-%COMP%] {\n  width: 68px;\n  height: 68px;\n  cursor: pointer;\n}\n.disabled[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  -webkit-user-select: none;\n  user-select: none;\n  pointer-events: none;\n}\n/*# sourceMappingURL=dr.patient.session.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrPatientSessionComponent, { className: "DrPatientSessionComponent", filePath: "src\\app\\doctor-conversation\\dr-patient-session\\dr.patient.session.component.ts", lineNumber: 19 });
})();

// src/app/doctor-conversation/dr-transcript/dr-transcript.component.ts
var _c02 = ["highlightboxWrapper"];
function DrTranscriptComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 9)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 40);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const session_r2 = ctx.$implicit;
    \u0275\u0275property("value", session_r2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(session_r2 == null ? null : session_r2.session_id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 3, session_r2 == null ? null : session_r2.date, "EE, MMM d, h:mm a"));
  }
}
function DrTranscriptComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "audio", 41);
    \u0275\u0275element(2, "source", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r2.fileURL, \u0275\u0275sanitizeUrl);
  }
}
function DrTranscriptComponent_Conditional_28_Conditional_2_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 47);
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("innerHTML", item_r4.start, \u0275\u0275sanitizeHtml);
  }
}
function DrTranscriptComponent_Conditional_28_Conditional_2_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 48);
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("innerHTML", item_r4.text, \u0275\u0275sanitizeHtml);
  }
}
function DrTranscriptComponent_Conditional_28_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 46);
    \u0275\u0275template(1, DrTranscriptComponent_Conditional_28_Conditional_2_For_2_Conditional_1_Template, 1, 1, "p", 47)(2, DrTranscriptComponent_Conditional_28_Conditional_2_For_2_Conditional_2_Template, 1, 1, "p", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r4.start ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r4.text ? 2 : -1);
  }
}
function DrTranscriptComponent_Conditional_28_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 44);
    \u0275\u0275repeaterCreate(1, DrTranscriptComponent_Conditional_28_Conditional_2_For_2_Template, 3, 2, "li", 46, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.twoTranscriptArray);
  }
}
function DrTranscriptComponent_Conditional_28_Conditional_3_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 47);
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("innerHTML", item_r5.start, \u0275\u0275sanitizeHtml);
  }
}
function DrTranscriptComponent_Conditional_28_Conditional_3_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 48);
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("innerHTML", item_r5.text, \u0275\u0275sanitizeHtml);
  }
}
function DrTranscriptComponent_Conditional_28_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 46);
    \u0275\u0275template(1, DrTranscriptComponent_Conditional_28_Conditional_3_For_2_Conditional_1_Template, 1, 1, "p", 47)(2, DrTranscriptComponent_Conditional_28_Conditional_3_For_2_Conditional_2_Template, 1, 1, "p", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r5.start ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r5.text ? 2 : -1);
  }
}
function DrTranscriptComponent_Conditional_28_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 44);
    \u0275\u0275repeaterCreate(1, DrTranscriptComponent_Conditional_28_Conditional_3_For_2_Template, 3, 2, "li", 46, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.twoTranscriptArray);
  }
}
function DrTranscriptComponent_Conditional_28_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275element(1, "mat-spinner", 49);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 50);
  }
}
function DrTranscriptComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 43);
    \u0275\u0275text(1, "Optimised Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, DrTranscriptComponent_Conditional_28_Conditional_2_Template, 3, 0, "ul", 44)(3, DrTranscriptComponent_Conditional_28_Conditional_3_Template, 3, 0, "ul", 44)(4, DrTranscriptComponent_Conditional_28_Conditional_4_Template, 2, 1, "div", 45);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.twoTranscriptArray && ctx_r2.twoTranscriptArray.length && ctx_r2.conversationType === 1 ? 2 : ctx_r2.twoTranscriptArray && ctx_r2.twoTranscriptArray.length && ctx_r2.conversationType === 2 ? 3 : 4);
  }
}
function DrTranscriptComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 43);
    \u0275\u0275text(1, "Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 50);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.transcriptValue);
  }
}
function DrTranscriptComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function DrTranscriptComponent_Conditional_37_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.showSummary());
    });
    \u0275\u0275text(1, "Show summary");
    \u0275\u0275elementEnd();
  }
}
function DrTranscriptComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function DrTranscriptComponent_Conditional_38_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.createSummary());
    });
    \u0275\u0275text(1, "Create summary");
    \u0275\u0275elementEnd();
  }
}
var DrTranscriptComponent = class _DrTranscriptComponent {
  constructor() {
    this.isOptimizeLoading = true;
    this.conversationType = 0;
    this.isSummaryCreated = false;
    this.transcriptValue = "";
    this.isOptimizeTranscript = true;
    this.sessionList = [];
    this.trascriptPageActive = new EventEmitter();
    this.errors = [];
    this.currentErrorIndex = 0;
    this.addNote = "";
    this.transcriptOption = "original";
    this.renderer = inject(Renderer2);
    this.domSanitizer = inject(DomSanitizer);
    this.conversationService = inject(ConversationService);
    this.encryptionService = inject(EncryptionService);
    this.changeDetection = inject(ChangeDetectorRef);
    this.toasterService = inject(ToastrService);
    this.ngZone = inject(NgZone);
  }
  ngOnInit() {
    this.sessionList = this.sessionList.map((el) => __spreadProps(__spreadValues({}, el), {
      selected: false,
      transcription: { original: el?.transcription, optimised: "" }
    }));
    const lastSession = this.encryptionService.getDecryptedData("last_session_modal_id");
    this.selectedSession = lastSession ? this.sessionList.find((el) => el.id === lastSession) : this.sessionList[this.sessionList.length - 1];
  }
  ngOnChanges(changes) {
    this.fileURL = this.fileURL;
    if (this.optimiseTranscriptValue && (this.conversationType === 1 || this.conversationType === 2)) {
      this.highlightTranscriptArrayErrors(this.transcriptValue, this.optimiseTranscriptValue).then((modifiedTranscript) => {
        this.twoTranscriptArray = modifiedTranscript.map((item) => {
          return {
            start: item.start,
            text: this.domSanitizer.bypassSecurityTrustHtml(item.text)
          };
        });
      }).then(() => {
        this.addErrorEventListeners();
      });
    }
    if (this.sessionList && this.sessionList.length) {
      this.selectedSession = this.sessionList[this.sessionList.length - 1];
      this.fileURL = this.selectedSession?.file_url;
    }
  }
  createSummary() {
    this.trascriptPageActive.emit("create_summary");
  }
  showSummary() {
    this.trascriptPageActive.emit("show_summary");
  }
  getSelected(event) {
    this.fileURL = "";
    if (event) {
      this.selectedSession = event;
      this.conversationService.getSessionData({ session_id: event?.session_id, session_model_id: event?.id }).subscribe({
        next: (response) => {
          if (response?.status === 200) {
            this.transcriptOption = "original";
            this.transcriptValue = response?.data[0]?.transcription;
            this.fileURL = response?.data[0]?.file_url;
            const parsedJson = JSON.parse(response?.data[0]?.optimized_transcript);
            if (parsedJson) {
              this.highlightTranscriptArrayErrors(this.transcriptValue, parsedJson).then((modifiedTranscript) => {
                this.twoTranscriptArray = modifiedTranscript.map((item) => {
                  return {
                    start: item.start,
                    text: this.domSanitizer.bypassSecurityTrustHtml(item.text)
                  };
                });
              }).then(() => {
                this.addErrorEventListeners();
              });
            }
            this.changeDetection.detectChanges();
          }
        }
      });
    }
  }
  transcriptType(type) {
    this.transcriptOption = type;
    if (this.transcriptOption === "optimised") {
      this.highlightTranscriptArrayErrors(this.transcriptValue, this.optimiseTranscriptValue).then((modifiedTranscript) => {
        this.twoTranscriptArray = modifiedTranscript.map((item) => {
          return {
            start: item.start,
            text: this.domSanitizer.bypassSecurityTrustHtml(item.text)
          };
        });
      }).then(() => {
        this.addErrorEventListeners();
      });
    }
  }
  getOptions(type) {
    if (type === "Add note") {
      this.addNote = type;
    } else if (type === "Start new session") {
      this.trascriptPageActive.emit("start_new_session");
      this.transcriptValue = "";
      this.optimizedTranscriptValue = "";
      this.optimiseTranscriptValue = "";
      const encryptSession = this.encryptionService.encrypt(conversationOptions.Follow_Up_Conversation);
      localStorage.setItem("session_type", encryptSession);
      this.conversationService.selectConversation$.set(1);
      this.conversationService.startNewSession$.update(() => "1");
      this.conversationService.isTranslate.update(() => false);
    }
  }
  addNotes(event) {
    const inputElement = event.target;
    this.addNote = inputElement.value;
  }
  highlightTranscriptArrayErrors(transcript, optimizedTranscript) {
    return new Promise((resolve) => {
      if (!optimizedTranscript) {
        resolve(transcript);
        return;
      }
      const jsonTextIndex = optimizedTranscript?.OptimizedTranscription;
      if (!jsonTextIndex) {
        resolve(transcript);
        return;
      }
      let errorData;
      try {
        errorData = optimizedTranscript["JSONText"];
        this.totalError = errorData?.factual.length + errorData?.grammatical.length + errorData?.medTerm.length;
      } catch (e) {
        resolve(transcript);
        return;
      }
      this.errors = [
        ...errorData.factual.map((err) => __spreadProps(__spreadValues({}, err), { key: "factual" })),
        ...errorData.grammatical.map((err) => __spreadProps(__spreadValues({}, err), { key: "grammatical" })),
        ...errorData.medTerm.map((err) => __spreadProps(__spreadValues({}, err), { key: "medTerm" }))
      ];
      const highlightedTranscript = this.errors.reduce((acc, error, index) => {
        const errorRegex = new RegExp(`\\b(${error.error.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})\\b`, "gi");
        return acc.map((sentence) => {
          if (sentence.text) {
            sentence.text = sentence.text.replace(errorRegex, (match) => {
              const isCorrection = match.toLowerCase() === error.correction.toLowerCase();
              return `<span class="${isCorrection ? "error-highlight" : "error-highlight"}" data-id="${index}" data-key="${error.key}">${match}</span>`;
            });
          }
          return sentence;
        });
      }, [...jsonTextIndex]);
      resolve(highlightedTranscript);
    });
  }
  addErrorEventListeners() {
    this.transcriptOption = "optimised";
    setTimeout(() => {
      const errorElements = document.querySelectorAll(".error-highlight");
      errorElements.forEach((element) => {
        const target = element;
        target.addEventListener("mouseover", (event) => {
          const errorIndex = event.target.getAttribute("data-id");
          if (errorIndex !== null) {
            this.showSuggestionBox(event, +errorIndex);
          }
        });
        element.addEventListener("mouseout", (event) => {
          if (!this.highlightboxWrapper.nativeElement.contains(event.relatedTarget)) {
            this.hideSuggestionBox();
          }
        });
      });
      this.highlightboxWrapper.nativeElement.addEventListener("mouseout", (event) => {
        if (!Array.from(errorElements).some((el) => el.contains(event.relatedTarget))) {
          this.hideSuggestionBox();
        }
      });
      this.highlightboxWrapper.nativeElement.addEventListener("mouseover", () => {
        this.highlightboxWrapper.nativeElement.style.display = "block";
      });
    }, 1e3);
  }
  handleHighlightBoxMouseOut(event) {
    const errorElements = document.querySelectorAll(".error-highlight");
    if (!Array.from(errorElements).some((el) => el.contains(event.relatedTarget))) {
      this.hideSuggestionBox();
    }
  }
  handleHighlightBoxMouseOver() {
    this.highlightboxWrapper.nativeElement.style.display = "block";
  }
  showSuggestionBox(event, errorIndex) {
    this.currentErrorIndex = errorIndex;
    const error = this.errors[errorIndex];
    const errorKey = this.errors[errorIndex]?.key;
    this.updateHighlightboxContent(error, errorKey);
    const highlightbox = this.highlightboxWrapper.nativeElement;
    highlightbox.style.display = "block";
    const boxRect = highlightbox.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    let left = event.pageX;
    let top = event.pageY;
    if (left + boxRect.width > viewportWidth) {
      left = viewportWidth - boxRect.width - 10;
    }
    if (top + boxRect.height > viewportHeight) {
      top = viewportHeight - boxRect.height - 10;
    }
    highlightbox.style.left = `${left}px`;
    highlightbox.style.top = `${top}px`;
  }
  hideSuggestionBox() {
    const highlightbox = this.highlightboxWrapper.nativeElement;
    highlightbox.style.display = "none";
  }
  updateHighlightboxContent(error, errorKey) {
    const errorTextElement = this.highlightboxWrapper.nativeElement.querySelector(".errorText");
    const correctTextElement = this.highlightboxWrapper.nativeElement.querySelector(".correctText");
    const errorTag = this.highlightboxWrapper.nativeElement.querySelector(".errorTag");
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector(".changesentenceControl");
    if (errorTextElement && correctTextElement && inputElement && errorTag) {
      errorTextElement.textContent = error.error;
      correctTextElement.textContent = error.correction;
      inputElement.value = "";
      errorTag.textContent = errorKey;
      correctTextElement.addEventListener("click", () => {
        this.replaceErrorWithCorrection(error);
      });
    }
  }
  replaceErrorWithCorrection(error) {
    const errorIndex = this.errors.indexOf(error);
    if (errorIndex !== -1) {
      const newSentence = error.correction || error.corrected;
      if (newSentence) {
        const errorElements = document.querySelectorAll(`.error-highlight[data-id="${errorIndex}"]`);
        errorElements.forEach((element) => {
          element.textContent = newSentence;
        });
        if (this.optimiseTranscriptValue) {
          const errorCategory = error.key;
          const errorList = this.optimiseTranscriptValue["JSONText:"][errorCategory] || this.optimiseTranscriptValue[errorCategory];
          const errorObj = errorList.find((err) => err.error === error.error);
          if (errorObj) {
            errorObj.error = newSentence;
          }
        }
        this.hideSuggestionBox();
      }
    }
  }
  updateTranscriptWithCorrection() {
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector(".changesentenceControl");
    const newSentence = inputElement.value;
    if (newSentence) {
      const error = this.errors[this.currentErrorIndex];
      const errorRegex = new RegExp(`\\b${error.error}\\b`, "g");
      this.errors[this.currentErrorIndex].correction = newSentence;
      const errorElements = document.querySelectorAll(`.error-highlight[data-id="${this.currentErrorIndex}"]`);
      errorElements.forEach((element) => {
        element.textContent = newSentence;
      });
      if (this.optimiseTranscriptValue) {
        const errorCategory = this.errors[this.currentErrorIndex].key;
        const errorList = this.optimiseTranscriptValue["JSONText:"][errorCategory] || this.optimiseTranscriptValue[errorCategory];
        const errorObj = errorList.find((err) => err.error === error.error);
        if (errorObj) {
          errorObj.error = newSentence;
        }
      }
      this.hideSuggestionBox();
    }
  }
  nextError() {
    if (this.currentErrorIndex < this.totalError - 1) {
      this.currentErrorIndex++;
      const nextError = this.errors[this.currentErrorIndex];
      const errorKey = this.errors[this.currentErrorIndex]?.key;
      this.updateHighlightboxContent(nextError, errorKey);
      this.moveSuggestionBoxToError(this.currentErrorIndex);
    }
  }
  prevError() {
    if (this.currentErrorIndex > 0) {
      this.currentErrorIndex--;
      const prevError = this.errors[this.currentErrorIndex];
      const errorKey = this.errors[this.currentErrorIndex]?.key;
      this.updateHighlightboxContent(prevError, errorKey);
      this.moveSuggestionBoxToError(this.currentErrorIndex);
    }
  }
  moveSuggestionBoxToError(errorIndex) {
    const errorElement = document.querySelector(`.error-highlight[data-id="${errorIndex}"]`);
    if (errorElement) {
      errorElement.scrollIntoView({ behavior: "smooth", block: "center" });
      const rect = errorElement.getBoundingClientRect();
      const highlightbox = this.highlightboxWrapper.nativeElement;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      let left = rect.left + window.scrollX;
      let top = rect.bottom + window.scrollY;
      if (left + highlightbox.offsetWidth > viewportWidth) {
        left = viewportWidth - highlightbox.offsetWidth - 10;
      }
      if (top + highlightbox.offsetHeight > viewportHeight) {
        top = viewportHeight - highlightbox.offsetHeight - 10;
      }
      highlightbox.style.left = `${left}px`;
      highlightbox.style.top = `${top}px`;
      highlightbox.style.display = "block";
    }
  }
  copyToClipboard() {
    let target;
    if (this.transcriptOption === "optimised" && this.conversationType === 1) {
      target = document.querySelector(".optmizedTranscript");
    } else if (this.transcriptOption === "optimised" && this.conversationType === 2) {
      target = document.querySelector(".doctorPatientConversation");
    } else {
      target = document.querySelector(".Originaltranscript");
    }
    if (target) {
      navigator.clipboard.writeText(target.textContent).then(() => {
        this.toasterService.success("Copied");
      });
    }
  }
  static {
    this.\u0275fac = function DrTranscriptComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DrTranscriptComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrTranscriptComponent, selectors: [["app-dr-transcript"]], viewQuery: function DrTranscriptComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.highlightboxWrapper = _t.first);
      }
    }, inputs: { isOptimizeLoading: "isOptimizeLoading", conversationType: "conversationType", isSummaryCreated: "isSummaryCreated", transcriptValue: "transcriptValue", optimiseTranscriptValue: "optimiseTranscriptValue", isOptimizeTranscript: "isOptimizeTranscript", fileURL: "fileURL", sessionList: "sessionList" }, outputs: { trascriptPageActive: "trascriptPageActive" }, standalone: true, features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature], decls: 64, vars: 13, consts: [["highlightboxWrapper", ""], [1, "drTranscriptWrapper"], [1, "topHeader", "d-flex", "align-items-center", "justify-content-between"], [1, "headline-medium", "title", "m-0"], [1, "action-btn", "btn"], ["src", "assets/icons/dr-summary/grid.svg", "alt", "grid"], [1, "contentheader"], [1, "sessionSelectWrapper"], [3, "valueChange", "value"], [3, "value"], [1, "count"], [1, "transcriptControlWrapper", "d-flex", "align-items-center"], [1, "audioWrapper"], [1, "ctaWrapper"], [1, "transcriptBtn", 3, "click", "ngClass"], [1, "subtitle-medium", "m-0", "transcript"], [1, "subtitle-medium", "m-0"], [1, "contentbody"], [1, "actions"], [1, "footer"], [3, "click"], ["src", "assets/icons/dr-home/patient-session/document-copy.svg", "alt", "copy"], [1, "optionList"], [1, "optionlistItem", "mb-0"], [1, "optioncta", "body-medium"], [1, "optioncta", "body-medium", 3, "click"], [1, "highlightboxWrapper"], [1, "toolBar", "d-flex", "align-items-center", "justify-content-between"], [1, "errorTag", "caption-bold"], [1, "paginationControl", "d-flex", "align-items-center"], [1, "highlightedCount"], [1, "control"], [1, "controlBtn", 3, "click"], [1, "errorBody"], [1, "body-medium", "errorText", "m-0"], [1, "body-medium", "correctText", "m-0"], [1, "actionWrapper"], ["type", "text", "name", "changeSentence", "id", "changeSentence", "placeholder", "Change the sentence", 1, "changesentenceControl"], [1, "changeCta", 3, "click"], ["src", "../../../assets/icons/dr-home/patient-session/Vector.svg", "alt", ""], [2, "display", "block", "font-family", "Poppins", "font-size", "12px", "font-weight", "400", "line-height", "18px", "letter-spacing", "0.5px", "text-align", "left", "color", "#827198"], ["controls", ""], [3, "src"], [1, "subtitle-medium", "title"], [1, "doctorPatientConversation", "p-0"], [1, "d-flex", "justify-content-center"], [1, "doctor"], [1, "speaker", "subtitle-medium", "m-0", 3, "innerHTML"], [1, "speech", "subtitle-medium", 3, "innerHTML"], [3, "diameter"], [1, "body", "transcript", "Originaltranscript"]], template: function DrTranscriptComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "p", 3);
        \u0275\u0275text(3, "Transcript");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "button", 4);
        \u0275\u0275element(5, "img", 5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 6)(7, "div", 7)(8, "mat-form-field")(9, "mat-select", 8);
        \u0275\u0275listener("valueChange", function DrTranscriptComponent_Template_mat_select_valueChange_9_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.getSelected($event));
        });
        \u0275\u0275repeaterCreate(10, DrTranscriptComponent_For_11_Template, 6, 6, "mat-option", 9, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "mat-hint");
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "date");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "span", 10);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 11)(18, "div", 12);
        \u0275\u0275template(19, DrTranscriptComponent_Conditional_19_Template, 3, 1, "ng-container");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "div", 13)(21, "button", 14);
        \u0275\u0275listener("click", function DrTranscriptComponent_Template_button_click_21_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.transcriptType("original"));
        });
        \u0275\u0275elementStart(22, "p", 15);
        \u0275\u0275text(23, "Original");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "button", 14);
        \u0275\u0275listener("click", function DrTranscriptComponent_Template_button_click_24_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.transcriptType("optimised"));
        });
        \u0275\u0275elementStart(25, "p", 16);
        \u0275\u0275text(26, " Optimised with AI ");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(27, "div", 17);
        \u0275\u0275template(28, DrTranscriptComponent_Conditional_28_Template, 5, 1)(29, DrTranscriptComponent_Conditional_29_Template, 4, 1);
        \u0275\u0275element(30, "div", 18);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "div", 19)(32, "div", 18)(33, "button", 20);
        \u0275\u0275listener("click", function DrTranscriptComponent_Template_button_click_33_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.copyToClipboard());
        });
        \u0275\u0275element(34, "img", 21);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(35, "ul", 22)(36, "li", 23);
        \u0275\u0275template(37, DrTranscriptComponent_Conditional_37_Template, 2, 0, "button", 24)(38, DrTranscriptComponent_Conditional_38_Template, 2, 0, "button", 24);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "li", 23)(40, "button", 25);
        \u0275\u0275listener("click", function DrTranscriptComponent_Template_button_click_40_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.getOptions("Start new session"));
        });
        \u0275\u0275text(41, "Start new session");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(42, "div", 26, 0)(44, "div", 27)(45, "span", 28);
        \u0275\u0275text(46, "Clarity");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "div", 29)(48, "div", 10);
        \u0275\u0275text(49);
        \u0275\u0275elementStart(50, "span", 30);
        \u0275\u0275text(51);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(52, "div", 31)(53, "button", 32);
        \u0275\u0275listener("click", function DrTranscriptComponent_Template_button_click_53_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.prevError());
        });
        \u0275\u0275text(54, "<");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(55, "button", 32);
        \u0275\u0275listener("click", function DrTranscriptComponent_Template_button_click_55_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.nextError());
        });
        \u0275\u0275text(56, ">");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(57, "div", 33);
        \u0275\u0275element(58, "p", 34)(59, "p", 35);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(60, "div", 36);
        \u0275\u0275element(61, "input", 37);
        \u0275\u0275elementStart(62, "button", 38);
        \u0275\u0275listener("click", function DrTranscriptComponent_Template_button_click_62_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.updateTranscriptWithCorrection());
        });
        \u0275\u0275element(63, "img", 39);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(9);
        \u0275\u0275property("value", ctx.selectedSession);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.sessionList);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 10, ctx.selectedSession == null ? null : ctx.selectedSession.created_at, "EE, MMM d, h:mm a"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.sessionList.length);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.fileURL ? 19 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.transcriptOption === "original" ? "active" : "");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngClass", ctx.transcriptOption === "optimised" ? "active" : "");
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.transcriptOption === "optimised" ? 28 : 29);
        \u0275\u0275advance(9);
        \u0275\u0275conditional(ctx.isSummaryCreated ? 37 : 38);
        \u0275\u0275advance(12);
        \u0275\u0275textInterpolate(ctx.currentErrorIndex);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("/", ctx.totalError, "");
      }
    }, dependencies: [SharedModule, NgClass, MatFormField, MatHint, MatSelect, MatOption, MatProgressSpinner, DatePipe], styles: ["\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%] {\n  background-color: #fff;\n  position: relative;\n  border-radius: 12px;\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .topHeader[_ngcontent-%COMP%] {\n  padding: 12px 24px;\n  border-bottom: 1px solid #E3DFE7;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .topHeader[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentheader[_ngcontent-%COMP%] {\n  padding: 12px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid #E3DFE7;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentheader[_ngcontent-%COMP%]   .sessionSelectWrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentheader[_ngcontent-%COMP%]   .sessionSelectWrapper[_ngcontent-%COMP%]   mat-hint[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 4px;\n  left: 16px;\n  font-size: 10px;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2B2532;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentheader[_ngcontent-%COMP%]   .sessionSelectWrapper[_ngcontent-%COMP%]   .count[_ngcontent-%COMP%] {\n  position: absolute;\n  background-color: #DF3529;\n  font-size: 10px;\n  font-weight: 700;\n  color: #fff;\n  padding: 1px 5px 0px 5px;\n  border-radius: 50%;\n  top: -9px;\n  right: -9px;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentheader[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 12px 24px;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentheader[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .audioWrapper[_ngcontent-%COMP%] {\n  padding-right: 12px;\n  border-right: 1px solid #E3DFE7;\n  margin-right: 12px;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentheader[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .transcriptBtn[_ngcontent-%COMP%] {\n  padding: 8px 18px;\n  border-radius: 64px;\n  border: 1px solid #EAE7EE;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentheader[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .transcriptBtn.active[_ngcontent-%COMP%] {\n  background-color: #554864;\n  border: 1px solid #554864;\n  color: #fff;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentheader[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .transcriptBtn[_ngcontent-%COMP%]:first-child {\n  margin-right: 6px;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentheader[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .transcriptBtn[_ngcontent-%COMP%]:last-child {\n  margin-left: 6px;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%] {\n  padding: 24px;\n  overflow-y: auto;\n  height: 100%;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .body[_ngcontent-%COMP%], \n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .body-bold[_ngcontent-%COMP%], \n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .body-medium[_ngcontent-%COMP%] {\n  height: 100%;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%] {\n  border: 1px solid #EAE7EE;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #FAF9FB;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%] {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #A5666C;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2B2532;\n  padding: 8px;\n  border: 1px solid #EAE7EE;\n  border-radius: 4px;\n  background-color: #FAF9FB;\n  outline: none;\n  min-height: 100px;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 10px;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.drTranscriptWrapper[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .doctorPatientConversation[_ngcontent-%COMP%] {\n  list-style: none;\n}\n.footer[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.footer[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  margin-bottom: 8px;\n}\n.footer[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background-color: transparent;\n  border: none;\n}\n.optionList[_ngcontent-%COMP%] {\n  padding: 0;\n  list-style: none;\n}\n.optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%] {\n  margin: 9px 0;\n}\n.optioncta[_ngcontent-%COMP%] {\n  all: unset;\n  color: #4B26D2;\n  cursor: pointer;\n}\n  mat-form-field .mat-mdc-text-field-wrapper {\n  height: 55px !important;\n}\n  mat-form-field .mat-mdc-form-field-infix {\n  padding: 8px 0px !important;\n  width: 300px !important;\n}\n  mat-form-field mat-select {\n  color: #A5666C !important;\n  font-size: 18px !important;\n  font-weight: 500 !important;\n}\n/*# sourceMappingURL=dr-transcript.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrTranscriptComponent, { className: "DrTranscriptComponent", filePath: "src\\app\\doctor-conversation\\dr-transcript\\dr-transcript.component.ts", lineNumber: 24 });
})();

// src/app/doctor-conversation/dr-toolbar/dr-toolbar.component.ts
function DrToolbarComponent_Conditional_1_For_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "img", 26);
    \u0275\u0275listener("click", function DrToolbarComponent_Conditional_1_For_17_Conditional_0_Template_img_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const item_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.remove(item_r4, "templete"));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r4 == null ? null : item_r4.key);
  }
}
function DrToolbarComponent_Conditional_1_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrToolbarComponent_Conditional_1_For_17_Conditional_0_Template, 4, 1, "div", 25);
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275conditional((item_r4 == null ? null : item_r4.selected) ? 0 : -1);
  }
}
function DrToolbarComponent_Conditional_1_For_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function DrToolbarComponent_Conditional_1_For_21_Template_button_click_0_listener() {
      const template_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.getSelectedTemp(template_r6));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const template_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(template_r6.key);
  }
}
function DrToolbarComponent_Conditional_1_For_29_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "img", 26);
    \u0275\u0275listener("click", function DrToolbarComponent_Conditional_1_For_29_Conditional_0_Template_img_click_3_listener() {
      \u0275\u0275restoreView(_r7);
      const item_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.remove(item_r8, "session"));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8 == null ? null : item_r8.session_id);
  }
}
function DrToolbarComponent_Conditional_1_For_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrToolbarComponent_Conditional_1_For_29_Conditional_0_Template, 4, 1, "div", 25);
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    \u0275\u0275conditional((item_r8 == null ? null : item_r8.selected) ? 0 : -1);
  }
}
function DrToolbarComponent_Conditional_1_For_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function DrToolbarComponent_Conditional_1_For_37_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "mat-checkbox", 28);
    \u0275\u0275listener("change", function DrToolbarComponent_Conditional_1_For_37_Template_mat_checkbox_change_1_listener($event) {
      const \u0275$index_77_r10 = \u0275\u0275restoreView(_r9).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.getSelectedSess($event, \u0275$index_77_r10));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const session_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("checked", session_r11 == null ? null : session_r11.selected);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(session_r11.session_id);
  }
}
function DrToolbarComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 5)(2, "div", 6);
    \u0275\u0275text(3, "Create summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 7);
    \u0275\u0275listener("click", function DrToolbarComponent_Conditional_1_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelSummary());
    });
    \u0275\u0275element(5, "img", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 9)(7, "p");
    \u0275\u0275text(8, "Sure! It seems like there isn't a summary created yet. Could you please fill out the form to create one? ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 10)(10, "div", 11)(11, "div", 6);
    \u0275\u0275text(12, "Select template");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 12);
    \u0275\u0275text(14, " + add ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 13);
    \u0275\u0275repeaterCreate(16, DrToolbarComponent_Conditional_1_For_17_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "mat-menu", 14, 0);
    \u0275\u0275repeaterCreate(20, DrToolbarComponent_Conditional_1_For_21_Template, 3, 1, "button", 15, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 16)(23, "div", 6);
    \u0275\u0275text(24, "Select session");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "button", 12);
    \u0275\u0275text(26, " + add ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 17);
    \u0275\u0275repeaterCreate(28, DrToolbarComponent_Conditional_1_For_29_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "mat-menu", 18, 1)(32, "div", 19);
    \u0275\u0275listener("click", function DrToolbarComponent_Conditional_1_Template_div_click_32_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(33, "span");
    \u0275\u0275text(34, "Select All");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "mat-checkbox", 20);
    \u0275\u0275listener("change", function DrToolbarComponent_Conditional_1_Template_mat_checkbox_change_35_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleAll($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(36, DrToolbarComponent_Conditional_1_For_37_Template, 3, 2, "button", 15, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 21)(39, "button", 22);
    \u0275\u0275listener("click", function DrToolbarComponent_Conditional_1_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelSummary());
    });
    \u0275\u0275text(40, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "button", 23);
    \u0275\u0275listener("click", function DrToolbarComponent_Conditional_1_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.Create());
    });
    \u0275\u0275element(42, "img", 24);
    \u0275\u0275text(43, "Go");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const templateMenu_r12 = \u0275\u0275reference(19);
    const sessionMenu_r13 = \u0275\u0275reference(31);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(13);
    \u0275\u0275property("matMenuTriggerFor", templateMenu_r12);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.templateList);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.templateList);
    \u0275\u0275advance(5);
    \u0275\u0275property("matMenuTriggerFor", sessionMenu_r13);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.sessionList);
    \u0275\u0275advance(7);
    \u0275\u0275property("disableRipple", true)("indeterminate", ctx_r1.isIndeterminate())("checked", ctx_r1.isAllChecked());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.sessionList);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", !ctx_r1.templateList.length);
  }
}
function DrToolbarComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 30);
  }
}
function DrToolbarComponent_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 31);
  }
}
function DrToolbarComponent_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 33);
  }
}
function DrToolbarComponent_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 34);
  }
}
function DrToolbarComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "button", 29);
    \u0275\u0275listener("click", function DrToolbarComponent_Conditional_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.getTranscript());
    });
    \u0275\u0275template(2, DrToolbarComponent_Conditional_2_Conditional_2_Template, 1, 0, "img", 30)(3, DrToolbarComponent_Conditional_2_Conditional_3_Template, 1, 0, "img", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 32);
    \u0275\u0275listener("click", function DrToolbarComponent_Conditional_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.getSummary());
    });
    \u0275\u0275template(5, DrToolbarComponent_Conditional_2_Conditional_5_Template, 1, 0, "img", 33)(6, DrToolbarComponent_Conditional_2_Conditional_6_Template, 1, 0, "img", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 35);
    \u0275\u0275element(8, "img", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 35);
    \u0275\u0275element(10, "img", 37);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.currentTab === "transcript" ? "active" : "");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.currentTab === "transcript" ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.currentTab === "summary" ? "active" : "");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.currentTab === "summary" ? 5 : 6);
  }
}
var DrToolbarComponent = class _DrToolbarComponent {
  constructor() {
    this.showtranscript = new EventEmitter(false);
    this.showsummary = new EventEmitter();
    this.ICDCPT_Code = new EventEmitter();
    this.sessionList = [];
    this.patientService = inject(PatientService);
    this.conversationService = inject(ConversationService);
    this.encryptionService = inject(EncryptionService);
    this.currentTab = "";
    this.summary = false;
    this.templateList = [];
    this.selectedSessionList = [];
    this.selectedTemplateList = [];
    this.pagination = {
      search_key: "",
      search_column: "",
      page: 1,
      per_page: 10
    };
    this.$destroy = new Subject();
    effect(() => {
      let isShowSummary = this.conversationService.createSummary$();
      if (isShowSummary) {
        this.summary = true;
      }
    });
  }
  ngOnInit() {
    this.sessionList = this.sessionList.map((el) => {
      return __spreadProps(__spreadValues({}, el), { selected: false });
    });
    this.fetchTemplate();
    this.conversationService.currentActiveTab$.subscribe((res) => {
      this.currentTab = res;
    });
    const last_session = this.encryptionService.getDecryptedData("last_session_modal_id");
    this.sessionList = this.sessionList.map((el) => {
      if (el?.id == last_session) {
        return __spreadProps(__spreadValues({}, el), { selected: true });
      }
    });
    this.seletedData();
  }
  getSummary() {
    this.summary = true;
    this.conversationService.summaryCreatedData$.set(null);
    this.conversationService.currentActiveTab$.next("summary");
    this.conversationService.showSummary$.update((prevValue) => prevValue = false);
    this.conversationService.createSummary$.update((prevValue) => prevValue = false);
  }
  cancelSummary() {
    this.summary = false;
    this.conversationService.currentActiveTab$.next("transcript");
    this.conversationService.showSummary$.update((prevValue) => prevValue = false);
    this.conversationService.createSummary$.update((prevValue) => prevValue = false);
  }
  getTranscript() {
    this.showtranscript.emit(true);
    this.conversationService.currentActiveTab$.next("transcript");
  }
  isIndeterminate() {
    this.seletedData();
    if (this.sessionList.every((session) => session.selected)) {
      return false;
    } else {
      return this.sessionList.some((session) => session.selected);
    }
  }
  isAllChecked() {
    this.seletedData();
    return this.sessionList.every((session) => session.selected);
  }
  toggleAll(event) {
    this.seletedData();
    this.sessionList.map((el) => {
      el.selected = event?.checked;
    });
  }
  getSelectedTemp(item) {
    this.seletedData();
    const index = this.templateList.indexOf(item);
    this.templateList.forEach((el, i) => {
      if (index === i) {
        el.selected = true;
      } else {
        el.selected = false;
      }
    });
  }
  getSelectedSess(event, index) {
    this.seletedData();
    this.sessionList[index].selected = event?.checked;
  }
  remove(item, type) {
    this.seletedData();
    if (type === "session") {
      const index = this.sessionList.indexOf(item);
      this.sessionList[index].selected = false;
    }
    if (type === "templete") {
      this.templateList.map((el) => {
        el.selected = false;
      });
    }
  }
  Create() {
    this.summary = false;
    this.conversationService.currentActiveTab$.next("transcript");
    const payload = {
      // session_model_id: +this.encryptionService.getDecryptedData('last_session_modal_id'),
      prompt_id: this.templateList.filter((data) => data.selected)[0]?.id,
      session_model_id: +this.encryptionService.getDecryptedData("last_session_modal_id"),
      // prompt_id: this.templateList[0]?.id,
      transcription_id: +this.encryptionService.getDecryptedData("last_transcription_id")
    };
    this.conversationService.createSummary(payload).subscribe({
      next: (response) => {
        if (response) {
          if (response && response?.status === 200) {
            this.conversationService.isSummaryCreated.set(true);
            this.conversationService.summaryCreatedData$.set(response);
            this.showsummary.emit(response?.data);
            this.currentSummary = response?.data?.summary;
            this.conversationService.currentActiveTab$.next("summary");
          }
          this.showtranscript.emit(false);
        }
      },
      complete: () => {
        const payload2 = {
          transcription_id: +this.encryptionService.getDecryptedData("last_transcription_id"),
          summary: this.currentSummary
        };
        this.conversationService.generateCodes(payload2).subscribe({
          next: (res) => {
            if (res?.status === 200) {
              this.ICDCPT_Code.emit(res);
            }
          }
        });
      }
    });
  }
  fetchTemplate() {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { type: 1 });
    this.patientService.getPromptData(payload).pipe(takeUntil(this.$destroy)).subscribe({
      next: (response) => {
        if (response.data.length) {
          this.templateList = response?.data?.map((data) => {
            return __spreadProps(__spreadValues({}, data), { selected: false });
          });
        }
      }
    });
  }
  seletedData() {
    if (this.sessionList?.length) {
      this.selectedSessionList = this.sessionList.filter((el) => el.selected);
      const selected_session_list = this.encryptionService.encrypt(this.selectedSessionList);
      localStorage.setItem("selected_session_list", selected_session_list);
    }
    if (this.templateList?.length) {
      this.selectedTemplateList = this.templateList.filter((el) => el.selected);
      const selected_template_list = this.encryptionService.encrypt(this.selectedTemplateList);
      localStorage.setItem("selected_template_list", selected_template_list);
    }
  }
  static {
    this.\u0275fac = function DrToolbarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DrToolbarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrToolbarComponent, selectors: [["app-dr-toolbar"]], inputs: { sessionList: "sessionList" }, outputs: { showtranscript: "showtranscript", showsummary: "showsummary", ICDCPT_Code: "ICDCPT_Code" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 3, vars: 1, consts: [["templateMenu", "matMenu"], ["sessionMenu", "matMenu"], [1, "dr-toolbar"], [1, "create-summary"], [1, "footerToolbar"], [1, "header"], [1, "name"], [1, "cancel", 3, "click"], ["src", "../../../assets/icons/close.svg"], [1, "sure"], [1, "template-selection"], [1, "template"], [1, "add-btn", 3, "matMenuTriggerFor"], [1, "selected-templete"], ["xPosition", "before", "yPosition", "above", 1, "templeteList"], ["mat-menu-item", ""], [1, "session"], [1, "selected-session"], ["xPosition", "before", 1, "session-menu"], [1, "header", 3, "click"], ["color", "primary", 3, "change", "disableRipple", "indeterminate", "checked"], [1, "footer"], ["type", "button", 1, "cancel", 3, "click"], ["type", "button", 1, "create", "d-flex", "align-items-center", 3, "click", "disabled"], ["src", "../../../assets/icons/generatebtnstar.svg", "alt", ""], [1, "item"], ["src", "../../../assets/icons/close.svg", 3, "click"], ["mat-menu-item", "", 3, "click"], ["color", "primary", 3, "change", "checked"], ["matTooltip", "Transcript", 1, "toolbarButton", 3, "click", "ngClass"], ["src", "../../../assets/icons/music-active-filter.svg"], ["src", "../../../assets/icons/music-filter.svg"], ["matTooltip", "Summary", 1, "toolbarButton", 3, "click", "ngClass"], ["src", "../../../assets/icons/task-active-square.svg"], ["src", "../../../assets/icons/task-square.svg"], [1, "toolbarButton"], ["src", "../../../assets/icons/folder-open.svg"], ["src", "../../../assets/icons/christmas-stars.svg"]], template: function DrToolbarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2);
        \u0275\u0275template(1, DrToolbarComponent_Conditional_1_Template, 44, 6, "div", 3)(2, DrToolbarComponent_Conditional_2_Template, 11, 4, "div", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.summary ? 1 : 2);
      }
    }, dependencies: [SharedModule, NgClass, MatTooltip, MatMenu, MatMenuItem, MatMenuTrigger, MatCheckbox], styles: ["\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-toolbar[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 12px;\n  left: 50%;\n  transform: translate(-50%);\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%] {\n  padding: 4px 8px;\n  border-radius: 8px;\n  background-color: #fff;\n  box-shadow: 0px 6px 12px 0px rgba(0, 0, 0, 0.1294117647);\n  border: 1px solid #E3DFE7;\n  gap: 6px;\n  display: flex;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .toolbarButton[_ngcontent-%COMP%] {\n  all: unset;\n  padding: 6px 8px;\n  cursor: pointer;\n  transition: all ease 0.5s;\n  border-radius: 4px;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .toolbarButton[_ngcontent-%COMP%]:hover {\n  background-color: rgba(185, 185, 185, 0.3019607843);\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {\n  background-color: #592DE8;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%]:hover {\n  background-color: #4b1ce6;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%] {\n  box-shadow: 0px 17px 33px -2px rgba(0, 0, 0, 0.1411764706);\n  border: 2px solid #827198;\n  padding: 8px;\n  border-radius: 8px;\n  background-color: #fff;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 18px;\n  font-weight: 400;\n  line-height: 27px;\n  text-align: left;\n  color: #A5666C;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  padding: 0px;\n  border-radius: 4px;\n  border: none;\n  transition: all ease 0.5s;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%]:hover {\n  background: rgba(128, 128, 128, 0.1098039216);\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .sure[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2B2532;\n  margin: 16px 0px;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: #4B26D2;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  border-radius: 8px;\n  padding: 6px 10px;\n  display: flex;\n  background-color: #F2F0F4;\n  border: none;\n  transition: all ease 0.5s;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%]:hover, \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%]:hover {\n  background-color: #592DE8;\n  color: #fff;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%] {\n  gap: 4px;\n  display: flex;\n  margin: 8px 0px;\n  flex-wrap: wrap;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  white-space: nowrap;\n  background-color: #FCFCFD;\n  border: 1px solid #DBD6E1;\n  padding: 4px 12px;\n  border-radius: 64px;\n  width: fit-content;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  justify-content: flex-end;\n  margin-top: 8px;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  background: transparent;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121B3;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .create[_ngcontent-%COMP%] {\n  background: #4121B3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n}\n  .session-menu .header {\n  padding: 0px 12px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n  .session-menu .header span {\n  font-size: 12px;\n  font-weight: 500;\n  color: #A5666C;\n}\n.templeteList[_ngcontent-%COMP%] {\n  height: 200px;\n  overflow-y: auto;\n}\n/*# sourceMappingURL=dr-toolbar.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrToolbarComponent, { className: "DrToolbarComponent", filePath: "src\\app\\doctor-conversation\\dr-toolbar\\dr-toolbar.component.ts", lineNumber: 18 });
})();

// src/app/doctor-conversation/dr-summary/dr-summary.component.ts
var _c03 = ["audioPlayer"];
function DrSummaryComponent_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 16)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const action_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(action_r2 == null ? null : action_r2.name);
  }
}
function DrSummaryComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "button", 6);
    \u0275\u0275listener("click", function DrSummaryComponent_Conditional_19_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.isCitation = !ctx_r3.isCitation);
    });
    \u0275\u0275element(2, "img", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Citation");
    \u0275\u0275elementEnd()();
  }
}
function DrSummaryComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "div", 25)(2, "button", 6);
    \u0275\u0275listener("click", function DrSummaryComponent_Conditional_20_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.isCitation = !ctx_r3.isCitation);
    });
    \u0275\u0275element(3, "img", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Citation");
    \u0275\u0275elementEnd()()();
  }
}
function DrSummaryComponent_Conditional_23_Conditional_12_th_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 45);
    \u0275\u0275text(1, " ICD-10 Codes ");
    \u0275\u0275elementEnd();
  }
}
function DrSummaryComponent_Conditional_23_Conditional_12_td_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r6.code, " ");
  }
}
function DrSummaryComponent_Conditional_23_Conditional_12_th_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 47);
    \u0275\u0275text(1, " Description ");
    \u0275\u0275elementEnd();
  }
}
function DrSummaryComponent_Conditional_23_Conditional_12_td_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r7.description, " ");
  }
}
function DrSummaryComponent_Conditional_23_Conditional_12_tr_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 48);
  }
}
function DrSummaryComponent_Conditional_23_Conditional_12_tr_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 49);
  }
  if (rf & 2) {
    const row_r8 = ctx.$implicit;
    \u0275\u0275property("id", row_r8.id);
  }
}
function DrSummaryComponent_Conditional_23_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "table", 37);
    \u0275\u0275elementContainerStart(2, 38);
    \u0275\u0275template(3, DrSummaryComponent_Conditional_23_Conditional_12_th_3_Template, 2, 0, "th", 39)(4, DrSummaryComponent_Conditional_23_Conditional_12_td_4_Template, 2, 1, "td", 40);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(5, 41);
    \u0275\u0275template(6, DrSummaryComponent_Conditional_23_Conditional_12_th_6_Template, 2, 0, "th", 42)(7, DrSummaryComponent_Conditional_23_Conditional_12_td_7_Template, 2, 1, "td", 40);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(8, DrSummaryComponent_Conditional_23_Conditional_12_tr_8_Template, 1, 0, "tr", 43)(9, DrSummaryComponent_Conditional_23_Conditional_12_tr_9_Template, 1, 1, "tr", 44);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("dataSource", ctx_r3.ICDCodes);
    \u0275\u0275advance(7);
    \u0275\u0275property("matHeaderRowDef", ctx_r3.tableColumn);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r3.tableColumn);
  }
}
function DrSummaryComponent_Conditional_23_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275element(1, "mat-spinner", 50);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 50);
  }
}
function DrSummaryComponent_Conditional_23_Conditional_19_th_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 45);
    \u0275\u0275text(1, " CPT Codes ");
    \u0275\u0275elementEnd();
  }
}
function DrSummaryComponent_Conditional_23_Conditional_19_td_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r9.code, " ");
  }
}
function DrSummaryComponent_Conditional_23_Conditional_19_th_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 47);
    \u0275\u0275text(1, " Description ");
    \u0275\u0275elementEnd();
  }
}
function DrSummaryComponent_Conditional_23_Conditional_19_td_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r10.description, " ");
  }
}
function DrSummaryComponent_Conditional_23_Conditional_19_tr_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 48);
  }
}
function DrSummaryComponent_Conditional_23_Conditional_19_tr_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 49);
  }
  if (rf & 2) {
    const row_r11 = ctx.$implicit;
    \u0275\u0275property("id", row_r11.id);
  }
}
function DrSummaryComponent_Conditional_23_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "table", 37);
    \u0275\u0275elementContainerStart(2, 38);
    \u0275\u0275template(3, DrSummaryComponent_Conditional_23_Conditional_19_th_3_Template, 2, 0, "th", 51)(4, DrSummaryComponent_Conditional_23_Conditional_19_td_4_Template, 2, 1, "td", 40);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(5, 41);
    \u0275\u0275template(6, DrSummaryComponent_Conditional_23_Conditional_19_th_6_Template, 2, 0, "th", 42)(7, DrSummaryComponent_Conditional_23_Conditional_19_td_7_Template, 2, 1, "td", 40);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(8, DrSummaryComponent_Conditional_23_Conditional_19_tr_8_Template, 1, 0, "tr", 43)(9, DrSummaryComponent_Conditional_23_Conditional_19_tr_9_Template, 1, 1, "tr", 44);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("dataSource", ctx_r3.CPTCodes);
    \u0275\u0275advance(7);
    \u0275\u0275property("matHeaderRowDef", ctx_r3.tableColumn);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r3.tableColumn);
  }
}
function DrSummaryComponent_Conditional_23_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275element(1, "mat-spinner", 50);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 50);
  }
}
function DrSummaryComponent_Conditional_23_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 3)(2, "div", 52);
    \u0275\u0275element(3, "img", 53);
    \u0275\u0275elementStart(4, "div", 54)(5, "span");
    \u0275\u0275text(6, "Doctor\u2019s Note");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 55)(8, "div", 56)(9, "img", 57);
    \u0275\u0275listener("click", function DrSummaryComponent_Conditional_23_Conditional_22_Template_img_click_9_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.addNote = "");
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "textarea", 58);
    \u0275\u0275listener("input", function DrSummaryComponent_Conditional_23_Conditional_22_Template_textarea_input_10_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.getNotesvalue($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 59);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 60);
    \u0275\u0275listener("click", function DrSummaryComponent_Conditional_23_Conditional_22_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.addNotes());
    });
    \u0275\u0275text(15, "Save");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(13, 1, ctx_r3.currentTime, "shortTime"));
  }
}
function DrSummaryComponent_Conditional_23_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 35)(1, "button", 61);
    \u0275\u0275listener("click", function DrSummaryComponent_Conditional_23_Conditional_24_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.getOptions("Add note"));
    });
    \u0275\u0275text(2, "Add note");
    \u0275\u0275elementEnd()();
  }
}
function DrSummaryComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "mat-accordion")(2, "mat-expansion-panel", 27)(3, "mat-expansion-panel-header")(4, "mat-panel-title");
    \u0275\u0275text(5, "Summary");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "textarea", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-expansion-panel")(8, "mat-expansion-panel-header")(9, "mat-panel-title");
    \u0275\u0275text(10, "ICD-10 Code");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 29);
    \u0275\u0275template(12, DrSummaryComponent_Conditional_23_Conditional_12_Template, 10, 3, "div", 30)(13, DrSummaryComponent_Conditional_23_Conditional_13_Template, 2, 1, "div", 31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "mat-expansion-panel")(15, "mat-expansion-panel-header")(16, "mat-panel-title");
    \u0275\u0275text(17, "CPT Code");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 29);
    \u0275\u0275template(19, DrSummaryComponent_Conditional_23_Conditional_19_Template, 10, 3, "div", 30)(20, DrSummaryComponent_Conditional_23_Conditional_20_Template, 2, 1, "div", 31);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 32);
    \u0275\u0275template(22, DrSummaryComponent_Conditional_23_Conditional_22_Template, 16, 4, "div", 33);
    \u0275\u0275elementStart(23, "ul", 34);
    \u0275\u0275template(24, DrSummaryComponent_Conditional_23_Conditional_24_Template, 3, 0, "li", 35);
    \u0275\u0275elementStart(25, "li", 35)(26, "button", 36);
    \u0275\u0275text(27, "Start New Consultaion");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r3.summaryValue);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r3.ICDCodes && ctx_r3.ICDCodes.length ? 12 : 13);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r3.CPTCodes && ctx_r3.CPTCodes.length ? 19 : 20);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.addNote === "Add note" ? 22 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.addNote !== "Add note" ? 24 : -1);
  }
}
function DrSummaryComponent_Conditional_24_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 62)(1, "div", 63);
    \u0275\u0275element(2, "img", 64);
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Analysing...");
    \u0275\u0275elementEnd()()();
  }
}
function DrSummaryComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275template(1, DrSummaryComponent_Conditional_24_Conditional_1_Template, 5, 0, "div", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.isGenerating ? 1 : -1);
  }
}
function DrSummaryComponent_Conditional_25_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 70);
    \u0275\u0275listener("click", function DrSummaryComponent_Conditional_25_Conditional_1_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.playCitation("play"));
    });
    \u0275\u0275element(1, "img", 71);
    \u0275\u0275elementEnd();
  }
}
function DrSummaryComponent_Conditional_25_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 70);
    \u0275\u0275listener("click", function DrSummaryComponent_Conditional_25_Conditional_1_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.playCitation("pause"));
    });
    \u0275\u0275element(1, "img", 72);
    \u0275\u0275elementEnd();
  }
}
function DrSummaryComponent_Conditional_25_Conditional_1_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const citation_r16 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", citation_r16 == null ? null : citation_r16.start, ": ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(citation_r16 == null ? null : citation_r16.text);
  }
}
function DrSummaryComponent_Conditional_25_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65)(1, "div", 66)(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, DrSummaryComponent_Conditional_25_Conditional_1_Conditional_4_Template, 2, 0, "button", 67)(5, DrSummaryComponent_Conditional_25_Conditional_1_Conditional_5_Template, 2, 0, "button", 67);
    \u0275\u0275elementStart(6, "audio", 68, 1);
    \u0275\u0275element(8, "source", 69);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "ul");
    \u0275\u0275repeaterCreate(10, DrSummaryComponent_Conditional_25_Conditional_1_For_11_Template, 5, 2, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.summaryData == null ? null : ctx_r3.summaryData.session_id);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r3.isPlaying ? 4 : 5);
    \u0275\u0275advance(4);
    \u0275\u0275property("src", ctx_r3.summaryData == null ? null : ctx_r3.summaryData.file_url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.citationData);
  }
}
function DrSummaryComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275template(1, DrSummaryComponent_Conditional_25_Conditional_1_Template, 12, 3, "div", 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.citationData ? 1 : -1);
  }
}
var DrSummaryComponent = class _DrSummaryComponent {
  constructor(conversationService) {
    this.conversationService = conversationService;
    this.gotosummary = new EventEmitter(false);
    this.optionsList = [
      "Add note",
      "Show/Create summary",
      "Start new session"
    ];
    this.sessionList = [
      {
        id: 1,
        name: "Session 1_GP-0103-HPRSC_0806",
        time: "Mon, Jul 8th, 6:30pm",
        transcription: {
          original: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, a pulse rate of 120 beats per minute, a blood pressure of 110/70 mmHg, and a respiratory rate of 24 breaths per minute. He appeared unwell and reported experiencing dizziness. Chest examination revealed bronchial breath sounds in the right lower infrascapular area with numerous repetitions. The cardiovascular assessment demonstrated regular heart sounds without murmurs. The gastrointestinal system was also normal, with the liver and spleen not palpable. Neurologically, all reflexes were normal. Although the patient was drowsy, he was conscious and well-oriented. To further investigate and manage the patient\u2019s condition, several tests have been recommended. These include a urine routine examination to check for possible infections or abnormalities, a complete blood count to assess for infection or anemia, and C-reactive protein (CRP) levels to evaluate the inflammatory response. Random blood sugar and glycosylated hemoglobin tests are suggested to evaluate the patient\u2019s glucose metabolism and check for diabetes. A chest X-ray is advised to visualize the lung fields and identify any possible pneumonia or other lung pathology. ",
          optimised: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, "
        }
      },
      {
        id: 2,
        name: "Session 2_GP-0103-HPRSC_0807",
        time: "Tue, Jul 9th, 6:30pm",
        transcription: {
          original: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, a pulse rate of 120 beats per minute, a blood pressure of 110/70 mmHg, and a respiratory rate of 24 breaths per minute. He appeared unwell and reported experiencing dizziness. Chest examination revealed bronchial breath sounds in the right lower infrascapular area with numerous repetitions. The cardiovascular assessment demonstrated regular heart sounds without murmurs. The gastrointestinal system was also normal, with the liver and spleen not palpable. Neurologically, all reflexes were normal. Although the patient was drowsy, he was conscious and well-oriented. To further investigate and manage the patient\u2019s condition, several tests have been recommended. These include a urine routine examination to check for possible infections or abnormalities, a complete blood count to assess for infection or anemia, and C-reactive protein (CRP) levels to evaluate the inflammatory response. Random blood sugar and glycosylated hemoglobin tests are suggested to evaluate the patient\u2019s glucose metabolism and check for diabetes. A chest X-ray is advised to visualize the lung fields and identify any possible pneumonia or other lung pathology. ",
          optimised: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, a pulse rate of 120 beats per minute, a blood pressure of 110/70 mmHg, and a respiratory rate of 24 breaths per minute. He appeared unwell and reported experiencing dizziness. Chest examination revealed bronchial breath sounds in the right lower infrascapular area with numerous repetitions. The cardiovascular assessment demonstrated regular heart sounds without murmurs. The gastrointestinal system was also normal, with the liver and spleen not palpable. Neurologically, all reflexes were normal. Although the patient was drowsy, he was conscious and well-oriented. To further investigate and manage the patient\u2019s condition, several tests have been recommended. These include a urine routine examination to check for possible infections or abnormalities, a complete blood count to assess for infection or anemia, and C-reactive protein (CRP) levels to evaluate the inflammatory response. Random blood sugar and glycosylated hemoglobin tests are suggested to evaluate the patient\u2019s glucose metabolism and check for diabetes. A chest X-ray is advised to visualize the lung fields and identify any possible pneumonia or other lung pathology. Additionally, serum creatinine and blood urea nitrogen tests are recommended to assess renal function, while liver function tests will help evaluate the liver\u2019s health and rule out hepatic involvement. The treatment plan prescribed includes an injection of Ceftriaxone 1 gram daily for 5 days to address any bacterial infection, along with Clarithromycin 500 mg tablets twice daily for 5 days to provide additional antibacterial coverage. Additionally, the patient is advised to take mucolytics such as Bromhexine syrup, 10 ml three times daily, to help break down mucus in the respiratory tract. For managing fever, Paracetamol 1 gram is recommended every 6 hours or as needed. The patient is instructed to return for a follow-up appointment tomorrow to receive the injection and for further assessment. This follow-up will allow for monitoring of the patient's progress and adjustment of the treatment plan as necessary based on the clinical response and results of the investigations."
        }
      },
      {
        id: 3,
        name: "Session 3_GP-0103-HPRSC_0808",
        time: "Wed, Jul 10th, 6:30pm",
        transcription: {
          original: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, a pulse rate of 120 beats per minute, a blood pressure of 110/70 mmHg, and a respiratory rate of 24 breaths per minute. He appeared unwell and reported experiencing dizziness. Chest examination revealed bronchial breath sounds in the right lower infrascapular area with numerous repetitions. The cardiovascular assessment demonstrated regular heart sounds without murmurs. The gastrointestinal system was also normal, with the liver and spleen not palpable. Neurologically, all reflexes were normal. Although the patient was drowsy, he was conscious and well-oriented. To further investigate and manage the patient\u2019s condition, several tests have been recommended. These include a urine routine examination to check for possible infections or abnormalities, a complete blood count to assess for infection or anemia, and C-reactive protein (CRP) levels to evaluate the inflammatory response. Random blood sugar and glycosylated hemoglobin tests are suggested to evaluate the patient\u2019s glucose metabolism and check for diabetes. A chest X-ray is advised to visualize the lung fields and identify any possible pneumonia or other lung pathology. ",
          optimised: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, a pulse rate of 120 beats per minute, a blood pressure of 110/70 mmHg, and a respiratory rate of 24 breaths per minute. He appeared unwell and reported experiencing dizziness. Chest examination revealed bronchial breath sounds in the right lower infrascapular area with numerous repetitions. The cardiovascular assessment demonstrated regular heart sounds without murmurs. The gastrointestinal system was also normal, with the liver and spleen not palpable. Neurologically, all reflexes were normal. Although the patient was drowsy, he was conscious and well-oriented. To further investigate and manage the patient\u2019s condition, several tests have been recommended. These include a urine routine examination to check for possible infections or abnormalities, a complete blood count to assess for infection or anemia, and C-reactive protein (CRP) levels to evaluate the inflammatory response. Random blood sugar and glycosylated hemoglobin tests are suggested to evaluate the patient\u2019s glucose metabolism and check for diabetes. A chest X-ray is advised to visualize the lung fields and identify any possible pneumonia or other lung pathology. Additionally, serum creatinine and blood urea nitrogen tests are recommended to assess renal function, while liver function tests will help evaluate the liver\u2019s health and rule out hepatic involvement. The treatment plan prescribed includes an injection of Ceftriaxone 1 gram daily for 5 days to address any bacterial infection, along with Clarithromycin 500 mg tablets twice daily for 5 days to provide additional antibacterial coverage. Additionally, the patient is advised to take mucolytics such as Bromhexine syrup, 10 ml three times daily, to help break down mucus in the respiratory tract. For managing fever, Paracetamol 1 gram is recommended every 6 hours or as needed. The patient is instructed to return for a follow-up appointment tomorrow to receive the injection and for further assessment. This follow-up will allow for monitoring of the patient's progress and adjustment of the treatment plan as necessary based on the clinical response and results of the investigations."
        }
      },
      {
        id: 4,
        name: "Session 4_GP-0103-HPRSC_0809",
        time: "Thu, Jul 11th, 6:30pm",
        transcription: {
          original: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, a pulse rate of 120 beats per minute, a blood pressure of 110/70 mmHg, and a respiratory rate of 24 breaths per minute. He appeared unwell and reported experiencing dizziness. Chest examination revealed bronchial breath sounds in the right lower infrascapular area with numerous repetitions. The cardiovascular assessment demonstrated regular heart sounds without murmurs. The gastrointestinal system was also normal, with the liver and spleen not palpable. Neurologically, all reflexes were normal. Although the patient was drowsy, he was conscious and well-oriented. To further investigate and manage the patient\u2019s condition, several tests have been recommended. These include a urine routine examination to check for possible infections or abnormalities, a complete blood count to assess for infection or anemia, and C-reactive protein (CRP) levels to evaluate the inflammatory response. Random blood sugar and glycosylated hemoglobin tests are suggested to evaluate the patient\u2019s glucose metabolism and check for diabetes. A chest X-ray is advised to visualize the lung fields and identify any possible pneumonia or other lung pathology. ",
          optimised: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, a pulse rate of 120 beats per minute, a blood pressure of 110/70 mmHg, and a respiratory rate of 24 breaths per minute. He appeared unwell and reported experiencing dizziness. Chest examination revealed bronchial breath sounds in the right lower infrascapular area with numerous repetitions. The cardiovascular assessment demonstrated regular heart sounds without murmurs. The gastrointestinal system was also normal, with the liver and spleen not palpable. Neurologically, all reflexes were normal. Although the patient was drowsy, he was conscious and well-oriented. To further investigate and manage the patient\u2019s condition, several tests have been recommended. These include a urine routine examination to check for possible infections or abnormalities, a complete blood count to assess for infection or anemia, and C-reactive protein (CRP) levels to evaluate the inflammatory response. Random blood sugar and glycosylated hemoglobin tests are suggested to evaluate the patient\u2019s glucose metabolism and check for diabetes. A chest X-ray is advised to visualize the lung fields and identify any possible pneumonia or other lung pathology. Additionally, serum creatinine and blood urea nitrogen tests are recommended to assess renal function, while liver function tests will help evaluate the liver\u2019s health and rule out hepatic involvement. The treatment plan prescribed includes an injection of Ceftriaxone 1 gram daily for 5 days to address any bacterial infection, along with Clarithromycin 500 mg tablets twice daily for 5 days to provide additional antibacterial coverage. Additionally, the patient is advised to take mucolytics such as Bromhexine syrup, 10 ml three times daily, to help break down mucus in the respiratory tract. For managing fever, Paracetamol 1 gram is recommended every 6 hours or as needed. The patient is instructed to return for a follow-up appointment tomorrow to receive the injection and for further assessment. This follow-up will allow for monitoring of the patient's progress and adjustment of the treatment plan as necessary based on the clinical response and results of the investigations."
        }
      }
    ];
    this.addNote = "";
    this.notesValue = "";
    this.selectedSession = this.sessionList[0];
    this.transcript = "optimised";
    this.isCitation = false;
    this.isSummaryData = true;
    this.vitalSigns = [
      { name: "Temperature", value: "39\xB0C" },
      { name: "Pulse", value: "120bmp" },
      { name: "BP", value: "110/70mmHg" },
      { name: "Respiratory", value: "24b/m" }
    ];
    this.appearanceData = [
      { id: 1, name: "Drowsy" },
      { id: 2, name: "Cold" },
      { id: 3, name: "Cough" },
      { id: 4, name: "Congestion" },
      { id: 5, name: "Conscious" }
    ];
    this.disabilityData = [
      { name: "Chest", value: "Bronchial breath sounds in right lower infrascapular area" },
      { name: "Cardiovascular", value: "Regular heart sounds, no murmurs" },
      { name: "Gastrointestinal", value: "Normal, liver and spleen not palpable" },
      { name: "Neurological", value: "Normal reflexes" }
    ];
    this.investigationData = [
      { id: 1, name: "Urine routine" },
      { id: 2, name: "CBC" },
      { id: 3, name: "HbA1c" },
      { id: 4, name: "Chest X-ray" },
      { id: 5, name: "BUN" }
    ];
    this.medicationData = [
      { id: 1, name: "Ceftriaxone 1g IV" },
      { id: 2, name: "Clarithromycin 500 mg" },
      { id: 3, name: "Bromhexine 10 ml" },
      { id: 4, name: "Paracetamol 1g" }
    ];
    this.citationData = [];
    this.actionMenuList = [
      { id: 1, name: "Regenerate summary" },
      { id: 2, name: "Change template" },
      { id: 3, name: "Add/remove sessions" },
      { id: 4, name: "Change language" },
      { id: 5, name: "Change all" }
    ];
    this.patientService = inject(PatientService);
    this.encryptionService = inject(EncryptionService);
    this.toasterService = inject(ToastrService);
    this.router = inject(Router);
    this.CPTCodes = [];
    this.ICDCodes = [];
    this.modalService = inject(MatDialog);
    this.commonService = inject(CommonService);
    this.$destroy = new Subject();
    this.tableColumn = ["Code", "Description"];
    this.currentTime = "";
    this.isPlaying = false;
    this.summaryValue = "";
    this.reportUrl = "";
    this.isGenerating = false;
  }
  ngOnInit() {
    this.CPTCodes = this.codeData?.cpt;
    this.ICDCodes = this.codeData?.icd;
    this.citationData = JSON.parse(this.summaryData?.citation);
    this.currentTime = (/* @__PURE__ */ new Date()).toISOString();
  }
  playCitation(type) {
    const audioPlayer = this.audioPlayer.nativeElement;
    if (type === "play") {
      if (audioPlayer) {
        audioPlayer.play();
      }
    }
    if (type === "pause") {
      if (audioPlayer) {
        audioPlayer.pause();
      }
    }
    this.isPlaying = !this.isPlaying;
  }
  getSelected(event) {
    this.selectedSession = event;
  }
  transcriptType(type) {
    this.transcript = type;
  }
  getOptions(type) {
    if (type === "Add note") {
      this.addNote = type;
    }
    if (type === "start new session") {
    }
  }
  addNotes() {
    if (this.notesValue) {
      const payload = { id: +this.encryptionService.getDecryptedData("last_transcription_id"), text: this.notesValue };
      this.patientService.addNotes(payload).subscribe({
        next: (response) => {
          if (response?.status === 200) {
            this.toasterService.success(response?.message);
            this.addNote = "";
          }
        },
        error: (err) => {
          this.toasterService.error(err?.error?.message);
          this.addNote = "";
        }
      });
    } else {
      this.toasterService.error("Please give some notes first!");
    }
  }
  getNotesvalue(event) {
    const inputElement = event.target;
    this.notesValue = inputElement.value;
  }
  showCitation() {
    this.isCitation = true;
  }
  ngOnChanges(changes) {
    if (changes) {
      this.CPTCodes = this.codeData?.cpt;
      this.ICDCodes = this.codeData?.icd;
      this.citationData = JSON.parse(this?.summaryData?.citation);
    }
  }
  addNewCodes(codeType) {
    const modalRef = this.modalService.open(AddCodesComponent, {
      maxWidth: "700px",
      data: {
        patientId: "this.patientId",
        codeType
      }
    });
  }
  sendCodeReviewType(patientId, event) {
    const review = event.target.value;
    if (review && patientId) {
      const payload = {
        id: patientId,
        data: review,
        type: "review"
      };
      this.patientService.reviewPatient(payload).pipe(takeUntil(this.$destroy)).subscribe({
        next: (response) => {
          if (response && response?.status === 200) {
          }
        }
      });
    }
  }
  ngOnDestroy() {
    this.$destroy.next();
    this.$destroy.complete();
  }
  sendCodeReview(patientId, event) {
    const selectedValue = event.value;
    if (selectedValue && patientId) {
      const payload = {
        id: patientId,
        data: selectedValue,
        type: ""
      };
      this.patientService.reviewPatient(payload).pipe(takeUntil(this.$destroy)).subscribe({
        next: (response) => {
          if (response && response?.status === 200) {
          }
        }
      });
    }
  }
  copyToClipboard() {
    const textarea = document.querySelector(".summary_data");
    if (textarea) {
      navigator.clipboard.writeText(textarea.value).then(() => {
        this.toasterService.success("Copied");
      });
    }
  }
  regenerateSummary() {
    const selected_session_list = this.encryptionService.getDecryptedData("selected_session_list");
    const selected_template_list = this.encryptionService.getDecryptedData("selected_template_list");
    const paylod = {
      prompt_id: selected_template_list[0].id,
      session_model_id: selected_session_list.map((el) => el?.id)[0],
      transcription_id: selected_session_list.map((el) => el?.transcrition_id)[0],
      optimized_transcript: this.encryptionService.getDecryptedData("last_optmized_transcript")
    };
    this.conversationService.createSummary(paylod).subscribe({
      next: (response) => {
        if (response) {
          if (response && response?.status === 200) {
            this.summaryData = response.data.summary;
          }
        }
      },
      complete: () => {
        const payload = {
          transcription_id: selected_session_list.map((el) => el?.transcrition_id)[0],
          summary: this.summaryData
        };
        this.CPTCodes = [];
        this.ICDCodes = [];
        this.conversationService.generateCodes(payload).subscribe({
          next: (res) => {
            if (res?.status === 200) {
              this.CPTCodes = JSON.parse(res?.data?.raw_response?.cpt);
              this.ICDCodes = JSON.parse(res?.data?.raw_response?.icd);
            }
          }
        });
      }
    });
  }
  static {
    this.\u0275fac = function DrSummaryComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DrSummaryComponent)(\u0275\u0275directiveInject(ConversationService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrSummaryComponent, selectors: [["app-dr-summary"]], viewQuery: function DrSummaryComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c03, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.audioPlayer = _t.first);
      }
    }, inputs: { codeData: "codeData", summaryValue: "summaryValue", summaryData: "summaryData", reportUrl: "reportUrl", isGenerating: "isGenerating" }, outputs: { gotosummary: "gotosummary" }, standalone: true, features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature], decls: 26, vars: 5, consts: [["actionMenu", "matMenu"], ["audioPlayer", ""], [1, "drSummaryWrapper"], [1, "header"], [1, "summary-header"], [1, "back-to-summary"], [1, "action-btn", 3, "click"], ["src", "assets/icons/dr-summary/arrow-left.svg", "alt", "arrow-left"], [1, "summary-tab"], [1, "summary-btn"], [1, "action"], [1, "action-btn"], ["src", "assets/icons/dr-summary/document-copy.svg", "alt", "document-copy", 3, "click"], ["download", "", 1, "action-btn", 3, "href"], ["src", "assets/icons/dr-summary/import.svg", "alt", "import"], ["xPosition", "before", "yPosition", "below"], ["mat-menu-item", ""], [1, "citation"], [1, "citation-header"], [1, "custom-scroll", "summary-data"], [1, "contentBlock"], [1, "summary", "p-4", "w-100"], [1, "summary-content", "custom-scroll"], [1, "citation-content", "custom-scroll"], ["src", "assets/icons/dr-summary/grid.svg", "alt", "grid"], [1, "back-to-citation"], ["src", "assets/icons/dr-summary/grid-active.svg", "alt", "grid-active"], [3, "expanded"], ["rows", "15", "disabled", "", 1, "body", "summary", "summary_data", "w-100", 2, "border", "none", "resize", "none", "padding", "16px", "border-radius", "8px", 3, "value"], [1, "body"], [1, "tableWrapper", "my-3", "p-3"], [1, "d-flex", "justify-content-center"], [1, "notes-and-options"], [1, "add-notes"], [1, "optionList"], [1, "optionlistItem", "mb-0"], ["routerLink", "/doctor/new-conversation", 1, "optioncta", "body-medium"], ["mat-table", "", "matSort", "", 1, "cptCodeTable", 3, "dataSource"], ["matColumnDef", "Code"], ["mat-header-cell", "", "mat-sort-header", "patient_name", "style", "color: #000; border-radius: 8px;", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "Description"], ["mat-header-cell", "", "mat-sort-header", "patient_id", "style", "color: #000; border-radius: 8px;", 4, "matHeaderCellDef"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 3, "id", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", "", "mat-sort-header", "patient_name", 2, "color", "#000", "border-radius", "8px"], ["mat-cell", ""], ["mat-header-cell", "", "mat-sort-header", "patient_id", 2, "color", "#000", "border-radius", "8px"], ["mat-header-row", ""], ["mat-row", "", 3, "id"], [3, "diameter"], ["mat-header-cell", "", "mat-sort-header", "patient_name", "style", "color: #000;border-radius: 8px;", 4, "matHeaderCellDef"], [1, "doctor"], ["src", "assets/image/profile/drprofile.jpg", "alt", ""], [1, "name"], [2, "display", "flex", "gap", "16px", "margin-bottom", "12px"], [1, "delete"], ["src", "assets/icons/dr-home/patient-session/trash.svg", "alt", "trash", "matTooltip", "Remove Notes", 3, "click"], ["name", "add-notes", "cols", "4", 3, "input"], [1, "time"], [1, "savebtn", 3, "click"], [1, "optioncta", "body-medium", 3, "click"], [1, "loader-summary"], [1, "loader"], ["src", "assets/icons/dr-summary/sound-wave.svg", "alt", "sound-wave"], [1, "session"], [1, "citation-tab", "d-flex", "align-items-center", "justify-content-between"], [1, "btn"], ["controls", "", "hidden", ""], [3, "src"], [1, "btn", 3, "click"], ["src", "assets/icons/dr-summary/video-circle.svg", "alt", "video-circle", "width", "30px", "height", "30px"], ["src", "assets/icons/dr-summary/pause-button.svg", "alt", "video-circle", "width", "24px", "height", "24px"]], template: function DrSummaryComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "div", 4)(3, "div", 5)(4, "button", 6);
        \u0275\u0275listener("click", function DrSummaryComponent_Template_button_click_4_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.gotosummary.emit(true));
        });
        \u0275\u0275element(5, "img", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "span");
        \u0275\u0275text(7, "Summary");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "div", 8)(9, "div", 9)(10, "div", 10)(11, "button", 11)(12, "img", 12);
        \u0275\u0275listener("click", function DrSummaryComponent_Template_img_click_12_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.copyToClipboard());
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "a", 13);
        \u0275\u0275element(14, "img", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "mat-menu", 15, 0);
        \u0275\u0275repeaterCreate(17, DrSummaryComponent_For_18_Template, 3, 1, "button", 16, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(19, DrSummaryComponent_Conditional_19_Template, 5, 0, "div", 17);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(20, DrSummaryComponent_Conditional_20_Template, 6, 0, "div", 18);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "div", 19)(22, "div", 20);
        \u0275\u0275template(23, DrSummaryComponent_Conditional_23_Template, 28, 6, "div", 21)(24, DrSummaryComponent_Conditional_24_Template, 2, 1, "div", 22)(25, DrSummaryComponent_Conditional_25_Template, 2, 1, "div", 23);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(13);
        \u0275\u0275property("href", ctx.reportUrl || null, \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.actionMenuList);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.isCitation ? 19 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isCitation ? 20 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.summaryValue ? 23 : 24);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.isCitation ? 25 : -1);
      }
    }, dependencies: [SharedModule, RouterLink, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatTooltip, MatSort, MatSortHeader, MatMenu, MatMenuItem, MatProgressSpinner, MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, DatePipe], styles: ["\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.savebtn[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%], \n.savebtn[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.action-btn[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  padding: 4px 6px;\n  background-color: #FAF9FB;\n  border: none;\n  transition: all ease 0.5s;\n}\n.action-btn[_ngcontent-%COMP%]:hover {\n  background-color: #f6ecff;\n}\n.drSummaryWrapper[_ngcontent-%COMP%] {\n  background-color: #fff;\n  position: relative;\n  border-radius: 12px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .summary-header[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 12px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid #E3DFE7;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .summary-header[_ngcontent-%COMP%]   .back-to-summary[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .summary-header[_ngcontent-%COMP%]   .back-to-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  color: #A5666C;\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  margin-left: 4px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .summary-header[_ngcontent-%COMP%]   .summary-tab[_ngcontent-%COMP%]   .summary-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .summary-header[_ngcontent-%COMP%]   .summary-tab[_ngcontent-%COMP%]   .summary-btn[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .summary-header[_ngcontent-%COMP%]   .summary-tab[_ngcontent-%COMP%]   .summary-btn[_ngcontent-%COMP%]   .citation[_ngcontent-%COMP%] {\n  border-left: 1px solid #E3DFE7;\n  padding-left: 4px;\n  margin-left: 4px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .summary-header[_ngcontent-%COMP%]   .summary-tab[_ngcontent-%COMP%]   .summary-btn[_ngcontent-%COMP%]   .citation[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  margin-right: 4px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .citation-header[_ngcontent-%COMP%] {\n  border-left: 1px solid #E3DFE7;\n  flex: 0 0 50%;\n  padding: 12px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid #E3DFE7;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .citation-header[_ngcontent-%COMP%]   .back-to-citation[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .citation-header[_ngcontent-%COMP%]   .back-to-citation[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #A5666C;\n  margin-left: 4px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .citation-header[_ngcontent-%COMP%]   .citation-tab[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 0px;\n  border-radius: 50%;\n  background-color: transparent;\n  border: none;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%] {\n  display: flex;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%] {\n  max-height: calc(100vh - 260px);\n  overflow-y: auto;\n  flex: 1;\n  padding: 24px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .loader-summary[_ngcontent-%COMP%] {\n  height: 55vh;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .loader-summary[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-direction: column;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .loader-summary[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #AFA3BC;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .subjective[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #554864;\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .objective[_ngcontent-%COMP%] {\n  margin-top: 12px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .vital-signs[_ngcontent-%COMP%]   .vital-signs-list[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .vital-signs[_ngcontent-%COMP%]   .vital-signs-list[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%] {\n  background-color: #FCFCFD;\n  border: 1px solid #EAE7EE;\n  width: 150px;\n  border-radius: 12px;\n  padding: 10px;\n  font-weight: 500;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .vital-signs[_ngcontent-%COMP%]   .vital-signs-list[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .vital-signs[_ngcontent-%COMP%]   .vital-signs-list[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .appearance[_ngcontent-%COMP%] {\n  margin-top: 12px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .appearance[_ngcontent-%COMP%]   .appearance-list[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .disability[_ngcontent-%COMP%] {\n  margin-top: 12px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .disability[_ngcontent-%COMP%]   .disability-list[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .disability[_ngcontent-%COMP%]   .disability-list[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  font-weight: 400;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .assessment[_ngcontent-%COMP%] {\n  margin-top: 12px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .assessment[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%] {\n  line-height: 38px;\n  font-size: 14px;\n  font-weight: 400;\n  color: #554864;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .plan[_ngcontent-%COMP%] {\n  margin-top: 12px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .plan[_ngcontent-%COMP%]   .plan-list[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .medication[_ngcontent-%COMP%] {\n  margin-top: 12px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-data[_ngcontent-%COMP%]   .medication[_ngcontent-%COMP%]   .medication-list[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .citation-content[_ngcontent-%COMP%] {\n  border-left: 1px solid #E3DFE7;\n  flex: 0 0 50%;\n  padding: 24px;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .citation-content[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: #A5666C;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .citation-content[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  margin: 0px;\n  padding: 0px;\n  list-style: none;\n  margin-bottom: 2.5rem;\n}\n.drSummaryWrapper[_ngcontent-%COMP%]   .contentBlock[_ngcontent-%COMP%]   .citation-content[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 20px;\n  text-align: left;\n  color: #554864;\n}\n.title-type-1[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #A5666C;\n}\n.title-type-2[_ngcontent-%COMP%], \n.title-type-3[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #554864;\n}\n.title-type-3[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.chip-type-1[_ngcontent-%COMP%], \n.chip-type-3[_ngcontent-%COMP%], \n.chip-type-2[_ngcontent-%COMP%] {\n  background-color: #FAE4E4;\n  border: 1px solid #F5C6C5;\n  padding: 8px 18px;\n  border-radius: 64px;\n  font-family: Poppins;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #2B2532;\n}\n.chip-type-2[_ngcontent-%COMP%] {\n  background-color: #F2FCE5;\n  border: 1px solid #BFF185;\n}\n.chip-type-3[_ngcontent-%COMP%] {\n  background-color: #E9F4FE;\n  border: 1px solid #A1D1F9;\n}\n.add-notes[_ngcontent-%COMP%] {\n  border: 1px solid #EAE7EE;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #FAF9FB;\n  margin: 16px 0px;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%] {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #A5666C;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .copy[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .edit[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.add-notes[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2B2532;\n  padding: 8px;\n  border: 1px solid #EAE7EE;\n  border-radius: 4px;\n  background-color: #FAF9FB;\n  outline: none;\n  min-height: 100px;\n}\n.add-notes[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 10px;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.optionList[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0px;\n  padding: 0px;\n}\n.optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%] {\n  margin: 9px 0;\n}\n.optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #4B26D2;\n  border: none;\n  background: transparent;\n}\n.summary-data[_ngcontent-%COMP%] {\n  max-height: calc(100vh - 260px);\n  overflow: auto;\n}\n.summary[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n  box-shadow: none;\n  border: 1px solid #E3DFE7;\n  border-radius: 12px;\n}\n.summary[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #E3DFE7;\n  border-bottom-right-radius: 0px;\n  border-bottom-left-radius: 0px;\n}\n.summary[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #554864;\n}\n  .mat-expansion-panel-body {\n  padding: 16px !important;\n}\n.savebtn[_ngcontent-%COMP%] {\n  border: none;\n  background-color: #4121B3;\n  color: #fff;\n  border-radius: 8px;\n  margin-top: 4px;\n  display: block;\n  margin-left: auto;\n}\n/*# sourceMappingURL=dr-summary.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrSummaryComponent, { className: "DrSummaryComponent", filePath: "src\\app\\doctor-conversation\\dr-summary\\dr-summary.component.ts", lineNumber: 22 });
})();

// src/app/doctor-conversation/dr-new-conversation/dr.new.conversation.component.ts
var _c04 = ["CreateSummaryToolbarModel"];
var _c12 = ["highlightboxWrapper"];
var _c2 = ["audioPlayer"];
var _c3 = (a0) => ({ "width": a0 });
function DrNewConversationComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "dr-patient-profile", 33);
    \u0275\u0275listener("showDetail", function DrNewConversationComponent_Conditional_3_Template_dr_patient_profile_showDetail_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.showDetail($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("patientData", ctx_r2.patientData)("doctorData", ctx_r2.doctorData)("consultationData", ctx_r2.consultationData);
  }
}
function DrNewConversationComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2771");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2770");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "dr-patient-session", 34);
    \u0275\u0275listener("isTranscriptGenerated", function DrNewConversationComponent_Conditional_9_Template_dr_patient_session_isTranscriptGenerated_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.checkAudioRecorded($event));
    });
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "button", 53);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_5_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.ShowTranscript());
    });
    \u0275\u0275elementStart(2, "p", 54);
    \u0275\u0275text(3, "Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "img", 55);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r2.is_summary_available);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 42)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const items_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", items_r7);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(items_r7 === "Summary" && ctx_r2.selectedPrompt ? items_r7 + (" (" + ctx_r2.selectedPrompt + ") ") : items_r7);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 56)(1, "img", 57);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_16_Template_img_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.Re_Generate_Summary());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "button", 58);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_16_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.copyToClipboard());
    });
    \u0275\u0275element(3, "img", 59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a", 60);
    \u0275\u0275element(5, "img", 61);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275property("href", ctx_r2.report_url || null, \u0275\u0275sanitizeUrl);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_19_For_2_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r9 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r9.primary_key);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_19_For_2_Conditional_0_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 64);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_19_For_2_Conditional_0_Conditional_1_For_2_Template_li_click_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(7);
      return \u0275\u0275resetView(ctx_r2.highlightfromSummary($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subItem_r11 = ctx.$implicit;
    \u0275\u0275property("innerHTML", subItem_r11, \u0275\u0275sanitizeHtml);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_19_For_2_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_19_For_2_Conditional_0_Conditional_1_For_2_Template, 1, 1, "li", 63, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r9 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(item_r9.value);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_19_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_19_For_2_Conditional_0_Conditional_0_Template, 2, 1, "p", 62)(1, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_19_For_2_Conditional_0_Conditional_1_Template, 3, 0, "ul");
  }
  if (rf & 2) {
    const item_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275conditional(item_r9.primary_key ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r9.value ? 1 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_19_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_19_For_2_Conditional_0_Template, 2, 2);
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    \u0275\u0275conditional(item_r9 ? 0 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275repeaterCreate(1, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_19_For_2_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.summaryDataValue);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 46);
    \u0275\u0275text(1, "Coming Soon");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 46);
    \u0275\u0275text(1, "Coming Soon");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48)(1, "div", 65)(2, "div", 66);
    \u0275\u0275element(3, "img", 67);
    \u0275\u0275elementStart(4, "div", 68)(5, "span");
    \u0275\u0275text(6, "Doctor\u2019s Note");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 69)(8, "div", 70)(9, "img", 71);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_23_Template_img_click_9_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.is_addNote = false);
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "textarea", 72);
    \u0275\u0275listener("input", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_23_Template_textarea_input_10_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.getNotesvalue($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 73);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 74);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_23_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.addNotes());
    });
    \u0275\u0275text(15, "Save");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(13, 1, ctx_r2.currentTime, "shortTime"));
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_24_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "div", 65)(2, "div", 66);
    \u0275\u0275element(3, "img", 67);
    \u0275\u0275elementStart(4, "div", 68)(5, "span");
    \u0275\u0275text(6, "Doctor\u2019s Note");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(7, "textarea", 75);
    \u0275\u0275elementStart(8, "p", 73);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(7);
    \u0275\u0275property("value", ctx_r2.notesValue);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 2, ctx_r2.currentTime, "shortTime"));
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_24_Conditional_0_Template, 11, 5, "div", 48);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(ctx_r2.notesValue ? 0 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 51)(1, "button", 52);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_27_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.scroll_top());
    });
    \u0275\u0275text(2, "Add note");
    \u0275\u0275elementEnd()();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "header")(2, "div", 37)(3, "h1");
    \u0275\u0275text(4, "Output");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_5_Template, 5, 1, "div", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 39)(7, "div", 40)(8, "mat-form-field")(9, "mat-select", 41);
    \u0275\u0275listener("valueChange", function DrNewConversationComponent_Conditional_10_Conditional_1_Template_mat_select_valueChange_9_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.getSelectedSummary($event));
    });
    \u0275\u0275repeaterCreate(10, DrNewConversationComponent_Conditional_10_Conditional_1_For_11_Template, 3, 2, "mat-option", 42, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "mat-hint");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 43);
    \u0275\u0275template(16, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_16_Template, 6, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 44)(18, "main");
    \u0275\u0275template(19, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_19_Template, 3, 0, "div", 45)(20, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_20_Template, 2, 0, "h2", 46)(21, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_21_Template, 2, 0, "h2", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 47);
    \u0275\u0275template(23, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_23_Template, 16, 4, "div", 48)(24, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_24_Template, 1, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "footer", 49)(26, "ul", 50);
    \u0275\u0275template(27, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_27_Template, 3, 0, "li", 51);
    \u0275\u0275elementStart(28, "li", 51)(29, "button", 52);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.Start_New_Session());
    });
    \u0275\u0275text(30, "Start New Session");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.transcriptToggaled ? 5 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r2.selectedSummary);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.summaryDataList);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 9, ctx_r2.selectedSession == null ? null : ctx_r2.selectedSession.created_at, "EE, MMM d, h:mm a"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.selectedSummary === "Summary" ? 16 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.selectedSummary === "Summary" ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.selectedSummary === "ICD Code" ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.selectedSummary === "CPT Code" ? 21 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.is_addNote ? 23 : 24);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(!ctx_r2.is_addNote ? 27 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 80);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 55);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 42)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const session_r15 = ctx.$implicit;
    \u0275\u0275property("value", session_r15);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(session_r15 == null ? null : session_r15.session_id);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_22_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 93);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_22_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.playCitation("play"));
    });
    \u0275\u0275element(1, "img", 94);
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_22_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 93);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_22_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.playCitation("pause"));
    });
    \u0275\u0275element(1, "img", 95);
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_22_Conditional_3_audio_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "audio", 92, 2);
    \u0275\u0275element(2, "source", 97);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r2.file_url, \u0275\u0275sanitizeUrl);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_22_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_22_Conditional_3_audio_0_Template, 3, 1, "audio", 96);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngIf", ctx_r2.file_url);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 84);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_22_Conditional_1_Template, 2, 0, "button", 91)(2, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_22_Conditional_2_Template, 2, 0, "button", 91)(3, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_22_Conditional_3_Template, 1, 1, "audio", 92);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.isPlaying ? 1 : 2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.file_url ? 3 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_23_audio_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "audio", 106);
    \u0275\u0275element(1, "source", 97);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r2.file_url, \u0275\u0275sanitizeUrl);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_23_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 104);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_23_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 105);
    \u0275\u0275text(1, " Optimised with AI ");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 85)(1, "div", 98);
    \u0275\u0275template(2, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_23_audio_2_Template, 2, 1, "audio", 99);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 100)(4, "button", 101);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_23_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.transcriptType("original"));
    });
    \u0275\u0275elementStart(5, "p", 102);
    \u0275\u0275text(6, "Original");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 103);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_23_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.transcriptType("optimised"));
    });
    \u0275\u0275template(8, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_23_Conditional_8_Template, 1, 0, "mat-spinner", 104)(9, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_23_Conditional_9_Template, 2, 0, "p", 105);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.file_url);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.transcriptOption === "original" ? "active" : "");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r2.transcriptOption === "optimised" ? "active" : "")("disabled", !ctx_r2.optimized_transcrip_value);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.optimized_transcrip_value ? 8 : 9);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_27_Conditional_2_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 109);
  }
  if (rf & 2) {
    const item_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("innerHTML", item_r19.start, \u0275\u0275sanitizeHtml);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_27_Conditional_2_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 109);
  }
  if (rf & 2) {
    const item_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("innerHTML", item_r19.text, \u0275\u0275sanitizeHtml);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_27_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 66);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_27_Conditional_2_For_2_Conditional_1_Template, 1, 1, "p", 109)(2, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_27_Conditional_2_For_2_Conditional_2_Template, 1, 1, "p", 109);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r19 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r19.start ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r19.text ? 2 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_27_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 108);
    \u0275\u0275repeaterCreate(1, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_27_Conditional_2_For_2_Template, 3, 2, "li", 66, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.optimized_transcrip_value);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 107);
    \u0275\u0275text(1, "Optimised Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_27_Conditional_2_Template, 3, 0, "ul", 108);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.optimized_transcrip_value ? 2 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 107);
    \u0275\u0275text(1, "Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 110);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.transcript_value);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 51)(1, "button", 90);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_31_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.handleOptimizeTranscript());
    });
    \u0275\u0275text(2, "Retry");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.retryCount > 1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_33_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 52);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_33_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.Re_Generate_Summary());
    });
    \u0275\u0275text(1, "Re-Generate Summary");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_33_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 52);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_33_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.Show_Summary());
    });
    \u0275\u0275text(1, "Show Summary");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_33_Conditional_0_Template, 2, 0, "button", 111)(1, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_33_Conditional_1_Template, 2, 0, "button", 111);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(ctx_r2.summaryToggaled ? 0 : 1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 90);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_34_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.Generate_Summary());
    });
    \u0275\u0275text(1, "Generate Summary");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", !ctx_r2.optimized_transcrip_value);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "header")(2, "div", 76)(3, "div", 6)(4, "div", 77)(5, "h1");
    \u0275\u0275text(6, "Transcript");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 78)(8, "button", 79);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.ShowTranscript());
    });
    \u0275\u0275template(9, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_9_Template, 1, 0, "img", 80)(10, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_10_Template, 1, 0, "img", 55);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(11, "div", 39)(12, "div", 81)(13, "mat-form-field")(14, "mat-select", 82);
    \u0275\u0275listener("valueChange", function DrNewConversationComponent_Conditional_10_Conditional_2_Template_mat_select_valueChange_14_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.getSelectedSession($event));
    });
    \u0275\u0275twoWayListener("ngModelChange", function DrNewConversationComponent_Conditional_10_Conditional_2_Template_mat_select_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedSession, $event) || (ctx_r2.selectedSession = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(15, DrNewConversationComponent_Conditional_10_Conditional_2_For_16_Template, 3, 2, "mat-option", 42, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "mat-hint");
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 83);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(22, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_22_Template, 4, 2, "div", 84)(23, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_23_Template, 10, 5, "div", 85);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "main", 86)(25, "div", 87)(26, "div", 88);
    \u0275\u0275template(27, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_27_Template, 3, 1)(28, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_28_Template, 4, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "footer", 49)(30, "ul", 50);
    \u0275\u0275template(31, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_31_Template, 3, 1, "li", 51);
    \u0275\u0275elementStart(32, "li", 51);
    \u0275\u0275template(33, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_33_Template, 2, 1)(34, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_34_Template, 2, 1, "button", 89);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "li", 51)(36, "button", 90);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.Start_New_Session());
    });
    \u0275\u0275text(37, "Start New Session");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", !ctx_r2.is_summary_available);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.summaryToggaled ? 9 : 10);
    \u0275\u0275advance(5);
    \u0275\u0275property("compareWith", ctx_r2.compareObjects);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.selectedSession);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.sessionList);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(19, 11, ctx_r2.selectedSession == null ? null : ctx_r2.selectedSession.created_at, "EE, MMM d, h:mm a"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.sessionList.length);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.summaryToggaled ? 22 : 23);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.transcriptOption === "optimised" ? 27 : 28);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.optimizeTranscriptFailed ? 31 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.is_summary_available ? 33 : 34);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r2.optimized_transcrip_value);
  }
}
function DrNewConversationComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_10_Conditional_1_Template, 31, 12, "div", 35)(2, DrNewConversationComponent_Conditional_10_Conditional_2_Template, 38, 14, "div", 36);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.summaryToggaled ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.transcriptToggaled ? 2 : -1);
  }
}
function DrNewConversationComponent_ng_template_11_For_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 132)(1, "span", 133);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "img", 134);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_For_17_Conditional_0_Template_img_click_3_listener() {
      \u0275\u0275restoreView(_r25);
      const item_r26 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.remove(item_r26, "templete"));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r26 == null ? null : item_r26.key);
  }
}
function DrNewConversationComponent_ng_template_11_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_ng_template_11_For_17_Conditional_0_Template, 4, 1, "div", 132);
  }
  if (rf & 2) {
    const item_r26 = ctx.$implicit;
    \u0275\u0275conditional((item_r26 == null ? null : item_r26.selected) ? 0 : -1);
  }
}
function DrNewConversationComponent_ng_template_11_For_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 135);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_For_21_Template_button_click_0_listener() {
      const template_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.getSelectedTemp(template_r28));
    });
    \u0275\u0275elementStart(1, "span", 133);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const template_r28 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(template_r28.key);
  }
}
function DrNewConversationComponent_ng_template_11_For_29_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 132)(1, "span", 133);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "img", 134);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_For_29_Conditional_0_Template_img_click_3_listener() {
      \u0275\u0275restoreView(_r29);
      const item_r30 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.remove(item_r30, "session"));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r30 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r30 == null ? null : item_r30.session_id);
  }
}
function DrNewConversationComponent_ng_template_11_For_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_ng_template_11_For_29_Conditional_0_Template, 4, 1, "div", 132);
  }
  if (rf & 2) {
    const item_r30 = ctx.$implicit;
    \u0275\u0275conditional((item_r30 == null ? null : item_r30.selected) ? 0 : -1);
  }
}
function DrNewConversationComponent_ng_template_11_For_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 135);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_For_38_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r31);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "mat-checkbox", 136);
    \u0275\u0275listener("change", function DrNewConversationComponent_ng_template_11_For_38_Template_mat_checkbox_change_1_listener($event) {
      const \u0275$index_407_r32 = \u0275\u0275restoreView(_r31).$index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.getSelectedSess($event, \u0275$index_407_r32));
    });
    \u0275\u0275elementStart(2, "p", 137);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const session_r33 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("checked", session_r33 == null ? null : session_r33.selected);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(session_r33.session_id);
  }
}
function DrNewConversationComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 112)(1, "div", 65)(2, "div", 68);
    \u0275\u0275text(3, "Create summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 113);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancelSummary());
    });
    \u0275\u0275element(5, "img", 114);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 115)(7, "p");
    \u0275\u0275text(8, "Sure! It seems like there isn't a summary created yet. Could you please fill out the form to create one? ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 116)(10, "div", 117)(11, "div", 68);
    \u0275\u0275text(12, "Select template");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 118);
    \u0275\u0275text(14, " + add ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 119);
    \u0275\u0275repeaterCreate(16, DrNewConversationComponent_ng_template_11_For_17_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "mat-menu", 120, 3);
    \u0275\u0275repeaterCreate(20, DrNewConversationComponent_ng_template_11_For_21_Template, 3, 1, "button", 121, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 122)(23, "div", 68);
    \u0275\u0275text(24, "Select session");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "button", 118);
    \u0275\u0275text(26, " + add ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 123);
    \u0275\u0275repeaterCreate(28, DrNewConversationComponent_ng_template_11_For_29_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "mat-menu", 124, 4)(32, "div", 125);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_Template_div_click_32_listener($event) {
      \u0275\u0275restoreView(_r24);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(33, "span");
    \u0275\u0275text(34, "Select All");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "mat-checkbox", 126);
    \u0275\u0275listener("change", function DrNewConversationComponent_ng_template_11_Template_mat_checkbox_change_35_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleAll($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 127);
    \u0275\u0275repeaterCreate(37, DrNewConversationComponent_ng_template_11_For_38_Template, 4, 2, "button", 121, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(39, "div", 128)(40, "button", 129);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_Template_button_click_40_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clearAll());
    });
    \u0275\u0275text(41, "Clear All");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "button", 130);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.Create());
    });
    \u0275\u0275element(43, "img", 131);
    \u0275\u0275text(44, "Go");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const templateMenu_r34 = \u0275\u0275reference(19);
    const sessionMenu_r35 = \u0275\u0275reference(31);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(13);
    \u0275\u0275property("matMenuTriggerFor", templateMenu_r34);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.templateList);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r2.templateList);
    \u0275\u0275advance(5);
    \u0275\u0275property("matMenuTriggerFor", sessionMenu_r35);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.sessionList);
    \u0275\u0275advance(7);
    \u0275\u0275property("disableRipple", true)("indeterminate", ctx_r2.isIndeterminate())("checked", ctx_r2.isAllChecked());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.sessionList);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", !ctx_r2.disabled_create());
  }
}
var DrNewConversationComponent = class _DrNewConversationComponent {
  constructor(modalService, patientService, conversationService, toasterService, encryptionService, ngZone, route) {
    this.modalService = modalService;
    this.patientService = patientService;
    this.conversationService = conversationService;
    this.toasterService = toasterService;
    this.encryptionService = encryptionService;
    this.ngZone = ngZone;
    this.route = route;
    this.sessionList = [];
    this.templateList = [];
    this.selectedSessionList = [];
    this.selectedTemplateList = [];
    this.errors = [];
    this.summaryDataList = ["Summary", "ICD Code", "CPT Code"];
    this.grammarWords = [
      "a",
      "an",
      "the",
      "and",
      "but",
      "or",
      "so",
      "yet",
      "for",
      "nor",
      "with",
      "on",
      "in",
      "at",
      "to",
      "from",
      "by",
      "as",
      "of",
      "if",
      "is",
      "are",
      "was",
      "were",
      "be",
      "being",
      "been",
      "do",
      "does",
      "did",
      "have",
      "has",
      "had",
      "i",
      "you",
      "he",
      "she",
      "it",
      "we",
      "they",
      "my",
      "your",
      "his",
      "her",
      "its",
      "our",
      "their",
      "this",
      "that",
      "these",
      "those",
      "there",
      "here",
      "who",
      "whom",
      "which",
      "what",
      "where",
      "when",
      "why",
      "how",
      "not",
      "can",
      "could",
      "should",
      "would",
      "will",
      "shall",
      "may",
      "might",
      "must",
      "about",
      "because",
      "during",
      "while",
      "before",
      "after",
      "over",
      "under",
      "into",
      "upon",
      "out",
      "through",
      "across",
      "up",
      "down",
      "off",
      "against",
      "around",
      "among",
      "between",
      "like",
      "since",
      "than"
    ];
    this.CPTCodes = [];
    this.ICDCodes = [];
    this.tableColumn = ["Code", "Description"];
    this.isTranscriptGenerated = false;
    this.summaryToggaled = false;
    this.transcriptToggaled = false;
    this.is_summary_available = false;
    this.is_addNote = false;
    this.isPlaying = false;
    this.currentErrorIndex = 0;
    this.transcriptOption = "original";
    this.selectedSummary = "Summary";
    this.transcript_value = "";
    this.transcriptValue = "";
    this.summaryDataValue = [];
    this.notesValue = "";
    this.notesInputValue = "";
    this.currentTime = (/* @__PURE__ */ new Date()).toISOString();
    this.report_url = "";
    this.file_url = "";
    this.patientData = {};
    this.doctorData = {};
    this.consultationData = [];
    this.selectedPrompt = "";
    this.pagination = { search_key: "", search_column: "", page: 1, per_page: 10 };
    this.$destroy = new Subject();
    this.domSanitizer = inject(DomSanitizer);
    this.changeDetectionRef = inject(ChangeDetectorRef);
    this.collapse_btn = false;
    this.destroy$ = new Subject();
    this.optimizeTranscriptFailed = false;
    this.retryCount = 1;
    this.citaitonHighlightArray = [];
  }
  ngOnInit() {
    this.callOnInit();
  }
  showDetail(event) {
    console.log(event, "data from consultation card");
    this.doctorData.name = event?.created_by?.full_name;
    this.doctorData.spaciality = event?.created_by?.specialities.map((specialization) => ({ name: specialization?.name }));
    if (event?.sessions?.length) {
      this.sessionList = event?.sessions;
      this.selectedSession = this.sessionList[0];
      this.appendData(event?.sessions[0]);
      console.log(this.selectedSession, "this.selectedSession");
      if (this.selectedSession?.optimized_transcript) {
        this.optimizeTranscriptFailed = false;
      } else {
        this.optimizeTranscriptFailed = true;
      }
    } else {
      this.is_summary_available = false;
      this.isTranscriptGenerated = false;
    }
  }
  appendData(data) {
    if (data) {
      this.update_summary(data?.summary);
      this.update_codes(data?.codes);
      this.update_note(data?.note);
      this.update_transcript(data?.transcript);
      this.update_optimized_transcript(data?.optimized_transcript);
      this.update_report_url(data?.report_url);
      this.update_file_url(data?.file_url);
    }
  }
  update_summary(summary) {
    if (summary) {
      const parsedSummary = JSON.parse(summary);
      try {
        if (parsedSummary) {
          const summayNewFormat = [parsedSummary["subjective"] || parsedSummary["chief_complaint"], parsedSummary["objective"] || parsedSummary["history_of_present_illness"] || parsedSummary["current_visit_interview_summary"], parsedSummary["assessment"] || null, parsedSummary["plan"] || null, parsedSummary["plan"]?.sections?.medications || null, parsedSummary["plan"]?.sections?.monitoring_and_follow_up || null, parsedSummary["plan"]?.sections?.additional_recommendations || null, parsedSummary["mental_status_examination"] || null, parsedSummary["iCD_10_diagnosis"] || null, parsedSummary["plan_of_care"] || null];
          console.log(summayNewFormat, "this.summaryDataList");
          this.summaryDataValue = summayNewFormat;
          this.is_summary_available = true;
          this.summaryToggaled = true;
          this.collapse_btn = true;
          this.transcriptToggaled = true;
          this.changeDetectionRef.detectChanges();
          this.processHighlightCitations();
          this.removeHighlightAfterSummary();
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      this.is_summary_available = false;
      this.summaryToggaled = false;
      this.transcriptToggaled = false;
    }
  }
  update_codes(codes) {
    if (codes) {
      const icd = JSON.parse(codes)?.icd;
      const cpt = JSON.parse(codes)?.cpt;
      if (icd) {
        this.ICDCodes = icd;
      } else {
        this.ICDCodes = [];
      }
      if (cpt) {
        this.CPTCodes = cpt;
      } else {
        this.CPTCodes = [];
      }
    }
  }
  update_note(note) {
    if (note) {
      this.notesValue = note;
      this.conversationService.isTranslate.update((prevValue) => prevValue = false);
    } else {
      this.notesValue = "";
    }
  }
  update_transcript(transcript) {
    if (transcript) {
      this.transcript_value = transcript;
      this.isTranscriptGenerated = true;
      this.transcriptToggaled = false;
      this.collapse_btn = true;
    } else {
      this.transcript_value = "";
      this.transcriptToggaled = false;
      this.collapse_btn = false;
      this.isTranscriptGenerated = false;
    }
  }
  update_optimized_transcript(optimized_transcript_input) {
    console.log(optimized_transcript_input, "optimized_transcript_input");
    if (optimized_transcript_input) {
      this.optimizeTranscriptBackup = optimized_transcript_input;
      const optimized_transcript = JSON.parse(optimized_transcript_input);
      this.conversationType = Array.isArray(optimized_transcript?.OptimizedTranscription) ? 2 : 1;
      if (this.conversationType === 1 || this.conversationType === 2) {
        this.transcriptOption = "optimised";
        this.highlightTranscriptArrayErrors(this.transcriptValue, optimized_transcript).then((modifiedTranscript) => {
          this.optimized_transcrip_value = modifiedTranscript.map((item) => {
            return {
              start: item.start,
              text: this.domSanitizer.bypassSecurityTrustHtml(item.text)
            };
          });
        }).then(() => {
          this.transcriptOption = "optimised";
          this.changeDetectionRef.detectChanges();
          this.addErrorEventListeners();
        });
      }
    } else {
      this.optimized_transcrip_value = "";
    }
  }
  update_report_url(report_url) {
    if (report_url) {
      this.report_url = report_url;
    } else {
      this.report_url = "";
    }
  }
  update_file_url(file_url) {
    this.file_url = "";
    if (file_url) {
      this.file_url = file_url;
    } else {
      this.file_url = "";
    }
  }
  checkAudioRecorded(isAudioRecorded) {
    if (isAudioRecorded && isAudioRecorded instanceof File) {
      this.transcriptOption = "original";
      if (this.summaryToggaled) {
        this.summaryToggaled = false;
        this.summaryDataValue = [];
      }
      this.is_addNote = false;
      this.notesValue = "";
      console.log(this.encryptionService.getDecryptedData("session_type"));
      const formData = new FormData();
      formData.append("session_type", this.encryptionService.getDecryptedData("session_type") === conversationOptions.Start_New_Conversation ? "1" : "2");
      formData.append("session_model_id", this.encryptionService.getDecryptedData("last_session_modal_id"));
      formData.append("audio_file", isAudioRecorded);
      formData.append("type_id", "1");
      formData.append("language", this.conversationService.selectedLangugae());
      formData.append("is_starting_new_transcription_session", this.conversationService.startNewSession$());
      if (this.encryptionService.getDecryptedData("last_consultation_id")) {
        formData.append("last_consultation_id", this.encryptionService.getDecryptedData("last_consultation_id"));
      }
      formData.append("conversation_type", this.conversationService.selectConversation$().toString());
      this.conversationService.generateTranscript(formData).pipe(takeUntil(this.destroy$)).subscribe({
        next: (response) => {
          if (response.status === 200) {
            this.update_transcript(response?.data?.transcript);
            this.update_file_url(response?.data?.file_url);
            this.transcripttion_id = response?.data?.id;
            this.sessionList = response?.data?.sessions;
            if (this.sessionList.length) {
              this.selectedSession = this.sessionList[this.sessionList.length - 1];
            }
            this.is_summary_available = false;
            this.ngZone.run(() => {
              this.isTranscriptGenerated = true;
              this.conversationService.isTranslate.set(false);
            });
            const last_consultation_id = this.encryptionService.encrypt(response?.data?.last_consultation_id);
            localStorage.setItem("last_consultation_id", last_consultation_id);
          }
        },
        error: (error) => {
          if (error) {
            console.log(error);
            this.toasterService.error(error?.error?.message);
          }
        },
        complete: () => {
          this.optimized_transcrip_value = "";
          this.handleOptimizeTranscript();
        }
      });
    }
  }
  handleOptimizeTranscript() {
    if (+this.selectedSession?.id && this.transcripttion_id) {
      this.retryCount++;
      this.conversationService.optimiseTranscript({
        session_model_id: +this.selectedSession?.id,
        transcription_id: this.transcripttion_id
      }).subscribe({
        next: (response) => {
          if (response && response?.status === 200) {
            if (response?.data?.optimized_transcript) {
              this.optimizeTranscriptBackup = response?.data?.optimized_transcript;
              this.update_optimized_transcript(response?.data?.optimized_transcript);
              this.optimizeTranscriptFailed = false;
            } else {
              this.optimizeTranscriptFailed = true;
            }
          }
        },
        error: (error) => {
          this.optimized_transcrip_value = "";
          this.optimizeTranscriptFailed = true;
          this.transcriptOption = "optimised";
          this.changeDetectionRef.detectChanges();
          this.toasterService.error(error?.error?.message);
        },
        complete: () => {
          this.transcriptOption = "optimised";
          this.retryCount = 1;
          this.changeDetectionRef.detectChanges();
        }
      });
    } else {
      this.toasterService.error("Session model id and transcription id is required to optimize transcript");
    }
  }
  //============================= add or create summary model start ========================================
  cancelSummary() {
    this.closeModel(false);
    this.templateList = this.templateList?.map((data) => {
      return __spreadProps(__spreadValues({}, data), { selected: false });
    });
    this.sessionList = this.sessionList?.map((data) => {
      return __spreadProps(__spreadValues({}, data), { selected: false });
    });
  }
  isIndeterminate() {
    this.seletedData();
    if (this.sessionList.every((session) => session.selected)) {
      return false;
    } else {
      return this.sessionList.some((session) => session.selected);
    }
  }
  isAllChecked() {
    this.seletedData();
    return this.sessionList.every((session) => session.selected);
  }
  toggleAll(event) {
    this.sessionList.map((el) => {
      el.selected = event?.checked;
    });
    this.seletedData();
  }
  getSelectedTemp(item) {
    const index = this.templateList.indexOf(item);
    this.templateList.forEach((el, i) => {
      if (index === i) {
        el.selected = true;
      } else {
        el.selected = false;
      }
    });
    this.seletedData();
  }
  getSelectedSess(event, index) {
    this.sessionList[index].selected = event?.checked;
    this.seletedData();
  }
  remove(item, type) {
    if (type === "session") {
      const index = this.sessionList.indexOf(item);
      this.sessionList[index].selected = false;
    }
    if (type === "templete") {
      this.templateList.map((el) => {
        el.selected = false;
      });
    }
    this.seletedData();
  }
  disabled_create() {
    const selectedTemplateId = this.selectedTemplateList.length;
    const lastSessionId = this.selectedSessionList.length;
    return !!selectedTemplateId && !!lastSessionId;
  }
  Create() {
    if (this.selectedSessionList.length >= 5) {
      this.toasterService.error("Please select fewer sessions to generate the summary.");
      return;
    }
    const payload = {
      prompt_id: this.templateList.filter((data) => data?.selected)[0]?.id,
      session_model_id: this.sessionList[this.sessionList.length - 1].id,
      transcription_id: this.transcripttion_id || this.selectedSession?.transcription_id,
      selected_sessions: this.selectedSessionList.map((el) => el?.id).join()
    };
    this.conversationService.createSummary(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: (res) => {
        if (res) {
          if (res && res?.status === 200) {
            this.currentSummary = res?.data?.summary;
            this.selectedPrompt = res?.data?.prompt;
            this.update_summary(res?.data?.summary);
            this.toggaleSummary();
            this.transcriptOption = "optimised";
            this.update_report_url(res?.data?.report_url);
            this.update_file_url(res?.data?.file_url);
            this.dialogRef.close(true);
          }
        }
      },
      error: (error) => {
        if (error) {
          console.log(error);
          this.toasterService.error(error?.error?.message);
        }
      },
      complete: () => {
        this.hideSuggestionBox();
        this.summaryToggaled = true;
        this.removeHighlightAfterSummary();
      }
    });
  }
  /* ********************** Process Citation for highlighting matching content ************************** ******* */
  processHighlightCitations() {
    setTimeout(() => {
      console.log(this.summaryDataValue, JSON.parse(this.optimizeTranscriptBackup), "process summary");
      this.conversationService.processHighlightCitation(JSON.parse(this.optimizeTranscriptBackup), this.summaryDataValue).pipe(takeUntil(this.destroy$)).subscribe({
        next: (response) => {
          if (response) {
            console.log(response, "response");
            this.citaitonHighlightArray = response;
          }
        },
        error: (error) => {
          console.log(error);
        },
        complete: () => {
        }
      });
    }, 0);
  }
  removeHighlightAfterSummary() {
    if (this.summaryDataValue) {
      setTimeout(() => {
        this.optimized_transcrip_value.forEach((citaitonText) => {
          if (citaitonText) {
            const innerText = citaitonText?.text?.changingThisBreaksApplicationSecurity.trim().replace(/<span[^>]*>(.*?)<\/span>/g, "$1");
            citaitonText.text = this.domSanitizer.bypassSecurityTrustHtml(innerText);
          }
        });
      }, 0);
    }
  }
  fetchTemplate() {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { type: 1 });
    this.patientService.getPromptData(payload).pipe(takeUntil(this.$destroy)).subscribe({
      next: (res) => {
        if (res) {
          this.templateList = res?.data?.map((data) => {
            return __spreadProps(__spreadValues({}, data), { selected: false });
          });
        }
      }
    });
  }
  seletedData() {
    if (this.sessionList?.length) {
      this.selectedSessionList = this.sessionList.filter((el) => el.selected);
    }
    if (this.templateList?.length) {
      this.selectedTemplateList = this.templateList.filter((el) => el.selected);
    }
  }
  //============================= add or create summary model end ========================================
  callOnInit() {
    this.fetchTemplate();
    this.route.paramMap.subscribe((params) => {
      const patient_id = params.get("id");
      const encryptedPatientId = this.encryptionService.encrypt(patient_id);
      localStorage.setItem("patientId", encryptedPatientId);
      const payload = {
        patient_id,
        session_type: this.encryptionService.getDecryptedData("session_type") === conversationOptions.Start_New_Conversation ? 1 : 2
      };
      this.conversationService.fetchConversation(payload).pipe(takeUntil(this.destroy$)).subscribe({
        next: (response) => {
          this.setPatientData(response?.data);
          this.setDoctorData(response?.data);
          this.handleLocalStorage(response?.data);
        },
        error: (error) => {
          console.error(error);
        },
        complete: () => {
          this.handleComplete();
        }
      });
    });
  }
  setPatientData(data) {
    this.consultationData = data?.consultations;
    this.currentConsultation = data?.myConsultation;
    this.patientData.name = data?.name;
    this.patientData.avtar = data?.avtar;
    this.patientData.city = data?.city;
    this.patientData.country = data?.country;
    this.patientData.blood = data?.blood;
    this.patientData.height = data?.height;
    this.patientData.weight = data?.weight;
    this.patientData.age = data?.age;
    this.patientData.gender = data?.gender;
    this.patientData.state = data?.location;
    this.patientData.patient_id = data?.patient_id;
  }
  setDoctorData(data) {
    console.log(data, "doctor data ");
    this.doctorData.name = data?.myConsultation?.created_by?.full_name;
    this.doctorData.avtar = data?.avtar;
    this.doctorData.patient_type = data?.patient_type;
    this.doctorData.spaciality = data?.myConsultation?.created_by?.specialization.map((specialization) => ({ name: specialization }));
    this.doctorData.symptoms = data?.symptoms?.split(",").map((symptom) => ({ name: symptom }));
  }
  handleLocalStorage(data) {
    const encryptedSessioModalId = this.encryptionService.encrypt(data?.last_session_id);
    localStorage.setItem("last_session_modal_id", encryptedSessioModalId);
    const consultation_id = this.encryptionService.getDecryptedData("last_consultation_id");
    if (!consultation_id) {
      const last_consultation_id = this.encryptionService.encrypt(this.currentConsultation?.id);
      localStorage.setItem("last_consultation_id", last_consultation_id);
    }
    const patient_model_id = this.encryptionService.encrypt(data?.id);
    localStorage.setItem("patient_model_id", patient_model_id);
  }
  handleComplete() {
    if (this.conversationService.startNewSession$() !== "1") {
      let id = this.encryptionService.getDecryptedData("last_consultation_id");
      this.conversationService.getAllConsultationDetail(id).pipe(takeUntil(this.destroy$)).subscribe({
        next: (response) => {
          if (response && response.status === 200) {
            const sessionData = response?.data?.sessions;
            if (sessionData.length) {
              this.appendData(sessionData[0]);
              this.sessionList = sessionData;
              this.selectedSession = sessionData[0];
              console.log(sessionData, "On Init Session Data");
              this.doctorData.name = response?.data?.created_by?.full_name;
              this.doctorData.spaciality = response?.data?.created_by?.specialities.map((specialization) => ({ name: specialization?.name }));
              this.selectedPrompt = sessionData[0]?.prompt;
              this.transcripttion_id = sessionData[0]?.transcription_id;
              this.selectedSession.id = sessionData[0]?.id;
              if (!this.selectedSession?.optimized_transcript) {
                this.optimizeTranscriptFailed = true;
              }
            }
          }
        }
      });
    }
  }
  closeModel(value) {
    this.dialogRef.close(value);
  }
  clearAll() {
    this.templateList = this.templateList?.map((data) => {
      return __spreadProps(__spreadValues({}, data), { selected: false });
    });
    this.sessionList = this.sessionList?.map((data) => {
      return __spreadProps(__spreadValues({}, data), { selected: false });
    });
    this.selectedSessionList = [];
    this.selectedTemplateList = [];
  }
  //================================================================================================
  copyToClipboard() {
    const textarea = document.querySelector("main div");
    if (textarea) {
      navigator.clipboard.writeText(textarea.textContent).then(() => {
        this.toasterService.success("Copied");
      });
    }
  }
  getSelectedSummary(event) {
    this.selectedSummary = event;
  }
  compareObjects(o1, o2) {
    return o1.id === o2.id;
  }
  getSelectedSession(data) {
    if (data) {
      console.log(data, "aaaa");
      this.selectedSession = data;
      this.conversationService.getSessionData({ session_id: data?.session_id, session_model_id: data?.id }).pipe(takeUntil(this.destroy$)).subscribe({
        next: (response) => {
          if (response?.status === 200 && response?.data.length) {
            const data2 = response?.data[0];
            this.transcripttion_id = response?.data[0].transcription_id;
            this.selectedPrompt = response?.data[0]?.prompt;
            this.appendData(data2);
          }
        }
      });
    }
  }
  transcriptType(item) {
    this.transcriptOption = item;
    if (item === "original") {
      const highlightBox = document.querySelector(".highlightboxWrapper");
      console.log(highlightBox);
      if (highlightBox && highlightBox?.classList.contains("show"))
        highlightBox.classList.remove("show");
    } else {
      this.update_optimized_transcript(this.optimizeTranscriptBackup);
    }
  }
  playCitation(type) {
    const audioPlayer = this.audioPlayer.nativeElement;
    if (type === "play" && audioPlayer.paused) {
      audioPlayer.play().catch((error) => {
        console.error("Audio playback failed:", error);
      });
    } else if (type === "pause" && !audioPlayer.paused) {
      audioPlayer.pause();
    }
    this.isPlaying = !this.isPlaying;
  }
  toggaleSummary() {
    this.summaryToggaled = !this.summaryToggaled;
    if (this.summaryToggaled) {
      this.transcriptOption = "optimised";
    } else {
      this.transcriptOption = "original";
    }
  }
  Re_Generate_Summary() {
    this.Generate_Summary();
  }
  Show_Summary() {
    this.toggaleSummary();
  }
  Generate_Summary() {
    this.dialogRef = this.modalService.open(this.CreateSummaryToolbarModel, {
      width: "550px",
      disableClose: true
    });
  }
  Start_New_Session() {
    this.isTranscriptGenerated = false;
    this.conversationService.startNewSession$.update((prevValue) => prevValue = "1");
    const encryptSession = this.encryptionService.encrypt(conversationOptions.Follow_Up_Conversation);
    localStorage.setItem("session_type", encryptSession);
    this.conversationService.isTranslate.update((prevValue) => prevValue = true);
  }
  getNotesvalue(event) {
    const inputElement = event.target;
    this.notesInputValue = inputElement.value;
  }
  addNotes() {
    if (this.notesInputValue) {
      const payload = { id: this.transcripttion_id || this.selectedSession?.transcription_id, text: this.notesInputValue };
      this.patientService.addNotes(payload).pipe(takeUntil(this.destroy$)).subscribe({
        next: (response) => {
          if (response?.status === 200) {
            this.update_note(response?.data);
            this.toasterService.success(response?.message);
            this.is_addNote = false;
          }
        },
        error: (err) => {
          this.toasterService.error(err?.error?.message);
          this.is_addNote = false;
        }
      });
    } else {
      this.toasterService.error("Please give some notes first!");
    }
  }
  scroll_top() {
    this.is_addNote = true;
    const scroll_top_for_note = document.getElementById("scroll_top_for_note");
    if (scroll_top_for_note) {
      scroll_top_for_note.scrollTo({
        top: scroll_top_for_note.scrollHeight,
        behavior: "smooth"
      });
    }
  }
  // highlight transcript response start
  highlightTranscriptArrayErrors(transcript, optimizedTranscript) {
    return new Promise((resolve) => {
      if (!optimizedTranscript) {
        resolve(transcript);
        return;
      }
      const jsonTextIndex = optimizedTranscript?.OptimizedTranscription;
      if (!jsonTextIndex) {
        resolve(transcript);
        return;
      }
      let errorData;
      try {
        errorData = optimizedTranscript["JSONText"];
      } catch (e) {
        resolve(jsonTextIndex);
        return;
      }
      for (const key in errorData) {
        if (key.toLowerCase() !== "prescription") {
          this.errors.push(...errorData[key].map((err) => __spreadProps(__spreadValues({}, err), { key })));
        }
      }
      console.log(this.errors, "this.errors");
      const highlightedTranscript = this.errors.reduce((acc, error, index) => {
        const errorRegex = new RegExp(`\\b(${error.error.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})\\b`, "g");
        const correctionRegex = new RegExp(`\\b(${error.correction.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})\\b`, "g");
        return acc.map((sentence) => {
          if (sentence.text) {
            sentence.text = sentence.text.replace(errorRegex, (match) => {
              return `<span class="error-highlight error" data-id="${index}" data-key="${error.key}">${match}</span>`;
            }).replace(correctionRegex, (match) => {
              return `<span class="error-highlight correction" data-id="${index}" data-key="${error.key}">${match}</span>`;
            });
          }
          return sentence;
        });
      }, [...jsonTextIndex]);
      resolve(highlightedTranscript);
    });
  }
  addErrorEventListeners() {
    this.transcriptOption = "optimised";
    this.changeDetectionRef.detectChanges();
    setTimeout(() => {
      const errorElements = document.querySelectorAll(".error-highlight");
      this.totalError = errorElements.length;
      errorElements.forEach((element, index) => {
        const target = element;
        target.addEventListener("click", (event) => {
          const errorIndex = event.target.getAttribute("data-id");
          if (errorIndex !== null) {
            this.showSuggestionBox(event, +errorIndex, index);
          }
        });
      });
    }, 1e3);
  }
  handleHighlightBoxMouseOut(event) {
    const errorElements = document.querySelectorAll(".error-highlight");
    if (!Array.from(errorElements).some((el) => el.contains(event.relatedTarget))) {
      this.hideSuggestionBox();
    }
  }
  handleHighlightBoxMouseOver() {
    this.highlightboxWrapper.nativeElement.style.display = "block";
  }
  showSuggestionBox(event, errorIndex, showIndex) {
    this.currentErrorIndex = errorIndex;
    this.showIndex = showIndex;
    const error = this.errors[errorIndex];
    const errorKey = this.errors[errorIndex]?.key;
    this.updateHighlightboxContent(error, errorKey);
    const highlightbox = this.highlightboxWrapper.nativeElement;
    highlightbox.classList.add("show");
    document.querySelector(".output-container").classList.replace("overflow-auto", "overflow-hidden");
    document.body.style.overflowY = "hidden";
    const boxRect = highlightbox.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    let left = event.pageX;
    let top = event.pageY;
    if (left + boxRect.width > viewportWidth) {
      left = viewportWidth - boxRect.width - 10;
    }
    if (top + boxRect.height > viewportHeight) {
      top = viewportHeight - boxRect.height - 10;
    }
    highlightbox.style.left = `${left}px`;
    highlightbox.style.top = `${top}px`;
  }
  hideSuggestionBox() {
    const highlightbox = this.highlightboxWrapper.nativeElement;
    if (highlightbox.classList.contains("show")) {
      highlightbox.classList.remove("show");
      document.querySelector(".output-container").classList.replace("overflow-hidden", "overflow-auto");
      document.body.style.overflowY = "auto";
    }
  }
  updateHighlightboxContent(error, errorKey) {
    const errorTextElement = this.highlightboxWrapper.nativeElement.querySelector(".errorText");
    const correctTextElement = this.highlightboxWrapper.nativeElement.querySelector(".correctText");
    const errorTag = this.highlightboxWrapper.nativeElement.querySelector(".errorTag");
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector(".changesentenceControl");
    if (errorTextElement && correctTextElement && inputElement && errorTag) {
      errorTextElement.textContent = error.error;
      correctTextElement.textContent = error.correction;
      inputElement.value = "";
      errorTag.textContent = errorKey;
      correctTextElement.addEventListener("click", () => {
        this.replaceErrorWithCorrection(error, correctTextElement);
      });
      errorTextElement.addEventListener("click", () => {
        this.replaceCorrectionWithError(error, errorTextElement);
      });
    }
  }
  replaceErrorWithCorrection(error, correctTextElement) {
    console.log(error, "error");
    const errorIndex = this.errors.indexOf(error);
    if (errorIndex !== -1) {
      const newSentence = error.correction || error.corrected;
      if (newSentence) {
        const errorElements = document.querySelectorAll(`.error-highlight[data-id="${errorIndex}"]`);
        console.log(errorElements, "errorElements");
        errorElements.forEach((element) => {
          element.textContent = newSentence;
        });
        if (this.optimiseTranscriptValue) {
          const errorCategory = error.key;
          const errorList = this.optimiseTranscriptValue["JSONText:"][errorCategory] || this.optimiseTranscriptValue[errorCategory];
          const errorObj = errorList.find((err) => err.error === error.error);
          if (errorObj) {
            errorObj.error = newSentence;
          }
        }
        this.hideSuggestionBox();
      }
    }
  }
  replaceCorrectionWithError(correction, errorTextElement) {
    console.log(correction, "correction");
    const errorIndex = this.errors.indexOf(correction);
    if (errorIndex !== -1) {
      const newSentence = correction.error || correction.corrected;
      if (newSentence) {
        const errorElements = document.querySelectorAll(`.error-highlight[data-id="${errorIndex}"]`);
        errorElements.forEach((element) => {
          element.textContent = newSentence;
        });
        if (this.optimiseTranscriptValue) {
          const errorCategory = correction.key;
          const errorList = this.optimiseTranscriptValue["JSONText:"][errorCategory] || this.optimiseTranscriptValue[errorCategory];
          const errorObj = errorList.find((err) => err.error === correction.error);
          if (errorObj) {
            errorObj.error = newSentence;
          }
        }
        this.hideSuggestionBox();
      }
    }
  }
  updateTranscriptWithCorrection() {
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector(".changesentenceControl");
    const newSentence = inputElement.value;
    if (newSentence) {
      const error = this.errors[this.currentErrorIndex];
      const errorRegex = new RegExp(`\\b${error.error}\\b`, "g");
      const errorElements = document.querySelectorAll(`.error-highlight[data-id="${this.currentErrorIndex}"]`);
      errorElements.forEach((element) => {
        element.textContent = newSentence;
      });
      if (this.optimiseTranscriptValue) {
        const errorCategory = this.errors[this.currentErrorIndex].key;
        const errorList = this.optimiseTranscriptValue["JSONText:"][errorCategory] || this.optimiseTranscriptValue[errorCategory];
        const errorObj = errorList.find((err) => err.error === error.error);
        if (errorObj) {
          errorObj.error = newSentence;
        }
      }
      this.hideSuggestionBox();
    }
  }
  nextError() {
    if (this.currentErrorIndex < this.totalError - 1) {
      this.currentErrorIndex++;
    } else {
      this.currentErrorIndex = 0;
    }
    const nextError = this.errors[this.currentErrorIndex];
    const errorKey = this.errors[this.currentErrorIndex]?.key;
    this.updateHighlightboxContent(nextError, errorKey);
    this.moveSuggestionBoxToError(this.currentErrorIndex);
  }
  prevError() {
    if (this.currentErrorIndex > 0) {
      this.currentErrorIndex--;
    } else {
      this.currentErrorIndex = this.totalError - 1;
    }
    const prevError = this.errors[this.currentErrorIndex];
    const errorKey = this.errors[this.currentErrorIndex]?.key;
    this.updateHighlightboxContent(prevError, errorKey);
    this.moveSuggestionBoxToError(this.currentErrorIndex);
  }
  moveSuggestionBoxToError(errorIndex) {
    const errorElement = document.querySelector(`.error-highlight[data-id="${errorIndex}"]`);
    if (errorElement) {
      errorElement.scrollIntoView({ behavior: "smooth", block: "center" });
      const rect = errorElement.getBoundingClientRect();
      const highlightbox = this.highlightboxWrapper.nativeElement;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      let left = rect.left + window.scrollX;
      let top = rect.bottom + window.scrollY;
      if (left + highlightbox.offsetWidth > viewportWidth) {
        left = viewportWidth - highlightbox.offsetWidth - 10;
      }
      if (top + highlightbox.offsetHeight > viewportHeight) {
        top = viewportHeight - highlightbox.offsetHeight - 10;
      }
      highlightbox.style.left = `${left}px`;
      highlightbox.style.top = `${top}px`;
      highlightbox.classList.add("show");
    }
  }
  // Helper function to wrap a string in a span with a class
  wrapWithSpan(text, className) {
    return `<span class="${className}">${text}</span>`;
  }
  highlightfromSummary(event) {
    const highlighted = document.querySelector(".highlight");
    if (highlighted) {
      highlighted.classList.remove("highlight");
    }
    this.removeExistingHighlights();
    const target = event?.target;
    const value = target.textContent;
    if (target) {
      target.innerHTML = `<span class="highlight">${value}</span>`;
    }
    if (this.citaitonHighlightArray.length) {
      console.log(this.citaitonHighlightArray);
      const data = this.citaitonHighlightArray.find((item) => item.summary.trim().toLowerCase() === value?.trim().toLocaleLowerCase());
      const matchingText = data?.optimizeTranscript;
      if (matchingText) {
        matchingText.forEach((text) => {
          this.optimized_transcrip_value.forEach((citaitonText) => {
            if (citaitonText) {
              const innerText = citaitonText?.text?.changingThisBreaksApplicationSecurity.trim().toLowerCase().replace(/<span[^>]*>(.*?)<\/span>/g, "$1");
              const textWithSingleComma = text.replace('"', "'").trim().toLowerCase();
              console.table({ 1: innerText, 2: textWithSingleComma });
              if (innerText.includes(textWithSingleComma)) {
                const textAfterReplace = this.wrapWithSpan(innerText, "highlight");
                citaitonText.text = this.domSanitizer.bypassSecurityTrustHtml(textAfterReplace);
                const elementToScrollTo = document.querySelector(".highlight");
                if (elementToScrollTo) {
                  elementToScrollTo.scrollIntoView({ behavior: "smooth", block: "center" });
                }
              }
            }
          });
        });
      }
    }
  }
  removeExistingHighlights() {
    this.optimized_transcrip_value.forEach((citaitonText) => {
      if (citaitonText?.text) {
        const innerText = citaitonText.text.changingThisBreaksApplicationSecurity.replace(/<span[^>]*>(.*?)<\/span>/g, "$1");
        citaitonText.text = this.domSanitizer.bypassSecurityTrustHtml(innerText);
      }
    });
  }
  removeHighlighedSummary() {
    this.optimized_transcrip_value.forEach((data, index) => {
      if (data && data?.text?.changingThisBreaksApplicationSecurity) {
        const text = data?.text?.changingThisBreaksApplicationSecurity;
        const textAfterReplace = text.replace(/<span class="highlight">|<\/span>/g, "");
        this.optimized_transcrip_value[index].text = this.domSanitizer.bypassSecurityTrustHtml(textAfterReplace);
      }
    });
    console.log(this.optimized_transcrip_value, "this.optimized_transcrip_value");
    const highlightedArray = Array.from(document.querySelectorAll(".highlight"));
    if (highlightedArray.length) {
      highlightedArray.forEach((el) => {
        const targetEl = el;
        if (targetEl.classList.contains("highlight")) {
          targetEl.classList.remove("highlight");
        }
      });
    }
  }
  ShowTranscript() {
    setTimeout(() => {
      this.transcriptToggaled = !this.transcriptToggaled;
      this.removeHighlighedSummary();
      if (!this.transcriptToggaled) {
        this.removeHighlightAfterSummary();
      }
    }, 0);
  }
  // highlight transcript response end
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  static {
    this.\u0275fac = function DrNewConversationComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DrNewConversationComponent)(\u0275\u0275directiveInject(MatDialog), \u0275\u0275directiveInject(PatientService), \u0275\u0275directiveInject(ConversationService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(EncryptionService), \u0275\u0275directiveInject(NgZone), \u0275\u0275directiveInject(ActivatedRoute));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrNewConversationComponent, selectors: [["app-dr-home"]], viewQuery: function DrNewConversationComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c04, 7);
        \u0275\u0275viewQuery(_c12, 5);
        \u0275\u0275viewQuery(_c2, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.CreateSummaryToolbarModel = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.highlightboxWrapper = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.audioPlayer = _t.first);
      }
    }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 39, vars: 11, consts: [["CreateSummaryToolbarModel", ""], ["highlightboxWrapper", ""], ["audioPlayer", ""], ["templateMenu", "matMenu"], ["sessionMenu", "matMenu"], [1, "dr-home"], [1, "row"], [1, "col-12", "col-sm-12", "col-md-3", "col-lg-3", "position-relative", 3, "ngStyle"], [1, "dr-patient-profile"], [1, "collapse_btn", 3, "click"], [1, "col-12", "col-sm-12", "col-md-9", "col-lg-9", 3, "ngStyle"], [1, "dr-patient-session"], [1, "patient-session-summary"], [1, "highlightboxWrapper"], [1, "toolBar", "d-flex", "align-items-center", "justify-content-between"], [1, "errorTag", "caption-bold"], [1, "paginationControl", "d-flex", "align-items-center"], [1, "count", "body"], [1, "highlightedCount", "body"], [1, "control"], [1, "controlBtn", 3, "click"], ["src", "../../../assets/icons/arrow-square-left.svg"], ["src", "../../../assets/icons/arrow-square-right.svg"], [1, "errorBody"], [1, "body-medium", "errorText", "m-0"], [1, "body-medium", "correctText", "m-0"], [1, "btn", "d-flex", "align-items-center", 3, "click"], ["src", "../../../assets/icons/close-circle.svg", 1, "me-2"], [1, "dismiss-text", "body", "m-0"], [1, "actionWrapper"], ["type", "text", "name", "changeSentence", "id", "changeSentence", "placeholder", "Change the sentence", 1, "changesentenceControl", "body"], [1, "changeCta", 3, "click"], ["src", "../../../assets/icons/dr-home/patient-session/Vector.svg", "alt", ""], [3, "showDetail", "patientData", "doctorData", "consultationData"], [3, "isTranscriptGenerated"], [1, "session-summary", "d-flex", "flex-column", "h-100"], [1, "session-transcript", "d-flex", "flex-column", "h-100"], [1, "upper-heading", "d-flex", "align-items-center", "justify-content-between"], [1, "transcriptActionWrapper"], [1, "lower-heading"], [1, "summarySelectWrapper"], [3, "valueChange", "value"], [3, "value"], [1, "summary-btn"], ["id", "scroll_top_for_note", 1, "custom-scroll", "h-100", "overflow-auto"], [1, "p-3"], [1, "text-center", "my-4"], [1, "note-value"], [1, "add-notes"], [1, "mt-auto", "p-2"], [1, "optionList", "p-0"], [1, "optionlistItem"], [1, "optioncta", 3, "click"], ["j", "", 1, "btn", 3, "click", "disabled"], [1, "headline-medium", "mb-0"], ["src", "assets/icons/dr-summary/summary.svg", "alt", "summary"], [1, "action-btn"], ["src", "assets/icons/rotate-left.svg", "alt", "copy", 3, "click"], [1, "action-btn", 3, "click"], ["src", "assets/icons/document-copy.svg", "alt", "copy"], ["download", "", 1, "action-btn", 3, "href"], ["src", "assets/icons/dr-summary/import.svg", "alt", "import"], [1, "subtitle-medium", "title", 2, "color", "#A5666C"], [1, "body", 3, "innerHTML"], [1, "body", 3, "click", "innerHTML"], [1, "header"], [1, "doctor"], ["src", "assets/image/profile/drprofile.jpg", "alt", "drprofile"], [1, "name"], [2, "display", "flex", "gap", "16px", "margin-bottom", "12px"], [1, "delete"], ["src", "assets/icons/dr-home/patient-session/trash.svg", "alt", "trash", "matTooltip", "Remove Notes", 3, "click"], ["name", "add-notes", "cols", "4", 3, "input"], [1, "time"], [1, "savebtn", 3, "click"], ["name", "add-notes", "cols", "4", "disabled", "", 3, "value"], [1, "upper-heading"], [1, "col-11"], [1, "col-1"], [1, "action_btn", 3, "click", "disabled"], ["src", "assets/icons/dr-summary/summary_active.svg", "alt", "summary_active"], [1, "sessionSelectWrapper"], [3, "valueChange", "ngModelChange", "compareWith", "ngModel"], [1, "count"], [1, "play-pause"], [1, "transcriptControlWrapper", "d-flex", "align-items-center", "flex-wrap"], [1, "h-100", "overflow-auto", "custom-scroll", "output-container"], [1, "show-transcript", "h-100"], [1, "contentbody", "h-100"], [1, "optioncta", 3, "disabled"], [1, "optioncta", 3, "click", "disabled"], [1, "btn"], ["controls", "", "hidden", ""], [1, "btn", 3, "click"], ["src", "assets/icons/dr-summary/video-circle.svg", "alt", "video-circle", "width", "30px", "height", "30px"], ["src", "assets/icons/dr-summary/pause-button.svg", "alt", "video-circle", "width", "24px", "height", "24px"], ["controls", "", "hidden", "", 4, "ngIf"], [3, "src"], [1, "audioWrapper"], ["controls", "", 4, "ngIf"], [1, "ctaWrapper", "d-flex", "items-center"], [1, "transcriptBtn", 3, "click", "ngClass"], [1, "subtitle-medium", "m-0", "transcript"], [1, "transcriptBtn", 3, "click", "ngClass", "disabled"], ["diameter", "20"], [1, "subtitle-medium", "m-0"], ["controls", ""], [1, "subtitle-medium", "title"], [1, "doctorPatientConversation", "p-0", "custom-scroll"], [1, "speaker", "subtitle-medium", 3, "innerHTML"], [1, "body", "transcript", "Originaltranscript", "custom-scroll"], [1, "optioncta"], [1, "create-summary-model"], [1, "cancel", 3, "click"], ["src", "../../../assets/icons/close.svg"], [1, "sure"], [1, "template-selection"], [1, "template"], [1, "add-btn", 3, "matMenuTriggerFor"], [1, "selected-templete"], ["xPosition", "before", "yPosition", "above", 1, "templeteList"], ["mat-menu-item", ""], [1, "session"], [1, "selected-session"], ["xPosition", "before", 1, "session-menu"], [1, "header", 3, "click"], ["color", "primary", 3, "change", "disableRipple", "indeterminate", "checked"], [2, "max-height", "200px", "overflow-y", "auto"], [1, "footer"], ["type", "button", 1, "cancel", 3, "click"], ["type", "button", 1, "create", "d-flex", "align-items-center", 3, "click", "disabled"], ["src", "../../../assets/icons/generatebtnstar.svg", "alt", ""], [1, "item"], [1, "body"], ["src", "../../../assets/icons/close.svg", 3, "click"], ["mat-menu-item", "", 3, "click"], ["color", "primary", 3, "change", "checked"], [1, "body", "m-0"]], template: function DrNewConversationComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 5)(1, "div", 6)(2, "div", 7);
        \u0275\u0275template(3, DrNewConversationComponent_Conditional_3_Template, 2, 3, "div", 8);
        \u0275\u0275elementStart(4, "button", 9);
        \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_4_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.collapse_btn = !ctx.collapse_btn);
        });
        \u0275\u0275template(5, DrNewConversationComponent_Conditional_5_Template, 2, 0, "span")(6, DrNewConversationComponent_Conditional_6_Template, 2, 0, "span");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 10)(8, "div", 11);
        \u0275\u0275template(9, DrNewConversationComponent_Conditional_9_Template, 1, 0, "dr-patient-session")(10, DrNewConversationComponent_Conditional_10_Template, 3, 2, "div", 12);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275template(11, DrNewConversationComponent_ng_template_11_Template, 45, 6, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(13, "div", 13, 1)(15, "div", 14)(16, "span", 15);
        \u0275\u0275text(17, "Clarity");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "div", 16)(19, "div", 17);
        \u0275\u0275text(20);
        \u0275\u0275elementStart(21, "span", 18);
        \u0275\u0275text(22);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "div", 19)(24, "button", 20);
        \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_24_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.prevError());
        });
        \u0275\u0275element(25, "img", 21);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "button", 20);
        \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_26_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.nextError());
        });
        \u0275\u0275element(27, "img", 22);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(28, "div", 23);
        \u0275\u0275element(29, "p", 24)(30, "p", 25);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "button", 26);
        \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_31_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.hideSuggestionBox());
        });
        \u0275\u0275element(32, "img", 27);
        \u0275\u0275elementStart(33, "p", 28);
        \u0275\u0275text(34, "Dismiss");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(35, "div", 29);
        \u0275\u0275element(36, "input", 30);
        \u0275\u0275elementStart(37, "button", 31);
        \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_37_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.updateTranscriptWithCorrection());
        });
        \u0275\u0275element(38, "img", 32);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(7, _c3, ctx.collapse_btn ? "0px" : "400px"));
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.collapse_btn ? 3 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.collapse_btn ? 5 : 6);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(9, _c3, ctx.collapse_btn ? "98%" : "calc(100% - 400px)"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.isTranscriptGenerated ? 9 : 10);
        \u0275\u0275advance(11);
        \u0275\u0275textInterpolate(ctx.showIndex + 1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("/", ctx.totalError, "");
      }
    }, dependencies: [
      SharedModule,
      NgClass,
      NgIf,
      NgStyle,
      NgControlStatus,
      NgModel,
      MatFormField,
      MatHint,
      MatSelect,
      MatOption,
      MatTooltip,
      MatMenu,
      MatMenuItem,
      MatMenuTrigger,
      MatCheckbox,
      MatProgressSpinner,
      DatePipe,
      DrPatientSessionComponent,
      DrPatientProfileComponent
    ], styles: ["\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .savebtn[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%], \n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .savebtn[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-home[_ngcontent-%COMP%] {\n  background-color: #fff;\n}\n.dr-home[_ngcontent-%COMP%]   .dr-patient-session[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  padding: 24px;\n  background-color: #F2F0F4;\n  height: calc(100vh - 110px);\n  position: relative;\n}\n.dr-toolbar[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 12px;\n  left: 50%;\n  transform: translate(-50%);\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%] {\n  padding: 4px 8px;\n  border-radius: 8px;\n  background-color: #fff;\n  box-shadow: 0px 6px 12px 0px rgba(0, 0, 0, 0.1294117647);\n  border: 1px solid #E3DFE7;\n  gap: 6px;\n  display: flex;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .toolbarButton[_ngcontent-%COMP%] {\n  all: unset;\n  padding: 6px 8px;\n  cursor: pointer;\n  transition: all ease 0.5s;\n  border-radius: 4px;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .toolbarButton[_ngcontent-%COMP%]:hover {\n  background-color: rgba(185, 185, 185, 0.3019607843);\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {\n  background-color: #592DE8;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%]:hover {\n  background-color: #4b1ce6;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%] {\n  box-shadow: 0px 17px 33px -2px rgba(0, 0, 0, 0.1411764706);\n  border: 2px solid #827198;\n  padding: 8px;\n  border-radius: 8px;\n  background-color: #fff;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 18px;\n  font-weight: 400;\n  line-height: 27px;\n  text-align: left;\n  color: #A5666C;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  padding: 0px;\n  border-radius: 4px;\n  border: none;\n  transition: all ease 0.5s;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%]:hover {\n  background: rgba(128, 128, 128, 0.1098039216);\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .sure[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2B2532;\n  margin: 16px 0px;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: #4B26D2;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  border-radius: 8px;\n  padding: 6px 10px;\n  display: flex;\n  background-color: #F2F0F4;\n  border: none;\n  transition: all ease 0.5s;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%]:hover, \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%]:hover {\n  background-color: #592DE8;\n  color: #fff;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%] {\n  gap: 4px;\n  display: flex;\n  margin: 8px 0px;\n  flex-wrap: wrap;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  white-space: nowrap;\n  background-color: #FCFCFD;\n  border: 1px solid #DBD6E1;\n  padding: 4px 12px;\n  border-radius: 64px;\n  width: fit-content;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  justify-content: flex-end;\n  margin-top: 8px;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  background: transparent;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121B3;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .create[_ngcontent-%COMP%] {\n  background: #4121B3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n}\n  .session-menu .header {\n  padding: 0px 12px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n  .session-menu .header span {\n  font-size: 12px;\n  font-weight: 500;\n  color: #A5666C;\n}\n.templeteList[_ngcontent-%COMP%] {\n  height: 200px;\n  overflow-y: auto;\n}\n.create-summary-model[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 8px 8px 16px;\n  border-bottom: 1px solid #E3DFE7;\n  margin-bottom: 16px;\n}\n.create-summary-model[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #000000;\n}\n.create-summary-model[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  padding: 0px;\n  border-radius: 50%;\n  background-color: transparent;\n  border: none;\n  transition: all ease 0.5s;\n}\n.create-summary-model[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%]:hover {\n  background-color: rgba(0, 0, 0, 0.0784313725);\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%] {\n  padding: 0px 16px;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: #4B26D2;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  border-radius: 8px;\n  padding: 6px 10px;\n  display: flex;\n  background-color: #F2F0F4;\n  border: none;\n  transition: all ease 0.5s;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%]:hover, \n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%]:hover {\n  background-color: #592DE8;\n  color: #fff;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%] {\n  gap: 4px;\n  display: flex;\n  margin: 8px 0px;\n  flex-wrap: wrap;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  white-space: nowrap;\n  background-color: #FCFCFD;\n  border: 1px solid #DBD6E1;\n  padding: 4px 12px;\n  border-radius: 64px;\n  width: fit-content;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.create-summary-model[_ngcontent-%COMP%]   .sure[_ngcontent-%COMP%] {\n  padding: 0px 16px;\n}\n.create-summary-model[_ngcontent-%COMP%]   .sure[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2B2532;\n}\n.create-summary-model[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  padding: 8px;\n  gap: 8px;\n  border-top: 1px solid #E3DFE7;\n}\n.create-summary-model[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 23.8px;\n  text-align: left;\n  color: #4121B3;\n  border: none;\n  background-color: transparent;\n}\n.create-summary-model[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .create[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  border-radius: 8px;\n  background-color: #4121B3;\n  color: #fff;\n  gap: 8px;\n  border: none;\n}\n.patient-session-summary[_ngcontent-%COMP%] {\n  background-color: #fff;\n  height: 100%;\n  border-radius: 8px;\n  display: flex;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%] {\n  flex: 1 0 50%;\n  border-right: 1px solid #E3DFE7;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #E3DFE7;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  text-align: left;\n  color: #A5666C;\n  padding: 12px 24px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   .transcriptActionWrapper[_ngcontent-%COMP%] {\n  border-left: 1px solid #E3DFE7;\n  padding: 12px 24px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   .transcriptActionWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   .transcriptActionWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-right: 24px;\n  color: #A5666C;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #E3DFE7;\n  display: flex;\n  justify-content: space-between;\n  padding: 12px 8px;\n  align-items: center;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summarySelectWrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summarySelectWrapper[_ngcontent-%COMP%]   mat-hint[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 4px;\n  left: 16px;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2B2532;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summarySelectWrapper[_ngcontent-%COMP%]   .count[_ngcontent-%COMP%] {\n  position: absolute;\n  background-color: #DF3529;\n  font-size: 1rem;\n  font-weight: 700;\n  color: #fff;\n  padding: 1px 5px 0px 5px;\n  border-radius: 50%;\n  top: -9px;\n  right: -9px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summary-btn[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summary-btn[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  padding: 4px 6px;\n  background-color: #FAF9FB;\n  border: none;\n  transition: all ease 0.5s;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summary-btn[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]:hover {\n  background-color: #f6ecff;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%] {\n  padding: 16px;\n  list-style: none;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%] {\n  padding-bottom: 8px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%]   .optioncta[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4B26D2;\n  text-align: left;\n  border: none;\n  background: transparent;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .summary-value[_ngcontent-%COMP%] {\n  height: 50vh;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .summary-value[_ngcontent-%COMP%]   .summary_data[_ngcontent-%COMP%] {\n  border: none;\n  resize: none;\n  padding: 16px;\n  border-radius: 8px;\n  background-color: #fff;\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .icd-code-value[_ngcontent-%COMP%], \n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .cpt-code-value[_ngcontent-%COMP%] {\n  padding: 16px;\n  border-radius: 8px;\n  background-color: #fff;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%] {\n  flex: 1 0 50%;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%] {\n  padding: 12px 24px;\n  height: 56px;\n  border-bottom: 1px solid #E3DFE7;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #A5666C;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   .action_btn[_ngcontent-%COMP%] {\n  border: none;\n  padding: 0px;\n  background-color: transparent;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #E3DFE7;\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  padding: 12px 8px;\n  align-items: center;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .sessionSelectWrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .sessionSelectWrapper[_ngcontent-%COMP%]   mat-hint[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 4px;\n  left: 16px;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2B2532;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .sessionSelectWrapper[_ngcontent-%COMP%]   .count[_ngcontent-%COMP%] {\n  position: absolute;\n  background-color: #DF3529;\n  font-size: 1rem;\n  font-weight: 700;\n  color: #fff;\n  padding: 1px 5px 0px 5px;\n  border-radius: 50%;\n  top: -9px;\n  right: -9px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 12px 24px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .audioWrapper[_ngcontent-%COMP%] {\n  padding-right: 12px;\n  border-right: 1px solid #E3DFE7;\n  margin-right: 12px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .transcriptBtn[_ngcontent-%COMP%] {\n  padding: 8px 18px;\n  border-radius: 64px;\n  border: 1px solid #EAE7EE;\n  color: #000;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .transcriptBtn.active[_ngcontent-%COMP%] {\n  background-color: #554864;\n  border: 1px solid #554864;\n  color: #fff;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .transcriptBtn[_ngcontent-%COMP%]:first-child {\n  margin-right: 6px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .transcriptBtn[_ngcontent-%COMP%]:last-child {\n  margin-left: 6px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%] {\n  padding: 24px;\n  height: 100%;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%] {\n  border: 1px solid #EAE7EE;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #FAF9FB;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%] {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #A5666C;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2B2532;\n  padding: 8px;\n  border: 1px solid #EAE7EE;\n  border-radius: 4px;\n  background-color: #FAF9FB;\n  outline: none;\n  min-height: 100px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .doctorPatientConversation[_ngcontent-%COMP%] {\n  list-style: none;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%] {\n  padding: 16px;\n  list-style: none;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%] {\n  padding-bottom: 8px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%]   .optioncta[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4B26D2;\n  text-align: left;\n  border: none;\n  background: transparent;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%]   .optioncta[_ngcontent-%COMP%]:disabled {\n  color: #c4c4c4;\n}\n  mat-form-field .mat-mdc-text-field-wrapper {\n  height: 55px !important;\n}\n  mat-form-field .mat-mdc-form-field-infix {\n  padding: 8px 0px !important;\n  width: 220px !important;\n}\n  mat-form-field mat-select {\n  color: #A5666C !important;\n  font-size: 1.8rem !important;\n  font-weight: 500 !important;\n}\n.note-value[_ngcontent-%COMP%] {\n  padding: 0px 16px;\n  border-radius: 8px;\n  background-color: #fff;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%] {\n  border: 1px solid #EAE7EE;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #FAF9FB;\n  margin: 16px 0px;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%] {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #A5666C;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .copy[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .edit[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2B2532;\n  padding: 8px;\n  border: 1px solid #EAE7EE;\n  border-radius: 4px;\n  background-color: #FAF9FB;\n  outline: none;\n  min-height: 100px;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .savebtn[_ngcontent-%COMP%] {\n  border: none;\n  background-color: #4121B3;\n  color: #fff;\n  border-radius: 8px;\n  margin-top: 4px;\n  display: block;\n  margin-left: auto;\n}\n.collapse_btn[_ngcontent-%COMP%] {\n  position: absolute;\n  right: -18px;\n  top: 50%;\n  transform: translate(-50%);\n  background-color: #4121B3;\n  color: #fff;\n  height: 54px;\n  width: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  font-weight: 600;\n  border-top-right-radius: 8px;\n  border-bottom-right-radius: 8px;\n  border: none;\n}\n/*# sourceMappingURL=dr.new.conversation.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrNewConversationComponent, { className: "DrNewConversationComponent", filePath: "src\\app\\doctor-conversation\\dr-new-conversation\\dr.new.conversation.component.ts", lineNumber: 46 });
})();
export {
  DrNewConversationComponent
};
//# sourceMappingURL=chunk-RAMCCTT5.js.map
