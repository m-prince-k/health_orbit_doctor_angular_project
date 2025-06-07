import {
  DrConsultationComponent,
  PatientFormComponent,
  PatientFormService,
  conversationOptions
} from "./chunk-R24MDOZA.js";
import {
  InitialsPipe
} from "./chunk-AH3SGFVH.js";
import {
  ConversationService
} from "./chunk-RTGDCVZP.js";
import {
  RecodingService
} from "./chunk-H7LU2QOA.js";
import "./chunk-KAOTVO76.js";
import {
  DateService
} from "./chunk-AZXVNF2Q.js";
import {
  PatientService
} from "./chunk-IQFQ6GZJ.js";
import "./chunk-7BCVM662.js";
import "./chunk-2GICYEBV.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatDateRangeInput,
  MatDateRangePicker,
  MatDatepickerToggle,
  MatDialog,
  MatDialogClose,
  MatEndDate,
  MatFormField,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatHint,
  MatIcon,
  MatMenu,
  MatMenuItem,
  MatMenuTrigger,
  MatPaginator,
  MatPrefix,
  MatRow,
  MatRowDef,
  MatSort,
  MatStartDate,
  MatSuffix,
  MatTable,
  MatTooltip,
  NgControlStatus,
  NgControlStatusGroup,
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
  NgIf,
  NgStyle,
  Router,
  TitleCasePipe
} from "./chunk-6I2U4332.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Subject,
  ViewChild,
  inject,
  setClassMetadata,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-BHQEO4K2.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-CIDBZ36H.js";

