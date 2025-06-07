import {
  DateService
} from "./chunk-AZXVNF2Q.js";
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
  MatButton,
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatIcon,
  MatNoDataRow,
  MatPaginator,
  MatRow,
  MatRowDef,
  MatSort,
  MatSortHeader,
  MatTable,
  MatTooltip,
  NgControlStatus,
  NgControlStatusGroup,
  SharedModule,
  ɵNgNoValidate
} from "./chunk-6KKJVXVL.js";
import {
  ActivatedRoute,
  NgStyle,
  RouterLink
} from "./chunk-6I2U4332.js";
import {
  Component,
  Inject,
  ViewChild,
  ViewChildren,
  debounceTime,
  inject,
  setClassMetadata,
  switchMap,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-BHQEO4K2.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-CIDBZ36H.js";

// src/app/shared/transcript-dialoge/transcript-dialoge.component.ts
function TranscriptDialogeComponent_Conditional_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.data.data);
  }
}
function TranscriptDialogeComponent_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 2);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("innerText", ctx_r0.data.data);
  }
}
function TranscriptDialogeComponent_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.data.data);
  }
}
function TranscriptDialogeComponent_Conditional_7_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2 == null ? null : item_r2.start);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2 == null ? null : item_r2.text);
  }
}
function TranscriptDialogeComponent_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, TranscriptDialogeComponent_Conditional_7_Conditional_3_For_2_Template, 5, 2, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.data.data);
  }
}
function TranscriptDialogeComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, TranscriptDialogeComponent_Conditional_7_Conditional_0_Template, 2, 1, "p")(1, TranscriptDialogeComponent_Conditional_7_Conditional_1_Template, 1, 1, "p", 2)(2, TranscriptDialogeComponent_Conditional_7_Conditional_2_Template, 2, 1, "p")(3, TranscriptDialogeComponent_Conditional_7_Conditional_3_Template, 3, 0, "ul");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.data.modalTitle === "Transcript" ? 0 : ctx_r0.data.modalTitle === "Summary" ? 1 : ctx_r0.data.modalTitle === "Optimized Transcript" ? 2 : ctx_r0.data.modalTitle === "Citations" ? 3 : -1);
  }
}
function TranscriptDialogeComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "No Data Available");
    \u0275\u0275elementEnd();
  }
}
var _TranscriptDialogeComponent = class _TranscriptDialogeComponent {
  constructor(data) {
    this.data = data;
  }
};
_TranscriptDialogeComponent.\u0275fac = function TranscriptDialogeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TranscriptDialogeComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA));
};
_TranscriptDialogeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TranscriptDialogeComponent, selectors: [["app-transcript-dialoge"]], decls: 9, vars: 3, consts: [["mat-dialog-title", "", 1, "d-flex", "align-items-center", "justify-content-between", "p-4"], [1, "btn", 3, "mat-dialog-close"], [3, "innerText"]], template: function TranscriptDialogeComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "h2");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 1)(4, "mat-icon");
    \u0275\u0275text(5, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "mat-dialog-content");
    \u0275\u0275template(7, TranscriptDialogeComponent_Conditional_7_Template, 4, 1)(8, TranscriptDialogeComponent_Conditional_8_Template, 2, 0, "p");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.data.modalTitle);
    \u0275\u0275advance();
    \u0275\u0275property("mat-dialog-close", true);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx.data && ctx.data.data ? 7 : 8);
  }
}, dependencies: [SharedModule, MatIcon, MatDialogClose, MatDialogTitle, MatDialogContent], encapsulation: 2 });
var TranscriptDialogeComponent = _TranscriptDialogeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TranscriptDialogeComponent, [{
    type: Component,
    args: [{ selector: "app-transcript-dialoge", imports: [SharedModule], template: `<div mat-dialog-title class="d-flex align-items-center justify-content-between p-4">\r
  <h2>{{data.modalTitle}}</h2>\r
  <button class="btn" [mat-dialog-close]="true">\r
    <mat-icon>close</mat-icon>\r
  </button>\r
\r
</div>\r
<mat-dialog-content>\r
\r
  @if (data && data.data) {\r
  @if(data.modalTitle === 'Transcript'){\r
  <p>{{data.data}}</p>\r
\r
  }@else if (data.modalTitle === 'Summary') {\r
  <p [innerText]="data.data"></p>\r
\r
  }@else if (data.modalTitle === 'Optimized Transcript') {\r
  <p>{{data.data}}</p>\r
  }@else if (data.modalTitle === 'Citations') {\r
  <ul>\r
    @for (item of data.data; track $index) {\r
    <li>\r
      <p>{{item?.start}}</p>\r
      <p>{{item?.text}}</p>\r
    </li>\r
    }\r
  </ul>\r
  }\r
  }@else {\r
  <p>No Data Available</p>\r
  }\r
</mat-dialog-content>\r
<!-- <mat-dialog-actions align="end">\r
  <button mat-button mat-dialog-close color="primary">Close</button>\r
</mat-dialog-actions> -->` }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TranscriptDialogeComponent, { className: "TranscriptDialogeComponent", filePath: "src/app/shared/transcript-dialoge/transcript-dialoge.component.ts", lineNumber: 11 });
})();

