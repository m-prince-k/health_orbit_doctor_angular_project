import {
  RecodingService
} from "./chunk-H7LU2QOA.js";
import {
  numNotAllowed,
  speCharNotAllowed
} from "./chunk-KAOTVO76.js";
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
  MatError,
  MatFormField,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatIcon,
  MatInput,
  MatLabel,
  MatOption,
  MatRadioButton,
  MatRadioGroup,
  MatRow,
  MatRowDef,
  MatSelect,
  MatSort,
  MatSortHeader,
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
import "./chunk-HMEL6CAM.js";
import {
  NgClass,
  NgForOf
} from "./chunk-6I2U4332.js";
import {
  ChangeDetectorRef,
  Component,
  NgZone,
  Renderer2,
  Subject,
  ViewChild,
  debounceTime,
  inject,
  setClassMetadata,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵadvance,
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
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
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

// src/app/home/doctor/create-patient/create-patient.component.ts
var _c0 = ["citationsModal"];
var _c1 = ["addNotesModal"];
var _c2 = ["summaryControl"];
function PatientDetailsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 14);
    \u0275\u0275text(1, "Please enter patient name");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 14);
    \u0275\u0275text(1, "Numeric values not allowed.");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 14);
    \u0275\u0275text(1, "Special characters not allowed.");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 14);
    \u0275\u0275text(1, "Please enter patient ID");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 14);
    \u0275\u0275text(1, "Maximum 100 characters allowed!");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 14);
    \u0275\u0275text(1, "Special characters not allowed");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 14);
    \u0275\u0275text(1, "Space not allowed");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_For_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-radio-button", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275property("value", item_r2.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r2.label);
  }
}
function PatientDetailsComponent_Conditional_48_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275property("value", item_r3.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r3.name);
  }
}
function PatientDetailsComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PatientDetailsComponent_Conditional_48_For_1_Template, 2, 2, "mat-option", 23, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r3.translateLangugae);
  }
}
function PatientDetailsComponent_Conditional_55_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    \u0275\u0275property("value", item_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r5.label);
  }
}
function PatientDetailsComponent_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PatientDetailsComponent_Conditional_55_For_1_Template, 2, 2, "mat-option", 23, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r3.sessionType);
  }
}
function PatientDetailsComponent_Conditional_62_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    \u0275\u0275property("value", item_r6.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r6.label);
  }
}
function PatientDetailsComponent_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PatientDetailsComponent_Conditional_62_For_1_Template, 2, 2, "mat-option", 23, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r3.conversationType);
  }
}
function PatientDetailsComponent_Conditional_68_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    \u0275\u0275property("value", item_r7.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r7.name);
  }
}
function PatientDetailsComponent_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PatientDetailsComponent_Conditional_68_For_1_Template, 2, 2, "mat-option", 23, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r3.translateLangugae);
  }
}
function PatientDetailsComponent_ng_container_69_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "transcript-thred", 50);
    \u0275\u0275listener("copyToClipBoard", function PatientDetailsComponent_ng_container_69_Template_transcript_thred_copyToClipBoard_1_listener($event) {
      const uploades_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.copyToClipBoard($event, uploades_r9 == null ? null : uploades_r9.index));
    })("showCitations", function PatientDetailsComponent_ng_container_69_Template_transcript_thred_showCitations_1_listener() {
      const uploades_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.showCitations((uploades_r9 == null ? null : uploades_r9.translatedCitation) || (uploades_r9 == null ? null : uploades_r9.citation)));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const uploades_r9 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("optimizedTranscriptValue", (uploades_r9 == null ? null : uploades_r9.translatedOptimizedTranscript) || (uploades_r9 == null ? null : uploades_r9.optimized_transcript))("transcriptValue", (uploades_r9 == null ? null : uploades_r9.translatedTranscript) || (uploades_r9 == null ? null : uploades_r9.transcript))("isContentEditable", ctx_r3.isContentEditable)("isLoading", uploades_r9 == null ? null : uploades_r9.loader)("citation", uploades_r9 == null ? null : uploades_r9.citation)("transcriptData", uploades_r9);
  }
}
function PatientDetailsComponent_Conditional_72_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "audio", 53);
    \u0275\u0275element(1, "source", 56);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r3.uploadedFileUrl, \u0275\u0275sanitizeUrl);
  }
}
function PatientDetailsComponent_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "mat-label", 11);
    \u0275\u0275text(2, "Upload Audio File");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 51)(4, "input", 52);
    \u0275\u0275listener("change", function PatientDetailsComponent_Conditional_72_Template_input_change_4_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onFileSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, PatientDetailsComponent_Conditional_72_Conditional_5_Template, 2, 1, "audio", 53);
    \u0275\u0275elementStart(6, "button", 54);
    \u0275\u0275listener("click", function PatientDetailsComponent_Conditional_72_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.deleteUploadedFile());
    });
    \u0275\u0275element(7, "img", 55);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r3.uploadedFileUrl ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.isDelete ? "d-none" : "d-block");
  }
}
function PatientDetailsComponent_Conditional_73_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.recordingService.formatTime(ctx_r3.recordingService.elapsedTime));
  }
}
function PatientDetailsComponent_Conditional_73_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57)(1, "audio", 53);
    \u0275\u0275element(2, "source", 56);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r3.recordingService.audioURL, \u0275\u0275sanitizeUrl);
  }
}
function PatientDetailsComponent_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275template(1, PatientDetailsComponent_Conditional_73_Conditional_1_Template, 2, 1, "p")(2, PatientDetailsComponent_Conditional_73_Conditional_2_Template, 3, 1, "div", 57);
    \u0275\u0275elementStart(3, "div", 58)(4, "button", 59);
    \u0275\u0275listener("click", function PatientDetailsComponent_Conditional_73_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.recordingService.isRecording ? ctx_r3.stopRecording() : ctx_r3.recordingService.startRecording());
    });
    \u0275\u0275element(5, "img", 60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 61);
    \u0275\u0275listener("click", function PatientDetailsComponent_Conditional_73_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.recordingService.isPaused ? ctx_r3.recordingService.resumeRecording() : ctx_r3.recordingService.pauseRecording());
    });
    \u0275\u0275element(7, "img", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 63);
    \u0275\u0275listener("click", function PatientDetailsComponent_Conditional_73_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.deleteRecording());
    });
    \u0275\u0275element(9, "img", 64);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.recordingService.isRecording || ctx_r3.recordingService.isPaused ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.recordingService.audioURL ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r3.recordingService.isRecording && !ctx_r3.recordingService.isPaused ? "animate" : "")("disabled", ctx_r3.recordingService.isStop)("matTooltip", ctx_r3.recordingService.isRecording ? "Stop" : "Record");
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r3.recordingService.isRecording ? "../../../assets/stopRecording.svg" : "../../../assets/microphone.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r3.recordingService.isRecording)("matTooltip", ctx_r3.recordingService.isPaused ? "Resume" : "Pause");
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r3.recordingService.isPaused ? "../../../assets/playRecording.svg" : "../../../assets/pauseRecording.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r3.recordingService.audioURL ? true : null)("ngClass", ctx_r3.isDelete ? "d-none" : "d-block");
  }
}
function PatientDetailsComponent_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 14);
    \u0275\u0275text(1, "Audio file is required");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_86_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r12 = ctx.$implicit;
    \u0275\u0275property("value", item_r12.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r12.key);
  }
}
function PatientDetailsComponent_Conditional_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PatientDetailsComponent_Conditional_86_For_1_Template, 2, 2, "mat-option", 23, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r3.promptTemplate);
  }
}
function PatientDetailsComponent_Conditional_87_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 14);
    \u0275\u0275text(1, "Prompt is required");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_89_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 65);
    \u0275\u0275listener("click", function PatientDetailsComponent_Conditional_89_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.generateSummary());
    });
    \u0275\u0275elementStart(1, "mat-icon", 37);
    \u0275\u0275text(2, "settings");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, "Generate Summary");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r3.isGenerateSummary);
  }
}
function PatientDetailsComponent_Conditional_103_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 47)(1, "button", 66);
    \u0275\u0275listener("click", function PatientDetailsComponent_Conditional_103_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.openAddnotes());
    });
    \u0275\u0275elementStart(2, "mat-icon", 67);
    \u0275\u0275text(3, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, "Add Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 66);
    \u0275\u0275listener("click", function PatientDetailsComponent_Conditional_103_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.reGenerateSummary());
    });
    \u0275\u0275elementStart(6, "mat-icon", 67);
    \u0275\u0275text(7, "settings");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, "Regenerate Summary");
    \u0275\u0275elementEnd()();
  }
}
function PatientDetailsComponent_Conditional_105_th_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 82);
    \u0275\u0275text(1, " Sr no ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_105_td_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 83);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r16 = ctx.index;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", i_r16 + 1, " ");
  }
}
function PatientDetailsComponent_Conditional_105_th_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 84);
    \u0275\u0275text(1, " Code ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_105_td_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 83);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r17 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r17.code, " ");
  }
}
function PatientDetailsComponent_Conditional_105_th_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 85);
    \u0275\u0275text(1, " Citation ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_105_td_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 83);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r18 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r18.description, " ");
  }
}
function PatientDetailsComponent_Conditional_105_th_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 82);
    \u0275\u0275text(1, "Action");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_105_td_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 83)(1, "mat-radio-group", 86);
    \u0275\u0275listener("change", function PatientDetailsComponent_Conditional_105_td_20_Template_mat_radio_group_change_1_listener($event) {
      const element_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.sendCodeReview(element_r20.id, $event));
    });
    \u0275\u0275elementStart(2, "mat-radio-button", 20);
    \u0275\u0275text(3, "Ok");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-radio-button", 21);
    \u0275\u0275text(5, "Not Ok");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-radio-button", 21);
    \u0275\u0275text(7, "Not Sure");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const element_r20 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("value", element_r20.status ? element_r20.status : null);
  }
}
function PatientDetailsComponent_Conditional_105_th_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 82);
    \u0275\u0275text(1, "Review");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_105_td_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 83)(1, "textarea", 87);
    \u0275\u0275listener("keydown.enter", function PatientDetailsComponent_Conditional_105_td_23_Template_textarea_keydown_enter_1_listener($event) {
      const element_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.sendCodeReviewType(element_r22.id, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r22 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("value", element_r22.reviewer ? element_r22.reviewer : null);
  }
}
function PatientDetailsComponent_Conditional_105_tr_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 88);
  }
}
function PatientDetailsComponent_Conditional_105_tr_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 89);
  }
  if (rf & 2) {
    const row_r23 = ctx.$implicit;
    \u0275\u0275property("id", row_r23.id);
  }
}
function PatientDetailsComponent_Conditional_105_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48)(1, "div", 68)(2, "h5");
    \u0275\u0275text(3, "CPT Codes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 69);
    \u0275\u0275listener("click", function PatientDetailsComponent_Conditional_105_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.addNewCodes("cpt"));
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Add CPT Codes");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "table", 70);
    \u0275\u0275elementContainerStart(9, 71);
    \u0275\u0275template(10, PatientDetailsComponent_Conditional_105_th_10_Template, 2, 0, "th", 72)(11, PatientDetailsComponent_Conditional_105_td_11_Template, 2, 1, "td", 73);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(12, 74);
    \u0275\u0275template(13, PatientDetailsComponent_Conditional_105_th_13_Template, 2, 0, "th", 75)(14, PatientDetailsComponent_Conditional_105_td_14_Template, 2, 1, "td", 73);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(15, 76);
    \u0275\u0275template(16, PatientDetailsComponent_Conditional_105_th_16_Template, 2, 0, "th", 77)(17, PatientDetailsComponent_Conditional_105_td_17_Template, 2, 1, "td", 73);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(18, 78);
    \u0275\u0275template(19, PatientDetailsComponent_Conditional_105_th_19_Template, 2, 0, "th", 72)(20, PatientDetailsComponent_Conditional_105_td_20_Template, 8, 1, "td", 73);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(21, 79);
    \u0275\u0275template(22, PatientDetailsComponent_Conditional_105_th_22_Template, 2, 0, "th", 72)(23, PatientDetailsComponent_Conditional_105_td_23_Template, 2, 1, "td", 73);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(24, PatientDetailsComponent_Conditional_105_tr_24_Template, 1, 0, "tr", 80)(25, PatientDetailsComponent_Conditional_105_tr_25_Template, 1, 1, "tr", 81);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275property("dataSource", ctx_r3.CPTCodes);
    \u0275\u0275advance(16);
    \u0275\u0275property("matHeaderRowDef", ctx_r3.tableColumn);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r3.tableColumn);
  }
}
function PatientDetailsComponent_Conditional_106_th_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 82);
    \u0275\u0275text(1, " Sr no ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_106_td_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 83);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r25 = ctx.index;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", i_r25 + 1, " ");
  }
}
function PatientDetailsComponent_Conditional_106_th_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 84);
    \u0275\u0275text(1, " Code ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_106_td_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 83);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r26 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r26.code, " ");
  }
}
function PatientDetailsComponent_Conditional_106_th_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 85);
    \u0275\u0275text(1, " Citation ");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_106_td_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 83);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r27 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r27.description, " ");
  }
}
function PatientDetailsComponent_Conditional_106_th_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 82);
    \u0275\u0275text(1, "Action");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_106_td_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 83)(1, "mat-radio-group", 86);
    \u0275\u0275listener("change", function PatientDetailsComponent_Conditional_106_td_20_Template_mat_radio_group_change_1_listener($event) {
      const element_r29 = \u0275\u0275restoreView(_r28).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.sendCodeReview(element_r29.id, $event));
    });
    \u0275\u0275elementStart(2, "mat-radio-button", 20);
    \u0275\u0275text(3, "Ok");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-radio-button", 21);
    \u0275\u0275text(5, "Not Ok");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-radio-button", 21);
    \u0275\u0275text(7, "Not Sure");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const element_r29 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("value", element_r29.status ? element_r29.status : null);
  }
}
function PatientDetailsComponent_Conditional_106_th_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 82);
    \u0275\u0275text(1, "Review");
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_Conditional_106_td_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 83)(1, "textarea", 87);
    \u0275\u0275listener("keydown.enter", function PatientDetailsComponent_Conditional_106_td_23_Template_textarea_keydown_enter_1_listener($event) {
      const element_r31 = \u0275\u0275restoreView(_r30).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.sendCodeReviewType(element_r31.id, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r31 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("value", element_r31.reviewer ? element_r31.reviewer : null);
  }
}
function PatientDetailsComponent_Conditional_106_tr_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 88);
  }
}
function PatientDetailsComponent_Conditional_106_tr_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 89);
  }
  if (rf & 2) {
    const row_r32 = ctx.$implicit;
    \u0275\u0275property("id", row_r32.id);
  }
}
function PatientDetailsComponent_Conditional_106_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48)(1, "div", 68)(2, "h5");
    \u0275\u0275text(3, "ICD Codes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 69);
    \u0275\u0275listener("click", function PatientDetailsComponent_Conditional_106_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.addNewCodes("icd"));
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Add ICD Codes");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "table", 70);
    \u0275\u0275elementContainerStart(9, 71);
    \u0275\u0275template(10, PatientDetailsComponent_Conditional_106_th_10_Template, 2, 0, "th", 72)(11, PatientDetailsComponent_Conditional_106_td_11_Template, 2, 1, "td", 73);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(12, 74);
    \u0275\u0275template(13, PatientDetailsComponent_Conditional_106_th_13_Template, 2, 0, "th", 75)(14, PatientDetailsComponent_Conditional_106_td_14_Template, 2, 1, "td", 73);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(15, 76);
    \u0275\u0275template(16, PatientDetailsComponent_Conditional_106_th_16_Template, 2, 0, "th", 77)(17, PatientDetailsComponent_Conditional_106_td_17_Template, 2, 1, "td", 73);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(18, 78);
    \u0275\u0275template(19, PatientDetailsComponent_Conditional_106_th_19_Template, 2, 0, "th", 72)(20, PatientDetailsComponent_Conditional_106_td_20_Template, 8, 1, "td", 73);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(21, 79);
    \u0275\u0275template(22, PatientDetailsComponent_Conditional_106_th_22_Template, 2, 0, "th", 72)(23, PatientDetailsComponent_Conditional_106_td_23_Template, 2, 1, "td", 73);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(24, PatientDetailsComponent_Conditional_106_tr_24_Template, 1, 0, "tr", 80)(25, PatientDetailsComponent_Conditional_106_tr_25_Template, 1, 1, "tr", 81);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275property("dataSource", ctx_r3.ICDCodes);
    \u0275\u0275advance(16);
    \u0275\u0275property("matHeaderRowDef", ctx_r3.tableColumn);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r3.tableColumn);
  }
}
function PatientDetailsComponent_Conditional_107_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49)(1, "div");
    \u0275\u0275text(2, "Your codes are generating please wait");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "div", 90);
    \u0275\u0275elementEnd();
  }
}
function PatientDetailsComponent_ng_template_108_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r33 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r33.start);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r33.text);
  }
}
function PatientDetailsComponent_ng_template_108_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, PatientDetailsComponent_ng_template_108_Conditional_3_For_2_Template, 5, 2, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.citation);
  }
}
function PatientDetailsComponent_ng_template_108_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 91);
    \u0275\u0275text(1, "Citations");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-dialog-content");
    \u0275\u0275template(3, PatientDetailsComponent_ng_template_108_Conditional_3_Template, 3, 0, "ul");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-dialog-actions", 92)(5, "button", 93);
    \u0275\u0275text(6, "Close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.citation.length ? 3 : -1);
  }
}
function PatientDetailsComponent_ng_template_110_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h2", 94);
    \u0275\u0275text(1, "Add Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-dialog-content")(3, "mat-form-field", 12);
    \u0275\u0275element(4, "textarea", 95, 2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-dialog-actions", 96)(7, "button", 93);
    \u0275\u0275text(8, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 97);
    \u0275\u0275listener("click", function PatientDetailsComponent_ng_template_110_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r34);
      const addNotesValue_r35 = \u0275\u0275reference(5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.addNewNotes(addNotesValue_r35 == null ? null : addNotesValue_r35.value));
    });
    \u0275\u0275text(10, "Add");
    \u0275\u0275elementEnd()();
  }
}
var _PatientDetailsComponent = class _PatientDetailsComponent {
  constructor() {
    this.commonService = inject(CommonService);
    this.changeDet = inject(ChangeDetectorRef);
    this.patientService = inject(PatientService);
    this.toasterService = inject(ToasterService);
    this.modalService = inject(MatDialog);
    this.recordingService = inject(RecodingService);
    this.ngZone = inject(NgZone);
    this.render2 = inject(Renderer2);
    this.translateService = inject(TranslationService);
    this.isRecording = false;
    this.isPaused = false;
    this.isStop = false;
    this.isAudioRecorded = false;
    this.isUploadFile = false;
    this.isGenerate = true;
    this.isGenerateSummary = true;
    this.isEditable = true;
    this.isTranscriptDisable = true;
    this.isDelete = false;
    this.isLoading = false;
    this.audioChunks = [];
    this.audioURL = "";
    this.newText = "";
    this.transcriptValue = "";
    this.isContentEditable = false;
    this.optimizedTranscriptValue = "";
    this.typingSpeed = 10;
    this.loop = true;
    this.uploaded_data = [];
    this.currentIndex = 0;
    this.currentText = "";
    this.CPTCodes = [];
    this.ICDCodes = [];
    this.codesGeneratig = false;
    this.tableColumn = ["Sr no", "Code", "Description", "Action", "Review"];
    this.transcriptArray = [];
    this.pagination = {
      search_key: "",
      search_column: "",
      // order:'',
      // order_by:'',
      page: 1,
      per_page: 10
    };
    this.elapsedTime = 0;
    this.fileOptions = [
      {
        value: "1",
        label: "Record Audio"
      },
      {
        value: "2",
        label: "Upload File"
      }
    ];
    this.accessibleFeature = {};
    this.sessionType = [
      {
        id: 1,
        label: "New"
      },
      {
        id: 2,
        label: "Follow up"
      }
    ];
    this.conversationType = [
      {
        id: 1,
        label: "Normal"
      },
      {
        id: 2,
        label: "Two way"
      }
    ];
    this.payload = {
      target: "",
      q: [""]
    };
    this.lastaddedNotes = "";
    this.patientIdSubject = new Subject();
    this.$destroy = new Subject();
    this.patientIdSubject.pipe(debounceTime(1e3)).subscribe((patientId) => {
      this.fetchPatient(patientId);
    });
  }
  ngOnInit() {
    this.initForm();
    this.retrievePromptList();
    this.generateCodes();
    this.getFeatureList();
    this.fetchSupportedLangugae();
  }
  initForm() {
    this.patientDetailsForm = new FormGroup({
      patientName: new FormControl("", [Validators.required, numNotAllowed, speCharNotAllowed]),
      patientId: new FormControl("", [Validators.required, Validators.maxLength(100)]),
      audioFile: new FormControl(),
      audioOption: new FormControl("1"),
      patientType: new FormControl("1", [Validators.required]),
      promptId: new FormControl(13, [Validators.required]),
      optimizedtranscript: new FormControl(""),
      summary: new FormControl(""),
      validChoice: new FormControl(""),
      chooseTranscript: new FormControl(""),
      language: new FormControl("en"),
      sessionType: new FormControl(1),
      conversationType: new FormControl(1)
    });
  }
  fetchSupportedLangugae() {
    this.translateService.getSupportedLangugae().subscribe({
      next: (response) => {
        if (response) {
          this.translateLangugae = response?.data;
        }
      }
    });
  }
  getFeatureList() {
    const doctorId = localStorage.getItem("doctorId");
    if (doctorId) {
    }
  }
  retrievePromptList() {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { type: 1 });
    this.patientService.getPromptData(payload).pipe(takeUntil(this.$destroy)).subscribe({
      next: (response) => {
        if (response.data.length) {
          this.promptTemplate = response.data;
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
      this.ngZone.runOutsideAngular(() => this.suggesTionBox());
    }).catch((error) => {
    });
  }
  translateErrorMessages(targetLanguage) {
    const errorsToTranslate = [
      ...this.factualError.map((error) => error.error),
      ...this.grammaticalError.map((error) => error.error),
      ...this.medTermError.map((error) => error.error)
    ];
    if (errorsToTranslate.length > 0) {
      this.translateService.translate({
        target: targetLanguage,
        // Your target language code
        q: errorsToTranslate
      }).subscribe({
        next: (response) => {
          if (response && response.data && response.data.translations) {
            const translations = response.data.translations;
            this.factualError.forEach((error, index) => {
              error.errorTranslated = translations[index]?.translatedText || error.error;
            });
            this.grammaticalError.forEach((error, index) => {
              error.errorTranslated = translations[this.factualError.length + index]?.translatedText || error.error;
            });
            this.medTermError.forEach((error, index) => {
              error.errorTranslated = translations[this.factualError.length + this.grammaticalError.length + index]?.translatedText || error.error;
            });
          }
        },
        error: (err) => {
        }
      });
    }
  }
  enableOptions(event) {
    this.uplodedFile = null;
    this.audioURL = "";
    this.isRecording = false;
    this.isStop = false;
    this.patientDetailsForm.get("audioFile")?.setValue("");
    event.value === "2" ? this.isUploadFile = true : this.isUploadFile = false;
  }
  onFileSelected(event) {
    this.uploadedFileUrl = null;
    const file = event.target.files[0];
    this.isGenerate = false;
    const maxSizeInBytes = 25 * 1024 * 1024;
    const fileReader = new FileReader();
    if (file.size > maxSizeInBytes) {
      this.toasterService.showToaster({
        title: "Error",
        message: "File size exceeds 25 MB"
      }, "error-light");
      this.deleteUploadedFile();
    } else {
      this.uplodedFile = file;
      fileReader.readAsDataURL(file);
      fileReader.onload = (event2) => {
        this.uploadedFileUrl = event2.target?.result;
      };
      this.patientDetailsForm.get("audioFile")?.setValue(this.uplodedFile);
    }
  }
  stopRecording() {
    this.recordingService.stopRecording();
  }
  submitPatientDetails() {
    this.ngZone.runOutsideAngular(() => {
      if (!this.patientDetailsForm.get("audioFile")?.value) {
        this.toasterService.showToaster({
          title: "Error",
          message: "Audio File is Required"
        }, "error-light");
        return;
      }
      if (!this.patientDetailsForm.valid) {
        this.patientDetailsForm.markAllAsTouched();
        this.patientDetailsForm.markAsDirty();
        this.toasterService.showToaster({
          title: "Error",
          message: "Please fill out the form correctly before submitting."
        }, "error-light");
        return;
      }
      this.isDelete = true;
      if (this.fileOptions.length >= 2) {
        if (this.audioURL) {
          this.fileOptions.splice(1, 1);
        } else if (this.uplodedFile) {
          this.fileOptions.splice(0, 1);
        }
      }
      this.transcriptArray = [];
      this.patientDetailsForm.get("transcript")?.reset();
      const payload = {
        patientName: this.patientDetailsForm.get("patientName")?.value,
        patientId: this.patientDetailsForm.get("patientId")?.value,
        audioFile: this.patientDetailsForm.get("audioFile")?.value,
        type_id: this.patientDetailsForm.get("patientType")?.value,
        promptId: this.patientDetailsForm.get("promptId")?.value,
        language: this.patientDetailsForm.get("language")?.value || "en",
        session_type: this.patientDetailsForm.get("sessionType")?.value || 1,
        conversation_type: this.patientDetailsForm.get("conversationType")?.value || 1
      };
      this.commonService.loaderMessage.set("Loading...");
      this.patientDetailsForm.get("audioFile")?.disable();
      this.patientService.createPatient(payload).subscribe({
        next: (response) => {
          this.ngZone.run(() => {
            if (response) {
              const data = response;
              if (data.status === 200) {
                this.patientDetailsForm.get("transcript")?.setValue("");
                this.patientId = data.data.id;
                this.uploaded_data = data.data.uploaded_data?.map((el, index) => {
                  return __spreadProps(__spreadValues({}, el), {
                    citation: JSON.parse(el.citation),
                    loader: false,
                    optimized_transcript: this.highlightTrancErr(el.transcript, el.optimized_transcript),
                    index: index + 1
                  });
                });
                this.isGenerate = true;
                this.optimizeTranscript(this.patientId, data.data.last_processed_transcript?.last_processed_transcript_id);
                if (this.uploaded_data?.length > 0) {
                  this.patientDetailsForm.get("audioFile")?.enable();
                  this.patientDetailsForm.get("patientName")?.disable();
                  this.patientDetailsForm.get("patientId")?.disable();
                  this.patientDetailsForm.get("audioFile")?.reset();
                  this.uploadedFileUrl = null;
                }
              } else {
                this.toasterService.showToaster({
                  title: "Error",
                  message: `Error ${data.message || "An unexpected error occurred"}`
                }, "error-light");
              }
            }
          });
        },
        error: (err) => {
          this.ngZone.run(() => {
            this.toasterService.showToaster({
              title: "Error",
              message: `${err?.error?.message || "An unexpected error occurred"}`
            }, "error-light");
          });
        },
        complete: () => {
          this.ngZone.run(() => {
            this.commonService.loaderMessage.set("");
            this.recordingService.reset();
            this.isGenerate = true;
          });
        }
      });
    });
  }
  optimizeTranscript(patientId, optiId) {
    const payload = {
      patient_id: patientId,
      transcription_id: optiId
    };
    const uploadedDataMap = new Map(this.uploaded_data.map((el) => [el.key, el]));
    const targetElement = uploadedDataMap.get(optiId);
    if (targetElement) {
      targetElement.loader = true;
    }
    this.ngZone.runOutsideAngular(() => {
      this.patientService.optimiseTranscript(payload).subscribe({
        next: (response) => {
          if (response) {
            const optimizedtrncp = response?.data?.last_processed_transcript?.optimized_transcript;
            const transcript = response?.data?.uploaded_data?.find((el) => el?.key === optiId)?.transcript;
            if (optimizedtrncp && transcript) {
              try {
                if (targetElement) {
                  targetElement.optimized_transcript = this.highlightTrancErr(transcript, optimizedtrncp);
                }
              } catch (error) {
                if (targetElement) {
                  targetElement.optimized_transcript = targetElement.transcript;
                }
              }
            }
          }
        },
        error: (err) => {
          this.ngZone.run(() => {
            this.toasterService.showToaster({
              title: "Error",
              message: err?.error?.message
            }, "error-light");
          });
          if (targetElement) {
            targetElement.optimized_transcript = targetElement.transcript;
            targetElement.loader = false;
          }
          this.ngZone.run(() => {
            this.commonService.loaderMessage.set("");
          });
        },
        complete: () => {
          if (targetElement) {
            targetElement.loader = false;
          }
          this.ngZone.run(() => {
            this.isContentEditable = true;
            this.isGenerateSummary = false;
            this.isDelete = false;
          });
          this.ngZone.runOutsideAngular(() => this.suggesTionBox());
        }
      });
    });
  }
  highlightTrancErr(transcript, optimizedTranscript) {
    if (optimizedTranscript === null || optimizedTranscript === "null") {
      return null;
    } else {
      try {
        optimizedTranscript = JSON.parse(optimizedTranscript) || null;
      } catch (e) {
        return transcript;
      }
    }
    const jsonTextIndex = optimizedTranscript?.optimizedTranscription || optimizedTranscript?.OptimizedTranscription;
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
      if (highlightedTranscript2) {
        errors.forEach((error) => {
          const errorRegex = new RegExp(`\\b${error.error}\\b`, "g");
          highlightedTranscript2 = highlightedTranscript2.replace(errorRegex, `<span class="error-highlight">
            ${error.error}
            <div class='hover-box'>
              <span class="error">${error.error}</span><span class="correction">${error.correction}</span></span></span>
            </div>
            </span>`);
        });
      }
      return highlightedTranscript2;
    }
    const highlightedTranscript = highlightErrors(transcript, [
      ...errorData.factual,
      ...errorData.grammatical,
      ...errorData.medTerm
    ]);
    return highlightedTranscript;
  }
  generateSummary() {
    this.commonService.loaderMessage.set("Generating Summary");
    const transcriptValue = this.uploaded_data.map((el) => el.transcript).join(" ");
    const optimizedTranscriptValue = this.getOptimizedTranscripts();
    const chooseTranscript = this.patientDetailsForm.get("chooseTranscript")?.value;
    if (this.patientDetailsForm.valid && transcriptValue) {
      const payload = {
        patient_id: this.patientId ? this.patientId : 0,
        transcript: optimizedTranscriptValue,
        is_edited: this.isEditable,
        prompt_id: this.patientDetailsForm.get("promptId")?.value,
        selected_transcript_type: "2"
      };
      this.patientService.generateSummary(payload).subscribe({
        next: (response) => {
          if (response) {
            this.summaryBackup = response?.data?.summary;
            this.patientDetailsForm.get("summary")?.setValue(response?.data?.summary);
          }
        },
        error: (err) => {
          this.toasterService.showToaster({
            title: "Error",
            message: err?.error?.message
          }, "error-light");
          this.commonService.loaderMessage.set("");
        },
        complete: () => {
          this.isGenerateSummary = true;
          this.commonService.loaderMessage.set("");
          this.generateCodes();
          this.ngZone.runOutsideAngular(() => this.suggesTionBox());
        }
      });
    }
  }
  openAddnotes() {
    this.addNoteDialogRef = this.modalService.open(this.addNotesModal, {
      width: "600px",
      disableClose: true
    });
    this.addNoteDialogRef.afterClosed().subscribe((res) => {
    });
  }
  addNewNotes(text) {
    if (this.patientId && text) {
      const payload = {
        id: this.patientId ? this.patientId : 0,
        text
      };
      this.patientService.addNotes(payload).pipe(takeUntil(this.$destroy)).subscribe({
        next: (response) => {
          if (response?.status === 200) {
            this.lastaddedNotes = response?.note;
            this.toasterService.showToaster({
              title: "Success",
              message: response?.message
            }, "success-light");
            this.addNoteDialogRef.close();
          }
        },
        error: (err) => {
          this.toasterService.showToaster({
            title: "Error",
            message: err?.error?.message
          }, "error-light");
        }
      });
    }
  }
  reGenerateSummary() {
    this.commonService.loaderMessage.set("Generating Summary");
    const summary = `${this.patientDetailsForm.get("summary")?.value} ${this.lastaddedNotes}`;
    const transcriptValue = this.uploaded_data.map((el) => el.transcript).join(" ");
    const optimizedTranscriptValue = this.getOptimizedTranscripts();
    const chooseTranscript = this.patientDetailsForm.get("chooseTranscript")?.value;
    if (this.patientDetailsForm.valid && transcriptValue) {
      const payload = {
        patient_id: this.patientId ? this.patientId : 0,
        transcript: optimizedTranscriptValue,
        is_edited: this.isEditable,
        prompt_id: this.patientDetailsForm.get("promptId")?.value,
        selected_transcript_type: "2",
        summary
      };
      this.CPTCodes = [];
      this.ICDCodes = [];
      this.patientService.generateSummary(payload).pipe(takeUntil(this.$destroy)).subscribe({
        next: (response) => {
          if (response) {
            this.summaryBackup = response?.data?.summary;
            this.patientDetailsForm.get("summary")?.setValue(response?.data?.summary);
          }
        },
        error: (err) => {
          this.toasterService.showToaster({
            title: "Error",
            message: err?.error?.message
          }, "error-light");
          this.commonService.loaderMessage.set("");
        },
        complete: () => {
          this.isGenerateSummary = true;
          this.commonService.loaderMessage.set("");
          this.generateCodes();
          this.ngZone.runOutsideAngular(() => this.suggesTionBox());
          this.codesGeneratig = true;
        }
      });
    }
  }
  typingAnimation() {
    this.isGenerate = true;
    if (this.transcriptArray.length) {
      const currentIndex = this.currentIndex % this.transcriptArray.length;
      const fullText = this.transcriptArray[currentIndex];
      if (this.currentIndex >= this.transcriptArray.length) {
        this.isEditable = false;
        this.isTranscriptDisable = false;
        this.transcriptArray = [];
        this.currentText = "";
        return;
      }
      this.currentIndex++;
      this.currentText += fullText + " ";
      this.transcriptValue = this.currentText;
      this.isContentEditable = true;
      setTimeout(() => {
        this.typingAnimation();
      }, this.typingSpeed);
    }
  }
  deleteRecording() {
    this.recordingService.audioURL = "";
    this.audioChunks = [];
    this.recordingService.isStop = false;
    this.recordingService.isPaused = false;
    this.patientDetailsForm.get("audioFile")?.setValue("");
    this.isGenerate = true;
  }
  deleteUploadedFile() {
    this.uploadedFileUrl = null;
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
          message: "Failed to Copy"
        }, "error-light");
      });
    }
  }
  copySummary() {
    const value = this.summaryControl.nativeElement.innerText;
    if (value) {
      navigator.clipboard.writeText(value).then(() => {
        this.toasterService.showToaster({
          title: "Success",
          message: "Copied"
        }, "success-light");
      }).catch((error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: "Failed to Copy"
        }, "error-light");
      });
    }
  }
  showCitations(citation) {
    this.citation = citation;
    this.modalService.open(this.citationsModal, {
      width: "600px"
    });
  }
  generateCodes() {
    if (this.patientId) {
      const payload = {
        patient_id: this.patientId
      };
      this.codesGeneratig = true;
      this.CPTCodes = [];
      this.ICDCodes = [];
      this.patientService.generateCode(payload).pipe(takeUntil(this.$destroy)).subscribe({
        next: (response) => {
          if (response) {
            const data = response;
            if (data.status === 200) {
              this.ICDCodes = data.data.mcd_code.filter((code) => code.type === "icd");
              this.CPTCodes = data.data.mcd_code.filter((code) => code.type === "cpt");
              this.codesGeneratig = false;
            }
          }
        },
        error: (err) => {
          this.toasterService.showToaster({
            title: "Error",
            message: err?.error?.message
          }, "error-light");
          this.commonService.loaderMessage.set("");
          this.codesGeneratig = false;
        },
        complete: () => {
          this.codesGeneratig = false;
        }
      });
    }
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
  addNewCodes(codeType) {
    const modalRef = this.modalService.open(AddCodesComponent, {
      maxWidth: "700px",
      data: {
        patientId: this.patientId,
        codeType
      }
    });
  }
  toggleCorrection(index, type) {
    switch (type) {
      case "factualError":
        this.factualErrorStates[index] = !this.factualErrorStates[index];
        if (this.factualErrorStates[index]) {
          this.applyCorrection(this.factualError[index].error, this.factualError[index].correction);
        } else {
          this.undoChange(this.factualError[index].correction, this.factualError[index].error);
        }
        break;
      case "grammaticalError":
        this.grammaticalErrorStates[index] = !this.grammaticalErrorStates[index];
        if (this.grammaticalErrorStates[index]) {
          this.applyCorrection(this.grammaticalError[index].error, this.grammaticalError[index].correction);
        } else {
          this.undoChange(this.grammaticalError[index].correction, this.grammaticalError[index].error);
        }
        break;
      case "medTermError":
        this.medTermErrorStates[index] = !this.medTermErrorStates[index];
        if (this.medTermErrorStates[index]) {
          this.applyCorrection(this.medTermError[index].error, this.medTermError[index].correction);
        } else {
          this.undoChange(this.medTermError[index].correction, this.medTermError[index].error);
        }
        break;
    }
  }
  applyCorrection(error, correction) {
    this.transcriptValue = this.transcriptValue.replace(`<span class="error-highlight">${error}</span>`, `<span class="fix-highlight">${correction}</span>`);
  }
  undoChange(correction, error) {
    this.transcriptValue = this.transcriptValue.replace(`<span class="fix-highlight">${correction}</span>`, `<span class="error-highlight">${error}</span>`);
  }
  showTooltip(event) {
    const target = event.target;
    const tooltip = document.createElement("div");
    tooltip.classList.add("hover-box");
    tooltip.innerHTML = `<span class="error">${target.getAttribute("data-error")}</span> <span class="correction">${target.getAttribute("data-correction")}</span>`;
    document.body.appendChild(tooltip);
    const { clientX: mouseX, clientY: mouseY } = event;
    tooltip.style.position = "fixed";
    tooltip.style.top = `${mouseY + 5}px`;
    tooltip.style.left = `${mouseX + 5}px`;
    target.tooltip = tooltip;
  }
  hideTooltip(event) {
    const target = event.target;
    if (target.tooltip) {
      document.body.removeChild(target.tooltip);
      target.tooltip = null;
    }
  }
  suggesTionBox() {
    setTimeout(() => {
      document.querySelectorAll(".error-highlight").forEach((elem) => {
        if (elem) {
          elem.addEventListener("mouseover", (target) => {
            const spanElement = target?.target;
            const hoverBox = spanElement.querySelector(".hover-box");
            if (hoverBox) {
              const { clientX: mouseX, clientY: mouseY } = target;
              hoverBox.style.display = "block";
              hoverBox.style.top = `${mouseY + 5}px`;
              hoverBox.style.left = `${mouseX + 5}px`;
            }
          });
          elem.addEventListener("mouseleave", (target) => {
            const spanElement = target?.target;
            const hoverBox = spanElement.querySelector(".hover-box");
            if (hoverBox) {
              hoverBox.style.display = "none";
            }
          });
        }
      });
    }, 2e3);
    this.ngZone.run(() => {
    });
  }
  trackByFn(index, upload) {
    return upload.key;
  }
  fetchPatient(patientId) {
    const payload = {
      patient_id: patientId
    };
    this.patientService.fetchPatientData(payload).pipe(takeUntil(this.$destroy)).subscribe({
      next: (res) => {
        if (res.status === 200) {
          this.patientId = res.data.id;
          this.uploaded_data = res?.data?.uploaded_data?.map((el, index) => {
            return __spreadProps(__spreadValues({}, el), {
              citation: JSON.parse(el?.citation),
              loader: false,
              optimized_transcript: this.highlightTrancErr(el?.transcript, el?.optimized_transcript),
              index: index + 1
            });
          });
          if (this.uploaded_data.length) {
            this.isGenerateSummary = false;
          }
          this.summaryBackup = res?.data?.summary;
          this.patientDetailsForm.get("summary")?.setValue(res?.data?.summary);
          this.ICDCodes = res?.data.mcd_code.filter((code) => code.type === "icd");
          this.CPTCodes = res?.data.mcd_code.filter((code) => code.type === "cpt");
          this.toasterService.showToaster({
            title: "Success",
            message: res?.message
          }, "success-light");
          this.patientDetailsForm.patchValue({
            patientName: res?.data?.patient_name,
            patientType: `${res?.data?.type_id}`,
            language: res?.data?.selected_language || "en",
            sessionType: res?.data?.session_type,
            conversationType: res?.data?.conversation_type
          });
          this.patientDetailsForm.get("patientName")?.disable();
          this.patientDetailsForm.get("patientType")?.disable();
          this.patientDetailsForm.get("language")?.disable();
          this.patientDetailsForm.get("sessionType")?.setValue(1);
        } else {
          this.uploaded_data = [];
          this.patientDetailsForm.reset();
          this.ICDCodes = [];
          this.CPTCodes = [];
        }
      },
      error: (err) => {
        this.patientDetailsForm.get("patientName")?.enable();
        this.patientDetailsForm.get("patientType")?.enable();
        this.patientDetailsForm.get("language")?.enable();
        this.patientDetailsForm.get("sessionType")?.enable();
        this.patientDetailsForm.get("conversationType")?.enable();
        this.uploaded_data = [];
        this.patientDetailsForm.get("summary")?.setValue("");
        this.ICDCodes = [];
        this.CPTCodes = [];
        this.isGenerateSummary = true;
      },
      complete: () => {
        this.ngZone.runOutsideAngular(() => this.suggesTionBox());
        this.isContentEditable = true;
        this.isGenerateSummary = false;
      }
    });
  }
  onPatientIdInput(event) {
    if (this.patientDetailsForm.get("patientId")?.valid) {
      const patientId = event.target?.value;
      this.patientIdSubject.next(patientId);
    }
  }
  getOptimizedTranscripts() {
    let optimizedtranscriptValue = "";
    const optimizedtranscript = document?.querySelectorAll(".optimized-transcript.suggestionBox");
    if (optimizedtranscript?.length) {
      optimizedtranscript?.forEach((el) => {
        optimizedtranscriptValue += el?.textContent;
      });
    }
    return optimizedtranscriptValue.replaceAll(new RegExp(`s`, "g"), "");
  }
  ngOnDestroy() {
    this.$destroy.next();
    this.$destroy.complete();
  }
};
_PatientDetailsComponent.\u0275fac = function PatientDetailsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PatientDetailsComponent)();
};
_PatientDetailsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PatientDetailsComponent, selectors: [["app-patient-details"]], viewQuery: function PatientDetailsComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 7);
    \u0275\u0275viewQuery(_c1, 7);
    \u0275\u0275viewQuery(_c2, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.citationsModal = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.addNotesModal = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.summaryControl = _t.first);
  }
}, decls: 112, vars: 24, consts: [["citationsModal", ""], ["addNotesModal", ""], ["addNotesValue", ""], [1, "patientsDetailsWrapper"], [1, "container"], [1, "patientForm"], [3, "formGroup"], [1, "patientCard"], [1, "row"], [1, "col-12", "col-sm-12", "col-md-3", "col-lg-3", "col-xl-3", "my-3"], [1, "form-group"], [1, "control-label"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "Enter patient name", "formControlName", "patientName"], [1, "error-msg"], ["matInput", "", "placeholder", "Enter Patient Id", "formControlName", "patientId", 3, "input"], [1, "col-12", "col-sm-12", "col-md-3", "col-lg-3", "col-xl-3", "d-flex", "align-items-center", "my-3"], [1, "audioControl"], [1, "record-label", "ps-3"], ["aria-label", "Select an option", "color", "primary", "formControlName", "patientType"], ["value", "1"], ["value", "2"], ["aria-label", "Select an option", "color", "primary", "formControlName", "audioOption", 3, "change"], [3, "value"], [1, "col-12", "col-sm-12", "col", "md-3", "col-lg-3"], [1, "outputLanguageSelector"], ["formControlName", "language", "placeholder", "Select your Language"], ["formControlName", "sessionType", "placeholder", "Select your session"], ["formControlName", "conversationType", "placeholder", "Select conversation type"], [1, "col-12", "col-ms-12", "col-md-3", "col-lg-3"], ["placeholder", "Select your Language", 3, "valueChange"], [4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "col-12"], [1, "uploadFileControl", "my-3"], [1, "recordAudioWrapper", "my-3"], [1, "col-12", "my-3"], ["type", "button", 1, "rounded-btn", "btn", "d-flex", "align-items-center", "me-4", 3, "click", "disabled"], [1, "me-3"], ["formControlName", "promptId", "placeholder", "Select your template"], [1, "col-12", "col-sm-12", "col-md-9", "col-lg-9", "d-flex", "justify-content-end", "align-items-end"], [1, "rounded-btn", "btn", "m-0", "d-flex", "align-items-center", 3, "disabled"], [1, "summeryWrapper", "my-5"], [1, "col-6"], [1, "col-6", "d-flex", "align-items-center", "justify-content-end"], ["matTooltip", "copy", 1, "btn", "copy-btn", 3, "click"], ["src", "../../../../assets/copy.svg", "alt", "copy"], ["matInput", "", "placeholder", "", "rows", "10", "formControlName", "summary", "readonly", ""], [1, "d-flex"], [1, "tableWrapper", "my-3", "p-3"], [1, "codes-are-generating"], [3, "copyToClipBoard", "showCitations", "optimizedTranscriptValue", "transcriptValue", "isContentEditable", "isLoading", "citation", "transcriptData"], [1, "d-flex", "justify-content-between", "align-items-center"], ["type", "file", "formControlName", "audioFile", "accept", "audio/*", 1, "uploadFileControl", 3, "change"], ["controls", ""], [1, "btn", 3, "click", "ngClass"], ["src", "../../../assets/delete.svg", "alt", "deleteBtn", "width", "25", "height", "25", 1, "img-fluid"], [3, "src"], [1, "audioPlay"], [1, "record-control"], [1, "microphone-btn", "btn", 3, "click", "ngClass", "disabled", "matTooltip"], ["alt", "play", 1, "img-fluid", 3, "src"], [1, "microphone-btn", "btn", 3, "click", "disabled", "matTooltip"], ["alt", "pause", 1, "img-fluid", 3, "src"], ["matTooltip", "Delete", 1, "delete-btn", "btn", 3, "click", "disabled", "ngClass"], ["src", "../../../assets/delete.svg", "alt", "delete", 1, "img-fluid"], [1, "rounded-btn", "btn", "m-0", "d-flex", "align-items-center", 3, "click", "disabled"], [1, "btn", "rounded-btn", "d-flex", "align-items-center", 3, "click"], [1, "me-2"], [1, "d-flex", "align-items-center", "justify-content-between", "mb-2"], [1, "btn", "rounded-btn", "d-flex", "align-items-center", "my-2", 3, "click"], ["mat-table", "", "matSort", "", 3, "dataSource"], ["matColumnDef", "Sr no"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "Code"], ["mat-header-cell", "", "mat-sort-header", "patient_name", 4, "matHeaderCellDef"], ["matColumnDef", "Description"], ["mat-header-cell", "", "mat-sort-header", "patient_id", 4, "matHeaderCellDef"], ["matColumnDef", "Action"], ["matColumnDef", "Review"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 3, "id", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-cell", "", "mat-sort-header", "patient_name"], ["mat-header-cell", "", "mat-sort-header", "patient_id"], ["aria-label", "Select an option", "color", "primary", 3, "change", "value"], [1, "form-field", 3, "keydown.enter", "value"], ["mat-header-row", ""], ["mat-row", "", 3, "id"], [1, "dotsloader"], ["mat-dialog-title", ""], ["align", "end"], ["mat-button", "", "mat-dialog-close", "", "color", "primary"], ["mat-dialog-title", "", 1, "mt-2"], ["matInput", "", "placeholder", "Enter Notes", "rows", "6"], [1, "d-flex", "justify-content-between"], ["mat-button", "", "color", "primary", 3, "click"]], template: function PatientDetailsComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "div", 5)(3, "form", 6)(4, "div", 7)(5, "div", 8)(6, "div", 9)(7, "div", 10)(8, "mat-label", 11);
    \u0275\u0275text(9, "Patient Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-form-field", 12);
    \u0275\u0275element(11, "input", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, PatientDetailsComponent_Conditional_12_Template, 2, 0, "mat-error", 14)(13, PatientDetailsComponent_Conditional_13_Template, 2, 0, "mat-error", 14)(14, PatientDetailsComponent_Conditional_14_Template, 2, 0, "mat-error", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 9)(16, "div", 10)(17, "mat-label", 11);
    \u0275\u0275text(18, "Patient Id");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-form-field", 12)(20, "input", 15);
    \u0275\u0275listener("input", function PatientDetailsComponent_Template_input_input_20_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onPatientIdInput($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(21, PatientDetailsComponent_Conditional_21_Template, 2, 0, "mat-error", 14)(22, PatientDetailsComponent_Conditional_22_Template, 2, 0, "mat-error", 14)(23, PatientDetailsComponent_Conditional_23_Template, 2, 0, "mat-error", 14)(24, PatientDetailsComponent_Conditional_24_Template, 2, 0, "mat-error", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 16)(26, "div", 17)(27, "p", 18);
    \u0275\u0275text(28, "Patient Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "mat-radio-group", 19)(30, "mat-radio-button", 20);
    \u0275\u0275text(31, "In Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "mat-radio-button", 21);
    \u0275\u0275text(33, "Out Patient");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(34, "div", 16)(35, "div", 17)(36, "p", 18);
    \u0275\u0275text(37, "Audio File");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "mat-radio-group", 22);
    \u0275\u0275listener("change", function PatientDetailsComponent_Template_mat_radio_group_change_38_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.enableOptions($event));
    });
    \u0275\u0275repeaterCreate(39, PatientDetailsComponent_For_40_Template, 2, 2, "mat-radio-button", 23, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(41, "div", 8)(42, "div", 24)(43, "div", 25)(44, "mat-label", 11);
    \u0275\u0275text(45, "Output Language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "mat-form-field", 12)(47, "mat-select", 26);
    \u0275\u0275template(48, PatientDetailsComponent_Conditional_48_Template, 2, 0);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(49, "div", 24)(50, "div", 25)(51, "mat-label", 11);
    \u0275\u0275text(52, "Session Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "mat-form-field", 12)(54, "mat-select", 27);
    \u0275\u0275template(55, PatientDetailsComponent_Conditional_55_Template, 2, 0);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(56, "div", 24)(57, "div", 25)(58, "mat-label", 11);
    \u0275\u0275text(59, "Conversion Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "mat-form-field", 12)(61, "mat-select", 28);
    \u0275\u0275template(62, PatientDetailsComponent_Conditional_62_Template, 2, 0);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(63, "div", 29)(64, "mat-label", 11);
    \u0275\u0275text(65, "Translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "mat-form-field", 12)(67, "mat-select", 30);
    \u0275\u0275listener("valueChange", function PatientDetailsComponent_Template_mat_select_valueChange_67_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.translate(ctx.uploaded_data, $event));
    });
    \u0275\u0275template(68, PatientDetailsComponent_Conditional_68_Template, 2, 0);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(69, PatientDetailsComponent_ng_container_69_Template, 2, 6, "ng-container", 31);
    \u0275\u0275elementStart(70, "div", 8)(71, "div", 32);
    \u0275\u0275template(72, PatientDetailsComponent_Conditional_72_Template, 8, 2, "div", 33)(73, PatientDetailsComponent_Conditional_73_Template, 10, 11, "div", 34)(74, PatientDetailsComponent_Conditional_74_Template, 2, 0, "mat-error", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "div", 35)(76, "button", 36);
    \u0275\u0275listener("click", function PatientDetailsComponent_Template_button_click_76_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.submitPatientDetails());
    });
    \u0275\u0275elementStart(77, "mat-icon", 37);
    \u0275\u0275text(78, "settings");
    \u0275\u0275elementEnd();
    \u0275\u0275text(79, "Generate Transcript");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(80, "div", 8)(81, "div", 24)(82, "mat-label", 11);
    \u0275\u0275text(83, "Template");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "mat-form-field", 12)(85, "mat-select", 38);
    \u0275\u0275template(86, PatientDetailsComponent_Conditional_86_Template, 2, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(87, PatientDetailsComponent_Conditional_87_Template, 2, 0, "mat-error", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "div", 39);
    \u0275\u0275template(89, PatientDetailsComponent_Conditional_89_Template, 4, 1, "button", 40);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(90, "div", 41)(91, "div", 8)(92, "div", 42)(93, "mat-label", 11);
    \u0275\u0275text(94, "Summary");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(95, "div", 43)(96, "button", 44);
    \u0275\u0275listener("click", function PatientDetailsComponent_Template_button_click_96_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.copySummary());
    });
    \u0275\u0275element(97, "img", 45);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(98, "mat-form-field", 12);
    \u0275\u0275element(99, "textarea", 46);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(100, "div")(101, "div", 8)(102, "div", 32);
    \u0275\u0275template(103, PatientDetailsComponent_Conditional_103_Template, 9, 0, "div", 47);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(104, "div");
    \u0275\u0275template(105, PatientDetailsComponent_Conditional_105_Template, 26, 3, "div", 48)(106, PatientDetailsComponent_Conditional_106_Template, 26, 3, "div", 48)(107, PatientDetailsComponent_Conditional_107_Template, 4, 0, "div", 49);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275template(108, PatientDetailsComponent_ng_template_108_Template, 7, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(110, PatientDetailsComponent_ng_template_110_Template, 11, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_7_0;
    let tmp_8_0;
    let tmp_9_0;
    let tmp_18_0;
    let tmp_21_0;
    let tmp_22_0;
    let tmp_23_0;
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx.patientDetailsForm);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(((tmp_3_0 = ctx.patientDetailsForm.get("patientName")) == null ? null : tmp_3_0.hasError("required")) && ((tmp_3_0 = ctx.patientDetailsForm.get("patientName")) == null ? null : tmp_3_0.touched) ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_4_0 = ctx.patientDetailsForm.get("patientName")) == null ? null : tmp_4_0.hasError("numb")) && ((tmp_4_0 = ctx.patientDetailsForm.get("patientName")) == null ? null : tmp_4_0.touched) ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_5_0 = ctx.patientDetailsForm.get("patientName")) == null ? null : tmp_5_0.hasError("speChar")) && ((tmp_5_0 = ctx.patientDetailsForm.get("patientName")) == null ? null : tmp_5_0.touched) ? 14 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(((tmp_6_0 = ctx.patientDetailsForm.get("patientId")) == null ? null : tmp_6_0.hasError("required")) && ((tmp_6_0 = ctx.patientDetailsForm.get("patientId")) == null ? null : tmp_6_0.touched) ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_7_0 = ctx.patientDetailsForm.get("patientId")) == null ? null : tmp_7_0.hasError("maxlength")) && ((tmp_7_0 = ctx.patientDetailsForm.get("patientId")) == null ? null : tmp_7_0.touched) ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_8_0 = ctx.patientDetailsForm.get("patientId")) == null ? null : tmp_8_0.hasError("speCharwithoutDash")) && ((tmp_8_0 = ctx.patientDetailsForm.get("patientId")) == null ? null : tmp_8_0.touched) ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_9_0 = ctx.patientDetailsForm.get("patientId")) == null ? null : tmp_9_0.hasError("space")) && ((tmp_9_0 = ctx.patientDetailsForm.get("patientId")) == null ? null : tmp_9_0.touched) ? 24 : -1);
    \u0275\u0275advance(15);
    \u0275\u0275repeater(ctx.fileOptions);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx.translateLangugae && ctx.translateLangugae.length ? 48 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx.sessionType && ctx.sessionType.length ? 55 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx.conversationType && ctx.conversationType.length ? 62 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx.translateLangugae && ctx.translateLangugae.length ? 68 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx.uploaded_data.slice().reverse())("ngForTrackBy", ctx.trackByFn);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.isUploadFile ? 72 : 73);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_18_0 = ctx.patientDetailsForm.get("audioFile")) == null ? null : tmp_18_0.hasError("required")) && ((tmp_18_0 = ctx.patientDetailsForm.get("patientId")) == null ? null : tmp_18_0.touched) ? 74 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx.isGenerate);
    \u0275\u0275advance(10);
    \u0275\u0275conditional(ctx.promptTemplate && ctx.promptTemplate.length ? 86 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_21_0 = ctx.patientDetailsForm.get("promptId")) == null ? null : tmp_21_0.hasError("required")) && ((tmp_21_0 = ctx.patientDetailsForm.get("promptId")) == null ? null : tmp_21_0.touched) ? 87 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!((tmp_22_0 = ctx.patientDetailsForm.get("summary")) == null ? null : tmp_22_0.value) ? 89 : -1);
    \u0275\u0275advance(14);
    \u0275\u0275conditional(((tmp_23_0 = ctx.patientDetailsForm.get("summary")) == null ? null : tmp_23_0.value) ? 103 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.CPTCodes && ctx.CPTCodes.length ? 105 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.ICDCodes && ctx.ICDCodes.length ? 106 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.codesGeneratig ? 107 : -1);
  }
}, dependencies: [SharedModule, NgClass, NgForOf, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatError, MatButton, MatIcon, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatDialogClose, MatDialogTitle, MatDialogActions, MatDialogContent, MatRadioGroup, MatRadioButton, MatSelect, MatOption, MatTooltip, MatSort, MatSortHeader, TranscriptThredComponent], styles: ['\n\n.patientsDetailsWrapper[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .patientForm[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-top: 20px;\n  flex-direction: column;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .patientForm[_ngcontent-%COMP%]   form[_ngcontent-%COMP%] {\n  flex: 0 0 50%;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .patientCard[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #b8b8b8;\n  margin-bottom: 12px;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .control-label[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 500;\n  margin-bottom: 8px;\n  display: inline-block;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .recordAudioWrapper[_ngcontent-%COMP%], \n.patientsDetailsWrapper[_ngcontent-%COMP%]   .uploadFileControl[_ngcontent-%COMP%] {\n  background-color: rgba(196, 154, 255, 0.1882352941);\n  padding: 20px;\n  border-radius: 4px;\n  border: 1px solid #ddd;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .record-label[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 500;\n  margin: 0;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .record-control[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .microphone-btn[_ngcontent-%COMP%] {\n  height: 50px;\n  border: 1px solid #ddd;\n  width: 50px;\n  margin: 0 4px;\n  border-radius: 50%;\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .microphone-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #ddd;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .microphone-btn.animate[_ngcontent-%COMP%]::after {\n  animation: _ngcontent-%COMP%_pulse 1s infinite;\n  border: 5px solid rgba(242, 79, 79, 0.2);\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .microphone-btn.stopAnimate[_ngcontent-%COMP%]::after {\n  animation: none;\n  border: none;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .microphone-btn[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  width: 60px;\n  height: 60px;\n  display: block;\n  background: transparent;\n  border-radius: 50%;\n  z-index: -1;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .delete-btn[_ngcontent-%COMP%] {\n  height: 50px;\n  border: 1px solid #ddd;\n  width: 50px;\n  margin: 0 4px;\n  border-radius: 50%;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .delete-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #ddd;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .generate-btn[_ngcontent-%COMP%] {\n  background-color: #4B49AC;\n  color: #fff;\n  padding: 16px 18px;\n  margin: 12px 0;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .uploadFileControl[_ngcontent-%COMP%]   input[type=file][_ngcontent-%COMP%] {\n  padding: 0;\n  border: none;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .optimizedtranscriptWrapper[_ngcontent-%COMP%]   .optimizedtranscriptControl[_ngcontent-%COMP%] {\n  position: relative;\n}\n.patientsDetailsWrapper[_ngcontent-%COMP%]   .suggestionBox[_ngcontent-%COMP%], \n.patientsDetailsWrapper[_ngcontent-%COMP%]   .original-transcript[_ngcontent-%COMP%] {\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  overflow-y: auto;\n  height: 400px;\n  padding: 20px;\n  position: relative;\n}\n@keyframes _ngcontent-%COMP%_rotation {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0% {\n    transform: scale(1, 1);\n    opacity: 0;\n  }\n  100% {\n    transform: scale(1, 1);\n    opacity: 1;\n  }\n}\n.confirmationModal[_ngcontent-%COMP%] {\n  border-radius: 24px;\n  padding: 24px;\n}\n.confirmationModal[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.confirmationModal[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  flex: 0 0 50%;\n}\n.confirmationModal[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .btn-edit[_ngcontent-%COMP%] {\n  border: 1px solid #4B49AC;\n  color: #4B49AC;\n  padding: 16px 18px;\n}\n.confirmationModal[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .btn-generate-summary[_ngcontent-%COMP%] {\n  background-color: #4B49AC;\n  color: #fff;\n  padding: 16px 18px;\n  margin: 12px 0;\n}\n.summaryControl[_ngcontent-%COMP%] {\n  border: 1px solid #000;\n  height: 272px;\n  overflow: auto;\n  border-radius: 4px;\n  padding: 20px;\n}\n.original-transcript[_ngcontent-%COMP%] {\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  overflow-y: auto;\n  height: 272px;\n  padding: 20px;\n}\n.loaderWrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.loaderWrapper[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border: 8px solid #8a89c9;\n  border-bottom-color: #ffffff;\n  border-radius: 50%;\n  display: inline-block;\n  box-sizing: border-box;\n  animation: _ngcontent-%COMP%_rotation 1s linear infinite;\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}\n.codes-are-generating[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-top: 16px;\n  font-size: 20px;\n  font-weight: 600;\n  gap: 14px;\n  font-size: 20px;\n  font-weight: 600;\n}\n.dotsloader[_ngcontent-%COMP%] {\n  width: 5px;\n  aspect-ratio: 1;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_l5 1s infinite linear alternate;\n  margin-top: 4px;\n}\n@keyframes _ngcontent-%COMP%_l5 {\n  0% {\n    box-shadow: 10px 0 #000, -10px 0 rgba(0, 0, 0, 0.1333333333);\n    background: #000;\n  }\n  33% {\n    box-shadow: 10px 0 #000, -10px 0 rgba(0, 0, 0, 0.1333333333);\n    background: rgba(0, 0, 0, 0.1333333333);\n  }\n  66% {\n    box-shadow: 10px 0 rgba(0, 0, 0, 0.1333333333), -10px 0 #000;\n    background: rgba(0, 0, 0, 0.1333333333);\n  }\n  100% {\n    box-shadow: 10px 0 rgba(0, 0, 0, 0.1333333333), -10px 0 #000;\n    background: #000;\n  }\n}'] });
var PatientDetailsComponent = _PatientDetailsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PatientDetailsComponent, [{
    type: Component,
    args: [{ selector: "app-patient-details", imports: [SharedModule, TranscriptThredComponent], template: `<div class="patientsDetailsWrapper">\r
    <div class="container">\r
        <div class="patientForm">\r
            <form [formGroup]="patientDetailsForm">\r
                <div class="patientCard">\r
                    <div class="row">\r
                        <div class="col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3 my-3">\r
                            <div class="form-group">\r
                                <mat-label class="control-label">Patient Name</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput placeholder="Enter patient name" formControlName="patientName" />\r
                                </mat-form-field>\r
                                @if(patientDetailsForm.get('patientName')?.hasError('required') &&\r
                                patientDetailsForm.get('patientName')?.touched){\r
                                <mat-error class="error-msg">Please enter patient name</mat-error>\r
                                }\r
                                @if(patientDetailsForm.get('patientName')?.hasError('numb') &&\r
                                patientDetailsForm.get('patientName')?.touched){\r
                                <mat-error class="error-msg">Numeric values not allowed.</mat-error>\r
                                }\r
                                @if(patientDetailsForm.get('patientName')?.hasError('speChar') &&\r
                                patientDetailsForm.get('patientName')?.touched){\r
                                <mat-error class="error-msg">Special characters not allowed.</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3 my-3">\r
                            <div class="form-group">\r
                                <mat-label class="control-label">Patient Id</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput placeholder="Enter Patient Id" formControlName="patientId"\r
                                        (input)="onPatientIdInput($event)" />\r
                                </mat-form-field>\r
                                @if(patientDetailsForm.get('patientId')?.hasError('required') &&\r
                                patientDetailsForm.get('patientId')?.touched){\r
                                <mat-error class="error-msg">Please enter patient ID</mat-error>\r
                                }\r
                                @if(patientDetailsForm.get('patientId')?.hasError('maxlength') &&\r
                                patientDetailsForm.get('patientId')?.touched){\r
                                <mat-error class="error-msg">Maximum 100 characters allowed!</mat-error>\r
                                }\r
                                @if(patientDetailsForm.get('patientId')?.hasError('speCharwithoutDash') &&\r
                                patientDetailsForm.get('patientId')?.touched){\r
                                <mat-error class="error-msg">Special characters not allowed</mat-error>\r
                                }\r
                                @if(patientDetailsForm.get('patientId')?.hasError('space') &&\r
                                patientDetailsForm.get('patientId')?.touched){\r
                                <mat-error class="error-msg">Space not allowed</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3  d-flex align-items-center my-3">\r
                            <div class="audioControl">\r
                                <p class="record-label ps-3">Patient Type</p>\r
                                <mat-radio-group aria-label="Select an option" color="primary"\r
                                    formControlName="patientType">\r
                                    <mat-radio-button value="1">In Patient</mat-radio-button>\r
                                    <mat-radio-button value="2">Out Patient</mat-radio-button>\r
                                </mat-radio-group>\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3  d-flex align-items-center my-3">\r
                            <div class="audioControl">\r
                                <p class="record-label ps-3">Audio File</p>\r
                                <mat-radio-group aria-label="Select an option" color="primary"\r
                                    (change)="enableOptions($event)" formControlName="audioOption">\r
                                    @for (item of fileOptions; track $index) {\r
                                    <mat-radio-button [value]="item.value">{{item.label}}</mat-radio-button>\r
                                    }\r
                                </mat-radio-group>\r
                            </div>\r
                        </div>\r
                    </div>\r
                    <div class="row">\r
                        <div class="col-12 col-sm-12 col md-3 col-lg-3">\r
                            <div class="outputLanguageSelector">\r
                                <mat-label class="control-label">Output Language</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <mat-select formControlName="language" placeholder="Select your Language">\r
                                        @if(translateLangugae && translateLangugae.length){\r
                                        @for (item of translateLangugae; track $index) {\r
                                        <mat-option [value]="item.code">{{item.name}}</mat-option>\r
                                        }\r
                                        }\r
                                    </mat-select>\r
                                </mat-form-field>\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-sm-12 col md-3 col-lg-3">\r
                            <div class="outputLanguageSelector">\r
                                <mat-label class="control-label">Session Type</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <mat-select formControlName="sessionType" placeholder="Select your session">\r
                                        @if(sessionType && sessionType.length){\r
                                        @for (item of sessionType; track $index) {\r
                                        <mat-option [value]="item.id">{{item.label}}</mat-option>\r
                                        }\r
                                        }\r
                                    </mat-select>\r
                                </mat-form-field>\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-sm-12 col md-3 col-lg-3">\r
                            <div class="outputLanguageSelector">\r
                                <mat-label class="control-label">Conversion Type</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <mat-select formControlName="conversationType"\r
                                        placeholder="Select conversation type">\r
                                        @if(conversationType && conversationType.length){\r
                                        @for (item of conversationType; track $index) {\r
                                        <mat-option [value]="item.id">{{item.label}}</mat-option>\r
                                        }\r
                                        }\r
                                    </mat-select>\r
                                </mat-form-field>\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-ms-12 col-md-3 col-lg-3">\r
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
                    <ng-container *ngFor="let uploades of uploaded_data.slice().reverse(); trackBy: trackByFn">\r
                        <transcript-thred\r
                            [optimizedTranscriptValue]="uploades?.translatedOptimizedTranscript || uploades?.optimized_transcript"\r
                            [transcriptValue]="uploades?.translatedTranscript || uploades?.transcript"\r
                            [isContentEditable]="isContentEditable" [isLoading]="uploades?.loader"\r
                            (copyToClipBoard)="copyToClipBoard($event, uploades?.index)"\r
                            (showCitations)="showCitations(uploades?.translatedCitation || uploades?.citation)"\r
                            [citation]="uploades?.citation" [transcriptData]="uploades"></transcript-thred>\r
                    </ng-container>\r
                    <div class="row">\r
                        <div class="col-12">\r
                            @if(isUploadFile){\r
                            <div class="uploadFileControl my-3">\r
                                <mat-label class="control-label">Upload Audio File</mat-label>\r
                                <div class="d-flex justify-content-between align-items-center">\r
                                    <input type="file" formControlName="audioFile" class="uploadFileControl"\r
                                        (change)="onFileSelected($event)" accept="audio/*" />\r
                                    @if(uploadedFileUrl){\r
                                    <audio controls>\r
                                        <source [src]="uploadedFileUrl" />\r
                                    </audio>\r
                                    }\r
                                    <button class="btn" (click)="deleteUploadedFile()"\r
                                        [ngClass]="isDelete ?  'd-none':'d-block'"><img class="img-fluid"\r
                                            src="../../../assets/delete.svg" alt="deleteBtn" width="25"\r
                                            height="25" /></button>\r
                                </div>\r
                            </div>\r
                            }@else {\r
                            <div class="recordAudioWrapper my-3">\r
                                @if(recordingService.isRecording || recordingService.isPaused){\r
                                <p>{{recordingService.formatTime(recordingService.elapsedTime)}}</p>\r
\r
                                }\r
                                @if(recordingService.audioURL){\r
                                <div class="audioPlay">\r
                                    <audio controls>\r
                                        <source [src]="recordingService.audioURL">\r
                                    </audio>\r
                                </div>\r
                                }\r
                                <div class="record-control">\r
                                    <button\r
                                        (click)="recordingService.isRecording ? stopRecording() : recordingService.startRecording()"\r
                                        class="microphone-btn btn"\r
                                        [ngClass]="recordingService.isRecording && !recordingService.isPaused ? 'animate':''"\r
                                        [disabled]="recordingService.isStop"\r
                                        [matTooltip]="recordingService.isRecording ? 'Stop':'Record'">\r
                                        <img class="img-fluid"\r
                                            [src]="recordingService.isRecording ? '../../../assets/stopRecording.svg':'../../../assets/microphone.svg'"\r
                                            alt="play" />\r
                                    </button>\r
                                    <button class="microphone-btn btn"\r
                                        (click)="recordingService.isPaused ? recordingService.resumeRecording() : recordingService.pauseRecording()"\r
                                        [disabled]="!recordingService.isRecording"\r
                                        [matTooltip]="recordingService.isPaused ? 'Resume':'Pause'">\r
                                        <img class="img-fluid"\r
                                            [src]="recordingService.isPaused ? '../../../assets/playRecording.svg':'../../../assets/pauseRecording.svg'"\r
                                            alt="pause" />\r
                                    </button>\r
                                    <button (click)="deleteRecording()"\r
                                        [disabled]="!recordingService.audioURL ? true : null" class="delete-btn btn"\r
                                        [ngClass]="isDelete ?  'd-none':'d-block'" matTooltip="Delete">\r
                                        <img class="img-fluid" src="../../../assets/delete.svg" alt="delete" />\r
                                    </button>\r
                                </div>\r
                            </div>\r
                            }\r
                            @if(patientDetailsForm.get('audioFile')?.hasError('required') &&\r
                            patientDetailsForm.get('patientId')?.touched ){\r
                            <mat-error class="error-msg">Audio file is required</mat-error>\r
                            }\r
                        </div>\r
                        <div class="col-12 my-3">\r
                            <button class="rounded-btn btn d-flex align-items-center me-4" type="button"\r
                                (click)="submitPatientDetails()" [disabled]="isGenerate"><mat-icon\r
                                    class="me-3">settings</mat-icon>Generate\r
                                Transcript</button>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <div class="row">\r
                    <div class="col-12 col-sm-12 col md-3 col-lg-3">\r
                        <mat-label class="control-label">Template</mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <mat-select formControlName="promptId" placeholder="Select your template">\r
                                @if(promptTemplate && promptTemplate.length){\r
                                @for (item of promptTemplate; track $index) {\r
                                <mat-option [value]="item.id">{{item.key}}</mat-option>\r
                                }\r
                                }\r
                            </mat-select>\r
                        </mat-form-field>\r
                        @if(patientDetailsForm.get('promptId')?.hasError('required') &&\r
                        patientDetailsForm.get('promptId')?.touched){\r
                        <mat-error class="error-msg">Prompt is required</mat-error>\r
                        }\r
                    </div>\r
                    <div class="col-12 col-sm-12 col-md-9 col-lg-9 d-flex justify-content-end align-items-end">\r
                        @if(!patientDetailsForm.get('summary')?.value){\r
                        <button class="rounded-btn btn m-0 d-flex align-items-center " (click)="generateSummary()"\r
                            [disabled]="isGenerateSummary"><mat-icon class="me-3">settings</mat-icon>Generate\r
                            Summary</button>\r
                        }\r
                    </div>\r
                </div>\r
                <div class="summeryWrapper my-5">\r
                    <div class="row">\r
                        <div class="col-6">\r
                            <mat-label class="control-label">Summary</mat-label>\r
                        </div>\r
                        <div class="col-6 d-flex align-items-center justify-content-end">\r
                            <button class="btn copy-btn" matTooltip="copy" (click)="copySummary()">\r
                                <img src="../../../../assets/copy.svg" alt="copy">\r
                            </button>\r
                        </div>\r
                    </div>\r
                    <mat-form-field appearance="outline" class="form-field">\r
                        <textarea matInput placeholder="" rows="10" formControlName="summary" readonly></textarea>\r
                    </mat-form-field>\r
                </div>\r
                <div>\r
                    <div class="row">\r
                        <div class="col-12">\r
                            @if(patientDetailsForm.get('summary')?.value){\r
                            <div class="d-flex">\r
                                <button class="btn rounded-btn d-flex align-items-center"\r
                                    (click)="openAddnotes()"><mat-icon class="me-2">add</mat-icon>Add Notes</button>\r
                                <button class="btn rounded-btn d-flex align-items-center"\r
                                    (click)="reGenerateSummary()"><mat-icon class="me-2">settings</mat-icon>Regenerate\r
                                    Summary</button>\r
                            </div>\r
                            }\r
                        </div>\r
                    </div>\r
                </div>\r
                <div>\r
                    @if(CPTCodes && CPTCodes.length){\r
                    <div class="tableWrapper my-3 p-3">\r
                        <div class="d-flex align-items-center justify-content-between mb-2">\r
                            <h5>CPT Codes</h5>\r
                            <button class="btn rounded-btn d-flex align-items-center my-2"\r
                                (click)="addNewCodes('cpt')"><mat-icon>add</mat-icon> Add CPT Codes</button>\r
                        </div>\r
                        <table mat-table [dataSource]="CPTCodes" matSort>\r
\r
                            <!-- Position Column -->\r
                            <ng-container matColumnDef="Sr no">\r
                                <th mat-header-cell *matHeaderCellDef> Sr no </th>\r
                                <td mat-cell *matCellDef="let element; let i = index"> {{i+1}} </td>\r
                            </ng-container>\r
\r
                            <!-- Name Column -->\r
                            <ng-container matColumnDef="Code">\r
                                <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_name"> Code </th>\r
                                <td mat-cell *matCellDef="let element"> {{element.code}} </td>\r
                            </ng-container>\r
\r
                            <!-- Weight Column -->\r
                            <ng-container matColumnDef="Description">\r
                                <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_id"> Citation </th>\r
                                <td mat-cell *matCellDef="let element"> {{element.description}} </td>\r
                            </ng-container>\r
\r
                            <ng-container matColumnDef="Action">\r
                                <th mat-header-cell *matHeaderCellDef>Action</th>\r
                                <td mat-cell *matCellDef="let element">\r
                                    <mat-radio-group aria-label="Select an option" color="primary"\r
                                        (change)="sendCodeReview(element.id,$event)"\r
                                        [value]="element.status ? element.status : null">\r
                                        <mat-radio-button value="1">Ok</mat-radio-button>\r
                                        <mat-radio-button value="2">Not Ok</mat-radio-button>\r
                                        <mat-radio-button value="2">Not Sure</mat-radio-button>\r
                                    </mat-radio-group>\r
                                </td>\r
                            </ng-container>\r
\r
                            <ng-container matColumnDef="Review">\r
                                <th mat-header-cell *matHeaderCellDef>Review</th>\r
                                <td mat-cell *matCellDef="let element">\r
                                    <textarea class="form-field"\r
                                        (keydown.enter)="sendCodeReviewType(element.id, $event)"\r
                                        [value]="element.reviewer ? element.reviewer :null "></textarea>\r
                                </td>\r
                            </ng-container>\r
\r
\r
                            <tr mat-header-row *matHeaderRowDef="tableColumn"></tr>\r
                            <tr mat-row *matRowDef="let row; columns: tableColumn;" [id]="row.id"></tr>\r
                        </table>\r
                    </div>\r
                    }\r
\r
                    @if (ICDCodes && ICDCodes.length) {\r
                    <div class="tableWrapper my-3 p-3">\r
                        <div class="d-flex align-items-center justify-content-between mb-2">\r
                            <h5>ICD Codes</h5>\r
                            <button class="btn rounded-btn d-flex align-items-center my-2"\r
                                (click)="addNewCodes('icd')"><mat-icon>add</mat-icon> Add ICD Codes</button>\r
                        </div>\r
                        <table mat-table [dataSource]="ICDCodes" matSort>\r
\r
                            <!-- Position Column -->\r
                            <ng-container matColumnDef="Sr no">\r
                                <th mat-header-cell *matHeaderCellDef> Sr no </th>\r
                                <td mat-cell *matCellDef="let element; let i = index"> {{i+1}} </td>\r
                            </ng-container>\r
\r
                            <!-- Name Column -->\r
                            <ng-container matColumnDef="Code">\r
                                <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_name"> Code </th>\r
                                <td mat-cell *matCellDef="let element"> {{element.code}} </td>\r
                            </ng-container>\r
\r
                            <!-- Weight Column -->\r
                            <ng-container matColumnDef="Description">\r
                                <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_id"> Citation </th>\r
                                <td mat-cell *matCellDef="let element"> {{element.description}} </td>\r
                            </ng-container>\r
\r
                            <ng-container matColumnDef="Action">\r
                                <th mat-header-cell *matHeaderCellDef>Action</th>\r
                                <td mat-cell *matCellDef="let element">\r
                                    <mat-radio-group aria-label="Select an option" color="primary"\r
                                        (change)="sendCodeReview(element.id,$event)"\r
                                        [value]="element.status ? element.status : null">\r
                                        <mat-radio-button value="1">Ok</mat-radio-button>\r
                                        <mat-radio-button value="2">Not Ok</mat-radio-button>\r
                                        <mat-radio-button value="2">Not Sure</mat-radio-button>\r
                                    </mat-radio-group>\r
                                </td>\r
                            </ng-container>\r
\r
                            <ng-container matColumnDef="Review">\r
                                <th mat-header-cell *matHeaderCellDef>Review</th>\r
                                <td mat-cell *matCellDef="let element">\r
                                    <textarea class="form-field"\r
                                        (keydown.enter)="sendCodeReviewType(element.id, $event)"\r
                                        [value]="element.reviewer ? element.reviewer :null "></textarea>\r
                                </td>\r
                            </ng-container>\r
\r
                            <tr mat-header-row *matHeaderRowDef="tableColumn"></tr>\r
                            <tr mat-row *matRowDef="let row; columns: tableColumn;" [id]="row.id"></tr>\r
                        </table>\r
                    </div>\r
                    }\r
                    @if(codesGeneratig){\r
                    <div class="codes-are-generating">\r
                        <div>Your codes are generating please wait</div>\r
                        <div class="dotsloader"></div>\r
                    </div>\r
                    }\r
                    <!-- @if(CPTCodes && CPTCodes.length){\r
                        <div class="d-flex">\r
                            <button class="btn rounded-btn d-flex align-items-center"\r
                                (click)="openAddnotes()"><mat-icon class="me-2">add</mat-icon>Add Notes</button>\r
                            <button class="btn rounded-btn d-flex align-items-center"\r
                                (click)="reGenerateSummary()"><mat-icon class="me-2">settings</mat-icon>Generate Summary</button>\r
                        </div>\r
                        } -->\r
                </div>\r
            </form>\r
        </div>\r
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
</ng-template>\r
\r
<ng-template #addNotesModal>\r
    <h2 mat-dialog-title class="mt-2">Add Notes</h2>\r
    <mat-dialog-content>\r
        <mat-form-field appearance="outline" class="form-field">\r
            <textarea matInput placeholder="Enter Notes" rows="6" #addNotesValue></textarea>\r
        </mat-form-field>\r
    </mat-dialog-content>\r
    <mat-dialog-actions class="d-flex justify-content-between">\r
        <button mat-button mat-dialog-close color="primary">Close</button>\r
        <button mat-button color="primary" (click)="addNewNotes(addNotesValue?.value)">Add</button>\r
    </mat-dialog-actions>\r
</ng-template>`, styles: ['/* src/app/home/doctor/create-patient/create-patient.component.scss */\n.patientsDetailsWrapper {\n  padding: 24px;\n}\n.patientsDetailsWrapper .patientForm {\n  display: flex;\n  justify-content: center;\n  margin-top: 20px;\n  flex-direction: column;\n}\n.patientsDetailsWrapper .patientForm form {\n  flex: 0 0 50%;\n}\n.patientsDetailsWrapper .patientCard {\n  border-bottom: 1px solid #b8b8b8;\n  margin-bottom: 12px;\n}\n.patientsDetailsWrapper .form-field {\n  width: 100%;\n}\n.patientsDetailsWrapper .control-label {\n  font-size: 16px;\n  font-weight: 500;\n  margin-bottom: 8px;\n  display: inline-block;\n}\n.patientsDetailsWrapper .recordAudioWrapper,\n.patientsDetailsWrapper .uploadFileControl {\n  background-color: rgba(196, 154, 255, 0.1882352941);\n  padding: 20px;\n  border-radius: 4px;\n  border: 1px solid #ddd;\n}\n.patientsDetailsWrapper .record-label {\n  font-size: 16px;\n  font-weight: 500;\n  margin: 0;\n}\n.patientsDetailsWrapper .record-control {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.patientsDetailsWrapper .microphone-btn {\n  height: 50px;\n  border: 1px solid #ddd;\n  width: 50px;\n  margin: 0 4px;\n  border-radius: 50%;\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.patientsDetailsWrapper .microphone-btn:disabled {\n  background-color: #ddd;\n}\n.patientsDetailsWrapper .microphone-btn.animate::after {\n  animation: pulse 1s infinite;\n  border: 5px solid rgba(242, 79, 79, 0.2);\n}\n.patientsDetailsWrapper .microphone-btn.stopAnimate::after {\n  animation: none;\n  border: none;\n}\n.patientsDetailsWrapper .microphone-btn::after {\n  content: "";\n  position: absolute;\n  width: 60px;\n  height: 60px;\n  display: block;\n  background: transparent;\n  border-radius: 50%;\n  z-index: -1;\n}\n.patientsDetailsWrapper .delete-btn {\n  height: 50px;\n  border: 1px solid #ddd;\n  width: 50px;\n  margin: 0 4px;\n  border-radius: 50%;\n}\n.patientsDetailsWrapper .delete-btn:disabled {\n  background-color: #ddd;\n}\n.patientsDetailsWrapper .generate-btn {\n  background-color: #4B49AC;\n  color: #fff;\n  padding: 16px 18px;\n  margin: 12px 0;\n}\n.patientsDetailsWrapper .uploadFileControl input[type=file] {\n  padding: 0;\n  border: none;\n}\n.patientsDetailsWrapper .optimizedtranscriptWrapper .optimizedtranscriptControl {\n  position: relative;\n}\n.patientsDetailsWrapper .suggestionBox,\n.patientsDetailsWrapper .original-transcript {\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  overflow-y: auto;\n  height: 400px;\n  padding: 20px;\n  position: relative;\n}\n@keyframes rotation {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n@keyframes pulse {\n  0% {\n    transform: scale(1, 1);\n    opacity: 0;\n  }\n  100% {\n    transform: scale(1, 1);\n    opacity: 1;\n  }\n}\n.confirmationModal {\n  border-radius: 24px;\n  padding: 24px;\n}\n.confirmationModal .ctaWrapper {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.confirmationModal .ctaWrapper button {\n  flex: 0 0 50%;\n}\n.confirmationModal .ctaWrapper .btn-edit {\n  border: 1px solid #4B49AC;\n  color: #4B49AC;\n  padding: 16px 18px;\n}\n.confirmationModal .ctaWrapper .btn-generate-summary {\n  background-color: #4B49AC;\n  color: #fff;\n  padding: 16px 18px;\n  margin: 12px 0;\n}\n.summaryControl {\n  border: 1px solid #000;\n  height: 272px;\n  overflow: auto;\n  border-radius: 4px;\n  padding: 20px;\n}\n.original-transcript {\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  overflow-y: auto;\n  height: 272px;\n  padding: 20px;\n}\n.loaderWrapper {\n  position: relative;\n}\n.loaderWrapper .loader {\n  width: 48px;\n  height: 48px;\n  border: 8px solid #8a89c9;\n  border-bottom-color: #ffffff;\n  border-radius: 50%;\n  display: inline-block;\n  box-sizing: border-box;\n  animation: rotation 1s linear infinite;\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}\n.codes-are-generating {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-top: 16px;\n  font-size: 20px;\n  font-weight: 600;\n  gap: 14px;\n  font-size: 20px;\n  font-weight: 600;\n}\n.dotsloader {\n  width: 5px;\n  aspect-ratio: 1;\n  border-radius: 50%;\n  animation: l5 1s infinite linear alternate;\n  margin-top: 4px;\n}\n@keyframes l5 {\n  0% {\n    box-shadow: 10px 0 #000, -10px 0 rgba(0, 0, 0, 0.1333333333);\n    background: #000;\n  }\n  33% {\n    box-shadow: 10px 0 #000, -10px 0 rgba(0, 0, 0, 0.1333333333);\n    background: rgba(0, 0, 0, 0.1333333333);\n  }\n  66% {\n    box-shadow: 10px 0 rgba(0, 0, 0, 0.1333333333), -10px 0 #000;\n    background: rgba(0, 0, 0, 0.1333333333);\n  }\n  100% {\n    box-shadow: 10px 0 rgba(0, 0, 0, 0.1333333333), -10px 0 #000;\n    background: #000;\n  }\n}\n'] }]
  }], () => [], { citationsModal: [{
    type: ViewChild,
    args: ["citationsModal", { static: true }]
  }], addNotesModal: [{
    type: ViewChild,
    args: ["addNotesModal", { static: true }]
  }], summaryControl: [{
    type: ViewChild,
    args: ["summaryControl"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PatientDetailsComponent, { className: "PatientDetailsComponent", filePath: "src/app/home/doctor/create-patient/create-patient.component.ts", lineNumber: 25 });
})();
export {
  PatientDetailsComponent
};
