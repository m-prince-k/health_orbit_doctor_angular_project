import {
  DrConsultationComponent,
  PatientFormComponent,
  PatientFormService,
  conversationOptions
} from "./chunk-56HONLXA.js";
import {
  InitialsPipe
} from "./chunk-72P3C2Y3.js";
import {
  ConversationService
} from "./chunk-G3IF7JRF.js";
import {
  RecodingService
} from "./chunk-VQZUYEER.js";
import {
  DateService
} from "./chunk-LJXU3UNR.js";
import {
  PatientService
} from "./chunk-TPMY74XM.js";
import "./chunk-DI32CTKY.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatDialog,
  MatDialogClose,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatMenu,
  MatMenuItem,
  MatMenuTrigger,
  MatRow,
  MatRowDef,
  MatSort,
  MatTable,
  MatTooltip,
  NgControlStatus,
  NgControlStatusGroup,
  SharedModule,
  ToasterService,
  Validators,
  ɵNgNoValidate
} from "./chunk-B2CTN77N.js";
import "./chunk-U2OHEHOU.js";
import {
  EncryptionService
} from "./chunk-FIL5LHZH.js";
import {
  Router
} from "./chunk-RGVM6YLI.js";
import {
  NgIf,
  NgStyle,
  TitleCasePipe
} from "./chunk-IM4TJEU5.js";
import {
  ChangeDetectorRef,
  Subject,
  debounceTime,
  inject,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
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
} from "./chunk-5IRMTUZH.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-CIDBZ36H.js";