// src/app/shared/summary-dialoge/summary-dialoge.component.ts
function SummaryDialogeComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 1);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("innerText", ctx_r0.data.summary);
  }
}
function SummaryDialogeComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "no summary");
    \u0275\u0275elementEnd();
  }
}
var _SummaryDialogeComponent = class _SummaryDialogeComponent {
  constructor(data) {
    this.data = data;
  }
};
_SummaryDialogeComponent.\u0275fac = function SummaryDialogeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SummaryDialogeComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA));
};
_SummaryDialogeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SummaryDialogeComponent, selectors: [["app-summary-dialoge"]], decls: 8, vars: 1, consts: [["mat-dialog-title", ""], [3, "innerText"], ["align", "end"], ["mat-button", "", "mat-dialog-close", "", "color", "primary"]], template: function SummaryDialogeComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 0);
    \u0275\u0275text(1, "Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-dialog-content");
    \u0275\u0275template(3, SummaryDialogeComponent_Conditional_3_Template, 1, 1, "p", 1)(4, SummaryDialogeComponent_Conditional_4_Template, 2, 0, "p");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-dialog-actions", 2)(6, "button", 3);
    \u0275\u0275text(7, "Close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.data.summary ? 3 : 4);
  }
}, dependencies: [SharedModule, MatButton, MatDialogClose, MatDialogTitle, MatDialogActions, MatDialogContent], encapsulation: 2 });
var SummaryDialogeComponent = _SummaryDialogeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SummaryDialogeComponent, [{
    type: Component,
    args: [{ selector: "app-summary-dialoge", imports: [SharedModule], template: '<h2 mat-dialog-title>Summary</h2>\r\n<mat-dialog-content>\r\n\r\n  @if (data.summary) {\r\n    <p [innerText]="data.summary"></p>\r\n  }@else {\r\n    <p>no summary</p>\r\n  }\r\n</mat-dialog-content>\r\n<mat-dialog-actions align="end">\r\n  <button mat-button mat-dialog-close color="primary">Close</button>\r\n</mat-dialog-actions>' }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SummaryDialogeComponent, { className: "SummaryDialogeComponent", filePath: "src/app/shared/summary-dialoge/summary-dialoge.component.ts", lineNumber: 11 });
})();

