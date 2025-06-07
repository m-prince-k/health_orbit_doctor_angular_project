import {
  DoctorService
} from "./chunk-3MBIAXQN.js";
import {
  DateService
} from "./chunk-AZXVNF2Q.js";
import {
  PatientService
} from "./chunk-IQFQ6GZJ.js";
import {
  CommonService
} from "./chunk-7BCVM662.js";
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
  MatDialogClose,
  MatError,
  MatFormField,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatIcon,
  MatInput,
  MatLabel,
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
  ToasterService,
  Validators,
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

// src/app/home/admin/specialization-list/specialization-list.component.ts
var _c0 = ["addEditForm"];
var _c1 = () => [10, 20, 30];
function SpecializationListComponent_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, " Sr no ");
    \u0275\u0275elementEnd();
  }
}
function SpecializationListComponent_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r2 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getIndex(i_r2), " ");
  }
}
function SpecializationListComponent_th_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 27);
    \u0275\u0275text(1, "Specialization Name");
    \u0275\u0275elementEnd();
  }
}
function SpecializationListComponent_td_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r4.name, " ");
  }
}
function SpecializationListComponent_th_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 28);
    \u0275\u0275text(1, " Created Date");
    \u0275\u0275elementEnd();
  }
}
function SpecializationListComponent_td_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r5.created_at, " ");
  }
}
function SpecializationListComponent_th_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, "Actions");
    \u0275\u0275elementEnd();
  }
}
function SpecializationListComponent_td_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 26)(1, "button", 29);
    \u0275\u0275listener("click", function SpecializationListComponent_td_27_Template_button_click_1_listener() {
      const element_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.showEditDeleteOrg("edit", element_r7));
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "edit");
    \u0275\u0275elementEnd()()();
  }
}
function SpecializationListComponent_tr_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 30)(1, "td", 31);
    \u0275\u0275text(2, " No Data Available.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r2.displayedColumns.length);
  }
}
function SpecializationListComponent_tr_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 32);
  }
}
function SpecializationListComponent_tr_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 33);
  }
  if (rf & 2) {
    const row_r8 = ctx.$implicit;
    \u0275\u0275property("id", row_r8.id);
  }
}
function SpecializationListComponent_ng_template_33_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 41);
    \u0275\u0275text(1, "Specialization is required");
    \u0275\u0275elementEnd();
  }
}
function SpecializationListComponent_ng_template_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "form", 35)(2, "div", 36)(3, "mat-label", 37);
    \u0275\u0275text(4, "Specialization Name ");
    \u0275\u0275elementStart(5, "button", 38)(6, "mat-icon");
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "mat-form-field", 39);
    \u0275\u0275element(9, "input", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, SpecializationListComponent_ng_template_33_Conditional_10_Template, 2, 0, "mat-error", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 42);
    \u0275\u0275listener("click", function SpecializationListComponent_ng_template_33_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.createSpecialization());
    });
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.specializationForm);
    \u0275\u0275advance(4);
    \u0275\u0275property("mat-dialog-close", false);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r2.specializationForm.get("name")) == null ? null : tmp_4_0.invalid) && ((tmp_4_0 = ctx_r2.specializationForm.get("name")) == null ? null : tmp_4_0.touched) ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.subBtnName);
  }
}
var _SpecializationListComponent = class _SpecializationListComponent {
  constructor(cdr) {
    this.cdr = cdr;
    this.displayedColumns = ["Sr no", "Name", "Created Date", "Actions"];
    this.dataSource = [];
    this.pagination = { search_key: "", search_column: "", order_by: "", order: "asc", per_page: 10, page: 1 };
    this.totalCount = 0;
    this.modalService = inject(MatDialog);
    this.doctorService = inject(DoctorService);
    this.commonService = inject(PatientService);
    this.dateService = inject(DateService);
    this.cardBackgroundColor = ["rgb(244 232 255)", "rgb(255 244 222)", "rgb(220 252 231)", "rgb(255 226 230)"];
    this.subBtnName = "Create";
    this.toasterService = inject(ToasterService);
    this.commanService = inject(CommonService);
  }
  ngOnInit() {
    this.forminitialize();
    this.callOninit();
  }
  loadSpecialization(payload, id) {
    this.doctorService.retrieveSpecialization(payload, id).subscribe({
      next: (response) => {
        if (response) {
          const data = response?.data ? response?.data : [];
          const meta = response?.meta;
          this.dataSource = data?.map((list) => {
            return { id: list.id, state_id: list.state_id, name: list.name, created_at: list.created_at && this.dateService.formatToDDMMYYYY(list.created_at), actions: "" };
          });
          this.pagination.page = meta?.current_page;
          this.pagination.per_page = meta?.per_page;
          this.totalCount = meta?.total;
        }
      }
    });
  }
  showEditDeleteOrg(type, value) {
    this.stats_id = value?.id;
    if (type === "edit") {
      this.specializationForm.patchValue({ name: value?.name });
      this.subBtnName = "Update";
      this.dialogRef = this.modalService.open(this.addEditForm, {
        width: "500px"
      });
    }
    if (type === "delete") {
      this.subBtnName = "Create";
      this.forminitialize();
      this.commanService.openAlert({ type: "delete_specialization", name: value?.name });
      const deleteSpzSub = this.commanService.$onCloseConfirm.subscribe((res) => {
        if (res?.confirmed && res?.type === "delete_specialization") {
          this.deleteSpecialization();
        }
        deleteSpzSub.unsubscribe();
        this.commanService.$onCloseConfirm.next({ type: "", confirmed: false });
      });
    }
  }
  deleteSpecialization() {
    this.doctorService.deleteSpecialization(this.stats_id ? this.stats_id : "").subscribe({
      next: (response) => {
        if (response) {
          this.stats_id = "";
          this.loadSpecialization({ per_page: 9999 });
          this.toasterService.showToaster({
            title: "Success",
            message: response.message
          }, "success-light");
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
  handlePagination(event) {
    const paginationPayload = { page: event.pageIndex + 1, per_page: event.pageSize };
    this.loadSpecialization(paginationPayload);
  }
  sortFunction(sortColumn) {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { order: sortColumn.direction, order_by: sortColumn.active });
    this.loadSpecialization(payload);
  }
  searchFunction(searchText) {
    const payload = { search_key: searchText, per_page: 10 };
    this.loadSpecialization(payload);
  }
  createSpecialization() {
    const name = this.specializationForm.get("name").value;
    const payload = { name };
    if (this.subBtnName === "Create") {
      if (this.specializationForm.invalid) {
        this.specializationForm.markAllAsTouched();
        this.specializationForm.markAsDirty();
        return;
      }
      this.doctorService.createSpecialization(payload).subscribe({
        next: (response) => {
          if (response) {
            this.specializationForm.reset();
            this.toasterService.showToaster({
              title: "Success",
              message: "Specialization created Successfully"
            }, "success-light");
            this.specializationForm.get("name")?.setValue("");
            this.specializationForm.updateValueAndValidity();
            this.subBtnName = "Create";
            this.stats_id = "";
            this.loadSpecialization({ per_page: 10 });
            this.dialogRef.close();
          }
        },
        error: (err) => {
          this.specializationForm.reset();
          this.specializationForm.get("name")?.setValue("");
          this.specializationForm.updateValueAndValidity();
          this.subBtnName = "Create";
          this.toasterService.showToaster({
            title: "Error",
            message: err?.error?.message
          }, "error-light");
        }
      });
    }
    if (this.subBtnName === "Update") {
      this.doctorService.updateSpecialization(payload, this.stats_id ? this.stats_id : "").subscribe({
        next: (response) => {
          if (response) {
            this.specializationForm.reset();
            this.specializationForm.get("name")?.setValue("");
            this.specializationForm.updateValueAndValidity();
            this.toasterService.showToaster({
              title: "Success",
              message: "Specialization updated Successfully"
            }, "success-light");
            this.subBtnName = "Create";
            this.stats_id = "";
            this.loadSpecialization({ per_page: 10 });
            this.dialogRef.close();
          }
        },
        error: (err) => {
          this.specializationForm.reset();
          this.specializationForm.get("name")?.setValue("");
          this.specializationForm.updateValueAndValidity();
          this.toasterService.showToaster({
            title: "Error",
            message: err?.error?.message
          }, "error-light");
        }
      });
    }
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.loadSpecialization({ per_page: 10 });
  }
  callOninit() {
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
  forminitialize() {
    this.searchForm = new FormGroup({
      search: new FormControl("")
    });
    this.specializationForm = new FormGroup({
      name: new FormControl("", [Validators.required])
    });
  }
  ShowAddModal() {
    this.dialogRef = this.modalService.open(this.addEditForm, {
      width: "500px"
    });
  }
  getIndex(index) {
    return index + 1 + this.paginator.pageIndex * this.paginator.pageSize;
  }
  getSlideValue(event, element) {
    this.doctorService.specializationEnableDisable(element?.id, {}).subscribe({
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
  ngAfterViewChecked() {
    this.cdr.detectChanges();
  }
};
_SpecializationListComponent.\u0275fac = function SpecializationListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SpecializationListComponent)(\u0275\u0275directiveInject(ChangeDetectorRef));
};
_SpecializationListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SpecializationListComponent, selectors: [["app-specialization-list"]], viewQuery: function SpecializationListComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(MatPaginator, 5);
    \u0275\u0275viewQuery(MatSort, 5);
    \u0275\u0275viewQuery(_c0, 7);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.paginator = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.sort = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.addEditForm = _t.first);
  }
}, decls: 35, vars: 8, consts: [["addEditForm", ""], [1, "specializationWrapper", "mt-4"], [1, "tableWrapper1"], [1, "header", "d-flex", "align-items-center", "justify-content-between", "mx-3"], [1, "title"], [1, "action", "d-flex", "align-items-center", "justify-content-between", "my-3"], [1, "filterToolbar"], [3, "formGroup"], ["type", "search", "placeholder", "Search", "formControlName", "search", 1, "input-grey-rounded"], [1, "submit-btn1", "btn", "d-flex", "align-items-center", "justify-content-center", 2, "width", "auto", 3, "click"], [1, "me-2"], [1, "tableWrapper", "m-3"], ["mat-table", "", "matSort", "", 3, "matSortChange", "dataSource"], ["matColumnDef", "Sr no"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "Name"], ["mat-header-cell", "", "mat-sort-header", "name", 4, "matHeaderCellDef"], ["matColumnDef", "Created Date"], ["mat-header-cell", "", "mat-sort-header", "created_at", 4, "matHeaderCellDef"], ["matColumnDef", "Actions"], ["class", "mat-row text-center", "style", "height: 60px;", 4, "matNoDataRow"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 3, "id", 4, "matRowDef", "matRowDefColumns"], ["showFirstLastButtons", "true", "showFirstLastButtons", "true", "aria-label", "Select page of periodic elements", 3, "page", "pageSizeOptions", "pageSize", "length"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-cell", "", "mat-sort-header", "name"], ["mat-header-cell", "", "mat-sort-header", "created_at"], ["matTooltip", "update", 1, "btn", 3, "click"], [1, "mat-row", "text-center", 2, "height", "60px"], [1, "mat-cell"], ["mat-header-row", ""], ["mat-row", "", 3, "id"], [1, "specializationForm", "d-flex", "align-items-center", "justify-content-between", "flex-wrap"], [2, "width", "100%", 3, "formGroup"], [1, "form-group"], [1, "control-label", "d-flex", "justify-content-between", "align-items-center"], [1, "btn", 3, "mat-dialog-close"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "Enter specialization name...", "formControlName", "name", "autocomplete", "off"], [1, "error-msg", "mt-2"], [1, "btn", "submit-btn", "w-100", 3, "click"]], template: function SpecializationListComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "div", 4)(4, "h4");
    \u0275\u0275text(5, "Specialization's Listing");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 5)(7, "div", 6)(8, "form", 7);
    \u0275\u0275element(9, "input", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 9);
    \u0275\u0275listener("click", function SpecializationListComponent_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.ShowAddModal());
    });
    \u0275\u0275elementStart(11, "mat-icon", 10);
    \u0275\u0275text(12, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(13, " Create Specialization");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 11)(15, "table", 12);
    \u0275\u0275listener("matSortChange", function SpecializationListComponent_Template_table_matSortChange_15_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.sortFunction($event));
    });
    \u0275\u0275elementContainerStart(16, 13);
    \u0275\u0275template(17, SpecializationListComponent_th_17_Template, 2, 0, "th", 14)(18, SpecializationListComponent_td_18_Template, 2, 1, "td", 15);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(19, 16);
    \u0275\u0275template(20, SpecializationListComponent_th_20_Template, 2, 0, "th", 17)(21, SpecializationListComponent_td_21_Template, 2, 1, "td", 15);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(22, 18);
    \u0275\u0275template(23, SpecializationListComponent_th_23_Template, 2, 0, "th", 19)(24, SpecializationListComponent_td_24_Template, 2, 1, "td", 15);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(25, 20);
    \u0275\u0275template(26, SpecializationListComponent_th_26_Template, 2, 0, "th", 14)(27, SpecializationListComponent_td_27_Template, 4, 0, "td", 15);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(28);
    \u0275\u0275template(29, SpecializationListComponent_tr_29_Template, 3, 1, "tr", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(30, SpecializationListComponent_tr_30_Template, 1, 0, "tr", 22)(31, SpecializationListComponent_tr_31_Template, 1, 1, "tr", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "mat-paginator", 24);
    \u0275\u0275listener("page", function SpecializationListComponent_Template_mat_paginator_page_32_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.handlePagination($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(33, SpecializationListComponent_ng_template_33_Template, 13, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275property("formGroup", ctx.searchForm);
    \u0275\u0275advance(7);
    \u0275\u0275property("dataSource", ctx.dataSource);
    \u0275\u0275advance(15);
    \u0275\u0275property("matHeaderRowDef", ctx.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("pageSizeOptions", \u0275\u0275pureFunction0(7, _c1))("pageSize", ctx.pagination.per_page)("length", ctx.totalCount);
  }
}, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatError, MatIcon, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatNoDataRow, MatPaginator, MatDialogClose, MatTooltip, MatSort, MatSortHeader], styles: ["\n\n.specializationWrapper[_ngcontent-%COMP%] {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n.specializationForm[_ngcontent-%COMP%] {\n  padding: 24px;\n}"] });
var SpecializationListComponent = _SpecializationListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpecializationListComponent, [{
    type: Component,
    args: [{ selector: "app-specialization-list", imports: [SharedModule], template: `<div class="specializationWrapper mt-4">\r
    <div class="tableWrapper1">\r
        <div class="header d-flex align-items-center justify-content-between mx-3">\r
            <div class="title">\r
                <h4>Specialization's Listing</h4>\r
            </div>\r
            <div class="action d-flex align-items-center justify-content-between my-3">\r
                <div class="filterToolbar">\r
                    <form [formGroup]="searchForm">\r
                        <input class="input-grey-rounded" type="search" placeholder="Search" formControlName="search">\r
                    </form>\r
                </div>\r
                <button class="submit-btn1 btn d-flex align-items-center justify-content-center" style="width: auto;"\r
                    (click)="ShowAddModal()"><mat-icon class="me-2">add</mat-icon> Create Specialization</button>\r
            </div>\r
        </div>\r
        <div class="tableWrapper m-3">\r
            <table mat-table [dataSource]="dataSource" matSort (matSortChange)="sortFunction($event)">\r
                <ng-container matColumnDef="Sr no">\r
                    <th mat-header-cell *matHeaderCellDef> Sr no </th>\r
                    <td mat-cell *matCellDef="let element; let i = index;"> {{getIndex(i)}} </td>\r
                </ng-container>\r
                <ng-container matColumnDef="Name">\r
                    <th mat-header-cell *matHeaderCellDef mat-sort-header="name">Specialization Name</th>\r
                    <td mat-cell *matCellDef="let element"> {{element.name}} </td>\r
                </ng-container>\r
                <ng-container matColumnDef="Created Date">\r
                    <th mat-header-cell *matHeaderCellDef mat-sort-header="created_at"> Created Date</th>\r
                    <td mat-cell *matCellDef="let element"> {{ element.created_at}} </td>\r
                </ng-container>\r
                <ng-container matColumnDef="Actions">\r
                    <th mat-header-cell *matHeaderCellDef>Actions</th>\r
                    <td mat-cell *matCellDef="let element">\r
                        <button class="btn" (click)="showEditDeleteOrg('edit', element)" matTooltip="update">\r
                            <mat-icon>edit</mat-icon>\r
                        </button>\r
                        <!-- <button class="btn" (click)="showEditDeleteOrg('delete', element)" matTooltip="delete">\r
                            <mat-icon>delete_outline</mat-icon>\r
                        </button> -->\r
                        <!-- <mat-slide-toggle class="example-margin" #togChecked (change)="getSlideValue($event, element)"\r
                            [color]="'primary'" [matTooltip]="togChecked?.checked?'Disable':'Enable'"  [checked]="element?.state_id===1?true:false">\r
                        </mat-slide-toggle> -->\r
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
</div>\r
\r
\r
<ng-template #addEditForm>\r
    <div class="specializationForm d-flex align-items-center justify-content-between  flex-wrap">\r
        <form [formGroup]="specializationForm" style="width: 100%;">\r
            <div class="form-group">\r
                <mat-label class="control-label d-flex justify-content-between align-items-center">Specialization Name\r
                    <button class="btn" [mat-dialog-close]="false">\r
                        <mat-icon>close</mat-icon>\r
                    </button>\r
                </mat-label>\r
                <mat-form-field appearance="outline" class="form-field">\r
                    <input matInput placeholder="Enter specialization name..." formControlName="name"\r
                        autocomplete="off" />\r
                </mat-form-field>\r
                @if(specializationForm.get('name')?.invalid && specializationForm.get('name')?.touched ){\r
                <mat-error class="error-msg mt-2">Specialization is required</mat-error>\r
                }\r
            </div>\r
            <button class="btn submit-btn w-100" (click)="createSpecialization()">{{subBtnName}}</button>\r
        </form>\r
    </div>\r
</ng-template>`, styles: ["/* src/app/home/admin/specialization-list/specialization-list.component.scss */\n.specializationWrapper {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n.specializationForm {\n  padding: 24px;\n}\n"] }]
  }], () => [{ type: ChangeDetectorRef }], { paginator: [{
    type: ViewChild,
    args: [MatPaginator]
  }], sort: [{
    type: ViewChild,
    args: [MatSort]
  }], addEditForm: [{
    type: ViewChild,
    args: ["addEditForm", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SpecializationListComponent, { className: "SpecializationListComponent", filePath: "src/app/home/admin/specialization-list/specialization-list.component.ts", lineNumber: 21 });
})();
export {
  SpecializationListComponent
};
