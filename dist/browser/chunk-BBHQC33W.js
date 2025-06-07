import {
  ConversationService
} from "./chunk-RTGDCVZP.js";
import {
  FormBuilder,
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatMenu,
  MatMenuTrigger,
  MatPaginator,
  MatRow,
  MatRowDef,
  MatSort,
  MatTable,
  MatTooltip,
  SharedModule,
  ToasterService
} from "./chunk-6KKJVXVL.js";
import "./chunk-V7IHUSW6.js";
import {
  CommonModule,
  DatePipe,
  NgForOf,
  NgIf,
  Router
} from "./chunk-6I2U4332.js";
import {
  Component,
  Subject,
  inject,
  setClassMetadata,
  takeUntil,
  ɵsetClassDebugInfo,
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-BHQEO4K2.js";
import "./chunk-CIDBZ36H.js";

// src/app/home/admin/admin-feedback-component/admin-feedback-component.component.ts
var _c0 = () => [];
var _c1 = () => [10, 20, 30];
function AdminFeedbackComponentComponent_table_11_th_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, "Name");
    \u0275\u0275elementEnd();
  }
}
function AdminFeedbackComponentComponent_table_11_td_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", element_r1.organization, ")");
  }
}
function AdminFeedbackComponentComponent_table_11_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 26)(1, "div", 27);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 27);
    \u0275\u0275template(4, AdminFeedbackComponentComponent_table_11_td_3_Conditional_4_Template, 2, 1, "p");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", element_r1.doctor, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(element_r1.organization ? 4 : -1);
  }
}
function AdminFeedbackComponentComponent_table_11_th_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, "Email");
    \u0275\u0275elementEnd();
  }
}
function AdminFeedbackComponentComponent_table_11_td_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r2.email, " ");
  }
}
function AdminFeedbackComponentComponent_table_11_th_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, "Country");
    \u0275\u0275elementEnd();
  }
}
function AdminFeedbackComponentComponent_table_11_td_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r3.country, " ");
  }
}
function AdminFeedbackComponentComponent_table_11_th_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, "Rating");
    \u0275\u0275elementEnd();
  }
}
function AdminFeedbackComponentComponent_table_11_td_12_ng_container_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "img", 31);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const i_r4 = ctx.index;
    const element_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", i_r4 < element_r5.rating ? ctx_r5.emptyStar : ctx_r5.filledStar, \u0275\u0275sanitizeUrl);
  }
}
function AdminFeedbackComponentComponent_table_11_td_12_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AdminFeedbackComponentComponent_table_11_td_12_ng_container_1_ng_container_1_Template, 2, 1, "ng-container", 30);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(1, _c0).constructor(5));
  }
}
function AdminFeedbackComponentComponent_table_11_td_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 28);
    \u0275\u0275template(1, AdminFeedbackComponentComponent_table_11_td_12_ng_container_1_Template, 2, 2, "ng-container", 29);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", element_r5.rating);
  }
}
function AdminFeedbackComponentComponent_table_11_th_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 32);
    \u0275\u0275text(1, "Comments");
    \u0275\u0275elementEnd();
  }
}
function AdminFeedbackComponentComponent_table_11_td_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 33)(1, "div", 27)(2, "span", 34);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const element_r7 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", element_r7.review);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(element_r7.review);
  }
}
function AdminFeedbackComponentComponent_table_11_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, "Date");
    \u0275\u0275elementEnd();
  }
}
function AdminFeedbackComponentComponent_table_11_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 35);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r8.date !== "Invalid Date" ? \u0275\u0275pipeBind1(2, 1, element_r8.created_at) : "---", " ");
  }
}
function AdminFeedbackComponentComponent_table_11_th_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, "Action");
    \u0275\u0275elementEnd();
  }
}
function AdminFeedbackComponentComponent_table_11_td_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 26)(1, "button", 36);
    \u0275\u0275element(2, "img", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "mat-menu", 38, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const showDetailMenu_r9 = \u0275\u0275reference(4);
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", showDetailMenu_r9);
  }
}
function AdminFeedbackComponentComponent_table_11_tr_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 39);
  }
}
function AdminFeedbackComponentComponent_table_11_tr_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 40);
  }
  if (rf & 2) {
    const row_r10 = ctx.$implicit;
    \u0275\u0275property("id", row_r10.id);
  }
}
function AdminFeedbackComponentComponent_table_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 9);
    \u0275\u0275elementContainerStart(1, 10);
    \u0275\u0275template(2, AdminFeedbackComponentComponent_table_11_th_2_Template, 2, 0, "th", 11)(3, AdminFeedbackComponentComponent_table_11_td_3_Template, 5, 2, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(4, 13);
    \u0275\u0275template(5, AdminFeedbackComponentComponent_table_11_th_5_Template, 2, 0, "th", 11)(6, AdminFeedbackComponentComponent_table_11_td_6_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(7, 14);
    \u0275\u0275template(8, AdminFeedbackComponentComponent_table_11_th_8_Template, 2, 0, "th", 11)(9, AdminFeedbackComponentComponent_table_11_td_9_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(10, 15);
    \u0275\u0275template(11, AdminFeedbackComponentComponent_table_11_th_11_Template, 2, 0, "th", 11)(12, AdminFeedbackComponentComponent_table_11_td_12_Template, 2, 1, "td", 16);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(13, 17);
    \u0275\u0275template(14, AdminFeedbackComponentComponent_table_11_th_14_Template, 2, 0, "th", 18)(15, AdminFeedbackComponentComponent_table_11_td_15_Template, 4, 2, "td", 19);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(16, 20);
    \u0275\u0275template(17, AdminFeedbackComponentComponent_table_11_th_17_Template, 2, 0, "th", 11)(18, AdminFeedbackComponentComponent_table_11_td_18_Template, 3, 3, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(19, 22);
    \u0275\u0275template(20, AdminFeedbackComponentComponent_table_11_th_20_Template, 2, 0, "th", 11)(21, AdminFeedbackComponentComponent_table_11_td_21_Template, 5, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(22, AdminFeedbackComponentComponent_table_11_tr_22_Template, 1, 0, "tr", 23)(23, AdminFeedbackComponentComponent_table_11_tr_23_Template, 1, 1, "tr", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275property("dataSource", ctx_r5.dataSource);
    \u0275\u0275advance(22);
    \u0275\u0275property("matHeaderRowDef", ctx_r5.tableColumn)("matHeaderRowDefSticky", true);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r5.tableColumn);
  }
}
function AdminFeedbackComponentComponent_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "p", 42);
    \u0275\u0275text(2, "No data found");
    \u0275\u0275elementEnd()();
  }
}
function AdminFeedbackComponentComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "mat-paginator", 43);
    \u0275\u0275listener("page", function AdminFeedbackComponentComponent_Conditional_14_Template_mat_paginator_page_1_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.onPageChange($event));
    })("page", function AdminFeedbackComponentComponent_Conditional_14_Template_mat_paginator_page_1_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.onPageChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("pageSize", ctx_r5.pageSize)("pageSizeOptions", \u0275\u0275pureFunction0(4, _c1))("length", ctx_r5.totalItem)("length", ctx_r5.totalItem);
  }
}
var _AdminFeedbackComponentComponent = class _AdminFeedbackComponentComponent {
  constructor(conversationService, router, toasterService, fb) {
    this.conversationService = conversationService;
    this.router = router;
    this.toasterService = toasterService;
    this.fb = fb;
    this.tableColumn = [
      // 'Type',
      "Name",
      "Email",
      "Country",
      "Rating",
      "Comments",
      "Date"
      // 'Organisation'
    ];
    this._formBuilder = inject(FormBuilder);
    this.emptyStar = "assets/icons/StarStroke.svg";
    this.filledStar = "assets/icons/Stargradient.svg";
    this.destroy$ = new Subject();
    this.otpBox = new Array(6).fill("");
    this.conservationService = inject(ConversationService);
    this.pageSize = 10;
    this.selctedkey = "";
  }
  ngOnInit() {
    this.fetchfeedbackList();
  }
  onPageChange(event) {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.fetchfeedbackList();
  }
  fetchfeedbackList() {
    this.selctedkey = "";
    this.conservationService.adminFeedbackList(this.page, this.pageSize, this.selctedkey).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        if (response && response?.status === 200) {
          this.dataSource = response?.data;
          this.totalItem = response?.meta?.total;
          this.page = response?.meta?.current_page;
          this.toasterService.showToaster({ title: "Success", message: response?.message }, "success-light");
        }
      },
      error: (error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error?.error?.message || error?.error || error?.error?.error
        }, "error-light");
      }
    });
  }
};
_AdminFeedbackComponentComponent.\u0275fac = function AdminFeedbackComponentComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdminFeedbackComponentComponent)(\u0275\u0275directiveInject(ConversationService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ToasterService), \u0275\u0275directiveInject(FormBuilder));
};
_AdminFeedbackComponentComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminFeedbackComponentComponent, selectors: [["app-admin-feedback-component"]], decls: 15, vars: 4, consts: [["noDataTemplate", ""], ["showDetailMenu", "matMenu"], [1, "container-fluid", "template_listing"], [1, "toolBar", "d-flex", "align-items-center", "justify-content-between"], [1, "patientDetails"], [1, "headline-medium", "mb-0"], [1, "subtitle", "mb-0"], [1, "tableLayout", "custom-scroll"], ["mat-table", "", "matSort", "", "class", "feedbackTable", 3, "dataSource", 4, "ngIf", "ngIfElse"], ["mat-table", "", "matSort", "", 1, "feedbackTable", 3, "dataSource"], ["matColumnDef", "Name"], ["mat-header-cell", "", "class", "body-bold", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "body-medium", 4, "matCellDef"], ["matColumnDef", "Email"], ["matColumnDef", "Country"], ["matColumnDef", "Rating"], ["mat-cell", "", "class", "body-medium px-0", 4, "matCellDef"], ["matColumnDef", "Comments"], ["mat-header-cell", "", "class", "body-bold w-25", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "body-medium ellipsis w-25", 4, "matCellDef"], ["matColumnDef", "Date"], ["mat-cell", "", "class", "body-medium ellipsis", 4, "matCellDef"], ["matColumnDef", "Action"], ["mat-header-row", "", 4, "matHeaderRowDef", "matHeaderRowDefSticky"], ["mat-row", "", 3, "id", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", "", 1, "body-bold"], ["mat-cell", "", 1, "body-medium"], [1, "patientName", "d-flex", "align-items-center"], ["mat-cell", "", 1, "body-medium", "px-0"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["alt", "star", 1, "star-icon", 3, "src"], ["mat-header-cell", "", 1, "body-bold", "w-25"], ["mat-cell", "", 1, "body-medium", "ellipsis", "w-25"], [3, "matTooltip"], ["mat-cell", "", 1, "body-medium", "ellipsis"], [1, "btn", 3, "matMenuTriggerFor"], ["src", "assets/icons/Union.svg", "alt", "more"], ["yPosition", "below", "xPosition", "after", 1, "showMoreMenu"], ["mat-header-row", ""], ["mat-row", "", 3, "id"], [1, "no-data"], [1, "text-center", "body-bold"], ["showFirstLastButtons", "true", "showFirstLastButtons", "true", 3, "page", "pageSize", "pageSizeOptions", "length"]], template: function AdminFeedbackComponentComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "div", 4)(3, "p", 5);
    \u0275\u0275text(4, "Feedback");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 6);
    \u0275\u0275text(6, "Total Rating(s) - ");
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(9, "div");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 7);
    \u0275\u0275template(11, AdminFeedbackComponentComponent_table_11_Template, 24, 4, "table", 8)(12, AdminFeedbackComponentComponent_ng_template_12_Template, 3, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, AdminFeedbackComponentComponent_Conditional_14_Template, 2, 5, "div");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const noDataTemplate_r12 = \u0275\u0275reference(13);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx.totalItem || 0);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", (ctx.dataSource == null ? null : ctx.dataSource.length) > 0)("ngIfElse", noDataTemplate_r12);
    \u0275\u0275advance(3);
    \u0275\u0275conditional((ctx.dataSource == null ? null : ctx.dataSource.length) > 0 ? 14 : -1);
  }
}, dependencies: [SharedModule, NgForOf, NgIf, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatPaginator, MatTooltip, MatSort, MatMenu, MatMenuTrigger, DatePipe, CommonModule], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.template_listing[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid #EAE7EE;\n  height: 100%;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n.tableLayout[_ngcontent-%COMP%] {\n  height: 100%;\n  overflow: auto;\n}\n.tableLayout[_ngcontent-%COMP%]   .feedbackTable[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background-color: red;\n  color: #fff;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  margin-right: 8px;\n}\n.tableLayout[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.tableLayout[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  margin-left: 11px;\n}\n.toolBar[_ngcontent-%COMP%] {\n  margin-bottom: 10px;\n}\n@media screen and (max-width: 568px) {\n  .toolBar[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n}\n.toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n@media screen and (max-width: 568px) {\n  .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n}\n.toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%] {\n  margin-inline: 12px;\n}\n.toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background-color: #fff;\n  padding: 10px;\n  margin-right: 12px;\n  border-radius: 8px;\n  border: none;\n  transition: all 0.3s ease-in;\n}\n@media screen and (max-width: 568px) {\n  .toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    margin-left: auto !important;\n  }\n}\n.toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  border: none;\n}\n.ellipsis[_ngcontent-%COMP%] {\n  max-width: 150px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.example-section[_ngcontent-%COMP%] {\n  margin: 12px 0;\n}'] });
var AdminFeedbackComponentComponent = _AdminFeedbackComponentComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminFeedbackComponentComponent, [{
    type: Component,
    args: [{ selector: "app-admin-feedback-component", standalone: true, imports: [SharedModule, CommonModule, DatePipe], template: `<div class="container-fluid template_listing">\r
    <div class="toolBar d-flex align-items-center justify-content-between">\r
        <div class="patientDetails">\r
            <p class="headline-medium mb-0">Feedback</p>\r
            <p class="subtitle mb-0">Total Rating(s) - <span>{{totalItem || 0}}</span></p>\r
        </div>\r
        <div>\r
        </div>\r
\r
\r
    </div>\r
    <div class="tableLayout custom-scroll">\r
        <table mat-table [dataSource]="dataSource" matSort class="feedbackTable"\r
            *ngIf="dataSource?.length > 0; else noDataTemplate">\r
            <ng-container matColumnDef="Name">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Name</th>\r
                <td mat-cell *matCellDef="let element" class="body-medium">\r
                    <div class="patientName d-flex align-items-center">\r
                        {{ element.doctor }}\r
                    </div>\r
                    <div class="patientName d-flex align-items-center">\r
                        @if(element.organization){\r
                        <p>({{ element.organization }})</p>\r
                        }\r
                    </div>\r
                </td>\r
            </ng-container>\r
            <ng-container matColumnDef="Email">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Email</th>\r
                <td mat-cell *matCellDef="let element" class="body-medium">\r
                    {{ element.email }}\r
            </ng-container>\r
            <ng-container matColumnDef="Country">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Country</th>\r
                <td mat-cell *matCellDef="let element" class="body-medium">\r
                    {{element.country}}\r
            </ng-container>\r
            <ng-container matColumnDef="Rating">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Rating</th>\r
                <td mat-cell *matCellDef="let element" class="body-medium px-0">\r
                    <ng-container *ngIf="element.rating;">\r
                        <ng-container *ngFor="let star of [].constructor(5); let i = index">\r
                            <img [src]="i < element.rating ? emptyStar :   filledStar" alt="star" class="star-icon" />\r
                        </ng-container>\r
                    </ng-container>\r
                </td>\r
            </ng-container>\r
            <ng-container matColumnDef="Comments">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold w-25">Comments</th>\r
                <td mat-cell *matCellDef="let element" class="body-medium ellipsis w-25">\r
                    <div class="patientName d-flex align-items-center">\r
\r
                        <span [matTooltip]="element.review ">{{ element.review }}</span>\r
                    </div>\r
                </td>\r
            </ng-container>\r
\r
            <ng-container matColumnDef="Date">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Date</th>\r
                <td mat-cell *matCellDef="let element" class="body-medium ellipsis">\r
                    {{ element.date !== 'Invalid Date' ? (element.created_at | date) : '---' }}\r
                </td>\r
            </ng-container>\r
            <ng-container matColumnDef="Action">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Action</th>\r
                <td mat-cell *matCellDef="let element; let i = index;" class="body-medium">\r
                    <button class="btn" [matMenuTriggerFor]="showDetailMenu">\r
                        <img src="assets/icons/Union.svg" alt="more" />\r
                    </button>\r
                    <mat-menu #showDetailMenu="matMenu" yPosition="below" xPosition="after" class="showMoreMenu">\r
                    </mat-menu>\r
                </td>\r
            </ng-container>\r
\r
            <tr mat-header-row *matHeaderRowDef="tableColumn; sticky:true;"></tr>\r
            <tr mat-row *matRowDef="let row; columns: tableColumn;" [id]="row.id"></tr>\r
        </table>\r
\r
        <ng-template #noDataTemplate>\r
            <div class="no-data">\r
                <p class="text-center body-bold">No data found</p>\r
            </div>\r
        </ng-template>\r
    </div>\r
\r
    <!-- Pagination -->\r
    @if(dataSource?.length > 0){\r
    <div>\r
        <mat-paginator [pageSize]="pageSize" [pageSizeOptions]="[10, 20, 30]" showFirstLastButtons="true"\r
            [length]="totalItem" (page)="onPageChange($event)" showFirstLastButtons="true" [length]="totalItem"\r
            (page)="onPageChange($event)"></mat-paginator>\r
    </div>\r
    }\r
\r
</div>`, styles: ['/* src/app/home/admin/admin-feedback-component/admin-feedback-component.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.template_listing {\n  background-color: #F2F0F4;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid #EAE7EE;\n  height: 100%;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n.tableLayout {\n  height: 100%;\n  overflow: auto;\n}\n.tableLayout .feedbackTable .patientProfile {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background-color: red;\n  color: #fff;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  margin-right: 8px;\n}\n.tableLayout p {\n  font-size: 12px;\n}\n.tableLayout img {\n  margin-left: 11px;\n}\n.toolBar {\n  margin-bottom: 10px;\n}\n@media screen and (max-width: 568px) {\n  .toolBar {\n    flex-wrap: wrap;\n  }\n}\n.toolBar .actionItems {\n  margin-left: auto;\n}\n@media screen and (max-width: 568px) {\n  .toolBar .actionItems {\n    flex-wrap: wrap;\n  }\n}\n.toolBar .layoutWrapper {\n  margin-inline: 12px;\n}\n.toolBar .layoutWrapper button {\n  background-color: #fff;\n  padding: 10px;\n  margin-right: 12px;\n  border-radius: 8px;\n  border: none;\n  transition: all 0.3s ease-in;\n}\n@media screen and (max-width: 568px) {\n  .toolBar .layoutWrapper button {\n    margin-left: auto !important;\n  }\n}\n.toolBar .layoutWrapper button.active {\n  border: none;\n}\n.ellipsis {\n  max-width: 150px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.example-section {\n  margin: 12px 0;\n}\n'] }]
  }], () => [{ type: ConversationService }, { type: Router }, { type: ToasterService }, { type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminFeedbackComponentComponent, { className: "AdminFeedbackComponentComponent", filePath: "src/app/home/admin/admin-feedback-component/admin-feedback-component.component.ts", lineNumber: 22 });
})();
export {
  AdminFeedbackComponentComponent
};