// src/app/doctor-conversation/dr-home/dr-home.component.ts
var _c0 = ["deletePatientConfirmation"];
var _c1 = ["editPatientConfirmation"];
var _c2 = ["addPatientConfirmation"];
var _c3 = (a0) => ({ "background": a0 });
function DrHomeComponent_Conditional_24_Conditional_2_For_1_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 57);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_24_Conditional_2_For_1_Conditional_63_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const patient_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r5 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r5.startNewSession(patient_r4));
    });
    \u0275\u0275text(1, "Start New Recording");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_24_Conditional_2_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27)(2, "div", 28)(3, "div", 29)(4, "div", 30)(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 31)(9, "p", 32);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 33)(12, "span", 34);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275text(14, "|");
    \u0275\u0275elementStart(15, "span", 35);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18, " , ");
    \u0275\u0275elementStart(19, "span", 36);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(21, "div", 37)(22, "div", 38)(23, "div", 39);
    \u0275\u0275text(24, "Blood");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 40);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 41)(28, "div", 39);
    \u0275\u0275text(29, "Height");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 40);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 42)(33, "div", 39);
    \u0275\u0275text(34, "Weight");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 40);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(37, "div", 43)(38, "div", 44)(39, "div", 39);
    \u0275\u0275text(40, "Last Visit:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 40);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 45)(44, "div", 39);
    \u0275\u0275text(45, "Patient Type:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div", 40);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(48, "div", 46)(49, "button", 47);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_24_Conditional_2_For_1_Template_button_click_49_listener() {
      const ctx_r2 = \u0275\u0275restoreView(_r2);
      const patient_r4 = ctx_r2.$implicit;
      const \u0275$index_51_r5 = ctx_r2.$index;
      const ctx_r5 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r5.startNewConsulation(patient_r4, \u0275$index_51_r5));
    });
    \u0275\u0275element(50, "img", 48);
    \u0275\u0275elementStart(51, "span", 49);
    \u0275\u0275text(52, "Start Consultation");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "button", 47);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_24_Conditional_2_For_1_Template_button_click_53_listener() {
      const patient_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r5 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r5.showConsulatation(patient_r4));
    });
    \u0275\u0275element(54, "img", 50);
    \u0275\u0275elementStart(55, "span", 49);
    \u0275\u0275text(56, "Consultation History");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "button", 51);
    \u0275\u0275element(58, "img", 52);
    \u0275\u0275elementStart(59, "span", 49);
    \u0275\u0275text(60, "More");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "mat-menu", 53, 3);
    \u0275\u0275template(63, DrHomeComponent_Conditional_24_Conditional_2_For_1_Conditional_63_Template, 2, 0, "button", 54);
    \u0275\u0275elementStart(64, "button", 55);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_24_Conditional_2_For_1_Template_button_click_64_listener() {
      const ctx_r7 = \u0275\u0275restoreView(_r2);
      const patient_r4 = ctx_r7.$implicit;
      const \u0275$index_51_r5 = ctx_r7.$index;
      const ctx_r5 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r5.editPatientDetails(\u0275$index_51_r5, patient_r4));
    });
    \u0275\u0275elementStart(65, "span");
    \u0275\u0275text(66, "Edit Patient Details");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "button", 56);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_24_Conditional_2_For_1_Template_button_click_67_listener() {
      const patient_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r5 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r5.removePatient(patient_r4));
    });
    \u0275\u0275elementStart(68, "span");
    \u0275\u0275text(69, "Remove");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const patient_r4 = ctx.$implicit;
    const \u0275$index_51_r5 = ctx.$index;
    const showDetailMenu_r9 = \u0275\u0275reference(62);
    const ctx_r5 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("selected", ctx_r5.selectedIndex === \u0275$index_51_r5);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(20, _c3, ctx_r5.patientGradients[\u0275$index_51_r5]));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 16, patient_r4 == null ? null : patient_r4.name));
    \u0275\u0275advance(3);
    \u0275\u0275property("matTooltip", (patient_r4 == null ? null : patient_r4.name) && (patient_r4 == null ? null : patient_r4.name));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate((patient_r4 == null ? null : patient_r4.name) ? patient_r4 == null ? null : patient_r4.name : "Patient name");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("ID: ", (patient_r4 == null ? null : patient_r4.patient_id) ? patient_r4 == null ? null : patient_r4.patient_id : "--", "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 18, (patient_r4 == null ? null : patient_r4.gender) ? patient_r4 == null ? null : patient_r4.gender : "--"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate((patient_r4 == null ? null : patient_r4.age) ? (patient_r4 == null ? null : patient_r4.age) + "years" : "--");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate((patient_r4 == null ? null : patient_r4.blood) ? patient_r4 == null ? null : patient_r4.blood : "--");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((patient_r4 == null ? null : patient_r4.height) ? (patient_r4 == null ? null : patient_r4.height) + "cm" : "-- ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((patient_r4 == null ? null : patient_r4.weight) ? (patient_r4 == null ? null : patient_r4.weight) + "Kg" : "-- ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", (patient_r4 == null ? null : patient_r4.lastvisit) !== "Invalid Date" ? patient_r4 == null ? null : patient_r4.lastvisit : "---", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((patient_r4 == null ? null : patient_r4.patient_type) !== "Not Defined" ? patient_r4 == null ? null : patient_r4.patient_type : "---");
    \u0275\u0275advance(10);
    \u0275\u0275property("matMenuTriggerFor", showDetailMenu_r9);
    \u0275\u0275advance(6);
    \u0275\u0275conditional((patient_r4 == null ? null : patient_r4.last_consultation_id) ? 63 : -1);
  }
}
function DrHomeComponent_Conditional_24_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrHomeComponent_Conditional_24_Conditional_2_For_1_Template, 70, 22, "div", 25, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r5.patientListData);
  }
}
function DrHomeComponent_Conditional_24_Conditional_3_Template(rf, ctx) {
}
function DrHomeComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 24);
    \u0275\u0275template(2, DrHomeComponent_Conditional_24_Conditional_2_Template, 2, 0)(3, DrHomeComponent_Conditional_24_Conditional_3_Template, 0, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r5.patientListData && ctx_r5.patientListData.length ? 2 : 3);
  }
}
function DrHomeComponent_Conditional_25_table_2_th_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 76);
    \u0275\u0275text(1, " Patient Id ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_25_table_2_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r10.patient_id, " ");
  }
}
function DrHomeComponent_Conditional_25_table_2_th_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 76);
    \u0275\u0275text(1, " Patient Name ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_25_table_2_td_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 77)(1, "div", 78)(2, "span", 79);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "initials");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r11 = ctx.$implicit;
    const i_r12 = ctx.index;
    const ctx_r5 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(5, _c3, ctx_r5.patientGradients[i_r12]));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(4, 3, element_r11.patientName), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", element_r11.name, " ");
  }
}
function DrHomeComponent_Conditional_25_table_2_th_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 76);
    \u0275\u0275text(1, " Gender ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_25_table_2_td_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r13.gender, " ");
  }
}
function DrHomeComponent_Conditional_25_table_2_th_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 76);
    \u0275\u0275text(1, " Age (Yrs) ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_25_table_2_td_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r14 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r14.age || "--", " ");
  }
}
function DrHomeComponent_Conditional_25_table_2_th_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 76);
    \u0275\u0275text(1, " Blood ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_25_table_2_td_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r15 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r15.blood, " ");
  }
}
function DrHomeComponent_Conditional_25_table_2_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 76);
    \u0275\u0275text(1, " Weight (kg) ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_25_table_2_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r16 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r16.weight || "--", " ");
  }
}
function DrHomeComponent_Conditional_25_table_2_th_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 76);
    \u0275\u0275text(1, " Consultations ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_25_table_2_td_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r17 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r17.consultation_count, " ");
  }
}
function DrHomeComponent_Conditional_25_table_2_th_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 76);
    \u0275\u0275text(1, " Patient Type ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_25_table_2_td_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r18 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r18.patient_type !== "Not Defined" ? element_r18.patient_type : "---", " ");
  }
}
function DrHomeComponent_Conditional_25_table_2_th_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 76);
    \u0275\u0275text(1, "Last Visit");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_25_table_2_td_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r19 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r19.lastvisit !== "Invalid Date" ? element_r19.lastvisit : "---", " ");
  }
}
function DrHomeComponent_Conditional_25_table_2_th_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 76);
    \u0275\u0275text(1, "Last Activity ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_25_table_2_td_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r20 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r20.last_activity, " ");
  }
}
function DrHomeComponent_Conditional_25_table_2_th_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 76);
    \u0275\u0275text(1, " Action ");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_25_table_2_td_33_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 85);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_25_table_2_td_33_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r22);
      const element_r23 = \u0275\u0275nextContext().$implicit;
      const ctx_r5 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r5.showConsulatation(element_r23));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Show Consultation History");
    \u0275\u0275elementEnd()();
  }
}
function DrHomeComponent_Conditional_25_table_2_td_33_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 57);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_25_table_2_td_33_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r26);
      const element_r23 = \u0275\u0275nextContext().$implicit;
      const ctx_r5 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r5.startNewSession(element_r23));
    });
    \u0275\u0275text(1, "Start New Recording");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_25_table_2_td_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 77)(1, "button", 80);
    \u0275\u0275element(2, "img", 81);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-menu", 82, 3);
    \u0275\u0275template(5, DrHomeComponent_Conditional_25_table_2_td_33_Conditional_5_Template, 3, 0, "button", 83);
    \u0275\u0275elementStart(6, "button", 55);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_25_table_2_td_33_Template_button_click_6_listener() {
      const ctx_r23 = \u0275\u0275restoreView(_r21);
      const element_r23 = ctx_r23.$implicit;
      const i_r25 = ctx_r23.index;
      const ctx_r5 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r5.editPatientDetails(i_r25, element_r23));
    });
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "Edit Patient Details");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, DrHomeComponent_Conditional_25_table_2_td_33_Conditional_9_Template, 2, 0, "button", 54);
    \u0275\u0275elementStart(10, "button", 84);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_25_table_2_td_33_Template_button_click_10_listener() {
      const ctx_r26 = \u0275\u0275restoreView(_r21);
      const element_r23 = ctx_r26.$implicit;
      const i_r25 = ctx_r26.index;
      const ctx_r5 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r5.startNewConsulation(element_r23, i_r25));
    });
    \u0275\u0275text(11, "Start New Consultation");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 56);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_25_table_2_td_33_Template_button_click_12_listener() {
      const element_r23 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r5 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r5.removePatient(element_r23));
    });
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14, "Remove");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const element_r23 = ctx.$implicit;
    const showDetailMenu_r28 = \u0275\u0275reference(4);
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", showDetailMenu_r28);
    \u0275\u0275advance(4);
    \u0275\u0275conditional((element_r23 == null ? null : element_r23.lastConsultationId) ? 5 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional((element_r23 == null ? null : element_r23.lastConsultationId) ? 9 : -1);
  }
}
function DrHomeComponent_Conditional_25_table_2_tr_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 86);
  }
}
function DrHomeComponent_Conditional_25_table_2_tr_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 87);
  }
  if (rf & 2) {
    const row_r29 = ctx.$implicit;
    \u0275\u0275property("id", row_r29.id);
  }
}
function DrHomeComponent_Conditional_25_table_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 60);
    \u0275\u0275elementContainerStart(1, 61);
    \u0275\u0275template(2, DrHomeComponent_Conditional_25_table_2_th_2_Template, 2, 0, "th", 62)(3, DrHomeComponent_Conditional_25_table_2_td_3_Template, 2, 1, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(4, 64);
    \u0275\u0275template(5, DrHomeComponent_Conditional_25_table_2_th_5_Template, 2, 0, "th", 62)(6, DrHomeComponent_Conditional_25_table_2_td_6_Template, 6, 7, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(7, 65);
    \u0275\u0275template(8, DrHomeComponent_Conditional_25_table_2_th_8_Template, 2, 0, "th", 62)(9, DrHomeComponent_Conditional_25_table_2_td_9_Template, 2, 1, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(10, 66);
    \u0275\u0275template(11, DrHomeComponent_Conditional_25_table_2_th_11_Template, 2, 0, "th", 62)(12, DrHomeComponent_Conditional_25_table_2_td_12_Template, 2, 1, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(13, 67);
    \u0275\u0275template(14, DrHomeComponent_Conditional_25_table_2_th_14_Template, 2, 0, "th", 62)(15, DrHomeComponent_Conditional_25_table_2_td_15_Template, 2, 1, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(16, 68);
    \u0275\u0275template(17, DrHomeComponent_Conditional_25_table_2_th_17_Template, 2, 0, "th", 62)(18, DrHomeComponent_Conditional_25_table_2_td_18_Template, 2, 1, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(19, 69);
    \u0275\u0275template(20, DrHomeComponent_Conditional_25_table_2_th_20_Template, 2, 0, "th", 62)(21, DrHomeComponent_Conditional_25_table_2_td_21_Template, 2, 1, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(22, 70);
    \u0275\u0275template(23, DrHomeComponent_Conditional_25_table_2_th_23_Template, 2, 0, "th", 62)(24, DrHomeComponent_Conditional_25_table_2_td_24_Template, 2, 1, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(25, 71);
    \u0275\u0275template(26, DrHomeComponent_Conditional_25_table_2_th_26_Template, 2, 0, "th", 62)(27, DrHomeComponent_Conditional_25_table_2_td_27_Template, 2, 1, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(28, 72);
    \u0275\u0275template(29, DrHomeComponent_Conditional_25_table_2_th_29_Template, 2, 0, "th", 62)(30, DrHomeComponent_Conditional_25_table_2_td_30_Template, 2, 1, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(31, 73);
    \u0275\u0275template(32, DrHomeComponent_Conditional_25_table_2_th_32_Template, 2, 0, "th", 62)(33, DrHomeComponent_Conditional_25_table_2_td_33_Template, 15, 3, "td", 63);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(34, DrHomeComponent_Conditional_25_table_2_tr_34_Template, 1, 0, "tr", 74)(35, DrHomeComponent_Conditional_25_table_2_tr_35_Template, 1, 1, "tr", 75);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275property("dataSource", ctx_r5.dataSource);
    \u0275\u0275advance(34);
    \u0275\u0275property("matHeaderRowDef", ctx_r5.tableColumn);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r5.tableColumn);
  }
}
function DrHomeComponent_Conditional_25_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 88)(1, "p", 89);
    \u0275\u0275text(2, "No data found");
    \u0275\u0275elementEnd()();
  }
}
function DrHomeComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 58);
    \u0275\u0275template(2, DrHomeComponent_Conditional_25_table_2_Template, 36, 3, "table", 59)(3, DrHomeComponent_Conditional_25_ng_template_3_Template, 3, 0, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const noDataTemplate_r30 = \u0275\u0275reference(4);
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r5.dataSource == null ? null : ctx_r5.dataSource.length) > 0)("ngIfElse", noDataTemplate_r30);
  }
}
function DrHomeComponent_Conditional_27_Template(rf, ctx) {
}
function DrHomeComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 90)(2, "app-patient-form", 91);
    \u0275\u0275listener("refereshPatientList", function DrHomeComponent_Conditional_28_Template_app_patient_form_refereshPatientList_2_listener($event) {
      \u0275\u0275restoreView(_r31);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.refershList($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("formStatus", ctx_r5.formStatus)("processStatus", ctx_r5.processStatus)("patientDetails", ctx_r5.patientPayload)("componentType", ctx_r5.componentType);
  }
}
function DrHomeComponent_ng_template_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 92)(1, "div", 93)(2, "h1", 94);
    \u0275\u0275text(3, "Remove Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 95);
    \u0275\u0275element(5, "img", 96);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 97);
    \u0275\u0275element(7, "img", 98);
    \u0275\u0275elementStart(8, "p", 99);
    \u0275\u0275text(9, "Are you sure you want to remove");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 99)(11, "span", 100);
    \u0275\u0275text(12, "Patient_ID");
    \u0275\u0275elementEnd();
    \u0275\u0275text(13, "\xA0\xA0");
    \u0275\u0275elementStart(14, "span", 7);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "p", 101);
    \u0275\u0275text(17, "On confirmation, we will remove all related patient consultations, generated outputs, reports and other details. Please note this action cannot be reversed.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 102)(19, "div", 103)(20, "button", 104)(21, "p", 105);
    \u0275\u0275text(22, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "button", 106)(24, "p", 105);
    \u0275\u0275text(25, "Delete");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275textInterpolate(ctx_r5.deletePatientName);
    \u0275\u0275advance(8);
    \u0275\u0275property("mat-dialog-close", true);
  }
}
function DrHomeComponent_ng_template_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-patient-form", 107);
    \u0275\u0275listener("refereshPatientList", function DrHomeComponent_ng_template_31_Template_app_patient_form_refereshPatientList_0_listener($event) {
      \u0275\u0275restoreView(_r32);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.refershList($event));
    })("emitPatientDetails", function DrHomeComponent_ng_template_31_Template_app_patient_form_emitPatientDetails_0_listener($event) {
      \u0275\u0275restoreView(_r32);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.updateDetails($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275property("formStatus", ctx_r5.formStatus)("processStatus", ctx_r5.processStatus)("patientDetails", ctx_r5.patientPayload)("componentType", ctx_r5.componentType);
  }
}
function DrHomeComponent_ng_template_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-patient-form", 107);
    \u0275\u0275listener("refereshPatientList", function DrHomeComponent_ng_template_33_Template_app_patient_form_refereshPatientList_0_listener($event) {
      \u0275\u0275restoreView(_r33);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.refershList($event));
    })("emitPatientDetails", function DrHomeComponent_ng_template_33_Template_app_patient_form_emitPatientDetails_0_listener($event) {
      \u0275\u0275restoreView(_r33);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.updateDetails($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275property("formStatus", ctx_r5.formStatus)("processStatus", ctx_r5.processStatus)("patientDetails", ctx_r5.patientPayload)("componentType", ctx_r5.componentType);
  }
}
var _DrHomeComponent = class _DrHomeComponent {
  constructor(router, conversationService, encryptionService, toasterService, patientService) {
    this.router = router;
    this.conversationService = conversationService;
    this.encryptionService = encryptionService;
    this.toasterService = toasterService;
    this.patientService = patientService;
    this.patientListData = [];
    this.backupPatientData = [];
    this.isShowForm = false;
    this.destroy$ = new Subject();
    this.selectedLayout = "card";
    this.componentType = "Form";
    this.colorSet = ["#D7A6E3", "#A494F2", "#592DE8", "#FAE18C", "#B8858A"];
    this.patientGradients = [];
    this.tableColumn = ["PatientId", "PatientName", "Gender", "Age", "Blood", "Weight", "Consultations", "PatientType", "Lastvisit", "LastActivity", "Action"];
    this.dataSource = [];
    this.chnageDetc = inject(ChangeDetectorRef);
    this.modalService = inject(MatDialog);
    this.patientFormService = inject(PatientFormService);
    this.recordingService = inject(RecodingService);
    this.dateService = inject(DateService);
    this;
  }
  // @HostListener('document:click', ['$event'])
  onClick(event) {
    const target = event.target;
    if (target.closest(".new-consultationBtn") || target.closest(".consultationFormWrapper") || target.closest(".cdk-overlay-container") || target.closest(".consultationFormWrapper"))
      return;
    this.isShowForm = false;
    this.selectedIndex = null;
  }
  ngOnInit() {
    this.newConsultationForm();
    this.conversationService.isTranslate.set(true);
    this.searchForm = new FormGroup({
      search: new FormControl("")
    });
    this.getPatientList("");
    this.conversationService.startNewSession$.update((prevValue) => prevValue = "0");
    this.searchForm.get("search")?.valueChanges.pipe(debounceTime(500)).subscribe({
      next: (response) => {
        if (response) {
          this.getPatientList(response);
        } else {
          this.getPatientList("");
        }
      }
    });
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
    this.conversationService.conversationType.update((prevValue) => prevValue = conversationOptions.Start_New_Conversation);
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
    this.handleConsultationOrSession(1, patient);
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
          message: error?.error?.message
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
      search_key
    };
    this.conversationService.getAllPatient(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: (res) => {
        if (res?.data) {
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
              last_consultation_id: data.last_consultation_id || "--",
              isToday: data.is_today || false,
              uuid: data.uuid || "--",
              id: data.id || "--"
            };
          });
          this.consultationId = res?.data?.last_consultation_id;
          if (!this.patientListData.length) {
            this.router.navigate([`/doctor/new-conversation`]);
            this.toasterService.showToaster({
              title: "Error",
              message: "You do not have any patient yet!"
            }, "error-light");
          }
          this.chnageDetc.detectChanges();
        }
      },
      error: (err) => {
        this.patientListData = err?.error?.data;
        if (!this.patientListData.length) {
          this.router.navigate([`/doctor/new-conversation`]);
          this.patientListData = this.backupPatientData;
          this.toasterService.showToaster({
            title: "Error",
            message: "You do not have any patient yet!"
          }, "error-light");
        }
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
            message: error?.error?.message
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
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.deletePatientConfirmation = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.editPatientConfirmation = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.addPatientConfirmation = _t.first);
  }
}, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 35, vars: 10, consts: [["deletePatientConfirmation", ""], ["addPatientConfirmation", ""], ["editPatientConfirmation", ""], ["showDetailMenu", "matMenu"], ["noDataTemplate", ""], [1, "home-patient-listing", 3, "click"], [1, "toolBar", "d-flex", "align-items-center"], [1, "patientDetails"], [1, "headline-medium", "mb-0"], [1, "subtitle", "mb-0"], [1, "actionItems", "d-flex", "align-items-center"], [1, "searchBarWrapper", "d-flex", "align-items-center"], [1, "w-100", 3, "formGroup"], ["type", "search", "id", "patientSearch", "placeholder", "Search for patient (eg : list of patients I consulted last week, list of female patients) ", "formControlName", "search", 1, "searchBar", "body"], ["id", "searchButton", 1, "btn"], ["src", "assets/icons/search.svg", "alt", "search"], [1, "layoutWrapper"], [1, "btn", "active", 3, "click"], [3, "src"], [1, "btn", 3, "click"], [1, "btn", "addPatientBtn", 3, "click"], [1, "body", "mb-0", "d-flex", "align-items-center"], ["src", "assets/icons/add.svg", "alt", "addPatient"], [1, "search-term"], [1, "patient-listing", "custom-scroll", "container-fluid", "p-0"], [1, "list-item", 3, "selected"], [1, "list-item"], [1, "patientContentCard"], [1, "header"], ["id", "patientProfileCard", 1, "profile"], [1, "pic", 3, "ngStyle"], [1, "detail"], [1, "name", 3, "matTooltip"], [1, "id-gender-age", "d-flex", "align-items-center"], [1, "id"], [1, "gender"], [1, "age"], [1, "blood-height-weight"], [1, "blood"], [1, "title"], [1, "value"], [1, "height"], [1, "weight"], [1, "visit-type"], [1, "visit"], [1, "type"], [1, "cardAction"], [1, "actionbtn", "btn", 3, "click"], ["src", "assets/icons/consultation.svg", "alt", ""], [1, "mb-0", "subtitle"], ["src", "assets/icons/note-add.svg", "alt", ""], [1, "actionbtn", "btn", 3, "matMenuTriggerFor"], ["src", "assets/icons/vertical-dots.svg", "alt", ""], ["yPosition", "above", "xPosition", "before", 1, "showMoreMenu"], ["type", "button", "mat-menu-item", "", "id", "newRecording", 1, "newRecording"], ["mat-menu-item", "", "id", "editPatientDetails", 1, "editPatientDetails", 3, "click"], ["mat-menu-item", "", "id", "removePatient", 1, "removePatient", 3, "click"], ["type", "button", "mat-menu-item", "", "id", "newRecording", 1, "newRecording", 3, "click"], [1, "tableLayout", "custom-scroll"], ["mat-table", "", "matSort", "", "class", "patientLisiting", 3, "dataSource", 4, "ngIf", "ngIfElse"], ["mat-table", "", "matSort", "", 1, "patientLisiting", 3, "dataSource"], ["matColumnDef", "PatientId"], ["mat-header-cell", "", "class", "body-bold", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "body-medium", 4, "matCellDef"], ["matColumnDef", "PatientName"], ["matColumnDef", "Gender"], ["matColumnDef", "Age"], ["matColumnDef", "Blood"], ["matColumnDef", "Weight"], ["matColumnDef", "Consultations"], ["matColumnDef", "PatientType"], ["matColumnDef", "Lastvisit"], ["matColumnDef", "LastActivity"], ["matColumnDef", "Action"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 3, "id", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", "", 1, "body-bold"], ["mat-cell", "", 1, "body-medium"], [1, "patientName", "d-flex", "align-items-center"], [1, "patientProfile", "subtitle-medium", 3, "ngStyle"], [1, "btn", 3, "matMenuTriggerFor"], ["src", "assets/icons/Union.svg", "alt", "more"], ["yPosition", "below", "xPosition", "after", 1, "showMoreMenu"], ["mat-menu-item", "", "id", "consultationhistroy", 1, "consultationhistroy"], ["type", "button", "mat-menu-item", "", "id", "newConsultation", 1, "new-consultationBtn", "btn", 3, "click"], ["mat-menu-item", "", "id", "consultationhistroy", 1, "consultationhistroy", 3, "click"], ["mat-header-row", ""], ["mat-row", "", 3, "id"], [1, "no-data"], [1, "text-center", "body-bold"], [1, "consultationFormWrapper"], [3, "refereshPatientList", "formStatus", "processStatus", "patientDetails", "componentType"], [1, "deleteConfirmationModal"], [1, "modalHeader", "d-flex", "align-items-center", "justify-content-between"], [1, "headline-medium"], ["id", "closeDelete", "mat-dialog-close", "", 1, "closeBtn", "btn"], ["src", "assets/icons/close.svg"], [1, "modalBody"], ["src", "assets/icons/trash.svg"], [1, "body-medium"], ["hidden", "", 1, "patientDetails"], [1, "body"], [1, "modalFooter"], [1, "ctaWrapper", "d-flex", "align-items-center", "justify-content-end"], ["mat-dialog-close", "", 1, "cancelBtn"], [1, "body-medium", "mb-0"], [1, "deleteBtn", 3, "mat-dialog-close"], [3, "refereshPatientList", "emitPatientDetails", "formStatus", "processStatus", "patientDetails", "componentType"]], template: function DrHomeComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275listener("click", function DrHomeComponent_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onClick($event));
    });
    \u0275\u0275elementStart(1, "div", 6)(2, "div", 7)(3, "p", 8);
    \u0275\u0275text(4, "Patients");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 9);
    \u0275\u0275text(6, "Total patient(s) - ");
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 10)(10, "div", 11)(11, "form", 12);
    \u0275\u0275element(12, "input", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 14);
    \u0275\u0275element(14, "img", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 16)(16, "button", 17);
    \u0275\u0275listener("click", function DrHomeComponent_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.toggleLayout("card"));
    });
    \u0275\u0275element(17, "img", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 19);
    \u0275\u0275listener("click", function DrHomeComponent_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.toggleLayout("table"));
    });
    \u0275\u0275element(19, "img", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "button", 20);
    \u0275\u0275listener("click", function DrHomeComponent_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.addPatient());
    });
    \u0275\u0275elementStart(21, "p", 21);
    \u0275\u0275element(22, "img", 22);
    \u0275\u0275text(23, " Add New Patient");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(24, DrHomeComponent_Conditional_24_Template, 4, 1, "ng-container")(25, DrHomeComponent_Conditional_25_Template, 5, 2, "ng-container");
    \u0275\u0275elementStart(26, "div", 23);
    \u0275\u0275template(27, DrHomeComponent_Conditional_27_Template, 0, 0)(28, DrHomeComponent_Conditional_28_Template, 3, 4, "ng-container");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(29, DrHomeComponent_ng_template_29_Template, 26, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(31, DrHomeComponent_ng_template_31_Template, 1, 4, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(33, DrHomeComponent_ng_template_33_Template, 1, 4, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx.patientListData.length);
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx.searchForm);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("active", ctx.selectedLayout === "card");
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx.selectedLayout === "card" ? "../../../assets/icons/cardActive.svg" : "../../../assets/icons/card-active.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx.selectedLayout === "table");
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx.selectedLayout === "table" ? "../../../assets/icons/textalign-leftActive.svg" : "../../../assets/icons/textalign-left-inactive.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx.selectedLayout === "card" ? 24 : 25);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx.isShowForm ? 27 : 28);
  }
}, dependencies: [SharedModule, NgIf, NgStyle, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatDialogClose, MatTooltip, MatSort, MatMenu, MatMenuItem, MatMenuTrigger, TitleCasePipe, InitialsPipe, PatientFormComponent], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.home-patient-listing[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid #EAE7EE;\n  height: 100%;\n  overflow: hidden;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing[_ngcontent-%COMP%] {\n    overflow-y: auto;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%] {\n  margin-bottom: 10px;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .searchBarWrapper[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  background-color: #FCFCFD;\n  border: 1px solid #DBD6E1;\n  border-radius: 8px;\n  width: 650px;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .searchBarWrapper[_ngcontent-%COMP%] {\n    width: 100%;\n    margin: 12px 0;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .searchBarWrapper[_ngcontent-%COMP%]   .searchBar[_ngcontent-%COMP%] {\n  border: none;\n  width: 100%;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .searchBarWrapper[_ngcontent-%COMP%]   .searchBar[_ngcontent-%COMP%]:focus {\n  border: none;\n  outline: none;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%] {\n  border-right: 1px solid #DBD6E1;\n  margin-inline: 12px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background-color: #fff;\n  padding: 10px;\n  margin-right: 12px;\n  border-radius: 8px;\n  border: none;\n  transition: all 0.3s ease-in;\n}\n@media screen and (max-width: 568px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    margin-left: auto !important;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background-color: #ECE4FC;\n  border: none;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .toolBar[_ngcontent-%COMP%]   .addPatientBtn[_ngcontent-%COMP%] {\n  padding: 10px;\n  background-color: #4121B3;\n  color: #fff;\n  border-radius: 8px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .tableLayout[_ngcontent-%COMP%] {\n  height: calc(100% - 50px);\n  overflow: auto;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .tableLayout[_ngcontent-%COMP%]   .patientLisiting[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background-color: red;\n  color: #fff;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  margin-right: 8px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 18px;\n  height: 80vh;\n  overflow-y: auto;\n  overflow-x: hidden;\n  align-content: flex-start;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%] {\n    display: block;\n    overflow: hidden;\n    height: unset;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%] {\n  background-color: #FCFCFD;\n  border: 1px solid #EAE7EE;\n  border-radius: 12px;\n  width: 100%;\n  transition: all ease 0.5s;\n  position: relative;\n  flex: 0 0 422px;\n  min-width: 422px;\n  max-width: 422px;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 100%;\n    min-width: 100%;\n    margin: 12px 0;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]:hover {\n  box-shadow: 0px 4px 25px 0px rgba(0, 0, 0, 0.2509803922);\n  border-color: #9973F0;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .patientContentCard[_ngcontent-%COMP%] {\n  padding: 19px 24px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  width: 100%;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex: 0 0 100%;\n  overflow: hidden;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .detail[_ngcontent-%COMP%] {\n  overflow: hidden;\n  width: 100%;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .detail[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  margin: 0px;\n  color: #000000;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  width: calc(100% - 60px);\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .detail[_ngcontent-%COMP%]   .id-gender-age[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .moreOption[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 19px;\n  right: 24px;\n  background-color: #FAF9FB;\n  border-radius: 8px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-top: 4px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%] {\n  width: 116.67px;\n  height: 61px;\n  border-radius: 12px;\n  padding: 6px 10px;\n  background-color: #F7F4FE;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #554864;\n  text-align: left;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #000000;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%] {\n  display: flex;\n  margin: 12px 0px;\n  gap: 20px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #554864;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .start-new-consultation[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #592DE8;\n  background-color: transparent;\n  border: none;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .no-record-found[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .cardAction[_ngcontent-%COMP%] {\n  border-top: 1px solid #E3DFE7;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .cardAction[_ngcontent-%COMP%]   .actionbtn[_ngcontent-%COMP%] {\n  padding: 12px;\n  color: #592DE8;\n  border-right: 1px solid #E3DFE7;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .cardAction[_ngcontent-%COMP%]   .actionbtn[_ngcontent-%COMP%] {\n    display: block;\n    width: 100%;\n    text-align: left;\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .cardAction[_ngcontent-%COMP%]   .actionbtn[_ngcontent-%COMP%]:last-of-type {\n  border-right: 0;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .cardAction[_ngcontent-%COMP%]   .actionbtn[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  margin-right: 8px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%] {\n  position: fixed;\n  width: 850px;\n  left: 50%;\n  transform: translate(-50%);\n  bottom: 24px;\n  z-index: 99;\n}\n@media screen and (max-width: 576px) {\n  .home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%] {\n    transform: translate(0);\n  }\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%] {\n  width: 100%;\n  position: relative;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .go[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0px;\n  right: 0px;\n  padding: 4px;\n  cursor: pointer;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .ai[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 14px;\n  left: 14px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  height: 40px;\n  padding: 24px 24px 24px 40px;\n  border: 2px solid #827198;\n  border-radius: 8px;\n  width: 100%;\n  outline: none;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .consultationFormWrapper[_ngcontent-%COMP%] {\n  border: 2px solid #827198;\n  border-radius: 8px;\n  padding: 8px;\n  background-color: #fff;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .consultationFormWrapper[_ngcontent-%COMP%]   form[_ngcontent-%COMP%] {\n  background-color: #FCFCFD;\n  padding: 12px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .consultationFormWrapper[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  justify-content: flex-end;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .consultationFormWrapper[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .clearAll[_ngcontent-%COMP%] {\n  color: #4121B3;\n  padding: 10px 24px;\n}\n.profile-circule[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%] {\n  flex: 0 0 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: center;\n  color: #fff;\n}\n.selected[_ngcontent-%COMP%] {\n  box-shadow: 0px 4px 25px 0px rgba(0, 0, 0, 0.2509803922);\n  border-color: #9973F0 !important;\n  background: white !important;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalHeader[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border-bottom: 1px solid #E3DFE7;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalBody[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 24px;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalBody[_ngcontent-%COMP%]   .patientDetails[_ngcontent-%COMP%] {\n  color: #4121B3;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%] {\n  padding: 12px;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%] {\n  gap: 8px;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .cancelBtn[_ngcontent-%COMP%], \n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .deleteBtn[_ngcontent-%COMP%] {\n  border: none;\n  padding: 8px 20px;\n  border-radius: 8px;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .cancelBtn[_ngcontent-%COMP%] {\n  color: #4121B3;\n  background-color: transparent;\n}\n.deleteConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .deleteBtn[_ngcontent-%COMP%] {\n  background-color: #4121B3;\n  color: #fff;\n}'], changeDetection: 0 });
var DrHomeComponent = _DrHomeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrHomeComponent, { className: "DrHomeComponent", filePath: "src\\app\\doctor-conversation\\dr-home\\dr-home.component.ts", lineNumber: 30 });
})();
export {
  DrHomeComponent
};