// src/app/home/doctor/patient-history/patient-history.component.ts
var _c0 = ["audioControl"];
var _c1 = () => [5, 10, 20];
var _c2 = (a0) => ({ "background-color": a0 });
function PatientHistoryComponent_th_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 31);
    \u0275\u0275text(1, " Sr no ");
    \u0275\u0275elementEnd();
  }
}
function PatientHistoryComponent_td_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r1 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getIndex(i_r1), " ");
  }
}
function PatientHistoryComponent_th_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 33);
    \u0275\u0275text(1, " Patient Name ");
    \u0275\u0275elementEnd();
  }
}
function PatientHistoryComponent_td_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r3.PatientName, " ");
  }
}
function PatientHistoryComponent_th_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 34);
    \u0275\u0275text(1, " Patient Id ");
    \u0275\u0275elementEnd();
  }
}
function PatientHistoryComponent_td_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r4.PatientId, " ");
  }
}
function PatientHistoryComponent_th_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 35);
    \u0275\u0275text(1, "Template");
    \u0275\u0275elementEnd();
  }
}
function PatientHistoryComponent_td_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r5 == null ? null : element_r5.prompt, " ");
  }
}
function PatientHistoryComponent_th_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 36);
    \u0275\u0275text(1, " Patient Type ");
    \u0275\u0275elementEnd();
  }
}
function PatientHistoryComponent_td_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r6.typeId === 1 ? "IPD" : element_r6.typeId ? "OPD" : "none", " ");
  }
}
function PatientHistoryComponent_th_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 37);
    \u0275\u0275text(1, "Status");
    \u0275\u0275elementEnd();
  }
}
function PatientHistoryComponent_td_29_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(2, _c2, element_r7.progressStatus !== "4" ? "#8d79f4" : "#339133"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.completedStatus[element_r7.progressStatus]);
  }
}
function PatientHistoryComponent_td_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275template(1, PatientHistoryComponent_td_29_Conditional_1_Template, 2, 4, "span", 38);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(element_r7.progressStatus ? 1 : -1);
  }
}
function PatientHistoryComponent_th_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 39);
    \u0275\u0275text(1, " Created Date ");
    \u0275\u0275elementEnd();
  }
}
function PatientHistoryComponent_td_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r8.createdDate, " ");
  }
}
function PatientHistoryComponent_th_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 31);
    \u0275\u0275text(1, "Report");
    \u0275\u0275elementEnd();
  }
}
function PatientHistoryComponent_td_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32)(1, "a", 40)(2, "mat-icon");
    \u0275\u0275text(3, "download");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const element_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("href", element_r9.reportUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275attribute("download", element_r9 == null ? null : element_r9.PatientId);
  }
}
function PatientHistoryComponent_th_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 31);
    \u0275\u0275text(1, "View Details");
    \u0275\u0275elementEnd();
  }
}
function PatientHistoryComponent_td_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32)(1, "a", 41)(2, "mat-icon");
    \u0275\u0275text(3, "visibility");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const element_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", "/home/patient/patient-details/" + element_r10.id);
  }
}
function PatientHistoryComponent_tr_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 42)(1, "td", 43);
    \u0275\u0275text(2, " No Data Available.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r1.displayedColumns.length);
  }
}
function PatientHistoryComponent_tr_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 44);
  }
}
function PatientHistoryComponent_tr_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 45);
  }
  if (rf & 2) {
    const row_r11 = ctx.$implicit;
    \u0275\u0275property("id", row_r11.id);
  }
}
var _PatientHistoryComponent = class _PatientHistoryComponent {
  constructor() {
    this.displayedColumns = ["Sr no", "Patient Name", "Patient Id", "Patient Type", "Prompt Name", "Status", "Created Date", "Report", "View Details"];
    this.dataSource = [];
    this.pagination = {
      search_key: "",
      search_column: "",
      page: 1,
      per_page: 10
    };
    this.totalCount = 0;
    this.modalService = inject(MatDialog);
    this.patientService = inject(PatientService);
    this.activatedRoute = inject(ActivatedRoute);
    this.dateService = inject(DateService);
    this.completedStatus = {
      "0": "Patient Added",
      "1": "Transcript Completed",
      "2": "Optimize Transcript Completed",
      "3": "Summary Completed",
      "4": "Completed"
    };
  }
  ngOnInit() {
    const patientId = this.activatedRoute.snapshot.paramMap.get("id");
    if (patientId) {
      this.patientId = patientId;
      localStorage.setItem("doctorId", this.patientId);
    }
    this.searchForm = new FormGroup({
      search: new FormControl("")
    });
    this.searchForm.get("search")?.valueChanges.pipe(debounceTime(500), switchMap((searchText) => __async(this, null, function* () {
      return this.loadPatientHistory(__spreadProps(__spreadValues({}, this.pagination), { search_key: searchText }));
    }))).subscribe();
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.loadPatientHistory(this.pagination);
  }
  loadPatientHistory(payload) {
    const patientPayload = __spreadProps(__spreadValues({}, payload), { created_by_id: +this.patientId });
    this.patientService.retrievePatientHistory(patientPayload).subscribe({
      next: (response) => {
        if (response) {
          const list = response;
          this.dataSource = list.data.map((patientList) => {
            return { id: patientList.id, PatientName: patientList.patient_name, PatientId: patientList.patient_id, audio: patientList.audio_file, typeId: patientList.type_id, audioFileURL: patientList.file_url, prompt: patientList.prompt, progressStatus: patientList.progress_status, createdDate: patientList.created_at, transcript: patientList.transcript, optimizedSummary: patientList.optimize_transcript, citation: patientList.citation, summary: patientList.summary, reportUrl: patientList.report_url ? patientList.report_url.trim() : "" };
          });
          this.pagination.page = list.meta.current_page;
          this.pagination.per_page = list.meta.per_page;
          this.totalCount = list.meta.total;
        }
      }
    });
  }
  showModal(data, title) {
    this.modalService.open(TranscriptDialogeComponent, {
      width: "800px",
      data: {
        data: title === "Citations" ? JSON.parse(data) : data,
        modalTitle: title
      }
    });
  }
  showsummaryModal(summary) {
    this.modalService.open(SummaryDialogeComponent, {
      width: "800px",
      data: {
        summary
      }
    });
  }
  handlePagination(event) {
    const paginationPayload = __spreadProps(__spreadValues({}, this.pagination), {
      page: event.pageIndex + 1,
      per_page: event.pageSize,
      search_key: this.searchForm.get("search").value
    });
    this.loadPatientHistory(paginationPayload);
  }
  sortFunction(sortColumn) {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { order: sortColumn.direction, order_by: sortColumn.active });
    this.loadPatientHistory(payload);
  }
  searchFunction(searchText) {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { search_key: searchText });
    this.loadPatientHistory(payload);
  }
  getIndex(index) {
    return index + 1 + this.paginator.pageIndex * this.paginator.pageSize;
  }
  downloadReport(patienId) {
    this.patientService.downloadReport(patienId).subscribe();
  }
  onPlay(index) {
    Array.from(this.audioControl).forEach((control, i) => {
      if (i !== index) {
        control.nativeElement.pause();
      }
    });
  }
};
_PatientHistoryComponent.\u0275fac = function PatientHistoryComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PatientHistoryComponent)();
};
_PatientHistoryComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PatientHistoryComponent, selectors: [["app-patient-history"]], viewQuery: function PatientHistoryComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(MatPaginator, 5);
    \u0275\u0275viewQuery(_c0, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.paginator = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.audioControl = _t);
  }
}, decls: 44, vars: 8, consts: [[1, "patientHistoryWrapper"], [1, ""], [1, "header", "d-flex", "align-items-center", "justify-content-between", "mx-3"], [1, "title"], [1, "action", "d-flex", "align-items-center", "justify-content-between", "my-3"], [1, "filterToolbar"], [3, "formGroup"], ["type", "search", "placeholder", "Search", "formControlName", "search", 1, "input-grey-rounded"], [1, "tableWrapper", "m-3"], ["mat-table", "", "matSort", "", 3, "matSortChange", "dataSource"], ["matColumnDef", "Sr no"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "Patient Name"], ["mat-header-cell", "", "mat-sort-header", "patient_name", 4, "matHeaderCellDef"], ["matColumnDef", "Patient Id"], ["mat-header-cell", "", "mat-sort-header", "patient_id", 4, "matHeaderCellDef"], ["matColumnDef", "Prompt Name"], ["mat-header-cell", "", "mat-sort-header", "prompt", 4, "matHeaderCellDef"], ["matColumnDef", "Patient Type"], ["mat-header-cell", "", "mat-sort-header", "type_id", 4, "matHeaderCellDef"], ["matColumnDef", "Status"], ["mat-header-cell", "", "mat-sort-header", "progress_status", 4, "matHeaderCellDef"], ["matColumnDef", "Created Date"], ["mat-header-cell", "", "mat-sort-header", "created_at", 4, "matHeaderCellDef"], ["matColumnDef", "Report"], ["matColumnDef", "View Details"], ["class", "mat-row text-center", "style", "height: 60px;", 4, "matNoDataRow"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 3, "id", 4, "matRowDef", "matRowDefColumns"], ["showFirstLastButtons", "true", "aria-label", "Select page of periodic elements", 3, "page", "pageSizeOptions", "pageSize", "length"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-cell", "", "mat-sort-header", "patient_name"], ["mat-header-cell", "", "mat-sort-header", "patient_id"], ["mat-header-cell", "", "mat-sort-header", "prompt"], ["mat-header-cell", "", "mat-sort-header", "type_id"], ["mat-header-cell", "", "mat-sort-header", "progress_status"], [1, "completionTag", 3, "ngStyle"], ["mat-header-cell", "", "mat-sort-header", "created_at"], ["matTooltip", "download pdf", 1, "btn", 3, "href"], [3, "routerLink"], [1, "mat-row", "text-center", 2, "height", "60px"], [1, "mat-cell"], ["mat-header-row", ""], ["mat-row", "", 3, "id"]], template: function PatientHistoryComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "h4");
    \u0275\u0275text(5, "Patient's History Listing");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 4)(7, "div", 5)(8, "form", 6);
    \u0275\u0275element(9, "input", 7);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "div", 8)(11, "table", 9);
    \u0275\u0275listener("matSortChange", function PatientHistoryComponent_Template_table_matSortChange_11_listener($event) {
      return ctx.sortFunction($event);
    });
    \u0275\u0275elementContainerStart(12, 10);
    \u0275\u0275template(13, PatientHistoryComponent_th_13_Template, 2, 0, "th", 11)(14, PatientHistoryComponent_td_14_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(15, 13);
    \u0275\u0275template(16, PatientHistoryComponent_th_16_Template, 2, 0, "th", 14)(17, PatientHistoryComponent_td_17_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(18, 15);
    \u0275\u0275template(19, PatientHistoryComponent_th_19_Template, 2, 0, "th", 16)(20, PatientHistoryComponent_td_20_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(21, 17);
    \u0275\u0275template(22, PatientHistoryComponent_th_22_Template, 2, 0, "th", 18)(23, PatientHistoryComponent_td_23_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(24, 19);
    \u0275\u0275template(25, PatientHistoryComponent_th_25_Template, 2, 0, "th", 20)(26, PatientHistoryComponent_td_26_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(27, 21);
    \u0275\u0275template(28, PatientHistoryComponent_th_28_Template, 2, 0, "th", 22)(29, PatientHistoryComponent_td_29_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(30, 23);
    \u0275\u0275template(31, PatientHistoryComponent_th_31_Template, 2, 0, "th", 24)(32, PatientHistoryComponent_td_32_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(33, 25);
    \u0275\u0275template(34, PatientHistoryComponent_th_34_Template, 2, 0, "th", 11)(35, PatientHistoryComponent_td_35_Template, 4, 2, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(36, 26);
    \u0275\u0275template(37, PatientHistoryComponent_th_37_Template, 2, 0, "th", 11)(38, PatientHistoryComponent_td_38_Template, 4, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(39);
    \u0275\u0275template(40, PatientHistoryComponent_tr_40_Template, 3, 1, "tr", 27);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(41, PatientHistoryComponent_tr_41_Template, 1, 0, "tr", 28)(42, PatientHistoryComponent_tr_42_Template, 1, 1, "tr", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "mat-paginator", 30);
    \u0275\u0275listener("page", function PatientHistoryComponent_Template_mat_paginator_page_43_listener($event) {
      return ctx.handlePagination($event);
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275property("formGroup", ctx.searchForm);
    \u0275\u0275advance(3);
    \u0275\u0275property("dataSource", ctx.dataSource);
    \u0275\u0275advance(30);
    \u0275\u0275property("matHeaderRowDef", ctx.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("pageSizeOptions", \u0275\u0275pureFunction0(7, _c1))("pageSize", ctx.pagination.per_page)("length", ctx.totalCount);
  }
}, dependencies: [SharedModule, NgStyle, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatIcon, RouterLink, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatNoDataRow, MatPaginator, MatTooltip, MatSort, MatSortHeader], styles: ["\n\n.patientHistoryWrapper[_ngcontent-%COMP%] {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n.patientHistoryWrapper[_ngcontent-%COMP%]   .patientListWrapper[_ngcontent-%COMP%] {\n  background: rgba(167, 153, 241, 0.4392156863);\n  height: 100%;\n}\n.patientHistoryWrapper[_ngcontent-%COMP%]   .tableWrapper[_ngcontent-%COMP%] {\n  margin: 10px 0;\n  border: 1px solid #ddd;\n  overflow-x: auto;\n}\n.patientHistoryWrapper[_ngcontent-%COMP%]   .viewBtn[_ngcontent-%COMP%] {\n  background: #4B49AC;\n  color: #fff;\n}\n.patientHistoryWrapper[_ngcontent-%COMP%]   .noData[_ngcontent-%COMP%] {\n  text-align: center;\n  margin: 30px 0;\n}\n.patientHistoryWrapper[_ngcontent-%COMP%]   .completionTag[_ngcontent-%COMP%] {\n  padding: 4px;\n  text-align: center;\n  color: #fff;\n  border-radius: 50px;\n}"] });
var PatientHistoryComponent = _PatientHistoryComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PatientHistoryComponent, [{
    type: Component,
    args: [{ selector: "app-patient-history", imports: [SharedModule], template: `<div class="patientHistoryWrapper">\r
  <div class="">\r
    <div class="header d-flex align-items-center justify-content-between mx-3">\r
      <div class="title">\r
        <h4>Patient's History Listing</h4>\r
      </div>\r
      <div class="action d-flex align-items-center justify-content-between my-3">\r
        <div class="filterToolbar">\r
          <form [formGroup]="searchForm">\r
            <input class="input-grey-rounded" type="search" placeholder="Search" formControlName="search">\r
          </form>\r
        </div>\r
      </div>\r
    </div>\r
    <div class="tableWrapper m-3">\r
      <table mat-table [dataSource]="dataSource" matSort (matSortChange)="sortFunction($event)">\r
        <ng-container matColumnDef="Sr no">\r
          <th mat-header-cell *matHeaderCellDef> Sr no </th>\r
          <td mat-cell *matCellDef="let element; let i = index"> {{getIndex(i)}} </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Patient Name">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_name"> Patient Name </th>\r
          <td mat-cell *matCellDef="let element"> {{element.PatientName}} </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Patient Id">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_id"> Patient Id </th>\r
          <td mat-cell *matCellDef="let element"> {{element.PatientId}} </td>\r
        </ng-container>\r
        <!-- <ng-container matColumnDef="Audio">\r
          <th mat-header-cell *matHeaderCellDef> Audio </th>\r
          <td mat-cell *matCellDef="let element; let i =index">\r
            <audio controls #audioControl (play)="onPlay(i)">\r
              <source [src]="element.audioFileURL" type="audio/mp3">\r
            </audio>\r
          </td>\r
        </ng-container> -->\r
        <ng-container matColumnDef="Prompt Name">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="prompt">Template</th>\r
          <td mat-cell *matCellDef="let element">\r
            {{element?.prompt}}\r
          </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Patient Type">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="type_id"> Patient Type </th>\r
          <td mat-cell *matCellDef="let element">\r
            {{element.typeId === 1 ? 'IPD': element.typeId ? 'OPD' : 'none'}}\r
          </td>\r
        </ng-container>\r
\r
        <ng-container matColumnDef="Status">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="progress_status">Status</th>\r
          <td mat-cell *matCellDef="let element">\r
            @if(element.progressStatus){\r
              <span class="completionTag" [ngStyle]="{'background-color':element.progressStatus !== '4' ? '#8d79f4':'#339133'}">{{completedStatus[element.progressStatus]}}</span>\r
            }\r
          </td>\r
        </ng-container>\r
        \r
        <ng-container matColumnDef="Created Date">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="created_at"> Created Date </th>\r
          <td mat-cell *matCellDef="let element">\r
            {{ element.createdDate}}\r
          </td>\r
        </ng-container>\r
        <!-- <ng-container matColumnDef="Transcript">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="transcript"> Transcript </th>\r
          <td mat-cell *matCellDef="let element">\r
            <button class="d-flex align-items-center btn" color="primary" matTooltip="View Transcript"\r
              matTooltipPosition="above" (click)="showModal(element.transcript, 'Transcript')">\r
              <mat-icon class="me-2">subject</mat-icon>\r
            </button>\r
          </td>\r
        </ng-container> -->\r
        <!-- <ng-container matColumnDef="Summary">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="summary"> Summary </th>\r
          <td mat-cell *matCellDef="let element">\r
            <button class="d-flex align-items-center btn" color="primary"\r
              (click)="showModal(element.summary, 'Summary')" matTooltip="View Summary" matTooltipPosition="above">\r
              <mat-icon class="me-2">description</mat-icon>\r
            </button>\r
          </td>\r
        </ng-container> -->\r
        <ng-container matColumnDef="Report">\r
          <th mat-header-cell *matHeaderCellDef>Report</th>\r
          <td mat-cell *matCellDef="let element">\r
            <a class="btn" matTooltip="download pdf"\r
              [href]="element.reportUrl" [attr.download]="element?.PatientId">\r
              <mat-icon>download</mat-icon>\r
            </a>\r
          </td>\r
        </ng-container>\r
        <ng-container matColumnDef="View Details">\r
          <th mat-header-cell *matHeaderCellDef>View Details</th>\r
          <td mat-cell *matCellDef="let element">\r
            <a [routerLink]="'/home/patient/patient-details/'+ element.id">\r
\r
              <mat-icon>visibility</mat-icon>\r
            </a>\r
          </td>\r
        </ng-container>\r
        <ng-container>\r
          <tr class="mat-row text-center" *matNoDataRow style="height: 60px;">\r
            <td class="mat-cell" [attr.colspan]="displayedColumns.length"> No Data Available.</td>\r
          </tr>\r
        </ng-container>\r
        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>\r
        <tr mat-row *matRowDef="let row; columns: displayedColumns;" [id]="row.id"></tr>\r
      </table>\r
      <mat-paginator [pageSizeOptions]="[5, 10, 20]" showFirstLastButtons="true" [pageSize]="pagination.per_page"\r
        [length]="totalCount" (page)="handlePagination($event)" aria-label="Select page of periodic elements">\r
      </mat-paginator>\r
    </div>\r
  </div>\r
</div>`, styles: ["/* src/app/home/doctor/patient-history/patient-history.component.scss */\n.patientHistoryWrapper {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n.patientHistoryWrapper .patientListWrapper {\n  background: rgba(167, 153, 241, 0.4392156863);\n  height: 100%;\n}\n.patientHistoryWrapper .tableWrapper {\n  margin: 10px 0;\n  border: 1px solid #ddd;\n  overflow-x: auto;\n}\n.patientHistoryWrapper .viewBtn {\n  background: #4B49AC;\n  color: #fff;\n}\n.patientHistoryWrapper .noData {\n  text-align: center;\n  margin: 30px 0;\n}\n.patientHistoryWrapper .completionTag {\n  padding: 4px;\n  text-align: center;\n  color: #fff;\n  border-radius: 50px;\n}\n"] }]
  }], null, { paginator: [{
    type: ViewChild,
    args: [MatPaginator]
  }], audioControl: [{
    type: ViewChildren,
    args: ["audioControl"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PatientHistoryComponent, { className: "PatientHistoryComponent", filePath: "src/app/home/doctor/patient-history/patient-history.component.ts", lineNumber: 25 });
})();

export {
  PatientHistoryComponent
};
