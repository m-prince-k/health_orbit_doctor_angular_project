import {
  CreatePromptComponent
} from "./chunk-EOJFNM4W.js";
import {
  DoctorService
} from "./chunk-3MBIAXQN.js";
import "./chunk-GS46VU7W.js";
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
  MatDialog,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatIcon,
  MatNoDataRow,
  MatPaginator,
  MatRow,
  MatRowDef,
  MatSlideToggle,
  MatSort,
  MatSortHeader,
  MatTable,
  MatTooltip,
  NgControlStatus,
  NgControlStatusGroup,
  SharedModule,
  ToasterService,
  ɵNgNoValidate
} from "./chunk-6KKJVXVL.js";
import "./chunk-V7IHUSW6.js";
import "./chunk-HMEL6CAM.js";
import "./chunk-6I2U4332.js";
import {
  ChangeDetectorRef,
  Component,
  ViewChild,
  debounceTime,
  inject,
  setClassMetadata,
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-BHQEO4K2.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-CIDBZ36H.js";

// src/app/home/admin/prompt-list/prompt-list.component.ts
var _c0 = () => [10, 20, 30];
function PromptListComponent_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1, " Sr no ");
    \u0275\u0275elementEnd();
  }
}
function PromptListComponent_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 31);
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
function PromptListComponent_th_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 32);
    \u0275\u0275text(1, "Template Name");
    \u0275\u0275elementEnd();
  }
}
function PromptListComponent_td_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r3.promptName, " ");
  }
}
function PromptListComponent_th_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 33);
    \u0275\u0275text(1, "Prompt Text");
    \u0275\u0275elementEnd();
  }
}
function PromptListComponent_td_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r4.text, " ");
  }
}
function PromptListComponent_th_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 34);
    \u0275\u0275text(1, "Template Type");
    \u0275\u0275elementEnd();
  }
}
function PromptListComponent_td_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r5.type, " ");
  }
}
function PromptListComponent_th_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 35);
    \u0275\u0275text(1, " Created Date");
    \u0275\u0275elementEnd();
  }
}
function PromptListComponent_td_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r6.createdAt, " ");
  }
}
function PromptListComponent_th_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1, "Edit");
    \u0275\u0275elementEnd();
  }
}
function PromptListComponent_td_33_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function PromptListComponent_td_33_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const element_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showEditPromptModal(element_r8));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "edit");
    \u0275\u0275elementEnd()();
  }
}
function PromptListComponent_td_33_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "Restricted");
    \u0275\u0275elementEnd();
  }
}
function PromptListComponent_td_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 31);
    \u0275\u0275template(1, PromptListComponent_td_33_Conditional_1_Template, 3, 0, "button", 36)(2, PromptListComponent_td_33_Conditional_2_Template, 2, 0, "p");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional((element_r8 == null ? null : element_r8.id) !== 13 && (element_r8 == null ? null : element_r8.id) !== 6 && (element_r8 == null ? null : element_r8.id) !== 15 && (element_r8 == null ? null : element_r8.id) !== 16 ? 1 : 2);
  }
}
function PromptListComponent_th_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1, "Status ");
    \u0275\u0275elementEnd();
  }
}
function PromptListComponent_td_36_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-slide-toggle", 39, 0);
    \u0275\u0275listener("change", function PromptListComponent_td_36_Conditional_1_Template_mat_slide_toggle_change_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const element_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.getSlideValue($event, element_r10));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const togChecked_r11 = \u0275\u0275reference(1);
    const element_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("color", "primary")("matTooltip", (togChecked_r11 == null ? null : togChecked_r11.checked) ? "Disable" : "Enable")("checked", (element_r10 == null ? null : element_r10.state_id) === 1 ? true : false);
  }
}
function PromptListComponent_td_36_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "Restricted");
    \u0275\u0275elementEnd();
  }
}
function PromptListComponent_td_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 31);
    \u0275\u0275template(1, PromptListComponent_td_36_Conditional_1_Template, 2, 3, "mat-slide-toggle", 38)(2, PromptListComponent_td_36_Conditional_2_Template, 2, 0, "p");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional((element_r10 == null ? null : element_r10.id) !== 13 && (element_r10 == null ? null : element_r10.id) !== 6 && (element_r10 == null ? null : element_r10.id) !== 15 && (element_r10 == null ? null : element_r10.id) !== 16 ? 1 : 2);
  }
}
function PromptListComponent_tr_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 40)(1, "td", 41);
    \u0275\u0275text(2, " No Data Available.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r1.displayedColumns.length);
  }
}
function PromptListComponent_tr_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 42);
  }
}
function PromptListComponent_tr_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 43);
  }
  if (rf & 2) {
    const row_r12 = ctx.$implicit;
    \u0275\u0275property("id", row_r12.id);
  }
}
var _PromptListComponent = class _PromptListComponent {
  constructor(cdr) {
    this.cdr = cdr;
    this.displayedColumns = ["Sr no", "Template", "Prompt Text", "Template Type", "Created Date", "Edit", "Status"];
    this.dataSource = [];
    this.pagination = {
      search_key: "",
      search_column: "",
      order: "desc",
      page: 1,
      per_page: 10,
      role_id: 1
    };
    this.totalCount = 0;
    this.modalService = inject(MatDialog);
    this.doctorService = inject(DoctorService);
    this.commonService = inject(PatientService);
    this.checked = false;
    this.toasterService = inject(ToasterService);
    this.dateService = inject(DateService);
  }
  ngOnInit() {
    this.searchForm = new FormGroup({
      search: new FormControl("")
    });
    this.searchForm.get("search")?.valueChanges.pipe(debounceTime(500)).subscribe({
      next: (response) => {
        if (response) {
          this.searchFunction(response);
        } else {
          this.searchFunction("");
        }
      }
    });
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.loadPromptHIstory(this.pagination);
  }
  loadPromptHIstory(payload) {
    this.doctorService.retrievePromptList(payload).subscribe({
      next: (response) => {
        if (response) {
          const list = response;
          this.dataSource = list.data.map((promptList) => {
            return { id: promptList.id, state_id: promptList.state_id, promptName: promptList.key, text: promptList.value, createdAt: promptList.created_at && this.dateService.formatToDDMMYYYY(promptList.created_at), type: promptList.type, typeId: promptList.type_id, edit: "", status: "" };
          });
          this.pagination.page = list.meta.current_page;
          this.pagination.per_page = list.meta.per_page;
          this.totalCount = list.meta.total;
        }
      }
    });
  }
  showEditPromptModal(promptdata) {
    const dialogRef = this.modalService.open(CreatePromptComponent, {
      width: "600px",
      maxHeight: "90vh",
      data: {
        isEdit: true,
        promptdata
      }
    });
    dialogRef.afterClosed().subscribe({
      next: (response) => {
        if (response) {
          this.loadPromptHIstory(this.pagination);
        }
      }
    });
  }
  handlePagination(event) {
    const paginationPayload = __spreadProps(__spreadValues({}, this.pagination), {
      page: event.pageIndex + 1,
      per_page: event.pageSize
    });
    this.loadPromptHIstory(paginationPayload);
  }
  sortFunction(sortColumn) {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { order: sortColumn.direction, order_by: sortColumn.active });
    this.loadPromptHIstory(payload);
  }
  searchFunction(searchText) {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { search_key: searchText });
    this.loadPromptHIstory(payload);
  }
  getSlideValue(event, element) {
    this.doctorService.enableDisable(element?.id, {}).subscribe({
      next: (res) => {
        if (res?.status === 200) {
          this.toasterService.showToaster({
            title: "Success",
            message: res?.message
          }, "success-light");
        }
      }
    });
  }
  createPrompt() {
    const dialogRef = this.modalService.open(CreatePromptComponent, {
      width: "600px",
      maxHeight: "90vh",
      data: {
        isEdit: false
      }
    });
    dialogRef.afterClosed().subscribe({
      next: (response) => {
        if (response) {
          this.loadPromptHIstory(this.pagination);
        }
      }
    });
  }
  getIndex(index) {
    return index + 1 + this.paginator.pageIndex * this.paginator.pageSize;
  }
  ngAfterViewChecked() {
    this.cdr.detectChanges();
  }
};
_PromptListComponent.\u0275fac = function PromptListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PromptListComponent)(\u0275\u0275directiveInject(ChangeDetectorRef));
};
_PromptListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PromptListComponent, selectors: [["app-prompt-list"]], viewQuery: function PromptListComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(MatPaginator, 5);
    \u0275\u0275viewQuery(MatSort, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.paginator = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.sort = _t.first);
  }
}, decls: 42, vars: 8, consts: [["togChecked", ""], [1, "promptListWrapper", "mt-4"], [1, "tableWrapper1"], [1, "header", "d-flex", "align-items-center", "justify-content-between", "mx-3"], [1, "title"], [1, "action", "d-flex", "align-items-center", "justify-content-between", "my-3"], [1, "filterToolbar"], [3, "formGroup"], ["type", "search", "placeholder", "Search", "formControlName", "search", 1, "input-grey-rounded"], [1, "submit-btn1", "btn", "d-flex", "align-items-center", "justify-content-center", 2, "width", "auto", 3, "click"], [1, "me-2"], [1, "tableWrapper", "mx-3", "mb-3"], ["mat-table", "", "matSort", "", 3, "matSortChange", "dataSource"], ["matColumnDef", "Sr no"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "Template"], ["mat-header-cell", "", "mat-sort-header", "key", 4, "matHeaderCellDef"], ["matColumnDef", "Prompt Text"], ["mat-header-cell", "", "mat-sort-header", "value", 4, "matHeaderCellDef"], ["matColumnDef", "Template Type"], ["mat-header-cell", "", "mat-sort-header", "type", 4, "matHeaderCellDef"], ["matColumnDef", "Created Date"], ["mat-header-cell", "", "mat-sort-header", "created_at", 4, "matHeaderCellDef"], ["matColumnDef", "Edit"], ["matColumnDef", "Status"], ["class", "mat-row text-center", "style", "height: 60px;", 4, "matNoDataRow"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 3, "id", 4, "matRowDef", "matRowDefColumns"], ["showFirstLastButtons", "true", "showFirstLastButtons", "true", "aria-label", "Select page of periodic elements", 3, "page", "pageSizeOptions", "pageSize", "length"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-cell", "", "mat-sort-header", "key"], ["mat-header-cell", "", "mat-sort-header", "value"], ["mat-header-cell", "", "mat-sort-header", "type"], ["mat-header-cell", "", "mat-sort-header", "created_at"], ["matTooltip", "update organisation details", 1, "btn"], ["matTooltip", "update organisation details", 1, "btn", 3, "click"], [1, "example-margin", 3, "color", "matTooltip", "checked"], [1, "example-margin", 3, "change", "color", "matTooltip", "checked"], [1, "mat-row", "text-center", 2, "height", "60px"], [1, "mat-cell"], ["mat-header-row", ""], ["mat-row", "", 3, "id"]], template: function PromptListComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "div", 4)(4, "h4");
    \u0275\u0275text(5, "Prompt's Listing");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 5)(7, "div", 6)(8, "form", 7);
    \u0275\u0275element(9, "input", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 9);
    \u0275\u0275listener("click", function PromptListComponent_Template_button_click_10_listener() {
      return ctx.createPrompt();
    });
    \u0275\u0275elementStart(11, "mat-icon", 10);
    \u0275\u0275text(12, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(13, " Create Prompt");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 11)(15, "table", 12);
    \u0275\u0275listener("matSortChange", function PromptListComponent_Template_table_matSortChange_15_listener($event) {
      return ctx.sortFunction($event);
    });
    \u0275\u0275elementContainerStart(16, 13);
    \u0275\u0275template(17, PromptListComponent_th_17_Template, 2, 0, "th", 14)(18, PromptListComponent_td_18_Template, 2, 1, "td", 15);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(19, 16);
    \u0275\u0275template(20, PromptListComponent_th_20_Template, 2, 0, "th", 17)(21, PromptListComponent_td_21_Template, 2, 1, "td", 15);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(22, 18);
    \u0275\u0275template(23, PromptListComponent_th_23_Template, 2, 0, "th", 19)(24, PromptListComponent_td_24_Template, 2, 1, "td", 15);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(25, 20);
    \u0275\u0275template(26, PromptListComponent_th_26_Template, 2, 0, "th", 21)(27, PromptListComponent_td_27_Template, 2, 1, "td", 15);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(28, 22);
    \u0275\u0275template(29, PromptListComponent_th_29_Template, 2, 0, "th", 23)(30, PromptListComponent_td_30_Template, 2, 1, "td", 15);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(31, 24);
    \u0275\u0275template(32, PromptListComponent_th_32_Template, 2, 0, "th", 14)(33, PromptListComponent_td_33_Template, 3, 1, "td", 15);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(34, 25);
    \u0275\u0275template(35, PromptListComponent_th_35_Template, 2, 0, "th", 14)(36, PromptListComponent_td_36_Template, 3, 1, "td", 15);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(37);
    \u0275\u0275template(38, PromptListComponent_tr_38_Template, 3, 1, "tr", 26);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(39, PromptListComponent_tr_39_Template, 1, 0, "tr", 27)(40, PromptListComponent_tr_40_Template, 1, 1, "tr", 28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "mat-paginator", 29);
    \u0275\u0275listener("page", function PromptListComponent_Template_mat_paginator_page_41_listener($event) {
      return ctx.handlePagination($event);
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275property("formGroup", ctx.searchForm);
    \u0275\u0275advance(7);
    \u0275\u0275property("dataSource", ctx.dataSource);
    \u0275\u0275advance(24);
    \u0275\u0275property("matHeaderRowDef", ctx.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("pageSizeOptions", \u0275\u0275pureFunction0(7, _c0))("pageSize", ctx.pagination.per_page)("length", ctx.totalCount);
  }
}, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatIcon, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatNoDataRow, MatPaginator, MatSlideToggle, MatTooltip, MatSort, MatSortHeader], styles: ["\n\n.promptListWrapper[_ngcontent-%COMP%] {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n.detailsCard[_ngcontent-%COMP%] {\n  background-color: rgb(244, 232, 255);\n  color: #000;\n  padding: 20px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  border-radius: 12px;\n}\n.detailsCard[_ngcontent-%COMP%]:nth-of-type(1) {\n  background-color: rgb(255, 244, 222);\n}\n.detailsCard[_ngcontent-%COMP%]:nth-of-type(2) {\n  background-color: rgb(220, 252, 231);\n}\n.detailsCard[_ngcontent-%COMP%]:nth-of-type(3) {\n  background-color: rgb(255, 226, 230);\n}"] });
var PromptListComponent = _PromptListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PromptListComponent, [{
    type: Component,
    args: [{ selector: "app-prompt-list", imports: [SharedModule], template: `<div class="promptListWrapper mt-4">\r
    <div class="tableWrapper1">\r
        <div class="header d-flex align-items-center justify-content-between mx-3">\r
            <div class="title">\r
                <h4>Prompt's Listing</h4>\r
            </div>\r
            <div class="action d-flex align-items-center justify-content-between my-3">\r
                <div class="filterToolbar">\r
                    <form [formGroup]="searchForm">\r
                        <input class="input-grey-rounded" type="search" placeholder="Search" formControlName="search">\r
                    </form>\r
                </div>\r
                <button class="submit-btn1 btn d-flex align-items-center justify-content-center" style="width: auto;"\r
                    (click)="createPrompt()"><mat-icon class="me-2">add</mat-icon> Create Prompt</button>\r
            </div>\r
        </div>\r
        <div class="tableWrapper mx-3 mb-3">\r
            <table mat-table [dataSource]="dataSource" matSort (matSortChange)="sortFunction($event)">\r
                <ng-container matColumnDef="Sr no">\r
                    <th mat-header-cell *matHeaderCellDef> Sr no </th>\r
                    <td mat-cell *matCellDef="let element; let i = index;"> {{getIndex(i)}} </td>\r
                </ng-container>\r
                <ng-container matColumnDef="Template">\r
                    <th mat-header-cell *matHeaderCellDef mat-sort-header="key">Template Name</th>\r
                    <td mat-cell *matCellDef="let element"> {{element.promptName}} </td>\r
                </ng-container>\r
                <ng-container matColumnDef="Prompt Text">\r
                    <th mat-header-cell *matHeaderCellDef mat-sort-header="value">Prompt Text</th>\r
                    <td mat-cell *matCellDef="let element"> {{element.text}} </td>\r
                </ng-container>\r
                <ng-container matColumnDef="Template Type">\r
                    <th mat-header-cell *matHeaderCellDef mat-sort-header="type">Template Type</th>\r
                    <td mat-cell *matCellDef="let element"> {{element.type}} </td>\r
                </ng-container>\r
                <ng-container matColumnDef="Created Date">\r
                    <th mat-header-cell *matHeaderCellDef mat-sort-header="created_at"> Created Date</th>\r
                    <td mat-cell *matCellDef="let element"> {{element.createdAt}} </td>\r
                </ng-container>\r
                <ng-container matColumnDef="Edit">\r
                    <th mat-header-cell *matHeaderCellDef>Edit</th>\r
                    <td mat-cell *matCellDef="let element">\r
\r
                        @if(element?.id !== 13 &&  element?.id !== 6 && element?.id !== 15 && element?.id !== 16 ){\r
                            <button class="btn" (click)="showEditPromptModal(element)"\r
                                matTooltip="update organisation details">\r
                                <mat-icon>edit</mat-icon>\r
                            </button>\r
                        }@else {\r
                            <p>Restricted</p>\r
                        }\r
                    </td>\r
                </ng-container>\r
                <ng-container matColumnDef="Status">\r
                    <th mat-header-cell *matHeaderCellDef>Status </th>\r
                    <td mat-cell *matCellDef="let element">\r
                        @if(element?.id !== 13 &&  element?.id !== 6 && element?.id !== 15 && element?.id !== 16  ){\r
                            <mat-slide-toggle class="example-margin" #togChecked (change)="getSlideValue($event, element)"\r
                                [color]="'primary'" [matTooltip]="togChecked?.checked?'Disable':'Enable'"  [checked]="element?.state_id===1?true:false">\r
                            </mat-slide-toggle>\r
                        }@else {\r
                            <p>Restricted</p>\r
                        }\r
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
        </div>\r
        <mat-paginator [pageSizeOptions]="[10, 20, 30]" showFirstLastButtons="true" [pageSize]="pagination.per_page"\r
            [length]="totalCount" showFirstLastButtons="true" (page)="handlePagination($event)"\r
            aria-label="Select page of periodic elements">\r
        </mat-paginator>\r
    </div>\r
</div>`, styles: ["/* src/app/home/admin/prompt-list/prompt-list.component.scss */\n.promptListWrapper {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n.detailsCard {\n  background-color: rgb(244, 232, 255);\n  color: #000;\n  padding: 20px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  border-radius: 12px;\n}\n.detailsCard:nth-of-type(1) {\n  background-color: rgb(255, 244, 222);\n}\n.detailsCard:nth-of-type(2) {\n  background-color: rgb(220, 252, 231);\n}\n.detailsCard:nth-of-type(3) {\n  background-color: rgb(255, 226, 230);\n}\n"] }]
  }], () => [{ type: ChangeDetectorRef }], { paginator: [{
    type: ViewChild,
    args: [MatPaginator]
  }], sort: [{
    type: ViewChild,
    args: [MatSort]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PromptListComponent, { className: "PromptListComponent", filePath: "src/app/home/admin/prompt-list/prompt-list.component.ts", lineNumber: 22 });
})();
export {
  PromptListComponent
};