// src/app/doctor-conversation/dr-home/dr-home.component.ts
var _c0 = ["deletePatientConfirmation"];
var _c1 = ["editPatientConfirmation"];
var _c2 = ["addPatientConfirmation"];
var _c3 = ["picker"];
var _c4 = (a0) => ({ "background": a0 });
var _c5 = (a0) => ({ width: a0 });
function DrHomeComponent_Conditional_15_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33);
    \u0275\u0275text(1, "Yesterday");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_15_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33);
    \u0275\u0275text(1, "Last 1 Week");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_15_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33);
    \u0275\u0275text(1, "Last 1 Month");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275template(1, DrHomeComponent_Conditional_15_Case_1_Template, 2, 0, "p", 33)(2, DrHomeComponent_Conditional_15_Case_2_Template, 2, 0, "p", 33)(3, DrHomeComponent_Conditional_15_Case_3_Template, 2, 0, "p", 33);
    \u0275\u0275elementStart(4, "button", 34);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_15_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clearFilters());
    });
    \u0275\u0275element(5, "img", 35);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r2.selectedFilter) === "yesterday" ? 1 : tmp_5_0 === "last_week" ? 2 : tmp_5_0 === "last_month" ? 3 : -1);
  }
}
function DrHomeComponent_Conditional_16_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 42);
    \u0275\u0275text(1, "Please select a valid date range");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "mat-form-field", 36)(2, "mat-date-range-input", 37);
    \u0275\u0275element(3, "input", 38)(4, "input", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-hint");
    \u0275\u0275text(6, "MM/DD/YYYY \u2013 MM/DD/YYYY");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "mat-datepicker-toggle", 40);
    \u0275\u0275elementStart(8, "mat-icon", 41);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_16_Template_mat_icon_click_8_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clearFilters());
    });
    \u0275\u0275text(9, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "mat-date-range-picker", null, 4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, DrHomeComponent_Conditional_16_Conditional_12_Template, 2, 0, "p", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const picker_r5 = \u0275\u0275reference(11);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r2.range)("rangePicker", picker_r5);
    \u0275\u0275advance(5);
    \u0275\u0275property("for", picker_r5);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.range.invalid ? 12 : -1);
  }
}
function DrHomeComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1, "1");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_39_Conditional_2_For_1_p_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 75);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const patient_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("matTooltip", patient_r7.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(patient_r7.name);
  }
}
function DrHomeComponent_Conditional_39_Conditional_2_For_1_ng_container_11_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "|");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_39_Conditional_2_For_1_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "span", 76);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, DrHomeComponent_Conditional_39_Conditional_2_For_1_ng_container_11_span_3_Template, 2, 0, "span", 54);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const patient_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("ID: ", patient_r7.patient_id, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", patient_r7.gender || patient_r7.age);
  }
}
function DrHomeComponent_Conditional_39_Conditional_2_For_1_ng_container_12_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, ",");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_39_Conditional_2_For_1_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "span", 77);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, DrHomeComponent_Conditional_39_Conditional_2_For_1_ng_container_12_span_4_Template, 2, 0, "span", 54);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const patient_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, patient_r7.gender));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", patient_r7.age);
  }
}
function DrHomeComponent_Conditional_39_Conditional_2_For_1_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "span", 78);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const patient_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", patient_r7.age, " years");
  }
}
function DrHomeComponent_Conditional_39_Conditional_2_For_1_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 79);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_39_Conditional_2_For_1_Conditional_46_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const patient_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.showConsulatation(patient_r7));
    });
    \u0275\u0275element(1, "img", 80);
    \u0275\u0275elementStart(2, "span", 67);
    \u0275\u0275text(3, "Consultation History");
    \u0275\u0275elementEnd()();
  }
}
function DrHomeComponent_Conditional_39_Conditional_2_For_1_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 81);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_39_Conditional_2_For_1_Conditional_53_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const patient_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.startNewSession(patient_r7));
    });
    \u0275\u0275text(1, "Start New Recording");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_39_Conditional_2_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 46)(1, "div", 47)(2, "div", 48)(3, "div", 49)(4, "div", 50)(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 51);
    \u0275\u0275template(9, DrHomeComponent_Conditional_39_Conditional_2_For_1_p_9_Template, 2, 2, "p", 52);
    \u0275\u0275elementStart(10, "p", 53);
    \u0275\u0275template(11, DrHomeComponent_Conditional_39_Conditional_2_For_1_ng_container_11_Template, 4, 2, "ng-container", 54)(12, DrHomeComponent_Conditional_39_Conditional_2_For_1_ng_container_12_Template, 5, 4, "ng-container", 54)(13, DrHomeComponent_Conditional_39_Conditional_2_For_1_ng_container_13_Template, 3, 1, "ng-container", 54);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(14, "div", 55)(15, "div", 56)(16, "div", 57);
    \u0275\u0275text(17, "Blood");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 58);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 59)(21, "div", 57);
    \u0275\u0275text(22, "Height");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 58);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 60)(26, "div", 57);
    \u0275\u0275text(27, "Weight");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 58);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 61)(31, "div", 62)(32, "div", 57);
    \u0275\u0275text(33, "Last Visit:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 58);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 63)(37, "div", 57);
    \u0275\u0275text(38, "Patient Type:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 58);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(41, "div", 64)(42, "button", 65);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_39_Conditional_2_For_1_Template_button_click_42_listener() {
      const ctx_r7 = \u0275\u0275restoreView(_r6);
      const patient_r7 = ctx_r7.$implicit;
      const \u0275$index_117_r9 = ctx_r7.$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.startNewConsulation(patient_r7, \u0275$index_117_r9));
    });
    \u0275\u0275element(43, "img", 66);
    \u0275\u0275elementStart(44, "span", 67);
    \u0275\u0275text(45, "Start Consultation");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(46, DrHomeComponent_Conditional_39_Conditional_2_For_1_Conditional_46_Template, 4, 0, "button", 68);
    \u0275\u0275elementStart(47, "button", 69);
    \u0275\u0275element(48, "img", 70);
    \u0275\u0275elementStart(49, "span", 67);
    \u0275\u0275text(50, "More");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "mat-menu", 71, 5);
    \u0275\u0275template(53, DrHomeComponent_Conditional_39_Conditional_2_For_1_Conditional_53_Template, 2, 0, "button", 72);
    \u0275\u0275elementStart(54, "button", 73);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_39_Conditional_2_For_1_Template_button_click_54_listener() {
      const ctx_r11 = \u0275\u0275restoreView(_r6);
      const patient_r7 = ctx_r11.$implicit;
      const \u0275$index_117_r9 = ctx_r11.$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.editPatientDetails(\u0275$index_117_r9, patient_r7));
    });
    \u0275\u0275elementStart(55, "span");
    \u0275\u0275text(56, "Edit Patient Details");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "button", 74);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_39_Conditional_2_For_1_Template_button_click_57_listener() {
      const patient_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.removePatient(patient_r7));
    });
    \u0275\u0275elementStart(58, "span");
    \u0275\u0275text(59, "Remove");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const patient_r7 = ctx.$implicit;
    const \u0275$index_117_r9 = ctx.$index;
    const showDetailMenu_r13 = \u0275\u0275reference(52);
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("selected", ctx_r2.selectedIndex === \u0275$index_117_r9);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(20, _c4, ctx_r2.patientGradients[\u0275$index_117_r9]));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 18, patient_r7 == null ? null : patient_r7.name));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", patient_r7 == null ? null : patient_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", patient_r7 == null ? null : patient_r7.patient_id);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", patient_r7 == null ? null : patient_r7.gender);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", patient_r7 == null ? null : patient_r7.age);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate((patient_r7 == null ? null : patient_r7.blood) ? patient_r7 == null ? null : patient_r7.blood : "--");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((patient_r7 == null ? null : patient_r7.height) ? (patient_r7 == null ? null : patient_r7.height) + "cm" : "-- ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((patient_r7 == null ? null : patient_r7.weight) ? (patient_r7 == null ? null : patient_r7.weight) + "Kg" : "-- ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", (patient_r7 == null ? null : patient_r7.lastvisit) !== "Invalid Date" ? patient_r7 == null ? null : patient_r7.lastvisit : "---", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((patient_r7 == null ? null : patient_r7.patient_type) !== "Not Defined" ? patient_r7 == null ? null : patient_r7.patient_type : "---");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(22, _c5, !(patient_r7 == null ? null : patient_r7.last_consultation_id) && "50%"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional((patient_r7 == null ? null : patient_r7.last_consultation_id) ? 46 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", showDetailMenu_r13)("ngStyle", \u0275\u0275pureFunction1(24, _c5, !(patient_r7 == null ? null : patient_r7.last_consultation_id) && "50%"));
    \u0275\u0275advance(6);
    \u0275\u0275conditional((patient_r7 == null ? null : patient_r7.last_consultation_id) ? 53 : -1);
  }
}
function DrHomeComponent_Conditional_39_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrHomeComponent_Conditional_39_Conditional_2_For_1_Template, 60, 26, "div", 45, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r2.patientListData);
  }
}
function DrHomeComponent_Conditional_39_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "h1", 82);
    \u0275\u0275text(2, "Hi ");
    \u0275\u0275elementStart(3, "span", 83);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 84);
    \u0275\u0275text(6, "You don't have any patients yet!");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.authService.userData$().full_name);
  }
}
function DrHomeComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 43);
    \u0275\u0275template(2, DrHomeComponent_Conditional_39_Conditional_2_Template, 2, 0)(3, DrHomeComponent_Conditional_39_Conditional_3_Template, 7, 1, "div", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.patientListData && ctx_r2.patientListData.length ? 2 : 3);
  }
}
function DrHomeComponent_Conditional_40_table_2_th_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 103);
    \u0275\u0275text(1, " Patient Name ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_40_table_2_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 104)(1, "div", 105)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const element_r14 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", element_r14.name || "--", " ");
  }
}
function DrHomeComponent_Conditional_40_table_2_th_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 103);
    \u0275\u0275text(1, " Patient Id ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_40_table_2_td_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 104);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r15 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r15.patient_id, " ");
  }
}
function DrHomeComponent_Conditional_40_table_2_th_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 103);
    \u0275\u0275text(1, " Gender ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_40_table_2_td_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 104);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r16 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r16.gender, " ");
  }
}
function DrHomeComponent_Conditional_40_table_2_th_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 103);
    \u0275\u0275text(1, " Age (Yrs) ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_40_table_2_td_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 104);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r17 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r17.age || "--", " ");
  }
}
function DrHomeComponent_Conditional_40_table_2_th_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 103);
    \u0275\u0275text(1, " Blood ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_40_table_2_td_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 104);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r18 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r18.blood, " ");
  }
}
function DrHomeComponent_Conditional_40_table_2_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 103);
    \u0275\u0275text(1, " Weight (kg) ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_40_table_2_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 104);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r19 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r19.weight || "--", " ");
  }
}
function DrHomeComponent_Conditional_40_table_2_th_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 103);
    \u0275\u0275text(1, " Consultations ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_40_table_2_td_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 104);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r20 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r20.consultation_count, " ");
  }
}
function DrHomeComponent_Conditional_40_table_2_th_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 103);
    \u0275\u0275text(1, " Patient Type ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_40_table_2_td_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 104);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r21 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r21.patient_type !== "Not Defined" ? element_r21.patient_type : "---", " ");
  }
}
function DrHomeComponent_Conditional_40_table_2_th_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 103);
    \u0275\u0275text(1, "Last Visit");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_40_table_2_td_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 104);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r22 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r22.lastvisit !== "Invalid Date" ? element_r22.lastvisit : "---", " ");
  }
}
function DrHomeComponent_Conditional_40_table_2_th_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 103);
    \u0275\u0275text(1, "Last Activity ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_40_table_2_td_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 104);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r23 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r23.last_activity, " ");
  }
}
function DrHomeComponent_Conditional_40_table_2_th_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 103);
    \u0275\u0275text(1, " Action ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_40_table_2_td_33_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 111);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_40_table_2_td_33_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r25);
      const element_r26 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.showConsulatation(element_r26));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Show Consultation History");
    \u0275\u0275elementEnd()();
  }
}
function DrHomeComponent_Conditional_40_table_2_td_33_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 81);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_40_table_2_td_33_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r29);
      const element_r26 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.startNewSession(element_r26));
    });
    \u0275\u0275text(1, "Start New Recording");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_40_table_2_td_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 104)(1, "button", 106);
    \u0275\u0275element(2, "img", 107);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-menu", 108, 5);
    \u0275\u0275template(5, DrHomeComponent_Conditional_40_table_2_td_33_Conditional_5_Template, 3, 0, "button", 109);
    \u0275\u0275elementStart(6, "button", 73);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_40_table_2_td_33_Template_button_click_6_listener() {
      const ctx_r26 = \u0275\u0275restoreView(_r24);
      const element_r26 = ctx_r26.$implicit;
      const i_r28 = ctx_r26.index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.editPatientDetails(i_r28, element_r26));
    });
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "Edit Patient Details");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, DrHomeComponent_Conditional_40_table_2_td_33_Conditional_9_Template, 2, 0, "button", 72);
    \u0275\u0275elementStart(10, "button", 110);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_40_table_2_td_33_Template_button_click_10_listener() {
      const ctx_r29 = \u0275\u0275restoreView(_r24);
      const element_r26 = ctx_r29.$implicit;
      const i_r28 = ctx_r29.index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.startNewConsulation(element_r26, i_r28));
    });
    \u0275\u0275text(11, "Start New Consultation");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 74);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_40_table_2_td_33_Template_button_click_12_listener() {
      const element_r26 = \u0275\u0275restoreView(_r24).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.removePatient(element_r26));
    });
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14, "Remove");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const element_r26 = ctx.$implicit;
    const showDetailMenu_r31 = \u0275\u0275reference(4);
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", showDetailMenu_r31);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(element_r26.last_consultation_id ? 5 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(element_r26.last_consultation_id ? 9 : -1);
  }
}
function DrHomeComponent_Conditional_40_table_2_tr_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 112);
  }
}
function DrHomeComponent_Conditional_40_table_2_tr_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 113);
  }
  if (rf & 2) {
    const row_r32 = ctx.$implicit;
    \u0275\u0275property("id", row_r32.id);
  }
}
function DrHomeComponent_Conditional_40_table_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 87);
    \u0275\u0275elementContainerStart(1, 88);
    \u0275\u0275template(2, DrHomeComponent_Conditional_40_table_2_th_2_Template, 2, 0, "th", 89)(3, DrHomeComponent_Conditional_40_table_2_td_3_Template, 4, 1, "td", 90);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(4, 91);
    \u0275\u0275template(5, DrHomeComponent_Conditional_40_table_2_th_5_Template, 2, 0, "th", 89)(6, DrHomeComponent_Conditional_40_table_2_td_6_Template, 2, 1, "td", 90);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(7, 92);
    \u0275\u0275template(8, DrHomeComponent_Conditional_40_table_2_th_8_Template, 2, 0, "th", 89)(9, DrHomeComponent_Conditional_40_table_2_td_9_Template, 2, 1, "td", 90);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(10, 93);
    \u0275\u0275template(11, DrHomeComponent_Conditional_40_table_2_th_11_Template, 2, 0, "th", 89)(12, DrHomeComponent_Conditional_40_table_2_td_12_Template, 2, 1, "td", 90);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(13, 94);
    \u0275\u0275template(14, DrHomeComponent_Conditional_40_table_2_th_14_Template, 2, 0, "th", 89)(15, DrHomeComponent_Conditional_40_table_2_td_15_Template, 2, 1, "td", 90);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(16, 95);
    \u0275\u0275template(17, DrHomeComponent_Conditional_40_table_2_th_17_Template, 2, 0, "th", 89)(18, DrHomeComponent_Conditional_40_table_2_td_18_Template, 2, 1, "td", 90);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(19, 96);
    \u0275\u0275template(20, DrHomeComponent_Conditional_40_table_2_th_20_Template, 2, 0, "th", 89)(21, DrHomeComponent_Conditional_40_table_2_td_21_Template, 2, 1, "td", 90);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(22, 97);
    \u0275\u0275template(23, DrHomeComponent_Conditional_40_table_2_th_23_Template, 2, 0, "th", 89)(24, DrHomeComponent_Conditional_40_table_2_td_24_Template, 2, 1, "td", 90);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(25, 98);
    \u0275\u0275template(26, DrHomeComponent_Conditional_40_table_2_th_26_Template, 2, 0, "th", 89)(27, DrHomeComponent_Conditional_40_table_2_td_27_Template, 2, 1, "td", 90);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(28, 99);
    \u0275\u0275template(29, DrHomeComponent_Conditional_40_table_2_th_29_Template, 2, 0, "th", 89)(30, DrHomeComponent_Conditional_40_table_2_td_30_Template, 2, 1, "td", 90);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(31, 100);
    \u0275\u0275template(32, DrHomeComponent_Conditional_40_table_2_th_32_Template, 2, 0, "th", 89)(33, DrHomeComponent_Conditional_40_table_2_td_33_Template, 15, 3, "td", 90);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(34, DrHomeComponent_Conditional_40_table_2_tr_34_Template, 1, 0, "tr", 101)(35, DrHomeComponent_Conditional_40_table_2_tr_35_Template, 1, 1, "tr", 102);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("dataSource", ctx_r2.dataSource);
    \u0275\u0275advance(34);
    \u0275\u0275property("matHeaderRowDef", ctx_r2.tableColumn);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r2.tableColumn);
  }
}
function DrHomeComponent_Conditional_40_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "h1", 82);
    \u0275\u0275text(2, "Hi ");
    \u0275\u0275elementStart(3, "span", 83);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 84);
    \u0275\u0275text(6, "You don't have any patient yet!");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.authService.userData$().full_name);
  }
}
function DrHomeComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 85);
    \u0275\u0275template(2, DrHomeComponent_Conditional_40_table_2_Template, 36, 3, "table", 86)(3, DrHomeComponent_Conditional_40_ng_template_3_Template, 7, 1, "ng-template", null, 6, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const noDataTemplate_r33 = \u0275\u0275reference(4);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r2.dataSource == null ? null : ctx_r2.dataSource.length) > 0)("ngIfElse", noDataTemplate_r33);
  }
}
function DrHomeComponent_Conditional_43_Template(rf, ctx) {
}
function DrHomeComponent_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 114)(2, "app-patient-form", 115);
    \u0275\u0275listener("refereshPatientList", function DrHomeComponent_Conditional_44_Template_app_patient_form_refereshPatientList_2_listener($event) {
      \u0275\u0275restoreView(_r34);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.refershList($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("formStatus", ctx_r2.formStatus)("processStatus", ctx_r2.processStatus)("patientDetails", ctx_r2.patientPayload)("componentType", ctx_r2.componentType);
  }
}
function DrHomeComponent_ng_template_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 116)(1, "div", 117)(2, "h1", 118);
    \u0275\u0275text(3, "Remove Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 119);
    \u0275\u0275element(5, "img", 120);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 121);
    \u0275\u0275element(7, "img", 122);
    \u0275\u0275elementStart(8, "p", 123);
    \u0275\u0275text(9, "Are you sure you want to remove");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 123)(11, "span", 124);
    \u0275\u0275text(12, "Patient_ID");
    \u0275\u0275elementEnd();
    \u0275\u0275text(13, "\xA0\xA0");
    \u0275\u0275elementStart(14, "span", 9);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "p", 125);
    \u0275\u0275text(17, "On confirmation, we will remove all related patient consultations, generated outputs, reports and other details. Please note this action cannot be reversed.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 126)(19, "div", 127)(20, "button", 128)(21, "p", 33);
    \u0275\u0275text(22, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "button", 129)(24, "p", 33);
    \u0275\u0275text(25, "Delete");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275textInterpolate(ctx_r2.deletePatientName);
    \u0275\u0275advance(8);
    \u0275\u0275property("mat-dialog-close", true);
  }
}
function DrHomeComponent_ng_template_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-patient-form", 130);
    \u0275\u0275listener("refereshPatientList", function DrHomeComponent_ng_template_47_Template_app_patient_form_refereshPatientList_0_listener($event) {
      \u0275\u0275restoreView(_r35);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.refershList($event));
    })("emitPatientDetails", function DrHomeComponent_ng_template_47_Template_app_patient_form_emitPatientDetails_0_listener($event) {
      \u0275\u0275restoreView(_r35);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateDetails($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("formStatus", ctx_r2.formStatus)("processStatus", ctx_r2.processStatus)("patientDetails", ctx_r2.patientPayload)("componentType", ctx_r2.componentType);
  }
}
function DrHomeComponent_ng_template_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-patient-form", 130);
    \u0275\u0275listener("refereshPatientList", function DrHomeComponent_ng_template_49_Template_app_patient_form_refereshPatientList_0_listener($event) {
      \u0275\u0275restoreView(_r36);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.refershList($event));
    })("emitPatientDetails", function DrHomeComponent_ng_template_49_Template_app_patient_form_emitPatientDetails_0_listener($event) {
      \u0275\u0275restoreView(_r36);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateDetails($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("formStatus", ctx_r2.formStatus)("processStatus", ctx_r2.processStatus)("patientDetails", ctx_r2.patientPayload)("componentType", ctx_r2.componentType);
  }
}
var _DrHomeComponent = class _DrHomeComponent {
  constructor(router, conversationService, encryptionService, toasterService, patientService) {
    this.router = router;
    this.conversationService = conversationService;
    this.encryptionService = encryptionService;
    this.toasterService = toasterService;
    this.patientService = patientService;
    this.range = new FormGroup({
      start: new FormControl(null),
      end: new FormControl(null)
    });
    this.patientListData = [];
    this.backupPatientData = [];
    this.isShowForm = false;
    this.destroy$ = new Subject();
    this.selectedLayout = "card";
    this.componentType = "Form";
    this.colorSet = ["#D7A6E3", "#A494F2", "#592DE8", "#FAE18C", "#B8858A"];
    this.patientGradients = [];
    this.tableColumn = ["PatientName", "PatientId", "Gender", "Age", "Blood", "Weight", "Consultations", "PatientType", "Lastvisit", "LastActivity", "Action"];
    this.dataSource = [];
    this.pageSize = 12;
    this.page = 1;
    this.chnageDetc = inject(ChangeDetectorRef);
    this.modalService = inject(MatDialog);
    this.patientFormService = inject(PatientFormService);
    this.recordingService = inject(RecodingService);
    this.dateService = inject(DateService);
    this.authService = inject(AuthService);
    this.isCustomDateSelected = false;
    this.selectedFilter = null;
    this.selectedFilterName = "";
  }
  openDatePicker() {
    this.clearFilters();
    this.selectedFilter = "custom";
  }
  // @HostListener('document:click', ['$event'])
  onClick(event) {
    const target = event.target;
    if (target.closest(".new-consultationBtn") || target.closest(".consultationFormWrapper") || target.closest(".cdk-overlay-container") || target.closest(".consultationFormWrapper"))
      return;
    this.isShowForm = false;
    this.selectedIndex = null;
  }
  onPageChange(event) {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.getPatientList("");
  }
  ngOnInit() {
    this.newConsultationForm();
    this.searchForm = new FormGroup({
      search: new FormControl("")
    });
    this.range.valueChanges.subscribe((value) => {
      if (value.start && value.end) {
        this.getPatientList("");
      }
    });
    this.getPatientList("");
    this.conversationService.startNewSession$.update((prevValue) => prevValue = "0");
  }
  filterPatient(event) {
    const searchValue = event.target.value;
    setTimeout(() => {
      if (searchValue) {
        this.getPatientList(searchValue);
      } else {
        this.getPatientList("");
      }
    }, 1500);
  }
  formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  addPatient() {
    this.componentType = "AddPatientModalForm";
    this.dialogRef = this.modalService.open(this.editPatientConfirmation, {
      panelClass: "editPatient",
      width: "720px",
      disableClose: true
    });
  }
  toggleLayout(layout) {
    this.selectedLayout = layout;
  }
  randomGradient() {
    const color1 = this.getRandomColor();
    const color2 = this.getRandomColor();
    return `linear-gradient(45deg, ${color1}, ${color2})`;
  }
  getRandomColor() {
    const index = Math.floor(Math.random() * this.colorSet.length);
    return this.colorSet[index];
  }
  newConsultationForm() {
    this.consultationForm = new FormGroup({
      patient_type: new FormControl("", [Validators.required]),
      symptoms: new FormControl("", [Validators.required])
    });
  }
  showConsulatation(data) {
    this.conversationService.conversationType.update((prevValue) => prevValue = conversationOptions.Show_Consultation_History);
    localStorage.setItem("session_type", this.encryptionService.encrypt(conversationOptions.Show_Consultation_History));
    const dialogRef = this.modalService.open(DrConsultationComponent, {
      width: "80vw",
      height: "80vh",
      disableClose: true,
      data: { modalType: "dr-home", id: data?.id, last_consultation_id: data?.last_consultation_id }
    });
    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res) => {
      const patientId = data?.uuid ? data?.uuid : this.encryptionService.getDecryptedData("patientId");
      if (res) {
        this.router.navigateByUrl(`/doctor/home/${patientId}`);
      }
    });
  }
  startNewSession(patient) {
    this.recordingService.audioBlob$.set(void 0);
    const patientId = patient?.uuid ? patient?.uuid : this.encryptionService.getDecryptedData("patientId");
    if (!patient?.is_transcript_generated) {
      this.conversationService.startNewSession$.update((prevValue) => prevValue = "0");
      const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
      localStorage.setItem("session_type", encryptSession);
    } else {
      this.conversationService.startNewSession$.update((prevValue) => prevValue = "1");
      const encryptSession = this.encryptionService.encrypt(conversationOptions.Follow_Up_Conversation);
      localStorage.setItem("session_type", encryptSession);
    }
    this.router.navigate([`/doctor/new-session/${patientId}`]);
  }
  startNewConsulation(patient, index) {
    this.recordingService.audioBlob$.set(void 0);
    this.selectedIndex = index;
    const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
    localStorage.setItem("session_type", encryptSession);
    this.router.navigate([`/doctor/new-consultation/${patient?.uuid}`]);
  }
  handleConsultationOrSession(sessionType, patientDetails) {
    this.consultationPayload = {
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
    this.conversationService.startConsultation(this.consultationPayload).subscribe({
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
  hasAnyValue() {
    return Object.values(this.consultationForm.controls).some((control) => control.value);
  }
  clearAll() {
    this.consultationForm.reset();
  }
  getPatientList(search_key) {
    const payload = {
      search_key,
      page: this.page,
      time_filter: this.selectedFilter,
      start_date: this.range.get("start")?.value ? this.formatDate(this.range.get("start")?.value) : "",
      end_date: this.range.get("end")?.value ? this.formatDate(this.range.get("end")?.value) : ""
    };
    this.conversationService.getAllPatient(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: (res) => {
        if (res?.data) {
          this.totalItem = res?.meta?.total;
          this.patientListData = res.data;
          this.patientListData = this.patientListData.map((patientList) => {
            return __spreadProps(__spreadValues({}, patientList), {
              lastvisit: this.dateService.formatToDDMMYYYY(patientList?.lastvisit)
            });
          });
          this.patientListData.forEach(() => this.patientGradients.push(this.randomGradient()));
          this.backupPatientData = this.patientListData;
          this.dataSource = this.patientListData.map((data) => {
            return {
              patient_id: data.patient_id || "--",
              name: data.name || "--",
              gender: data.gender || "--",
              age: data.age || 0,
              blood: data.blood || "--",
              weight: data.weight || 0,
              consultation_count: data?.consultation_count || "--",
              patient_type: data.patient_type || "--",
              lastvisit: data?.lastvisit || "",
              last_activity: data?.last_activity || "--",
              patient_model_id: data.patient_model_id || "--",
              last_consultation_id: data.last_consultation_id || null,
              isToday: data.is_today || false,
              uuid: data.uuid || "--",
              id: data.id || "--"
            };
          });
          this.consultationId = res?.data?.last_consultation_id;
          if (!this.patientListData.length) {
            this.router.navigate([`/doctor/new-conversation`]);
            this.toasterService.showToaster({
              message: res?.message
            }, "info-light");
          }
          this.chnageDetc.detectChanges();
        }
      },
      error: (err) => {
        if (err.status === 404) {
          this.toasterService.showToaster({
            message: err?.error?.message || err?.error
          }, "info-light");
          this.patientListData = [];
          this.dataSource = [];
          this.totalItem = 0;
        } else {
          this.toasterService.showToaster({
            title: "Error",
            message: err?.error?.message || err?.error
          }, "error-light");
        }
        this.chnageDetc.detectChanges();
      }
    });
  }
  searchPatient() {
    const value = this.searchForm.get("search")?.value?.trim();
    if (value) {
      this.getPatientList(value);
    } else {
      this.getPatientList("");
    }
  }
  submitConsultationPatient() {
    if (this.consultationForm.valid && this.consultationForm) {
      const payload = __spreadProps(__spreadValues({}, this.consultationPayload), { symptoms: (this.consultationForm.get("symptoms")?.value).join(""), patient_type: this.consultationForm.get("patient_type")?.value });
      this.conversationService.addPatient(payload).pipe(takeUntil(this.destroy$)).subscribe({
        next: (response) => {
          if (response && response?.status === 200) {
            localStorage.removeItem("last_consultation_id");
            const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
            localStorage.setItem("last_consultation_id", last_consultation_id);
            const patientId = this.consultationPayload?.patient_id ? this.consultationPayload?.patient_id : this.encryptionService.getDecryptedData("patientId");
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
          this.consultationForm.reset();
        }
      });
    }
  }
  refershList(event) {
    if (event) {
      this.getPatientList("");
      this.isShowForm = false;
      this.selectedIndex = null;
      this.dialogRef.close();
    }
  }
  removePatient(patient) {
    if (patient) {
      this.deletePatientName = patient?.name;
      this.modalService.open(this.deletePatientConfirmation, {
        panelClass: "deleteConfirmation",
        width: "440px"
      }).afterClosed().subscribe({
        next: (isClosed) => {
          if (isClosed) {
            const payload = {
              uuid: patient?.uuid
            };
            this.patientService.removePatient(payload).subscribe({
              next: (response) => {
                if (response) {
                  this.refershList(true);
                }
              }
            });
          }
        }
      });
    }
  }
  editPatientDetails(index, patientDetails) {
    this.componentType = "ModalForm";
    this.patientPayload = patientDetails;
    this.dialogRef = this.modalService.open(this.editPatientConfirmation, {
      panelClass: "editPatient",
      width: "720px",
      disableClose: true
    });
  }
  updateDetails(updatePatientPayload) {
    if (updatePatientPayload) {
      this.patientFormService.updateExistingPatient(updatePatientPayload).subscribe({
        next: (response) => {
          if (response && response?.status === 200) {
            this.toasterService.showToaster({
              title: "Success",
              message: "Patient Details Updated"
            }, "success-light");
            this.refershList(true);
            this.dialogRef.close();
          }
        }
      });
    }
  }
  applyFilter(filterType) {
    this.selectedFilter = filterType;
    if (this.selectedFilter === "yesterday") {
      this.selectedFilterName = "Last 1 Day";
    } else if (this.selectedFilter === "last_week") {
      this.selectedFilterName = "Last 1 Week";
    } else if (this.selectedFilter === "last_month") {
      this.selectedFilterName = "Last 1 Month";
    }
    this.isCustomDateSelected = false;
    this.getPatientList("");
  }
  clearFilters() {
    this.selectedFilter = null;
    this.isCustomDateSelected = false;
    this.range.reset();
    this.getPatientList("");
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
};
_DrHomeComponent.\u0275fac = function DrHomeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DrHomeComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ConversationService), \u0275\u0275directiveInject(EncryptionService), \u0275\u0275directiveInject(ToasterService), \u0275\u0275directiveInject(PatientService));
};
_DrHomeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrHomeComponent, selectors: [["dr-home"]], viewQuery: function DrHomeComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 7);
    \u0275\u0275viewQuery(_c1, 7);
    \u0275\u0275viewQuery(_c2, 7);
    \u0275\u0275viewQuery(_c3, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.deletePatientConfirmation = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.editPatientConfirmation = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.addPatientConfirmation = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.picker = _t.first);
  }
}, decls: 51, vars: 16, consts: [["filterMenu", "matMenu"], ["deletePatientConfirmation", ""], ["addPatientConfirmation", ""], ["editPatientConfirmation", ""], ["picker", ""], ["showDetailMenu", "matMenu"], ["noDataTemplate", ""], [1, "home-patient-listing", 3, "click"], [1, "toolBar", "d-flex", "align-items-center"], [1, "patientDetails"], [1, "headline-medium", "mb-0"], [1, "subtitle", "mb-0"], [1, "actionItems", "d-flex", "align-items-center"], [1, "searchBarWrapper", "d-flex", "align-items-center"], [1, "w-100", 3, "formGroup"], ["type", "search", "id", "patientSearch", "placeholder", "Search for patient (eg : list of patients I consulted last week, list of female patients) ", "formControlName", "search", 1, "searchBar", "body", 3, "input"], ["id", "searchButton", 1, "btn"], ["src", "assets/icons/search.svg", "alt", "search"], [1, "activeFilterSelected", "ms-3"], [1, "customDatePickerWrapper", "ms-3"], ["id", "filterButton", 1, "filterButton", "btn", 3, "matMenuTriggerFor"], ["src", "../../../assets/icons/searchFilter.svg", "alt", "filter"], [1, "filterCount"], ["mat-menu-item", "", 3, "click"], [1, "btn", "addPatientBtn", 3, "click"], [1, "body", "mb-0", "d-flex", "align-items-center"], ["src", "assets/icons/add.svg", "alt", "addPatient"], [1, "layoutWrapper"], [1, "btn", "active", 3, "click"], [3, "src"], [1, "btn", 3, "click"], [3, "page", "length", "pageSize"], [1, "search-term"], [1, "body-medium", "mb-0"], [1, "btn", "clearFilter", "ms-3", 3, "click"], ["src", "assets/icons/close.svg", "alt", "close"], [1, "customDatePicker"], [3, "formGroup", "rangePicker"], ["matStartDate", "", "formControlName", "start", "placeholder", "YYYY/MM/D"], ["matEndDate", "", "formControlName", "end", "placeholder", "YYYY/MM/D"], ["matIconPrefix", "", 3, "for"], ["matIconSuffix", "", 3, "click"], [1, "text-danger", "mb-0", "position-absolute", "subtitle-medium"], [1, "patient-listing", "custom-scroll", "container-fluid", "p-0"], [1, "noRecord-Found", "d-flex", "justify-content-center", "align-items-center", "flex-column", "p-2", "w-100"], [1, "list-item", 3, "selected"], [1, "list-item"], [1, "patientContentCard"], [1, "header"], ["id", "patientProfileCard", 1, "profile"], [1, "pic", 3, "ngStyle"], [1, "detail"], ["class", "name", 3, "matTooltip", 4, "ngIf"], [1, "id-gender-age", "d-flex", "align-items-center"], [4, "ngIf"], [1, "blood-height-weight"], [1, "blood"], [1, "title"], [1, "value"], [1, "height"], [1, "weight"], [1, "visit-type"], [1, "visit"], [1, "type"], [1, "cardAction"], [1, "actionbtn", "btn", 3, "click", "ngStyle"], ["src", "assets/icons/consultation.svg", "alt", ""], [1, "mb-0", "subtitle"], [1, "actionbtn", "btn"], [1, "actionbtn", "btn", 3, "matMenuTriggerFor", "ngStyle"], ["src", "assets/icons/vertical-dots.svg", "alt", ""], ["yPosition", "above", "xPosition", "before", 1, "showMoreMenu"], ["type", "button", "mat-menu-item", "", "id", "newRecording", 1, "newRecording"], ["mat-menu-item", "", "id", "editPatientDetails", 1, "editPatientDetails", 3, "click"], ["mat-menu-item", "", "id", "removePatient", 1, "removePatient", 3, "click"], [1, "name", 3, "matTooltip"], [1, "id"], [1, "gender"], [1, "age", 2, "margin-left", "3px"], [1, "actionbtn", "btn", 3, "click"], ["src", "assets/icons/note-add.svg", "alt", ""], ["type", "button", "mat-menu-item", "", "id", "newRecording", 1, "newRecording", 3, "click"], [1, "welcomeMsg", "font72-700", "m-0", "pb-1", "pt-4"], [1, "doctorName"], [1, "welcomeDescription", "font35-500", "m-0"], [1, "tableLayout", "custom-scroll"], ["mat-table", "", "matSort", "", "class", "patientLisiting", 3, "dataSource", 4, "ngIf", "ngIfElse"], ["mat-table", "", "matSort", "", 1, "patientLisiting", 3, "dataSource"], ["matColumnDef", "PatientName"], ["mat-header-cell", "", "class", "body-bold", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "body-medium", 4, "matCellDef"], ["matColumnDef", "PatientId"], ["matColumnDef", "Gender"], ["matColumnDef", "Age"], ["matColumnDef", "Blood"], ["matColumnDef", "Weight"], ["matColumnDef", "Consultations"], ["matColumnDef", "PatientType"], ["matColumnDef", "Lastvisit"], ["matColumnDef", "LastActivity"], ["matColumnDef", "Action"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 3, "id", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", "", 1, "body-bold"], ["mat-cell", "", 1, "body-medium"], [1, "patientName", "d-flex", "align-items-center"], [1, "btn", 3, "matMenuTriggerFor"], ["src", "assets/icons/Union.svg", "alt", "more"], ["yPosition", "below", "xPosition", "after", 1, "showMoreMenu"], ["mat-menu-item", "", "id", "consultationhistroy", 1, "consultationhistroy"], ["type", "button", "mat-menu-item", "", "id", "newConsultation", 1, "new-consultationBtn", "btn", 3, "click"], ["mat-menu-item", "", "id", "consultationhistroy", 1, "consultationhistroy", 3, "click"], ["mat-header-row", ""], ["mat-row", "", 3, "id"], [1, "consultationFormWrapper"], [3, "refereshPatientList", "formStatus", "processStatus", "patientDetails", "componentType"], [1, "deleteConfirmationModal"], [1, "modalHeader", "d-flex", "align-items-center", "justify-content-between"], [1, "headline-medium"], ["id", "closeDelete", "mat-dialog-close", "", 1, "closeBtn", "btn"], ["src", "assets/icons/close.svg"], [1, "modalBody"], ["src", "assets/icons/trash.svg"], [1, "body-medium"], ["hidden", "", 1, "patientDetails"], [1, "body"], [1, "modalFooter"], [1, "ctaWrapper", "d-flex", "align-items-center", "justify-content-end"], ["mat-dialog-close", "", 1, "cancelBtn"], [1, "deleteBtn", 3, "mat-dialog-close"], [3, "refereshPatientList", "emitPatientDetails", "formStatus", "processStatus", "patientDetails", "componentType"]], template: function DrHomeComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275listener("click", function DrHomeComponent_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onClick($event));
    });
    \u0275\u0275elementStart(1, "div", 8)(2, "div", 9)(3, "p", 10);
    \u0275\u0275text(4, "Patients");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 11);
    \u0275\u0275text(6, "Total patient(s) - ");
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 12)(10, "div", 13)(11, "form", 14)(12, "input", 15);
    \u0275\u0275listener("input", function DrHomeComponent_Template_input_input_12_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.filterPatient($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "button", 16);
    \u0275\u0275element(14, "img", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(15, DrHomeComponent_Conditional_15_Template, 6, 1, "div", 18)(16, DrHomeComponent_Conditional_16_Template, 13, 4, "div", 19);
    \u0275\u0275elementStart(17, "button", 20);
    \u0275\u0275element(18, "img", 21);
    \u0275\u0275template(19, DrHomeComponent_Conditional_19_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "mat-menu", null, 0)(22, "button", 23);
    \u0275\u0275listener("click", function DrHomeComponent_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.applyFilter("yesterday"));
    });
    \u0275\u0275text(23, "Yesterday");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 23);
    \u0275\u0275listener("click", function DrHomeComponent_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.applyFilter("last_week"));
    });
    \u0275\u0275text(25, "Last 1 Week");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 23);
    \u0275\u0275listener("click", function DrHomeComponent_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.applyFilter("last_month"));
    });
    \u0275\u0275text(27, "Last 1 Month");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "button", 23);
    \u0275\u0275listener("click", function DrHomeComponent_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.openDatePicker());
    });
    \u0275\u0275text(29, "Custom Date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "button", 24);
    \u0275\u0275listener("click", function DrHomeComponent_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.addPatient());
    });
    \u0275\u0275elementStart(31, "p", 25);
    \u0275\u0275element(32, "img", 26);
    \u0275\u0275text(33, " Add New Patient");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 27)(35, "button", 28);
    \u0275\u0275listener("click", function DrHomeComponent_Template_button_click_35_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.toggleLayout("card"));
    });
    \u0275\u0275element(36, "img", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "button", 30);
    \u0275\u0275listener("click", function DrHomeComponent_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.toggleLayout("table"));
    });
    \u0275\u0275element(38, "img", 29);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(39, DrHomeComponent_Conditional_39_Template, 4, 1, "ng-container")(40, DrHomeComponent_Conditional_40_Template, 5, 2, "ng-container");
    \u0275\u0275elementStart(41, "mat-paginator", 31);
    \u0275\u0275listener("page", function DrHomeComponent_Template_mat_paginator_page_41_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onPageChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div", 32);
    \u0275\u0275template(43, DrHomeComponent_Conditional_43_Template, 0, 0)(44, DrHomeComponent_Conditional_44_Template, 3, 4, "ng-container");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(45, DrHomeComponent_ng_template_45_Template, 26, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(47, DrHomeComponent_ng_template_47_Template, 1, 4, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(49, DrHomeComponent_ng_template_49_Template, 1, 4, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    const filterMenu_r37 = \u0275\u0275reference(21);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx.totalItem);
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx.searchForm);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx.selectedFilter && ctx.selectedFilter !== "custom" ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedFilter === "custom" ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", filterMenu_r37);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.selectedFilter ? 19 : -1);
    \u0275\u0275advance(16);
    \u0275\u0275classProp("active", ctx.selectedLayout === "card");
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx.selectedLayout === "card" ? "../../../assets/icons/cardActive.svg" : "../../../assets/icons/card-active.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx.selectedLayout === "table");
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx.selectedLayout === "table" ? "../../../assets/icons/textalign-leftActive.svg" : "../../../assets/icons/textalign-left-inactive.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedLayout === "card" ? 39 : 40);
    \u0275\u0275advance(2);
    \u0275\u0275property("length", ctx.totalItem)("pageSize", ctx.pageSize);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx.isShowForm ? 43 : 44);
  }
}, dependencies: [SharedModule, NgIf, NgStyle, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatFormField, MatHint, MatPrefix, MatSuffix, MatIcon, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatPaginator, MatDialogClose, MatTooltip, MatSort, MatMenu, MatMenuItem, MatMenuTrigger, MatDatepickerToggle, MatDateRangeInput, MatStartDate, MatEndDate, MatDateRangePicker, TitleCasePipe, InitialsPipe, PatientFormComponent], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.home-patient-listing[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid #EAE7EE;\n  height: 100%;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing[_ngcontent-%COMP%] {\n    overflow-y: auto;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .activeFilterSelected[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border: 1px solid #DBD6E1;\n  border-radius: 8px;\n  background-color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 56px;\n  color: #827198;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .filterButton[_ngcontent-%COMP%] {\n  position: relative;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .filterButton[_ngcontent-%COMP%]   .filterCount[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -4px;\n  right: -2px;\n  background-color: #DF3529;\n  color: #fff;\n  width: 20px;\n  height: 20px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .searchBarWrapper[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  background-color: #FCFCFD;\n  border: 1px solid #DBD6E1;\n  border-radius: 8px;\n  width: 650px;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .searchBarWrapper[_ngcontent-%COMP%] {\n    width: 100%;\n    margin: 12px 0;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .searchBarWrapper[_ngcontent-%COMP%]   .searchBar[_ngcontent-%COMP%] {\n  border: none;\n  width: 100%;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .searchBarWrapper[_ngcontent-%COMP%]   .searchBar[_ngcontent-%COMP%]:focus {\n  border: none;\n  outline: none;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%] {\n  margin-inline: 12px;\n  background-color: #fff;\n  border-radius: 8px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background-color: #fff;\n  padding: 10px;\n  border-radius: 8px;\n  border: none;\n  transition: all 0.3s ease-in;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    margin-left: auto !important;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background-color: #ECE4FC;\n  border: none;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .addPatientBtn[_ngcontent-%COMP%] {\n  padding: 10px;\n  background-color: #4121B3;\n  color: #fff;\n  border-radius: 8px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .tableLayout[_ngcontent-%COMP%] {\n  height: calc(100% - 50px);\n  overflow: auto;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .tableLayout[_ngcontent-%COMP%]   .patientLisiting[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background-color: red;\n  color: #fff;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  margin-right: 8px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 18px;\n  height: 100%;\n  overflow-y: auto;\n  overflow-x: hidden;\n  align-content: flex-start;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%] {\n    display: block;\n    overflow: auto;\n    height: unset;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%] {\n  background-color: #FCFCFD;\n  border: 1px solid #EAE7EE;\n  border-radius: 12px;\n  transition: all ease 0.5s;\n  position: relative;\n  flex: 0 0 422px;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 100%;\n    min-width: 100%;\n    margin: 12px 0;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]:hover {\n  box-shadow: 0px 4px 25px 0px rgba(0, 0, 0, 0.2509803922);\n  border-color: #9973F0;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .patientContentCard[_ngcontent-%COMP%] {\n  padding: 19px 24px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  width: 100%;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex: 0 0 100%;\n  overflow: hidden;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .detail[_ngcontent-%COMP%] {\n  overflow: hidden;\n  width: 100%;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .detail[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  margin: 0px;\n  color: #000000;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  width: calc(100% - 60px);\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .detail[_ngcontent-%COMP%]   .id-gender-age[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .moreOption[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 19px;\n  right: 24px;\n  background-color: #FAF9FB;\n  border-radius: 8px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-top: 4px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%] {\n  width: 116.67px;\n  height: 61px;\n  border-radius: 12px;\n  padding: 6px 10px;\n  background-color: #F7F4FE;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #554864;\n  text-align: left;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #000000;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%] {\n  display: flex;\n  margin: 12px 0px;\n  gap: 20px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #554864;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .start-new-consultation[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #592DE8;\n  background-color: transparent;\n  border: none;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .no-record-found[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .cardAction[_ngcontent-%COMP%] {\n  border-top: 1px solid #E3DFE7;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .cardAction[_ngcontent-%COMP%]   .actionbtn[_ngcontent-%COMP%] {\n  padding: 12px;\n  color: #592DE8;\n  border-right: 1px solid #E3DFE7;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .cardAction[_ngcontent-%COMP%]   .actionbtn[_ngcontent-%COMP%] {\n    display: block;\n    width: 100%;\n    text-align: left;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .cardAction[_ngcontent-%COMP%]   .actionbtn[_ngcontent-%COMP%]:last-of-type {\n  border-right: 0;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .cardAction[_ngcontent-%COMP%]   .actionbtn[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  margin-right: 8px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%] {\n  position: fixed;\n  width: 850px;\n  left: 50%;\n  transform: translate(-50%);\n  bottom: 24px;\n  z-index: 99;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%] {\n    transform: translate(0);\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%] {\n  width: 100%;\n  position: relative;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .go[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0px;\n  right: 0px;\n  padding: 4px;\n  cursor: pointer;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .ai[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 14px;\n  left: 14px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  height: 40px;\n  padding: 24px 24px 24px 40px;\n  border: 2px solid #827198;\n  border-radius: 8px;\n  width: 100%;\n  outline: none;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .consultationFormWrapper[_ngcontent-%COMP%] {\n  border: 2px solid #827198;\n  border-radius: 8px;\n  padding: 8px;\n  background-color: #fff;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .consultationFormWrapper[_ngcontent-%COMP%]   form[_ngcontent-%COMP%] {\n  background-color: #FCFCFD;\n  padding: 12px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .consultationFormWrapper[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  justify-content: flex-end;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .consultationFormWrapper[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .clearAll[_ngcontent-%COMP%] {\n  color: #4121B3;\n  padding: 10px 24px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .welcomeMsg[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      to right,\n      #592DE8,\n      #B8858A);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  margin-bottom: 4px;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .welcomeMsg[_ngcontent-%COMP%] {\n    font-size: 3.2rem;\n    text-align: center;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .welcomeDescription[_ngcontent-%COMP%] {\n  color: #827198;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .welcomeDescription[_ngcontent-%COMP%] {\n    font-size: 2rem;\n    text-align: center;\n  }\n}\n.profile-circule[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%] {\n  flex: 0 0 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: center;\n  color: #fff;\n}\n.selected[_ngcontent-%COMP%] {\n  box-shadow: 0px 4px 25px 0px rgba(0, 0, 0, 0.2509803922);\n  border-color: #9973F0 !important;\n  background: white !important;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalHeader[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border-bottom: 1px solid #E3DFE7;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalBody[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 24px;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalBody[_ngcontent-%COMP%]   .patientDetails[_ngcontent-%COMP%] {\n  color: #4121B3;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%] {\n  padding: 12px;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%] {\n  gap: 8px;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .cancelBtn[_ngcontent-%COMP%], \n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .deleteBtn[_ngcontent-%COMP%] {\n  border: none;\n  padding: 8px 20px;\n  border-radius: 8px;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .cancelBtn[_ngcontent-%COMP%] {\n  color: #4121B3;\n  background-color: transparent;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .deleteBtn[_ngcontent-%COMP%] {\n  background-color: #4121B3;\n  color: #fff;\n}'], changeDetection: 0 });
var DrHomeComponent = _DrHomeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DrHomeComponent, [{
    type: Component,
    args: [{ selector: "dr-home", imports: [SharedModule, InitialsPipe, PatientFormComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="home-patient-listing" (click)="onClick($event)">\r
    <div class="toolBar d-flex align-items-center">\r
        <div class="patientDetails">\r
            <p class="headline-medium mb-0">Patients</p>\r
            <p class="subtitle mb-0">Total patient(s) - <span>{{totalItem}}</span></p>\r
        </div>\r
        <div class="actionItems d-flex align-items-center">\r
            <div class="searchBarWrapper d-flex align-items-center">\r
                <form [formGroup]="searchForm" class="w-100">\r
                    <input type="search" class="searchBar body" id="patientSearch"\r
                        placeholder="Search for patient (eg : list of patients I consulted last week, list of female patients) "\r
                        formControlName="search" (input)="filterPatient($event)" />\r
                </form>\r
                <button class="btn" id="searchButton">\r
                    <img src="assets/icons/search.svg" alt="search">\r
                </button>\r
            </div>\r
\r
\r
            @if(selectedFilter && selectedFilter !== 'custom'){\r
            <div class="activeFilterSelected ms-3">\r
                @switch(selectedFilter){\r
                @case ('yesterday') {\r
                <p class="body-medium mb-0">Yesterday</p>\r
                }\r
                @case ('last_week') {\r
                <p class="body-medium mb-0">Last 1 Week</p>\r
                }\r
                @case ('last_month') {\r
                <p class="body-medium mb-0">Last 1 Month</p>\r
                }\r
                }\r
                <button class="btn clearFilter ms-3" (click)="clearFilters()">\r
                    <img src="assets/icons/close.svg" alt="close">\r
                </button>\r
            </div>\r
            }\r
\r
\r
            @if(selectedFilter === 'custom'){\r
                <div class="customDatePickerWrapper ms-3">\r
                    <mat-form-field class="customDatePicker">\r
                        <mat-date-range-input [formGroup]="range" [rangePicker]="picker">\r
                            <input matStartDate formControlName="start" placeholder="YYYY/MM/D">\r
                            <input matEndDate formControlName="end" placeholder="YYYY/MM/D">\r
                        </mat-date-range-input>\r
                        <mat-hint>MM/DD/YYYY \u2013 MM/DD/YYYY</mat-hint>\r
                        <mat-datepicker-toggle matIconPrefix [for]="picker"></mat-datepicker-toggle>\r
                        <mat-icon matIconSuffix (click)="clearFilters()">close</mat-icon>\r
                        <mat-date-range-picker #picker></mat-date-range-picker>\r
                    </mat-form-field>\r
                    @if(range.invalid){\r
                    <p class="text-danger mb-0 position-absolute subtitle-medium">Please select a valid date range</p>\r
                    }\r
                </div>\r
            }\r
\r
\r
\r
            <!-- <div class="layoutWrapper"> -->\r
            <button class="btn" class="filterButton btn" id="filterButton" [matMenuTriggerFor]="filterMenu">\r
                <img src="../../../assets/icons/searchFilter.svg" alt="filter">\r
                @if(selectedFilter){\r
                <span class="filterCount">1</span>\r
                }\r
            </button>\r
            <!-- </div> -->\r
            <mat-menu #filterMenu="matMenu">\r
                <button mat-menu-item (click)="applyFilter('yesterday')">Yesterday</button>\r
                <button mat-menu-item (click)="applyFilter('last_week')">Last 1 Week</button>\r
                <button mat-menu-item (click)="applyFilter('last_month')">Last 1 Month</button>\r
                <button mat-menu-item (click)="openDatePicker()">Custom Date</button>\r
            </mat-menu>\r
\r
\r
\r
            <button class="btn addPatientBtn" (click)="addPatient()">\r
                <p class="body mb-0 d-flex align-items-center"> <img src="assets/icons/add.svg" alt="addPatient"> Add\r
                    New Patient</p>\r
            </button>\r
            <div class="layoutWrapper">\r
                <button class="btn active" (click)="toggleLayout('card')" [class.active]="selectedLayout === 'card'">\r
                    <img\r
                        [src]="selectedLayout === 'card' ? '../../../assets/icons/cardActive.svg' : '../../../assets/icons/card-active.svg'" />\r
                </button>\r
                <button class="btn" (click)="toggleLayout('table')" [class.active]="selectedLayout === 'table'">\r
                    <img\r
                        [src]="selectedLayout === 'table'  ? '../../../assets/icons/textalign-leftActive.svg': '../../../assets/icons/textalign-left-inactive.svg'" />\r
                </button>\r
            </div>\r
        </div>\r
    </div>\r
    @if(selectedLayout === 'card'){\r
    <ng-container>\r
        <div class="patient-listing custom-scroll container-fluid p-0">\r
            @if (patientListData&&patientListData.length) {\r
            @for (patient of patientListData; track patient;let i = $index)\r
            {\r
            <div class="list-item" [class.selected]="selectedIndex === i">\r
                <div class="patientContentCard">\r
                    <div class="header">\r
                        <div class="profile" id="patientProfileCard">\r
                            <div class="pic" [ngStyle]="{'background': patientGradients[i]}">\r
                                <span>{{ patient?.name | initials}}</span>\r
                            </div>\r
                            <div class="detail">\r
                                <p class="name" *ngIf="patient?.name" [matTooltip]="patient.name">{{ patient.name }}</p>\r
\r
                                <p class="id-gender-age d-flex align-items-center">\r
                                    <ng-container *ngIf="patient?.patient_id">\r
                                        <span class="id">ID: {{ patient.patient_id }}</span>\r
                                        <span *ngIf="patient.gender || patient.age">|</span>\r
                                    </ng-container>\r
\r
                                    <ng-container *ngIf="patient?.gender">\r
                                        <span class="gender">{{ patient.gender | titlecase }}</span>\r
                                        <span *ngIf="patient.age">,</span>\r
                                    </ng-container>\r
\r
                                    <ng-container *ngIf="patient?.age">\r
                                        <span class="age" style="margin-left:3px;">{{ patient.age }} years</span>\r
                                    </ng-container>\r
                                </p>\r
                            </div>\r
\r
                        </div>\r
                    </div>\r
                    <div class="blood-height-weight">\r
                        <div class="blood">\r
                            <div class="title">Blood</div>\r
                            <div class="value">{{ patient?.blood?patient?.blood:'--' }}</div>\r
                        </div>\r
                        <div class="height">\r
                            <div class="title">Height</div>\r
                            <div class="value">{{ patient?.height?patient?.height + 'cm':'-- ' }}</div>\r
                        </div>\r
                        <div class="weight">\r
                            <div class="title">Weight</div>\r
                            <div class="value">{{ patient?.weight?patient?.weight + 'Kg':'-- ' }}</div>\r
                        </div>\r
                    </div>\r
                    <div class="visit-type">\r
                        <div class="visit">\r
                            <div class="title">Last Visit:</div>\r
                            <div class="value">\r
                                {{patient?.lastvisit !== 'Invalid Date' ? (patient?.lastvisit):'---' }}\r
                            </div>\r
                        </div>\r
                        <div class="type">\r
                            <div class="title">Patient Type:</div>\r
                            <div class="value">{{ patient?.patient_type !== 'Not Defined'? patient?.patient_type : '---'\r
                                }}</div>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <div class="cardAction">\r
                    <button class="actionbtn btn" (click)="startNewConsulation(patient,i)"\r
                        [ngStyle]="{width: !patient?.last_consultation_id && '50%'}">\r
                        <img src="assets/icons/consultation.svg" alt=""><span class="mb-0 subtitle">Start\r
                            Consultation</span>\r
                    </button>\r
                    @if(patient?.last_consultation_id){\r
                    <button class="actionbtn btn" (click)="showConsulatation(patient)">\r
                        <img src="assets/icons/note-add.svg" alt=""><span class="mb-0 subtitle">Consultation\r
                            History</span>\r
                    </button>\r
                    }\r
                    <button class="actionbtn btn" [matMenuTriggerFor]="showDetailMenu"\r
                        [ngStyle]="{width: !patient?.last_consultation_id && '50%'}">\r
                        <img src="assets/icons/vertical-dots.svg" alt=""><span class="mb-0 subtitle">More</span>\r
                    </button>\r
                    <mat-menu #showDetailMenu="matMenu" yPosition="above" xPosition="before" class="showMoreMenu">\r
                        @if(patient?.last_consultation_id){\r
                        <button type="button" (click)="startNewSession(patient)" mat-menu-item id="newRecording"\r
                            class="newRecording">Start New\r
                            Recording</button>\r
                        }\r
                        <button mat-menu-item (click)="editPatientDetails(i, patient)" id="editPatientDetails"\r
                            class="editPatientDetails">\r
                            <span>Edit Patient Details</span>\r
                        </button>\r
\r
                        <button mat-menu-item (click)="removePatient(patient)" id="removePatient" class="removePatient">\r
                            <span>Remove</span>\r
                        </button>\r
                    </mat-menu>\r
                </div>\r
            </div>\r
            }\r
            }@else{\r
            <div class="noRecord-Found d-flex justify-content-center align-items-center flex-column p-2 w-100">\r
                <h1 class="welcomeMsg font72-700 m-0 pb-1 pt-4">Hi <span\r
                        class="doctorName">{{authService.userData$().full_name}}</span></h1>\r
                <p class="welcomeDescription font35-500 m-0">You don't have any patients yet!</p>\r
            </div>\r
            }\r
        </div>\r
    </ng-container>\r
    }@else {\r
    <ng-container>\r
        <!-- tableView -->\r
        <div class="tableLayout custom-scroll">\r
            <table mat-table [dataSource]="dataSource" matSort class="patientLisiting"\r
                *ngIf="dataSource?.length > 0; else noDataTemplate">\r
                <ng-container matColumnDef="PatientName">\r
                    <th mat-header-cell *matHeaderCellDef class="body-bold"> Patient Name </th>\r
                    <td mat-cell *matCellDef="let element; let i = index;" class="body-medium">\r
                        <div class="patientName d-flex align-items-center">\r
                            <span>{{element.name|| '--'}} </span>\r
                        </div>\r
                    </td>\r
                </ng-container>\r
                <ng-container matColumnDef="PatientId">\r
                    <th mat-header-cell *matHeaderCellDef class="body-bold"> Patient Id </th>\r
                    <td mat-cell *matCellDef="let element" class="body-medium"> {{element.patient_id}} </td>\r
                </ng-container>\r
\r
                <!-- Weight Column -->\r
\r
                <!-- Symbol Column -->\r
\r
\r
                <ng-container matColumnDef="Gender">\r
                    <th mat-header-cell *matHeaderCellDef class="body-bold"> Gender </th>\r
                    <td mat-cell *matCellDef="let element" class="body-medium">\r
                        {{element.gender}}\r
                    </td>\r
                </ng-container>\r
\r
                <ng-container matColumnDef="Age">\r
                    <th mat-header-cell *matHeaderCellDef class="body-bold"> Age (Yrs) </th>\r
                    <td mat-cell *matCellDef="let element" class="body-medium">\r
                        {{element.age || '--'}}\r
                    </td>\r
                </ng-container>\r
\r
                <ng-container matColumnDef="Blood">\r
                    <th mat-header-cell *matHeaderCellDef class="body-bold"> Blood </th>\r
                    <td mat-cell *matCellDef="let element" class="body-medium">\r
                        {{element.blood}}\r
                    </td>\r
                </ng-container>\r
\r
                <ng-container matColumnDef="Weight">\r
                    <th mat-header-cell *matHeaderCellDef class="body-bold"> Weight (kg) </th>\r
                    <td mat-cell *matCellDef="let element" class="body-medium">\r
                        {{element.weight || '--'}}\r
                    </td>\r
                </ng-container>\r
\r
                <ng-container matColumnDef="Consultations">\r
                    <th mat-header-cell *matHeaderCellDef class="body-bold"> Consultations </th>\r
                    <td mat-cell *matCellDef="let element" class="body-medium">\r
                        {{element.consultation_count}}\r
                    </td>\r
                </ng-container>\r
\r
                <ng-container matColumnDef="PatientType">\r
                    <th mat-header-cell *matHeaderCellDef class="body-bold"> Patient Type </th>\r
                    <td mat-cell *matCellDef="let element" class="body-medium">\r
                        {{element.patient_type !== 'Not Defined' ? element.patient_type:'---' }}\r
                    </td>\r
                </ng-container>\r
\r
                <ng-container matColumnDef="Lastvisit">\r
                    <th mat-header-cell *matHeaderCellDef class="body-bold">Last Visit</th>\r
                    <td mat-cell *matCellDef="let element" class="body-medium">\r
                        {{element.lastvisit !== 'Invalid Date' ? (element.lastvisit):'---'}}\r
                    </td>\r
                </ng-container>\r
\r
                <ng-container matColumnDef="LastActivity">\r
                    <th mat-header-cell *matHeaderCellDef class="body-bold">Last Activity </th>\r
                    <td mat-cell *matCellDef="let element" class="body-medium">\r
                        {{element.last_activity}}\r
                    </td>\r
                </ng-container>\r
\r
                <ng-container matColumnDef="Action">\r
                    <th mat-header-cell *matHeaderCellDef class="body-bold"> Action </th>\r
                    <td mat-cell *matCellDef="let element; let i = index;" class="body-medium">\r
                        <button class="btn" [matMenuTriggerFor]="showDetailMenu">\r
                            <img src="assets/icons/Union.svg" alt="more" />\r
                        </button>\r
\r
                        <mat-menu #showDetailMenu="matMenu" yPosition="below" xPosition="after" class="showMoreMenu">\r
                            @if(element.last_consultation_id){\r
                            <button mat-menu-item (click)="showConsulatation(element)" id="consultationhistroy"\r
                                class="consultationhistroy">\r
                                <span>Show Consultation History</span>\r
                            </button>\r
                            }\r
                            <button mat-menu-item (click)="editPatientDetails(i, element)" id="editPatientDetails"\r
                                class="editPatientDetails">\r
                                <span>Edit Patient Details</span>\r
                            </button>\r
                            @if(element.last_consultation_id){\r
                            <button type="button" (click)="startNewSession(element)" mat-menu-item id="newRecording"\r
                                class="newRecording">Start New\r
                                Recording</button>\r
                            }\r
                            <!-- @if(patient?.is_today){\r
                                        }@else if(!patient?.is_today){\r
                                        } -->\r
                            <button type="button" (click)="startNewConsulation(element,i)"\r
                                class="new-consultationBtn btn" mat-menu-item id="newConsultation">Start New\r
                                Consultation</button>\r
                            <button mat-menu-item (click)="removePatient(element)" id="removePatient"\r
                                class="removePatient">\r
                                <span>Remove</span>\r
                            </button>\r
                        </mat-menu>\r
                    </td>\r
                </ng-container>\r
                <!-- <ng-container matColumnDef="Audio">\r
                      <th mat-header-cell *matHeaderCellDef> Audio </th>\r
                      <td mat-cell *matCellDef="let element">\r
                        <audio controls>\r
                          <source [src]="element.file_url" type="audio/mp3">\r
                        </audio>\r
                      </td>\r
                    </ng-container> -->\r
\r
                <tr mat-header-row *matHeaderRowDef="tableColumn"></tr>\r
                <tr mat-row *matRowDef="let row; columns: tableColumn;" [id]="row.id"></tr>\r
            </table>\r
            <ng-template #noDataTemplate>\r
                <div class="noRecord-Found d-flex justify-content-center align-items-center flex-column p-2 w-100">\r
                    <h1 class="welcomeMsg font72-700 m-0 pb-1 pt-4">Hi <span\r
                            class="doctorName">{{authService.userData$().full_name}}</span></h1>\r
                    <p class="welcomeDescription font35-500 m-0">You don't have any patient yet!</p>\r
                </div>\r
            </ng-template>\r
        </div>\r
    </ng-container>\r
    }\r
\r
\r
\r
    <!-- Pagination -->\r
    <mat-paginator [length]="totalItem" [pageSize]="pageSize" (page)="onPageChange($event)"></mat-paginator>\r
    <div class="search-term">\r
        @if(!isShowForm){\r
        }@else {\r
        <ng-container>\r
            <div class="consultationFormWrapper">\r
                <app-patient-form [formStatus]="formStatus" [processStatus]="processStatus"\r
                    [patientDetails]="patientPayload" (refereshPatientList)="refershList($event)"\r
                    [componentType]="componentType"></app-patient-form>\r
            </div>\r
        </ng-container>\r
        }\r
    </div>\r
</div>\r
\r
\r
\r
<!-- Delete confirmation popup -->\r
\r
<ng-template #deletePatientConfirmation>\r
    <div class="deleteConfirmationModal">\r
        <div class="modalHeader d-flex align-items-center justify-content-between">\r
            <h1 class="headline-medium">Remove Patient</h1>\r
            <button class="closeBtn btn" id="closeDelete" mat-dialog-close>\r
                <img src="assets/icons/close.svg" />\r
            </button>\r
        </div>\r
        <div class="modalBody">\r
            <img src="assets/icons/trash.svg" />\r
            <p class="body-medium">Are you sure you want to remove</p>\r
            <p class="body-medium"><span class="patientDetails" hidden>Patient_ID</span>&nbsp;&nbsp;<span\r
                    class="patientDetails">{{deletePatientName}}</span></p>\r
            <p class="body">On confirmation, we will remove all related patient consultations, generated outputs,\r
                reports\r
                and other details. Please note this action cannot be reversed.</p>\r
        </div>\r
        <div class="modalFooter">\r
            <div class="ctaWrapper d-flex align-items-center justify-content-end">\r
                <button class="cancelBtn" mat-dialog-close>\r
                    <p class="body-medium mb-0">Cancel</p>\r
                </button>\r
                <button class="deleteBtn" [mat-dialog-close]="true">\r
                    <p class="body-medium mb-0">Delete</p>\r
                </button>\r
            </div>\r
        </div>\r
    </div>\r
</ng-template>\r
\r
\r
<!-- add Patient -->\r
<ng-template #addPatientConfirmation>\r
    <app-patient-form [formStatus]="formStatus" [processStatus]="processStatus" [patientDetails]="patientPayload"\r
        (refereshPatientList)="refershList($event)" [componentType]="componentType"\r
        (emitPatientDetails)="updateDetails($event)"></app-patient-form>\r
</ng-template>\r
<!-- edit patient -->\r
<ng-template #editPatientConfirmation>\r
    <app-patient-form [formStatus]="formStatus" [processStatus]="processStatus" [patientDetails]="patientPayload"\r
        (refereshPatientList)="refershList($event)" [componentType]="componentType"\r
        (emitPatientDetails)="updateDetails($event)"></app-patient-form>\r
</ng-template>`, styles: ['/* src/app/doctor-conversation/dr-home/dr-home.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.home-patient-listing {\n  background-color: #F2F0F4;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid #EAE7EE;\n  height: 100%;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing {\n    overflow-y: auto;\n  }\n}\n.home-patient-listing .toolBar {\n  margin-bottom: 20px;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing .toolBar {\n    flex-wrap: wrap;\n  }\n}\n.home-patient-listing .toolBar .actionItems {\n  margin-left: auto;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing .toolBar .actionItems {\n    flex-wrap: wrap;\n  }\n}\n.home-patient-listing .toolBar .actionItems .activeFilterSelected {\n  padding: 10px 12px;\n  border: 1px solid #DBD6E1;\n  border-radius: 8px;\n  background-color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 56px;\n  color: #827198;\n}\n.home-patient-listing .toolBar .actionItems .filterButton {\n  position: relative;\n}\n.home-patient-listing .toolBar .actionItems .filterButton .filterCount {\n  position: absolute;\n  top: -4px;\n  right: -2px;\n  background-color: #DF3529;\n  color: #fff;\n  width: 20px;\n  height: 20px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n}\n.home-patient-listing .toolBar .actionItems .searchBarWrapper {\n  padding: 10px 12px;\n  background-color: #FCFCFD;\n  border: 1px solid #DBD6E1;\n  border-radius: 8px;\n  width: 650px;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing .toolBar .actionItems .searchBarWrapper {\n    width: 100%;\n    margin: 12px 0;\n  }\n}\n.home-patient-listing .toolBar .actionItems .searchBarWrapper .searchBar {\n  border: none;\n  width: 100%;\n}\n.home-patient-listing .toolBar .actionItems .searchBarWrapper .searchBar:focus {\n  border: none;\n  outline: none;\n}\n.home-patient-listing .toolBar .layoutWrapper {\n  margin-inline: 12px;\n  background-color: #fff;\n  border-radius: 8px;\n}\n.home-patient-listing .toolBar .layoutWrapper button {\n  background-color: #fff;\n  padding: 10px;\n  border-radius: 8px;\n  border: none;\n  transition: all 0.3s ease-in;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing .toolBar .layoutWrapper button {\n    margin-left: auto !important;\n  }\n}\n.home-patient-listing .toolBar .layoutWrapper button.active {\n  background-color: #ECE4FC;\n  border: none;\n}\n.home-patient-listing .toolBar .addPatientBtn {\n  padding: 10px;\n  background-color: #4121B3;\n  color: #fff;\n  border-radius: 8px;\n}\n.home-patient-listing .tableLayout {\n  height: calc(100% - 50px);\n  overflow: auto;\n}\n.home-patient-listing .tableLayout .patientLisiting .patientProfile {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background-color: red;\n  color: #fff;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  margin-right: 8px;\n}\n.home-patient-listing .patient-listing {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 18px;\n  height: 100%;\n  overflow-y: auto;\n  overflow-x: hidden;\n  align-content: flex-start;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing .patient-listing {\n    display: block;\n    overflow: auto;\n    height: unset;\n  }\n}\n.home-patient-listing .patient-listing .list-item {\n  background-color: #FCFCFD;\n  border: 1px solid #EAE7EE;\n  border-radius: 12px;\n  transition: all ease 0.5s;\n  position: relative;\n  flex: 0 0 422px;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing .patient-listing .list-item {\n    width: 100%;\n    max-width: 100%;\n    min-width: 100%;\n    margin: 12px 0;\n  }\n}\n.home-patient-listing .patient-listing .list-item:hover {\n  box-shadow: 0px 4px 25px 0px rgba(0, 0, 0, 0.2509803922);\n  border-color: #9973F0;\n}\n.home-patient-listing .patient-listing .list-item .patientContentCard {\n  padding: 19px 24px;\n}\n.home-patient-listing .patient-listing .list-item .header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  width: 100%;\n}\n.home-patient-listing .patient-listing .list-item .header .profile {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex: 0 0 100%;\n  overflow: hidden;\n}\n.home-patient-listing .patient-listing .list-item .header .profile .detail {\n  overflow: hidden;\n  width: 100%;\n}\n.home-patient-listing .patient-listing .list-item .header .profile .detail .name {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  margin: 0px;\n  color: #000000;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  width: calc(100% - 60px);\n}\n.home-patient-listing .patient-listing .list-item .header .profile .detail .id-gender-age {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n}\n.home-patient-listing .patient-listing .list-item .header .moreOption {\n  position: absolute;\n  top: 19px;\n  right: 24px;\n  background-color: #FAF9FB;\n  border-radius: 8px;\n}\n.home-patient-listing .patient-listing .list-item .blood-height-weight {\n  display: flex;\n  gap: 8px;\n  margin-top: 4px;\n}\n.home-patient-listing .patient-listing .list-item .blood-height-weight .blood,\n.home-patient-listing .patient-listing .list-item .blood-height-weight .weight,\n.home-patient-listing .patient-listing .list-item .blood-height-weight .height {\n  width: 116.67px;\n  height: 61px;\n  border-radius: 12px;\n  padding: 6px 10px;\n  background-color: #F7F4FE;\n}\n.home-patient-listing .patient-listing .list-item .blood-height-weight .blood .title,\n.home-patient-listing .patient-listing .list-item .blood-height-weight .weight .title,\n.home-patient-listing .patient-listing .list-item .blood-height-weight .height .title {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #554864;\n  text-align: left;\n}\n.home-patient-listing .patient-listing .list-item .blood-height-weight .blood .value,\n.home-patient-listing .patient-listing .list-item .blood-height-weight .weight .value,\n.home-patient-listing .patient-listing .list-item .blood-height-weight .height .value {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #000000;\n}\n.home-patient-listing .patient-listing .list-item .visit-type {\n  display: flex;\n  margin: 12px 0px;\n  gap: 20px;\n}\n.home-patient-listing .patient-listing .list-item .visit-type .visit,\n.home-patient-listing .patient-listing .list-item .visit-type .type {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n}\n.home-patient-listing .patient-listing .list-item .visit-type .visit .title,\n.home-patient-listing .patient-listing .list-item .visit-type .type .title {\n  color: #554864;\n}\n.home-patient-listing .patient-listing .list-item .visit-type .visit .value,\n.home-patient-listing .patient-listing .list-item .visit-type .type .value {\n  color: #A5666C;\n}\n.home-patient-listing .patient-listing .list-item .start-new-consultation button {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #592DE8;\n  background-color: transparent;\n  border: none;\n}\n.home-patient-listing .patient-listing .no-record-found {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n}\n.home-patient-listing .patient-listing .cardAction {\n  border-top: 1px solid #E3DFE7;\n}\n.home-patient-listing .patient-listing .cardAction .actionbtn {\n  padding: 12px;\n  color: #592DE8;\n  border-right: 1px solid #E3DFE7;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing .patient-listing .cardAction .actionbtn {\n    display: block;\n    width: 100%;\n    text-align: left;\n  }\n}\n.home-patient-listing .patient-listing .cardAction .actionbtn:last-of-type {\n  border-right: 0;\n}\n.home-patient-listing .patient-listing .cardAction .actionbtn img {\n  margin-right: 8px;\n}\n.home-patient-listing .search-term {\n  position: fixed;\n  width: 850px;\n  left: 50%;\n  transform: translate(-50%);\n  bottom: 24px;\n  z-index: 99;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing .search-term {\n    transform: translate(0);\n  }\n}\n.home-patient-listing .search-term .input-field {\n  width: 100%;\n  position: relative;\n}\n.home-patient-listing .search-term .input-field .go {\n  position: absolute;\n  top: 0px;\n  right: 0px;\n  padding: 4px;\n  cursor: pointer;\n}\n.home-patient-listing .search-term .input-field .ai {\n  position: absolute;\n  top: 14px;\n  left: 14px;\n}\n.home-patient-listing .search-term .input-field input {\n  height: 40px;\n  padding: 24px 24px 24px 40px;\n  border: 2px solid #827198;\n  border-radius: 8px;\n  width: 100%;\n  outline: none;\n}\n.home-patient-listing .search-term .consultationFormWrapper {\n  border: 2px solid #827198;\n  border-radius: 8px;\n  padding: 8px;\n  background-color: #fff;\n}\n.home-patient-listing .search-term .consultationFormWrapper form {\n  background-color: #FCFCFD;\n  padding: 12px;\n}\n.home-patient-listing .search-term .consultationFormWrapper .ctaWrapper {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  justify-content: flex-end;\n}\n.home-patient-listing .search-term .consultationFormWrapper .ctaWrapper .clearAll {\n  color: #4121B3;\n  padding: 10px 24px;\n}\n.home-patient-listing .welcomeMsg {\n  background:\n    linear-gradient(\n      to right,\n      #592DE8,\n      #B8858A);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  margin-bottom: 4px;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing .welcomeMsg {\n    font-size: 3.2rem;\n    text-align: center;\n  }\n}\n.home-patient-listing .welcomeDescription {\n  color: #827198;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing .welcomeDescription {\n    font-size: 2rem;\n    text-align: center;\n  }\n}\n.profile-circule,\n.home-patient-listing .patient-listing .list-item .header .profile .pic {\n  flex: 0 0 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: center;\n  color: #fff;\n}\n.selected {\n  box-shadow: 0px 4px 25px 0px rgba(0, 0, 0, 0.2509803922);\n  border-color: #9973F0 !important;\n  background: white !important;\n}\n.deleteConfirmationModal .modalHeader {\n  padding: 10px 12px;\n  border-bottom: 1px solid #E3DFE7;\n}\n.deleteConfirmationModal .modalBody {\n  text-align: center;\n  padding: 24px;\n}\n.deleteConfirmationModal .modalBody .patientDetails {\n  color: #4121B3;\n}\n.deleteConfirmationModal .modalFooter {\n  padding: 12px;\n}\n.deleteConfirmationModal .modalFooter .ctaWrapper {\n  gap: 8px;\n}\n.deleteConfirmationModal .modalFooter .ctaWrapper .cancelBtn,\n.deleteConfirmationModal .modalFooter .ctaWrapper .deleteBtn {\n  border: none;\n  padding: 8px 20px;\n  border-radius: 8px;\n}\n.deleteConfirmationModal .modalFooter .ctaWrapper .cancelBtn {\n  color: #4121B3;\n  background-color: transparent;\n}\n.deleteConfirmationModal .modalFooter .ctaWrapper .deleteBtn {\n  background-color: #4121B3;\n  color: #fff;\n}\n'] }]
  }], () => [{ type: Router }, { type: ConversationService }, { type: EncryptionService }, { type: ToasterService }, { type: PatientService }], { deletePatientConfirmation: [{
    type: ViewChild,
    args: ["deletePatientConfirmation", { static: true }]
  }], editPatientConfirmation: [{
    type: ViewChild,
    args: ["editPatientConfirmation", { static: true }]
  }], addPatientConfirmation: [{
    type: ViewChild,
    args: ["addPatientConfirmation", { static: true }]
  }], picker: [{
    type: ViewChild,
    args: ["picker"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrHomeComponent, { className: "DrHomeComponent", filePath: "src/app/doctor-conversation/dr-home/dr-home.component.ts", lineNumber: 34 });
})();
export {
  DrHomeComponent
};
