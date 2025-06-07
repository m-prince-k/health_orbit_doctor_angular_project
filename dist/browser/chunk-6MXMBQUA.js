import {
  Role
} from "./chunk-GS46VU7W.js";
import {
  DateService
} from "./chunk-AZXVNF2Q.js";
import {
  AddCodesComponent,
  TranscriptThredComponent
} from "./chunk-RPSTRLAG.js";
import {
  PatientService
} from "./chunk-IQFQ6GZJ.js";
import {
  CommonService,
  TranslationService
} from "./chunk-7BCVM662.js";
import "./chunk-2GICYEBV.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  MatButton,
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
  MatFormField,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatIcon,
  MatInput,
  MatLabel,
  MatNoDataRow,
  MatOption,
  MatRadioButton,
  MatRadioGroup,
  MatRow,
  MatRowDef,
  MatSelect,
  MatTable,
  NgControlStatus,
  NgControlStatusGroup,
  SharedModule,
  ToasterService,
  ɵNgNoValidate
} from "./chunk-6KKJVXVL.js";
import "./chunk-V7IHUSW6.js";
import "./chunk-HMEL6CAM.js";
import {
  ActivatedRoute,
  NgForOf
} from "./chunk-6I2U4332.js";
import {
  ChangeDetectorRef,
  Component,
  NgZone,
  ViewChild,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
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

// src/app/home/doctor/patient-details/patient-details.component.ts
var _c0 = ["citationsModal"];
function PatientDetailsComponent_Conditional_4_th_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, " Patient Name ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_td_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r2.patient_name, " ");
  }
}
function PatientDetailsComponent_Conditional_4_th_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, " Patient Id ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_td_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r3.patient_id, " ");
  }
}
function PatientDetailsComponent_Conditional_4_th_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, " Patient Type ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_td_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r4.type_id === 1 ? "IPD" : element_r4.type_id ? "OPD" : "none", " ");
  }
}
function PatientDetailsComponent_Conditional_4_th_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, " Prompt ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_td_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r5.prompt, " ");
  }
}
function PatientDetailsComponent_Conditional_4_th_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, "Created Date");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_td_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r6.created_at, " ");
  }
}
function PatientDetailsComponent_Conditional_4_tr_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 38);
  }
}
function PatientDetailsComponent_Conditional_4_tr_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 39);
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    \u0275\u0275property("id", row_r7.id);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_19_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.start);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.text);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-label", 40);
    \u0275\u0275text(1, "Citation");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 41)(3, "ul");
    \u0275\u0275repeaterCreate(4, PatientDetailsComponent_Conditional_4_Conditional_19_For_5_Template, 5, 2, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r8 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r8.citations);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275listener("click", function PatientDetailsComponent_Conditional_4_Conditional_21_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r8 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r8.generateTranscript());
    });
    \u0275\u0275elementStart(1, "mat-icon", 43);
    \u0275\u0275text(2, "settings");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Generate Transcript");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_30_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 44);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    \u0275\u0275property("value", item_r11.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r11.name);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PatientDetailsComponent_Conditional_4_Conditional_30_For_1_Template, 2, 2, "mat-option", 44, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r8 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r8.translateLangugae);
  }
}
function PatientDetailsComponent_Conditional_4_ng_container_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "transcript-thred", 45);
    \u0275\u0275listener("copyToClipBoard", function PatientDetailsComponent_Conditional_4_ng_container_35_Template_transcript_thred_copyToClipBoard_1_listener($event) {
      const uploades_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r8 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r8.copyToClipBoard($event, uploades_r13 == null ? null : uploades_r13.index));
    })("showCitations", function PatientDetailsComponent_Conditional_4_ng_container_35_Template_transcript_thred_showCitations_1_listener() {
      const uploades_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r8 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r8.showCitations((uploades_r13 == null ? null : uploades_r13.translatedCitation) || (uploades_r13 == null ? null : uploades_r13.citation)));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const uploades_r13 = ctx.$implicit;
    const ctx_r8 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("optimizedTranscriptValue", (uploades_r13 == null ? null : uploades_r13.translatedOptimizedTranscript) || (uploades_r13 == null ? null : uploades_r13.optimized_transcript))("transcriptValue", (uploades_r13 == null ? null : uploades_r13.translatedTranscript) || (uploades_r13 == null ? null : uploades_r13.transcript))("isContentEditable", ctx_r8.isContentEditable)("isLoading", uploades_r13 == null ? null : uploades_r13.loader)("citation", uploades_r13 == null ? null : uploades_r13.citation)("transcriptData", uploades_r13);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275listener("click", function PatientDetailsComponent_Conditional_4_Conditional_46_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r8 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r8.generateTranscript());
    });
    \u0275\u0275elementStart(1, "mat-icon", 43);
    \u0275\u0275text(2, "settings");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Generate Summary");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 46);
    \u0275\u0275listener("click", function PatientDetailsComponent_Conditional_4_Conditional_50_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r8 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r8.generateCode());
    });
    \u0275\u0275elementStart(1, "mat-icon", 43);
    \u0275\u0275text(2, "settings");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Generate Code");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_51_th_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, " Sr no ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_51_td_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r17 = ctx.index;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", i_r17 + 1, " ");
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_51_th_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, " Code ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_51_td_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r18 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r18.code, " ");
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_51_th_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, " Citation ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_51_td_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r19 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r19.description, " ");
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_51_th_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, "Action");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_51_td_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 37)(1, "mat-radio-group", 56);
    \u0275\u0275listener("change", function PatientDetailsComponent_Conditional_4_Conditional_51_td_20_Template_mat_radio_group_change_1_listener($event) {
      const element_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r8 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r8.sendCodeReview(element_r21.id, $event));
    });
    \u0275\u0275elementStart(2, "mat-radio-button", 57);
    \u0275\u0275text(3, "Ok");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-radio-button", 58);
    \u0275\u0275text(5, "Not Ok");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-radio-button", 59);
    \u0275\u0275text(7, "Not Sure");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const element_r21 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("value", element_r21.status);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_51_th_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, "Review");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_51_td_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 37)(1, "textarea", 60);
    \u0275\u0275listener("keydown.enter", function PatientDetailsComponent_Conditional_4_Conditional_51_td_23_Template_textarea_keydown_enter_1_listener($event) {
      const element_r23 = \u0275\u0275restoreView(_r22).$implicit;
      const ctx_r8 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r8.sendCodeReviewType(element_r23.id, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r23 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("value", element_r23.reviewer ? element_r23.reviewer : null);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_51_tr_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 61)(1, "td", 62);
    \u0275\u0275text(2, " No Data Available.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r8 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r8.codeTableColumn.length);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_51_tr_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 38);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_51_tr_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 39);
  }
  if (rf & 2) {
    const row_r24 = ctx.$implicit;
    \u0275\u0275property("id", row_r24.id);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "div", 47)(2, "h5");
    \u0275\u0275text(3, "CPT Codes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 48);
    \u0275\u0275listener("click", function PatientDetailsComponent_Conditional_4_Conditional_51_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r8 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r8.addNewCodes("cpt"));
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Add CPT Codes");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "table", 49);
    \u0275\u0275elementContainerStart(9, 50);
    \u0275\u0275template(10, PatientDetailsComponent_Conditional_4_Conditional_51_th_10_Template, 2, 0, "th", 7)(11, PatientDetailsComponent_Conditional_4_Conditional_51_td_11_Template, 2, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(12, 51);
    \u0275\u0275template(13, PatientDetailsComponent_Conditional_4_Conditional_51_th_13_Template, 2, 0, "th", 7)(14, PatientDetailsComponent_Conditional_4_Conditional_51_td_14_Template, 2, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(15, 52);
    \u0275\u0275template(16, PatientDetailsComponent_Conditional_4_Conditional_51_th_16_Template, 2, 0, "th", 7)(17, PatientDetailsComponent_Conditional_4_Conditional_51_td_17_Template, 2, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(18, 53);
    \u0275\u0275template(19, PatientDetailsComponent_Conditional_4_Conditional_51_th_19_Template, 2, 0, "th", 7)(20, PatientDetailsComponent_Conditional_4_Conditional_51_td_20_Template, 8, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(21, 54);
    \u0275\u0275template(22, PatientDetailsComponent_Conditional_4_Conditional_51_th_22_Template, 2, 0, "th", 7)(23, PatientDetailsComponent_Conditional_4_Conditional_51_td_23_Template, 2, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(24);
    \u0275\u0275template(25, PatientDetailsComponent_Conditional_4_Conditional_51_tr_25_Template, 3, 1, "tr", 55);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(26, PatientDetailsComponent_Conditional_4_Conditional_51_tr_26_Template, 1, 0, "tr", 13)(27, PatientDetailsComponent_Conditional_4_Conditional_51_tr_27_Template, 1, 1, "tr", 14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r8 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275property("dataSource", ctx_r8.CPTCodes);
    \u0275\u0275advance(18);
    \u0275\u0275property("matHeaderRowDef", ctx_r8.codeTableColumn);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r8.codeTableColumn);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_52_th_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, " Sr no ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_52_td_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r26 = ctx.index;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", i_r26 + 1, " ");
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_52_th_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, " Code ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_52_td_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r27 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r27.code, " ");
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_52_th_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, " Citation ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_52_td_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r28 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r28.description, " ");
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_52_th_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, "Action");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_52_td_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 37)(1, "mat-radio-group", 56);
    \u0275\u0275listener("change", function PatientDetailsComponent_Conditional_4_Conditional_52_td_20_Template_mat_radio_group_change_1_listener($event) {
      const element_r30 = \u0275\u0275restoreView(_r29).$implicit;
      const ctx_r8 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r8.sendCodeReview(element_r30.id, $event));
    });
    \u0275\u0275elementStart(2, "mat-radio-button", 57);
    \u0275\u0275text(3, "Ok");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-radio-button", 58);
    \u0275\u0275text(5, "Not Ok");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-radio-button", 59);
    \u0275\u0275text(7, "Not Sure");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const element_r30 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("value", element_r30.status ? element_r30.status : null);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_52_th_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, "Review");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_52_td_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 37)(1, "textarea", 60);
    \u0275\u0275listener("keydown.enter", function PatientDetailsComponent_Conditional_4_Conditional_52_td_23_Template_textarea_keydown_enter_1_listener($event) {
      const element_r32 = \u0275\u0275restoreView(_r31).$implicit;
      const ctx_r8 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r8.sendCodeReviewType(element_r32.id, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r32 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("value", element_r32.reviewer ? element_r32.reviewer : null);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_52_tr_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 61)(1, "td", 62);
    \u0275\u0275text(2, " No Data Available.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r8 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r8.codeTableColumn.length);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_52_tr_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 38);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_52_tr_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 39);
  }
  if (rf & 2) {
    const row_r33 = ctx.$implicit;
    \u0275\u0275property("id", row_r33.id);
  }
}
function PatientDetailsComponent_Conditional_4_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 47)(2, "h5");
    \u0275\u0275text(3, "ICD Codes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 48);
    \u0275\u0275listener("click", function PatientDetailsComponent_Conditional_4_Conditional_52_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r8 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r8.addNewCodes("icd"));
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Add ICD Codes");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "table", 63);
    \u0275\u0275elementContainerStart(9, 50);
    \u0275\u0275template(10, PatientDetailsComponent_Conditional_4_Conditional_52_th_10_Template, 2, 0, "th", 7)(11, PatientDetailsComponent_Conditional_4_Conditional_52_td_11_Template, 2, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(12, 51);
    \u0275\u0275template(13, PatientDetailsComponent_Conditional_4_Conditional_52_th_13_Template, 2, 0, "th", 7)(14, PatientDetailsComponent_Conditional_4_Conditional_52_td_14_Template, 2, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(15, 52);
    \u0275\u0275template(16, PatientDetailsComponent_Conditional_4_Conditional_52_th_16_Template, 2, 0, "th", 7)(17, PatientDetailsComponent_Conditional_4_Conditional_52_td_17_Template, 2, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(18, 53);
    \u0275\u0275template(19, PatientDetailsComponent_Conditional_4_Conditional_52_th_19_Template, 2, 0, "th", 7)(20, PatientDetailsComponent_Conditional_4_Conditional_52_td_20_Template, 8, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(21, 54);
    \u0275\u0275template(22, PatientDetailsComponent_Conditional_4_Conditional_52_th_22_Template, 2, 0, "th", 7)(23, PatientDetailsComponent_Conditional_4_Conditional_52_td_23_Template, 2, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(24);
    \u0275\u0275template(25, PatientDetailsComponent_Conditional_4_Conditional_52_tr_25_Template, 3, 1, "tr", 55);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(26, PatientDetailsComponent_Conditional_4_Conditional_52_tr_26_Template, 1, 0, "tr", 13)(27, PatientDetailsComponent_Conditional_4_Conditional_52_tr_27_Template, 1, 1, "tr", 14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r8 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275property("dataSource", ctx_r8.ICDCodes);
    \u0275\u0275advance(18);
    \u0275\u0275property("matHeaderRowDef", ctx_r8.codeTableColumn);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r8.codeTableColumn);
  }
}
function PatientDetailsComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "table", 5);
    \u0275\u0275elementContainerStart(2, 6);
    \u0275\u0275template(3, PatientDetailsComponent_Conditional_4_th_3_Template, 2, 0, "th", 7)(4, PatientDetailsComponent_Conditional_4_td_4_Template, 2, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(5, 9);
    \u0275\u0275template(6, PatientDetailsComponent_Conditional_4_th_6_Template, 2, 0, "th", 7)(7, PatientDetailsComponent_Conditional_4_td_7_Template, 2, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(8, 10);
    \u0275\u0275template(9, PatientDetailsComponent_Conditional_4_th_9_Template, 2, 0, "th", 7)(10, PatientDetailsComponent_Conditional_4_td_10_Template, 2, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(11, 11);
    \u0275\u0275template(12, PatientDetailsComponent_Conditional_4_th_12_Template, 2, 0, "th", 7)(13, PatientDetailsComponent_Conditional_4_td_13_Template, 2, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(14, 12);
    \u0275\u0275template(15, PatientDetailsComponent_Conditional_4_th_15_Template, 2, 0, "th", 7)(16, PatientDetailsComponent_Conditional_4_td_16_Template, 2, 1, "td", 8);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(17, PatientDetailsComponent_Conditional_4_tr_17_Template, 1, 0, "tr", 13)(18, PatientDetailsComponent_Conditional_4_tr_18_Template, 1, 1, "tr", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(19, PatientDetailsComponent_Conditional_4_Conditional_19_Template, 6, 0);
    \u0275\u0275elementStart(20, "div", 15);
    \u0275\u0275template(21, PatientDetailsComponent_Conditional_4_Conditional_21_Template, 4, 0, "button", 16);
    \u0275\u0275elementStart(22, "form", 17)(23, "div", 18);
    \u0275\u0275element(24, "div", 19);
    \u0275\u0275elementStart(25, "div", 20)(26, "mat-label", 21);
    \u0275\u0275text(27, "Translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "mat-form-field", 22)(29, "mat-select", 23);
    \u0275\u0275listener("valueChange", function PatientDetailsComponent_Conditional_4_Template_mat_select_valueChange_29_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r8 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r8.translate(ctx_r8.uploaded_data, $event));
    });
    \u0275\u0275template(30, PatientDetailsComponent_Conditional_4_Conditional_30_Template, 2, 0);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(31, "div", 24)(32, "div", 25)(33, "mat-label", 21);
    \u0275\u0275text(34, "Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275template(35, PatientDetailsComponent_Conditional_4_ng_container_35_Template, 2, 6, "ng-container", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 27)(37, "mat-label", 21);
    \u0275\u0275text(38, "Optimized Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "mat-form-field", 22);
    \u0275\u0275element(40, "textarea", 28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 29)(42, "div", 25)(43, "div", 30)(44, "mat-label", 21);
    \u0275\u0275text(45, "Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275template(46, PatientDetailsComponent_Conditional_4_Conditional_46_Template, 4, 0, "button", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "mat-form-field", 22);
    \u0275\u0275element(48, "textarea", 31);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(49, "div", 32);
    \u0275\u0275template(50, PatientDetailsComponent_Conditional_4_Conditional_50_Template, 4, 0, "button", 33)(51, PatientDetailsComponent_Conditional_4_Conditional_51_Template, 28, 3, "div", 34)(52, PatientDetailsComponent_Conditional_4_Conditional_52_Template, 28, 3, "div", 35);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r8 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("dataSource", ctx_r8.dataSource);
    \u0275\u0275advance(16);
    \u0275\u0275property("matHeaderRowDef", ctx_r8.tableColumn);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r8.tableColumn);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r8.citations && ctx_r8.citations.length ? 19 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r8.progressStatus === "0" ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r8.patientDetailsForm);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r8.translateLangugae && ctx_r8.translateLangugae.length ? 30 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r8.uploaded_data.slice().reverse())("ngForTrackBy", ctx_r8.trackByFn);
    \u0275\u0275advance(5);
    \u0275\u0275property("readonly", true);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r8.progressStatus === "1" || ctx_r8.progressStatus === "2" ? 46 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("readonly", true);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r8.progressStatus === "3" ? 50 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r8.CPTCodes && ctx_r8.CPTCodes.length ? 51 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r8.ICDCodes && ctx_r8.ICDCodes.length ? 52 : -1);
  }
}
function PatientDetailsComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1, "No Data Available");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_ng_template_6_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r34 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r34.start);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r34.text);
  }
}
function PatientDetailsComponent_ng_template_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, PatientDetailsComponent_ng_template_6_Conditional_3_For_2_Template, 5, 2, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r8 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r8.citation);
  }
}
function PatientDetailsComponent_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 64);
    \u0275\u0275text(1, "Citations");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-dialog-content");
    \u0275\u0275template(3, PatientDetailsComponent_ng_template_6_Conditional_3_Template, 3, 0, "ul");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-dialog-actions", 65)(5, "button", 66);
    \u0275\u0275text(6, "Close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r8 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r8.citation.length ? 3 : -1);
  }
}
var _PatientDetailsComponent = class _PatientDetailsComponent {
  constructor() {
    this.patientService = inject(PatientService);
    this.activatedRoute = inject(ActivatedRoute);
    this.translationService = inject(TranslationService);
    this.commonService = inject(CommonService);
    this.modalService = inject(MatDialog);
    this.changeDetector = inject(ChangeDetectorRef);
    this.dateService = inject(DateService);
    this.ngZone = inject(NgZone);
    this.tableColumn = ["Patient Name", "Patient Id", "Patient Type", "Prompt Type", "Created Date"];
    this.codeTableColumn = ["Sr no", "Code", "Description", "Action", "Review"];
    this.dataSource = [];
    this.uploaded_data = [];
    this.isContentEditable = false;
    this.toasterService = inject(ToasterService);
    this.payload = {
      target: "",
      q: [""]
    };
  }
  ngOnInit() {
    this.fetchSupportedLangugae();
    this.patientId = this.activatedRoute.snapshot.paramMap.get("id");
    if (this.patientId) {
      this.getPatientData(this.patientId);
      this.patientDetailsForm = new FormGroup({
        transcript: new FormControl(""),
        optimizedTranscript: new FormControl(""),
        summary: new FormControl(""),
        chooseTranscript: new FormControl("")
      });
    }
  }
  fetchSupportedLangugae() {
    this.translationService.getSupportedLangugae().subscribe({
      next: (response) => {
        if (response) {
          this.translateLangugae = response?.data;
        }
      }
    });
  }
  translate(objectsArray, targetLanguage) {
    if (!objectsArray || objectsArray.length === 0)
      return;
    this.targetLanguage = targetLanguage;
    this.payload.target = this.targetLanguage;
    const translationPromises = this.commonService.translateLanguage(objectsArray, targetLanguage, this.summaryBackup);
    Promise.all(translationPromises).then((updatedObjects) => {
      this.uploaded_data = updatedObjects;
      this.patientDetailsForm.get("summary")?.setValue(this.uploaded_data.map((el) => el?.transaltedSummary)[0]);
    }).catch((error) => {
    });
  }
  getPatientData(patientId, created_by_id) {
    this.ngZone.runOutsideAngular(() => {
      const role = localStorage.getItem("role");
      let payload;
      if (role === Role.ROLE_D) {
        payload = {};
      } else {
        payload = {
          created_by_id: localStorage.getItem("doctorId") || ""
        };
      }
      this.patientService.retrievePatientHistory(payload, patientId).pipe().subscribe({
        next: (response) => {
          if (response) {
            const patientData = response;
            if (patientData.status === 200) {
              this.ngZone.run(() => {
                this.dataSource = [patientData.data];
                this.progressStatus = response?.data?.progress_status;
                this.patientDetailsForm.get("transcript")?.setValue(response?.data?.transcript || "No Data Available");
                this.summaryBackup = response?.data?.summary;
                this.patientDetailsForm.get("summary")?.setValue(response?.data?.summary || "No Data Available");
                this.ICDCodes = response?.data?.mcd_code.filter((code) => code?.type === "icd");
                this.CPTCodes = response?.data?.mcd_code.filter((code) => code?.type === "cpt");
                this.citations = JSON.parse(response?.data?.citation);
                this.uploaded_data = response?.data?.uploaded_data?.map((el, index) => {
                  return __spreadProps(__spreadValues({}, el), {
                    citation: JSON.parse(el?.citation),
                    loader: false,
                    optimized_transcript: JSON.parse(el?.optimized_transcript)?.optimizedTranscription || JSON.parse(el?.optimized_transcript)?.OptimizedTranscription,
                    index: index + 1
                  });
                });
              });
            }
          }
        }
      });
    });
  }
  sendCodeReview(patientId, event) {
    const selectedValue = event.value;
    if (selectedValue && patientId) {
      const payload = {
        id: patientId,
        data: selectedValue,
        type: ""
      };
      this.patientService.reviewPatient(payload).pipe().subscribe({
        next: (response) => {
          if (response && response?.status === 200) {
            this.getPatientData(this.patientId);
          }
        }
      });
    }
  }
  sendCodeReviewType(patientId, event) {
    const review = event.target.value;
    if (review && patientId) {
      const payload = {
        id: patientId,
        data: review,
        type: "review"
      };
      this.patientService.reviewPatient(payload).pipe().subscribe({
        next: (response) => {
          if (response && response?.status === 200) {
            this.getPatientData(this.patientId);
          }
        }
      });
    }
  }
  generateTranscript() {
    const payload = {
      patient_id: this.dataSource[0].id,
      prompt_id: this.dataSource[0].prompt_id,
      transcript: this.dataSource[0].transcript,
      is_edited: false
    };
    this.patientService.generateSummary(payload).pipe().subscribe({
      next: (response) => {
        if (response) {
          this.getPatientData(this.patientId);
        }
      }
    });
  }
  generateCode() {
    const payload = {
      patient_id: this.dataSource[0].id
    };
    this.patientService.generateCode(payload).pipe().subscribe({
      next: (response) => {
        if (response) {
          this.getPatientData(this.patientId);
        }
      }
    });
  }
  addNewCodes(codeType) {
    const addcodeModel = this.modalService.open(AddCodesComponent, {
      maxWidth: "700px",
      data: {
        patentModel_id: this.patientId,
        patientId: this.dataSource[0].patient_id,
        codeType
      }
    });
    addcodeModel.afterClosed().subscribe((result) => {
      if (result) {
        this.getPatientData(this.patientId);
      }
    });
  }
  trackByFn(index, upload) {
    return upload.key;
  }
  copyToClipBoard(controlValue, index) {
    let value;
    if (controlValue === "transcript") {
      value = document.querySelector(`#trnascriptBox-${index}`).textContent;
    } else {
      value = this.patientDetailsForm.get(controlValue)?.value;
    }
    if (value) {
      navigator.clipboard.writeText(value).then(() => {
        this.toasterService.showToaster({
          title: "Success",
          message: "Copied"
        }, "success-light");
      }).catch((error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: "Failed to copy"
        }, "error-light");
      });
    } else {
      this.toasterService.showToaster({
        title: "Error",
        message: "No Value to copy"
      }, "error-light");
    }
  }
  showCitations(citation) {
    this.citation = citation;
    this.modalService.open(this.citationsModal, {
      width: "600px"
    });
  }
  highlightTrancErr(transcript, optimizedTranscript) {
    if (optimizedTranscript === null || optimizedTranscript === "null") {
      return transcript;
    } else {
      try {
        optimizedTranscript = JSON.parse(optimizedTranscript) || null;
      } catch (e) {
        return transcript;
      }
    }
    const jsonTextIndex = optimizedTranscript?.optimizedTranscription;
    if (!jsonTextIndex) {
      return transcript;
    }
    let errorData;
    try {
      errorData = optimizedTranscript["JSONText:"] || optimizedTranscript?.JSONText;
    } catch (e) {
      return transcript;
    }
    function highlightErrors(transcript2, errors) {
      let highlightedTranscript2 = transcript2;
      errors.forEach((error) => {
        const errorRegex = new RegExp(`\\b${error.error}\\b`, "g");
        highlightedTranscript2 = highlightedTranscript2.replace(errorRegex, `<span class="error-highlight">
          ${error.error}
          <div class='hover-box'>
            <span class="error">${error.error}</span><span class="correction">${error.correction}</span></span></span>
          </div>
          </span>`);
      });
      return highlightedTranscript2;
    }
    const highlightedTranscript = highlightErrors(transcript, [
      ...errorData.factual,
      ...errorData.grammatical,
      ...errorData.medTerm
    ]);
    return highlightedTranscript;
  }
};
_PatientDetailsComponent.\u0275fac = function PatientDetailsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PatientDetailsComponent)();
};
_PatientDetailsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PatientDetailsComponent, selectors: [["app-patient-details"]], viewQuery: function PatientDetailsComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 7);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.citationsModal = _t.first);
  }
}, decls: 8, vars: 1, consts: [["citationsModal", ""], [1, "patientDetailsWrapper", "p-3"], [1, "container-fluid"], [1, "text-center"], [1, "tableWrapper"], ["mat-table", "", 3, "dataSource"], ["matColumnDef", "Patient Name"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "Patient Id"], ["matColumnDef", "Patient Type"], ["matColumnDef", "Prompt Type"], ["matColumnDef", "Created Date"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 3, "id", 4, "matRowDef", "matRowDefColumns"], [1, "otherDetailsWrapper", "mt-4"], [1, "btn", "submit-btn1", "d-flex", "align-items-center"], [3, "formGroup"], [1, "row", "my-2"], [1, "col-8"], [1, "col-4"], [1, "control-label"], ["appearance", "outline", 1, "form-field"], ["placeholder", "Select your Language", 3, "valueChange"], [1, "row"], [1, "col-12"], [4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "col-12", "my-3"], ["matInput", "", "formControlName", "optimizedTranscript", "rows", "10", 3, "readonly"], [1, "row", "my-3"], [1, "d-flex", "align-items-center", "justify-content-between", "my-3"], ["matInput", "", "formControlName", "summary", "rows", "10", 3, "readonly"], [1, "codesWrapper", "my-3", "py-3"], [1, "btn", "submit-btn1", "d-flex", "align-items-center", "mb-3"], [1, "tableWrapper", "p-3", "mb-3"], [1, "tableWrapper", "p-3"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-row", ""], ["mat-row", "", 3, "id"], [1, "control-label", "my-3"], [1, "citationView"], [1, "btn", "submit-btn1", "d-flex", "align-items-center", 3, "click"], [1, "me-3"], [3, "value"], [3, "copyToClipBoard", "showCitations", "optimizedTranscriptValue", "transcriptValue", "isContentEditable", "isLoading", "citation", "transcriptData"], [1, "btn", "submit-btn1", "d-flex", "align-items-center", "mb-3", 3, "click"], [1, "d-flex", "align-items-center", "justify-content-between", "mb-2"], [1, "btn", "submit-btn1", "d-flex", "align-items-center", "my-2", 3, "click"], ["mat-table", "", 1, "cptCodeTable", 3, "dataSource"], ["matColumnDef", "Sr no"], ["matColumnDef", "Code"], ["matColumnDef", "Description"], ["matColumnDef", "Action"], ["matColumnDef", "Review"], ["class", "mat-row text-center", "style", "height: 60px;", 4, "matNoDataRow"], ["aria-label", "Select an option", "color", "primary", 3, "change", "value"], ["value", "0"], ["value", "1"], ["value", "2"], [1, "form-field", 3, "keydown.enter", "value"], [1, "mat-row", "text-center", 2, "height", "60px"], [1, "mat-cell"], ["mat-table", "", 1, "icdCodeTable", 3, "dataSource"], ["mat-dialog-title", ""], ["align", "end"], ["mat-button", "", "mat-dialog-close", "", "color", "primary"]], template: function PatientDetailsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "h2");
    \u0275\u0275text(3, "Patient Details");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, PatientDetailsComponent_Conditional_4_Template, 53, 15)(5, PatientDetailsComponent_Conditional_5_Template, 2, 0, "p", 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, PatientDetailsComponent_ng_template_6_Template, 7, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx.dataSource.length ? 4 : 5);
  }
}, dependencies: [SharedModule, NgForOf, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatButton, MatIcon, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatNoDataRow, MatDialogClose, MatDialogTitle, MatDialogActions, MatDialogContent, MatRadioGroup, MatRadioButton, MatSelect, MatOption, TranscriptThredComponent], styles: ["\n\n.patientDetailsWrapper[_ngcontent-%COMP%] {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n.patientDetailsWrapper[_ngcontent-%COMP%]   .form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.patientDetailsWrapper[_ngcontent-%COMP%]   .control-label[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 500;\n  margin-bottom: 8px;\n  display: inline-block;\n}\n.patientDetailsWrapper[_ngcontent-%COMP%]   .citationView[_ngcontent-%COMP%] {\n  height: 350px;\n  overflow-y: auto;\n  border: 1px solid #ddd;\n  padding: 12px;\n}"] });
var PatientDetailsComponent = _PatientDetailsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PatientDetailsComponent, [{
    type: Component,
    args: [{ selector: "app-patient-details", imports: [SharedModule, TranscriptThredComponent], template: `<div class="patientDetailsWrapper p-3">\r
  <div class="container-fluid">\r
    <h2>Patient Details</h2>\r
\r
    @if(dataSource.length){\r
    <div class="tableWrapper">\r
      <table mat-table [dataSource]="dataSource">\r
\r
        <!-- Position Column -->\r
        <!-- <ng-container matColumnDef="Sr no">\r
          <th mat-header-cell *matHeaderCellDef> Sr no </th>\r
          <td mat-cell *matCellDef="let element; let i = index"> {{i+1}} </td>\r
        </ng-container> -->\r
\r
        <!-- Name Column -->\r
        <ng-container matColumnDef="Patient Name">\r
          <th mat-header-cell *matHeaderCellDef> Patient Name </th>\r
          <td mat-cell *matCellDef="let element"> {{element.patient_name}} </td>\r
        </ng-container>\r
\r
        <!-- Weight Column -->\r
        <ng-container matColumnDef="Patient Id">\r
          <th mat-header-cell *matHeaderCellDef> Patient Id </th>\r
          <td mat-cell *matCellDef="let element"> {{element.patient_id}} </td>\r
        </ng-container>\r
\r
        <!-- Symbol Column -->\r
\r
\r
        <ng-container matColumnDef="Patient Type">\r
          <th mat-header-cell *matHeaderCellDef> Patient Type </th>\r
          <td mat-cell *matCellDef="let element">\r
            {{element.type_id === 1 ? 'IPD': element.type_id ? 'OPD' : 'none'}}\r
          </td>\r
        </ng-container>\r
\r
        <ng-container matColumnDef="Prompt Type">\r
          <th mat-header-cell *matHeaderCellDef> Prompt </th>\r
          <td mat-cell *matCellDef="let element">\r
           {{element.prompt}}\r
          </td>\r
        </ng-container>\r
\r
        <!-- <ng-container matColumnDef="Audio">\r
          <th mat-header-cell *matHeaderCellDef> Audio </th>\r
          <td mat-cell *matCellDef="let element">\r
            <audio controls>\r
              <source [src]="element.file_url" type="audio/mp3">\r
            </audio>\r
          </td>\r
        </ng-container> -->\r
\r
        <ng-container matColumnDef="Created Date">\r
          <th mat-header-cell *matHeaderCellDef>Created Date</th>\r
          <td mat-cell *matCellDef="let element">\r
            {{element.created_at}}\r
          </td>\r
        </ng-container>\r
\r
        <tr mat-header-row *matHeaderRowDef="tableColumn"></tr>\r
        <tr mat-row *matRowDef="let row; columns: tableColumn;" [id]="row.id"></tr>\r
      </table>\r
    </div>\r
\r
    @if(citations && citations.length){\r
\r
    <mat-label class="control-label my-3">Citation</mat-label>\r
    <div class="citationView">\r
      <ul>\r
        @for (item of citations; track $index) {\r
        <li>\r
          <p>{{item.start}}</p>\r
          <p>{{item.text}}</p>\r
        </li>\r
        }\r
      </ul>\r
    </div>\r
    }\r
    <div class="otherDetailsWrapper mt-4">\r
      @if(progressStatus === "0"){\r
        <button class="btn submit-btn1 d-flex align-items-center" (click)="generateTranscript()"> \r
          <mat-icon class="me-3">settings</mat-icon>\r
          Generate Transcript</button>\r
      }\r
      <form [formGroup]="patientDetailsForm">\r
        <div class="row my-2">\r
          <div class="col-8"></div>\r
          <div class="col-4">\r
            <mat-label class="control-label">Translate</mat-label>\r
            <mat-form-field appearance="outline" class="form-field">\r
                <mat-select placeholder="Select your Language"\r
                    (valueChange)="translate(uploaded_data,$event)">\r
                    @if(translateLangugae && translateLangugae.length){\r
                    @for (item of translateLangugae; track $index) {\r
                    <mat-option [value]="item.code">{{item.name}}</mat-option>\r
                    }\r
                    }\r
                </mat-select>\r
            </mat-form-field>\r
          </div>\r
        </div>\r
          \r
        <div class="row">\r
          <div class="col-12">\r
            <mat-label class="control-label">Transcript</mat-label>\r
            <!-- <mat-form-field appearance="outline" class="form-field">\r
              <textarea matInput formControlName="transcript" [readonly]="true" rows="10"></textarea>\r
            </mat-form-field> -->\r
            <ng-container *ngFor="let uploades of uploaded_data.slice().reverse(); trackBy: trackByFn">\r
              <transcript-thred [optimizedTranscriptValue]="uploades?.translatedOptimizedTranscript || uploades?.optimized_transcript" [transcriptValue]="uploades?.translatedTranscript || uploades?.transcript"\r
                [isContentEditable]="isContentEditable" [isLoading]="uploades?.loader" (copyToClipBoard)="copyToClipBoard($event, uploades?.index)"\r
                (showCitations)="showCitations(uploades?.translatedCitation || uploades?.citation)" [citation]="uploades?.citation"\r
                [transcriptData]="uploades"></transcript-thred>\r
            </ng-container>\r
          </div>\r
          <div class="col-12 my-3">\r
            <mat-label class="control-label">Optimized Transcript</mat-label>\r
            <mat-form-field appearance="outline" class="form-field">\r
              <textarea matInput formControlName="optimizedTranscript" [readonly]="true" rows="10"></textarea>\r
            </mat-form-field>\r
          </div>\r
          <!-- <div class="col-6">\r
            <mat-label class="control-label">Optimized Transcript</mat-label>\r
            <mat-form-field appearance="outline" class="form-field">\r
              <textarea matInput formControlName="optimizedTranscript" [readonly]="true" rows="10"></textarea>\r
            </mat-form-field>\r
          </div> -->\r
        </div>\r
        <!-- <div class="row my-3">\r
          <div class="col-12 col-sm-12 col-md-6 col-lg-6">\r
            <mat-label class="control-label">Selected Transcript:</mat-label>\r
            <span>&nbsp;{{dataSource[0]?.transcript_type}}</span>\r
          </div>\r
\r
          <div class="col-12 col-sm-12 col-md-6 col-lg-6">\r
            <mat-label class="control-label">Selected Template:</mat-label>\r
            <span>&nbsp;{{dataSource[0]?.prompt}}</span>\r
          </div>\r
        </div> -->\r
\r
        \r
\r
        <div class="row my-3">\r
          <div class="col-12">\r
            <div class="d-flex align-items-center justify-content-between my-3">\r
            <mat-label class="control-label">Summary</mat-label>\r
            @if(progressStatus === "1" || progressStatus === "2"){\r
              <button class="btn submit-btn1 d-flex align-items-center" (click)="generateTranscript()"> \r
                <mat-icon class="me-3">settings</mat-icon>\r
                Generate Summary</button>\r
            }\r
            </div>\r
            <mat-form-field appearance="outline" class="form-field">\r
              <textarea matInput formControlName="summary" [readonly]="true" rows="10"></textarea>\r
            </mat-form-field>\r
          </div>\r
        </div>\r
\r
        <div class="codesWrapper my-3 py-3">\r
          @if(progressStatus === "3"){\r
            <button class="btn submit-btn1 d-flex align-items-center mb-3" (click)="generateCode()"> \r
              <mat-icon class="me-3">settings</mat-icon>\r
              Generate Code</button>\r
          }\r
          @if(CPTCodes && CPTCodes.length){\r
            <div class="tableWrapper p-3 mb-3">\r
            <div class="d-flex align-items-center justify-content-between mb-2">\r
              <h5>CPT Codes</h5>\r
              <button class="btn submit-btn1 d-flex align-items-center my-2"\r
              (click)="addNewCodes('cpt')"><mat-icon>add</mat-icon> Add CPT Codes</button>\r
          </div>\r
            <table mat-table [dataSource]="CPTCodes" class="cptCodeTable">\r
\r
              <!-- Position Column -->\r
              <ng-container matColumnDef="Sr no">\r
                <th mat-header-cell *matHeaderCellDef> Sr no </th>\r
                <td mat-cell *matCellDef="let element; let i = index"> {{i+1}} </td>\r
              </ng-container>\r
\r
              <!-- Name Column -->\r
              <ng-container matColumnDef="Code">\r
                <th mat-header-cell *matHeaderCellDef> Code </th>\r
                <td mat-cell *matCellDef="let element"> {{element.code}} </td>\r
              </ng-container>\r
\r
              <!-- Weight Column -->\r
              <ng-container matColumnDef="Description">\r
                <th mat-header-cell *matHeaderCellDef> Citation </th>\r
                <td mat-cell *matCellDef="let element"> {{element.description}} </td>\r
              </ng-container>\r
\r
              <ng-container matColumnDef="Action">\r
                <th mat-header-cell *matHeaderCellDef>Action</th>\r
                <td mat-cell *matCellDef="let element">\r
                  <mat-radio-group aria-label="Select an option" color="primary"\r
                    (change)="sendCodeReview(element.id,$event)" [value]="element.status">\r
                    <mat-radio-button value="0">Ok</mat-radio-button>\r
                    <mat-radio-button value="1">Not Ok</mat-radio-button>\r
                    <mat-radio-button value="2">Not Sure</mat-radio-button>\r
                  </mat-radio-group>\r
                </td>\r
              </ng-container>\r
\r
              <ng-container matColumnDef="Review">\r
                <th mat-header-cell *matHeaderCellDef>Review</th>\r
                <td mat-cell *matCellDef="let element">\r
                  <textarea class="form-field" (keydown.enter)="sendCodeReviewType(element.id, $event)"\r
                    [value]="element.reviewer ? element.reviewer :null "></textarea>\r
                </td>\r
              </ng-container>\r
\r
              <ng-container>\r
                <tr class="mat-row text-center" *matNoDataRow style="height: 60px;">\r
                  <td class="mat-cell" [attr.colspan]="codeTableColumn.length"> No Data Available.</td>\r
                </tr>\r
              </ng-container>\r
              <tr mat-header-row *matHeaderRowDef="codeTableColumn"></tr>\r
              <tr mat-row *matRowDef="let row; columns: codeTableColumn;" [id]="row.id"></tr>\r
            </table>\r
          </div>\r
          }\r
\r
          @if (ICDCodes && ICDCodes.length) {\r
          <div class="tableWrapper p-3">\r
            <div class="d-flex align-items-center justify-content-between mb-2">\r
              <h5>ICD Codes</h5>\r
              <button class="btn submit-btn1 d-flex align-items-center my-2"\r
              (click)="addNewCodes('icd')"><mat-icon>add</mat-icon> Add ICD Codes</button>\r
          </div>\r
            <table mat-table [dataSource]="ICDCodes" class="icdCodeTable">\r
\r
              <!-- Position Column -->\r
              <ng-container matColumnDef="Sr no">\r
                <th mat-header-cell *matHeaderCellDef> Sr no </th>\r
                <td mat-cell *matCellDef="let element; let i = index"> {{i+1}} </td>\r
              </ng-container>\r
\r
              <!-- Name Column -->\r
              <ng-container matColumnDef="Code">\r
                <th mat-header-cell *matHeaderCellDef> Code </th>\r
                <td mat-cell *matCellDef="let element"> {{element.code}} </td>\r
              </ng-container>\r
\r
              <!-- Weight Column -->\r
              <ng-container matColumnDef="Description">\r
                <th mat-header-cell *matHeaderCellDef> Citation </th>\r
                <td mat-cell *matCellDef="let element"> {{element.description}} </td>\r
              </ng-container>\r
\r
              <ng-container matColumnDef="Action">\r
                <th mat-header-cell *matHeaderCellDef>Action</th>\r
                <td mat-cell *matCellDef="let element">\r
                  <mat-radio-group aria-label="Select an option" color="primary"\r
                    (change)="sendCodeReview(element.id,$event)" [value]="element.status ? element.status : null">\r
                    <mat-radio-button value="0">Ok</mat-radio-button>\r
                    <mat-radio-button value="1">Not Ok</mat-radio-button>\r
                    <mat-radio-button value="2">Not Sure</mat-radio-button>\r
                  </mat-radio-group>\r
                </td>\r
              </ng-container>\r
\r
              <ng-container matColumnDef="Review">\r
                <th mat-header-cell *matHeaderCellDef>Review</th>\r
                <td mat-cell *matCellDef="let element">\r
                  <textarea class="form-field" (keydown.enter)="sendCodeReviewType(element.id, $event)"\r
                    [value]="element.reviewer ? element.reviewer :null "></textarea>\r
                </td>\r
              </ng-container>\r
\r
              <ng-container>\r
                <tr class="mat-row text-center" *matNoDataRow style="height: 60px;">\r
                  <td class="mat-cell" [attr.colspan]="codeTableColumn.length"> No Data Available.</td>\r
                </tr>\r
              </ng-container>\r
              <tr mat-header-row *matHeaderRowDef="codeTableColumn"></tr>\r
              <tr mat-row *matRowDef="let row; columns: codeTableColumn;" [id]="row.id"></tr>\r
            </table>\r
          </div>\r
          }\r
\r
        </div>\r
      </form>\r
    </div>\r
    }@else {\r
    <p class="text-center">No Data Available</p>\r
    }\r
\r
  </div>\r
</div>\r
\r
<ng-template #citationsModal>\r
  <h2 mat-dialog-title>Citations</h2>\r
  <mat-dialog-content>\r
    @if(citation.length){\r
    <ul>\r
      @for (item of citation; track $index) {\r
      <li>\r
        <p>{{item.start}}</p>\r
        <p>{{item.text}}</p>\r
      </li>\r
      }\r
    </ul>\r
    }\r
\r
  </mat-dialog-content>\r
  <mat-dialog-actions align="end">\r
    <button mat-button mat-dialog-close color="primary">Close</button>\r
  </mat-dialog-actions>\r
</ng-template>`, styles: ["/* src/app/home/doctor/patient-details/patient-details.component.scss */\n.patientDetailsWrapper {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n.patientDetailsWrapper .form-field {\n  width: 100%;\n}\n.patientDetailsWrapper .control-label {\n  font-size: 16px;\n  font-weight: 500;\n  margin-bottom: 8px;\n  display: inline-block;\n}\n.patientDetailsWrapper .citationView {\n  height: 350px;\n  overflow-y: auto;\n  border: 1px solid #ddd;\n  padding: 12px;\n}\n"] }]
  }], null, { citationsModal: [{
    type: ViewChild,
    args: ["citationsModal", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PatientDetailsComponent, { className: "PatientDetailsComponent", filePath: "src/app/home/doctor/patient-details/patient-details.component.ts", lineNumber: 24 });
})();
export {
  PatientDetailsComponent
};
