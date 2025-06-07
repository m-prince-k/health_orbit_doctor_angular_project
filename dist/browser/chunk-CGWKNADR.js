import {
  CreateOrganisationComponent
} from "./chunk-NM3C7BEZ.js";
import {
  ChartviewComponent
} from "./chunk-6F2E6POI.js";
import {
  DoctorService
} from "./chunk-3MBIAXQN.js";
import "./chunk-KAOTVO76.js";
import {
  RoleCode
} from "./chunk-GS46VU7W.js";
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
  MatMenu,
  MatMenuItem,
  MatMenuTrigger,
  MatNoDataRow,
  MatPaginator,
  MatRow,
  MatRowDef,
  MatSort,
  MatSortHeader,
  MatTable,
  NgControlStatus,
  NgControlStatusGroup,
  SharedModule,
  ɵNgNoValidate
} from "./chunk-6KKJVXVL.js";
import "./chunk-V7IHUSW6.js";
import "./chunk-HMEL6CAM.js";
import {
  NgClass
} from "./chunk-6I2U4332.js";
import {
  Component,
  ViewChild,
  debounceTime,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵpureFunction0,
  ɵɵpureFunction1,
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

// src/app/home/admin/home/home.component.ts
var _c0 = (a0) => ({ "flt_active": a0 });
var _c1 = () => [10, 20, 30];
function HomeComponent_th_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 35);
    \u0275\u0275text(1, " Sr no ");
    \u0275\u0275elementEnd();
  }
}
function HomeComponent_td_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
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
function HomeComponent_th_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 37);
    \u0275\u0275text(1, " Full Name ");
    \u0275\u0275elementEnd();
  }
}
function HomeComponent_td_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r4.fullName, " ");
  }
}
function HomeComponent_th_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, " Email");
    \u0275\u0275elementEnd();
  }
}
function HomeComponent_td_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r5.email, " ");
  }
}
function HomeComponent_th_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 39);
    \u0275\u0275text(1, "Country");
    \u0275\u0275elementEnd();
  }
}
function HomeComponent_td_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r6.country, " ");
  }
}
function HomeComponent_th_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 35);
    \u0275\u0275text(1, "Role");
    \u0275\u0275elementEnd();
  }
}
function HomeComponent_td_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r7.role, " ");
  }
}
function HomeComponent_th_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 40);
    \u0275\u0275text(1, "Created Date");
    \u0275\u0275elementEnd();
  }
}
function HomeComponent_td_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r8.createdDate, " ");
  }
}
function HomeComponent_tr_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 41)(1, "td", 42);
    \u0275\u0275text(2, " No Data Available.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r2.displayedColumns.length);
  }
}
function HomeComponent_tr_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 43);
  }
}
function HomeComponent_tr_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 44);
  }
  if (rf & 2) {
    const row_r9 = ctx.$implicit;
    \u0275\u0275property("id", row_r9.id);
  }
}
var _HomeComponent = class _HomeComponent {
  constructor() {
    this.displayedColumns = ["Sr no", "Full Name", "Email", "Country", "Role", "Created Date"];
    this.dataSource = [];
    this.pagination = {
      search_key: "",
      search_column: "",
      // order:'',
      // order_by:'',
      page: 1,
      per_page: 10,
      role_id: 0
    };
    this.totalCount = 0;
    this.filter_search_key = "";
    this.modalService = inject(MatDialog);
    this.doctorService = inject(DoctorService);
    this.commonService = inject(PatientService);
    this.dateService = inject(DateService);
    this.statsCount = [];
    this.cardBackgroundColor = ["rgb(244 232 255)", "rgb(255 244 222)", "rgb(220 252 231)", "rgb(255 226 230)"];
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
    this.getTotalCount();
  }
  getTotalCount() {
    this.commonService.getTotalCount().subscribe({
      next: (response) => {
        if (response) {
          this.statsCount = response?.data;
        }
      }
    });
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.loadPatientHIstory(this.pagination);
  }
  loadPatientHIstory(payload) {
    this.doctorService.retrieveDoctorHistory(payload).subscribe({
      next: (response) => {
        if (response) {
          const list = response;
          this.dataSource = list.data.map((doctorList) => {
            return {
              id: doctorList.id,
              fullName: doctorList.full_name,
              email: doctorList.email,
              country: doctorList.country_name,
              role: doctorList.role,
              createdDate: doctorList.created_at
            };
          });
          this.pagination.page = list.meta.current_page;
          this.pagination.per_page = list.meta.per_page;
          this.totalCount = list.meta.total;
        }
      }
    });
  }
  showEditOrganisationModal(orgId) {
    this.modalService.open(CreateOrganisationComponent, {
      width: "800px",
      height: "90vh",
      data: {
        isEdit: true,
        organisationId: orgId
      }
    });
  }
  handlePagination(event) {
    const paginationPayload = __spreadProps(__spreadValues({}, this.pagination), {
      page: event.pageIndex + 1,
      per_page: event.pageSize
    });
    this.loadPatientHIstory(__spreadProps(__spreadValues({}, paginationPayload), { search_key: this.filter_search_key, search_column: this.filter_search_key !== "" ? "role_id" : "" }));
  }
  sortFunction(sortColumn) {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { order: sortColumn.direction, order_by: sortColumn.active });
    this.loadPatientHIstory(payload);
  }
  searchFunction(searchText) {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { search_key: searchText });
    this.loadPatientHIstory(payload);
  }
  getFiltered(key) {
    this.filter_search_key = key === "doctor" ? RoleCode.ROLE_D : key === "organization" ? RoleCode.ROLE_O : "";
    const payload = __spreadProps(__spreadValues({}, this.pagination), { search_key: this.filter_search_key, search_column: this.filter_search_key !== "" ? "role_id" : "" });
    this.loadPatientHIstory(payload);
  }
  getIndex(index) {
    return index + 1 + this.paginator.pageIndex * this.paginator.pageSize;
  }
};
_HomeComponent.\u0275fac = function HomeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomeComponent)();
};
_HomeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], viewQuery: function HomeComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(MatPaginator, 5);
    \u0275\u0275viewQuery(MatSort, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.paginator = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.sort = _t.first);
  }
}, decls: 51, vars: 16, consts: [["filterMenu", "matMenu"], [1, "adminDashboard", "mt-4"], [1, "container-fluid"], [3, "chartAuth"], [1, "tableWrapper", "p-3"], [1, "header", "d-flex", "align-items-center", "justify-content-between"], [1, "title"], [1, "action", "d-flex", "align-items-center", "justify-content-between", "my-3"], [1, "filter", 3, "matMenuTriggerFor"], [1, "d-flex"], [1, "me-1"], ["yPosition", "below", "xPosition", "before"], ["mat-menu-item", "", 3, "click"], ["mat-menu-item", "", 3, "click", "ngClass"], [1, "filterToolbar"], [3, "formGroup"], ["type", "search", "placeholder", "Search", "formControlName", "search", 1, "input-grey-rounded"], [1, "tableWrapper", "mb-3"], ["mat-table", "", "matSort", "", 3, "matSortChange", "dataSource"], ["matColumnDef", "Sr no"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "Full Name"], ["mat-header-cell", "", "mat-sort-header", "full_name", 4, "matHeaderCellDef"], ["matColumnDef", "Email"], ["mat-header-cell", "", "mat-sort-header", "email", 4, "matHeaderCellDef"], ["matColumnDef", "Country"], ["mat-header-cell", "", "mat-sort-header", "country", 4, "matHeaderCellDef"], ["matColumnDef", "Role"], ["matColumnDef", "Created Date"], ["mat-header-cell", "", "mat-sort-header", "created_at", 4, "matHeaderCellDef"], ["class", "mat-row text-center", "style", "height: 60px;", 4, "matNoDataRow"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 3, "id", 4, "matRowDef", "matRowDefColumns"], ["showFirstLastButtons", "true", "showFirstLastButtons", "true", "aria-label", "Select page of periodic elements", 3, "page", "pageSizeOptions", "pageSize", "length"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-cell", "", "mat-sort-header", "full_name"], ["mat-header-cell", "", "mat-sort-header", "email"], ["mat-header-cell", "", "mat-sort-header", "country"], ["mat-header-cell", "", "mat-sort-header", "created_at"], [1, "mat-row", "text-center", 2, "height", "60px"], [1, "mat-cell"], ["mat-header-row", ""], ["mat-row", "", 3, "id"]], template: function HomeComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2);
    \u0275\u0275element(2, "app-chartview", 3);
    \u0275\u0275elementStart(3, "div", 4)(4, "div", 5)(5, "div", 6)(6, "h4");
    \u0275\u0275text(7, "User's Listing");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 7)(9, "div", 8)(10, "span", 9)(11, "mat-icon", 10);
    \u0275\u0275text(12, "filter_list");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14, "Filter");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "mat-menu", 11, 0)(17, "button", 12);
    \u0275\u0275listener("click", function HomeComponent_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.getFiltered(""));
    });
    \u0275\u0275text(18, "Clear");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 13);
    \u0275\u0275listener("click", function HomeComponent_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.getFiltered("doctor"));
    });
    \u0275\u0275text(20, "Doctor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 13);
    \u0275\u0275listener("click", function HomeComponent_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.getFiltered("organization"));
    });
    \u0275\u0275text(22, "Organization");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 14)(24, "form", 15);
    \u0275\u0275element(25, "input", 16);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(26, "div", 17)(27, "table", 18);
    \u0275\u0275listener("matSortChange", function HomeComponent_Template_table_matSortChange_27_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.sortFunction($event));
    });
    \u0275\u0275elementContainerStart(28, 19);
    \u0275\u0275template(29, HomeComponent_th_29_Template, 2, 0, "th", 20)(30, HomeComponent_td_30_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(31, 22);
    \u0275\u0275template(32, HomeComponent_th_32_Template, 2, 0, "th", 23)(33, HomeComponent_td_33_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(34, 24);
    \u0275\u0275template(35, HomeComponent_th_35_Template, 2, 0, "th", 25)(36, HomeComponent_td_36_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(37, 26);
    \u0275\u0275template(38, HomeComponent_th_38_Template, 2, 0, "th", 27)(39, HomeComponent_td_39_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(40, 28);
    \u0275\u0275template(41, HomeComponent_th_41_Template, 2, 0, "th", 20)(42, HomeComponent_td_42_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(43, 29);
    \u0275\u0275template(44, HomeComponent_th_44_Template, 2, 0, "th", 30)(45, HomeComponent_td_45_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(46);
    \u0275\u0275template(47, HomeComponent_tr_47_Template, 3, 1, "tr", 31);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(48, HomeComponent_tr_48_Template, 1, 0, "tr", 32)(49, HomeComponent_tr_49_Template, 1, 1, "tr", 33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "mat-paginator", 34);
    \u0275\u0275listener("page", function HomeComponent_Template_mat_paginator_page_50_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.handlePagination($event));
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const filterMenu_r10 = \u0275\u0275reference(16);
    \u0275\u0275advance(2);
    \u0275\u0275property("chartAuth", "Admin");
    \u0275\u0275advance(7);
    \u0275\u0275property("matMenuTriggerFor", filterMenu_r10);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(11, _c0, ctx.filter_search_key === 2));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(13, _c0, ctx.filter_search_key === 1));
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx.searchForm);
    \u0275\u0275advance(3);
    \u0275\u0275property("dataSource", ctx.dataSource);
    \u0275\u0275advance(21);
    \u0275\u0275property("matHeaderRowDef", ctx.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("pageSizeOptions", \u0275\u0275pureFunction0(15, _c1))("pageSize", ctx.pagination.per_page)("length", ctx.totalCount);
  }
}, dependencies: [SharedModule, NgClass, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatIcon, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatNoDataRow, MatPaginator, MatSort, MatSortHeader, MatMenu, MatMenuItem, MatMenuTrigger, ChartviewComponent], styles: ["\n\n.adminDashboard[_ngcontent-%COMP%] {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n.detailsCard[_ngcontent-%COMP%] {\n  background-color: rgb(244, 232, 255);\n  color: #000;\n  padding: 12px 20px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  border-radius: 12px;\n  margin: 0px 0px 12px 0px;\n}\n.detailsCard[_ngcontent-%COMP%]:nth-of-type(1) {\n  background-color: rgb(255, 244, 222);\n}\n.detailsCard[_ngcontent-%COMP%]:nth-of-type(2) {\n  background-color: rgb(220, 252, 231);\n}\n.detailsCard[_ngcontent-%COMP%]:nth-of-type(3) {\n  background-color: rgb(255, 226, 230);\n}\n.chart-list[_ngcontent-%COMP%] {\n  margin: 24px 0px;\n  display: flex;\n  width: 100%;\n  flex-wrap: wrap;\n  gap: 24px;\n  justify-content: center;\n}\n.chart-list[_ngcontent-%COMP%]   .chart[_ngcontent-%COMP%], \n.chart-list[_ngcontent-%COMP%]   .ptchart[_ngcontent-%COMP%], \n.chart-list[_ngcontent-%COMP%]   .drchart[_ngcontent-%COMP%], \n.chart-list[_ngcontent-%COMP%]   .orgchart[_ngcontent-%COMP%], \n.chart-list[_ngcontent-%COMP%]   .card-box[_ngcontent-%COMP%] {\n  transition: 0.5s;\n  border: 0;\n  border-radius: 0.55rem;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1215686275);\n  padding: 12px 16px;\n  width: 23%;\n  position: relative;\n}\n@media (max-width: 1300px) {\n  .chart-list[_ngcontent-%COMP%]   .chart[_ngcontent-%COMP%], \n   .chart-list[_ngcontent-%COMP%]   .ptchart[_ngcontent-%COMP%], \n   .chart-list[_ngcontent-%COMP%]   .drchart[_ngcontent-%COMP%], \n   .chart-list[_ngcontent-%COMP%]   .orgchart[_ngcontent-%COMP%], \n   .chart-list[_ngcontent-%COMP%]   .card-box[_ngcontent-%COMP%] {\n    width: 23%;\n  }\n}\n@media (max-width: 900px) {\n  .chart-list[_ngcontent-%COMP%]   .chart[_ngcontent-%COMP%], \n   .chart-list[_ngcontent-%COMP%]   .ptchart[_ngcontent-%COMP%], \n   .chart-list[_ngcontent-%COMP%]   .drchart[_ngcontent-%COMP%], \n   .chart-list[_ngcontent-%COMP%]   .orgchart[_ngcontent-%COMP%], \n   .chart-list[_ngcontent-%COMP%]   .card-box[_ngcontent-%COMP%] {\n    width: 48%;\n  }\n}\n@media (max-width: 680px) {\n  .chart-list[_ngcontent-%COMP%]   .chart[_ngcontent-%COMP%], \n   .chart-list[_ngcontent-%COMP%]   .ptchart[_ngcontent-%COMP%], \n   .chart-list[_ngcontent-%COMP%]   .drchart[_ngcontent-%COMP%], \n   .chart-list[_ngcontent-%COMP%]   .orgchart[_ngcontent-%COMP%], \n   .chart-list[_ngcontent-%COMP%]   .card-box[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.chart-list[_ngcontent-%COMP%]   .chart[_ngcontent-%COMP%]   .menu[_ngcontent-%COMP%], \n.chart-list[_ngcontent-%COMP%]   .ptchart[_ngcontent-%COMP%]   .menu[_ngcontent-%COMP%], \n.chart-list[_ngcontent-%COMP%]   .drchart[_ngcontent-%COMP%]   .menu[_ngcontent-%COMP%], \n.chart-list[_ngcontent-%COMP%]   .orgchart[_ngcontent-%COMP%]   .menu[_ngcontent-%COMP%], \n.chart-list[_ngcontent-%COMP%]   .card-box[_ngcontent-%COMP%]   .menu[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 6px;\n  right: 6px;\n  cursor: pointer;\n  background-color: transparent;\n  border-radius: 4px;\n  padding: 0px 2px 0px 2px;\n}\n.chart-list[_ngcontent-%COMP%]   .chart[_ngcontent-%COMP%]   .menu[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.chart-list[_ngcontent-%COMP%]   .ptchart[_ngcontent-%COMP%]   .menu[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.chart-list[_ngcontent-%COMP%]   .drchart[_ngcontent-%COMP%]   .menu[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.chart-list[_ngcontent-%COMP%]   .orgchart[_ngcontent-%COMP%]   .menu[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.chart-list[_ngcontent-%COMP%]   .card-box[_ngcontent-%COMP%]   .menu[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  margin-bottom: -5px;\n}\n.chart-list[_ngcontent-%COMP%]   .orgchart[_ngcontent-%COMP%] {\n  background-color: rgb(244, 232, 255);\n}\n.chart-list[_ngcontent-%COMP%]   .drchart[_ngcontent-%COMP%] {\n  background-color: rgb(255, 244, 222);\n}\n.chart-list[_ngcontent-%COMP%]   .ptchart[_ngcontent-%COMP%] {\n  background-color: rgb(220, 252, 231);\n}\n  .mat-mdc-menu-panel {\n  min-width: 160px !important;\n  max-width: 160px !important;\n}\n  .mat-mdc-menu-panel .mat-mdc-menu-item-text {\n  font-size: 14px !important;\n}\n  .mat-mdc-menu-panel .mat-mdc-menu-item {\n  min-height: 32px !important;\n}\n.flt_active[_ngcontent-%COMP%] {\n  background: rgba(23, 13, 253, 0.6784313725);\n  color: #fff;\n}"] });
var HomeComponent = _HomeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomeComponent, [{
    type: Component,
    args: [{ selector: "app-home", imports: [SharedModule, ChartviewComponent], template: `<div class="adminDashboard mt-4">\r
  <div class="container-fluid">\r
    <app-chartview [chartAuth]="'Admin'"></app-chartview>\r
    <div class="tableWrapper p-3">\r
      <div class="header d-flex align-items-center justify-content-between">\r
        <div class="title">\r
          <h4>User's Listing</h4>\r
        </div>\r
        <div class="action d-flex align-items-center justify-content-between my-3">\r
          <div class="filter" [matMenuTriggerFor]="filterMenu">\r
            <span class="d-flex">\r
              <mat-icon class="me-1">filter_list</mat-icon> <span>Filter</span>\r
            </span>\r
            <mat-menu #filterMenu="matMenu" yPosition="below" xPosition="before">\r
              <button mat-menu-item (click)="getFiltered('')">Clear</button>\r
              <button mat-menu-item [ngClass]="{'flt_active': filter_search_key===2}" (click)="getFiltered('doctor')">Doctor</button>\r
              <button mat-menu-item [ngClass]="{'flt_active': filter_search_key===1}"  (click)="getFiltered('organization')">Organization</button>\r
            </mat-menu>\r
          </div>\r
          <div class="filterToolbar">\r
            <form [formGroup]="searchForm">\r
              <input class="input-grey-rounded" type="search" placeholder="Search" formControlName="search">\r
            </form>\r
          </div>\r
        </div>\r
      </div>\r
      <div class="tableWrapper mb-3">\r
        <table mat-table [dataSource]="dataSource" matSort (matSortChange)="sortFunction($event)">\r
          <ng-container matColumnDef="Sr no">\r
            <th mat-header-cell *matHeaderCellDef> Sr no </th>\r
            <td mat-cell *matCellDef="let element; let i = index;"> {{getIndex(i)}} </td>\r
          </ng-container>\r
          <ng-container matColumnDef="Full Name">\r
            <th mat-header-cell *matHeaderCellDef mat-sort-header="full_name"> Full Name </th>\r
            <td mat-cell *matCellDef="let element"> {{element.fullName}} </td>\r
          </ng-container>\r
          <ng-container matColumnDef="Email">\r
            <th mat-header-cell *matHeaderCellDef mat-sort-header="email"> Email</th>\r
            <td mat-cell *matCellDef="let element"> {{element.email}} </td>\r
          </ng-container>\r
          <ng-container matColumnDef="Country">\r
            <th mat-header-cell *matHeaderCellDef mat-sort-header="country">Country</th>\r
            <td mat-cell *matCellDef="let element"> {{element.country}} </td>\r
          </ng-container>\r
          <ng-container matColumnDef="Role">\r
            <th mat-header-cell *matHeaderCellDef>Role</th>\r
            <td mat-cell *matCellDef="let element"> {{element.role}} </td>\r
          </ng-container>\r
          <ng-container matColumnDef="Created Date">\r
            <th mat-header-cell *matHeaderCellDef mat-sort-header="created_at">Created Date</th>\r
            <td mat-cell *matCellDef="let element">\r
              {{element.createdDate}}\r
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
\r
  </div>\r
</div>`, styles: ["/* src/app/home/admin/home/home.component.scss */\n.adminDashboard {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n.detailsCard {\n  background-color: rgb(244, 232, 255);\n  color: #000;\n  padding: 12px 20px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  border-radius: 12px;\n  margin: 0px 0px 12px 0px;\n}\n.detailsCard:nth-of-type(1) {\n  background-color: rgb(255, 244, 222);\n}\n.detailsCard:nth-of-type(2) {\n  background-color: rgb(220, 252, 231);\n}\n.detailsCard:nth-of-type(3) {\n  background-color: rgb(255, 226, 230);\n}\n.chart-list {\n  margin: 24px 0px;\n  display: flex;\n  width: 100%;\n  flex-wrap: wrap;\n  gap: 24px;\n  justify-content: center;\n}\n.chart-list .chart,\n.chart-list .ptchart,\n.chart-list .drchart,\n.chart-list .orgchart,\n.chart-list .card-box {\n  transition: 0.5s;\n  border: 0;\n  border-radius: 0.55rem;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1215686275);\n  padding: 12px 16px;\n  width: 23%;\n  position: relative;\n}\n@media (max-width: 1300px) {\n  .chart-list .chart,\n  .chart-list .ptchart,\n  .chart-list .drchart,\n  .chart-list .orgchart,\n  .chart-list .card-box {\n    width: 23%;\n  }\n}\n@media (max-width: 900px) {\n  .chart-list .chart,\n  .chart-list .ptchart,\n  .chart-list .drchart,\n  .chart-list .orgchart,\n  .chart-list .card-box {\n    width: 48%;\n  }\n}\n@media (max-width: 680px) {\n  .chart-list .chart,\n  .chart-list .ptchart,\n  .chart-list .drchart,\n  .chart-list .orgchart,\n  .chart-list .card-box {\n    width: 100%;\n  }\n}\n.chart-list .chart .menu,\n.chart-list .ptchart .menu,\n.chart-list .drchart .menu,\n.chart-list .orgchart .menu,\n.chart-list .card-box .menu {\n  position: absolute;\n  top: 6px;\n  right: 6px;\n  cursor: pointer;\n  background-color: transparent;\n  border-radius: 4px;\n  padding: 0px 2px 0px 2px;\n}\n.chart-list .chart .menu mat-icon,\n.chart-list .ptchart .menu mat-icon,\n.chart-list .drchart .menu mat-icon,\n.chart-list .orgchart .menu mat-icon,\n.chart-list .card-box .menu mat-icon {\n  margin-bottom: -5px;\n}\n.chart-list .orgchart {\n  background-color: rgb(244, 232, 255);\n}\n.chart-list .drchart {\n  background-color: rgb(255, 244, 222);\n}\n.chart-list .ptchart {\n  background-color: rgb(220, 252, 231);\n}\n::ng-deep .mat-mdc-menu-panel {\n  min-width: 160px !important;\n  max-width: 160px !important;\n}\n::ng-deep .mat-mdc-menu-panel .mat-mdc-menu-item-text {\n  font-size: 14px !important;\n}\n::ng-deep .mat-mdc-menu-panel .mat-mdc-menu-item {\n  min-height: 32px !important;\n}\n.flt_active {\n  background: rgba(23, 13, 253, 0.6784313725);\n  color: #fff;\n}\n"] }]
  }], null, { paginator: [{
    type: ViewChild,
    args: [MatPaginator]
  }], sort: [{
    type: ViewChild,
    args: [MatSort]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "src/app/home/admin/home/home.component.ts", lineNumber: 22 });
})();
export {
  HomeComponent
};
