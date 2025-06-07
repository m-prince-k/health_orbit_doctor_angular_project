import {
  DoctorService
} from "./chunk-3MBIAXQN.js";
import {
  DateService
} from "./chunk-AZXVNF2Q.js";
import {
  CommonService
} from "./chunk-7BCVM662.js";
import "./chunk-2GICYEBV.js";
import {
  FormControl,
  FormGroup,
  MatCell,
  MatCellDef,
  MatColumnDef,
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
  SharedModule
} from "./chunk-6KKJVXVL.js";
import "./chunk-V7IHUSW6.js";
import {
  AuthService
} from "./chunk-HMEL6CAM.js";
import {
  ActivatedRoute
} from "./chunk-6I2U4332.js";
import {
  Component,
  ViewChild,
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
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-BHQEO4K2.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-CIDBZ36H.js";

// src/app/home/sales/user-list/user-list.component.ts
var _c0 = () => [10, 20, 30];
function UserListComponent_th_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 23);
    \u0275\u0275text(1, " Sr no ");
    \u0275\u0275elementEnd();
  }
}
function UserListComponent_td_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 24);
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
function UserListComponent_th_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, " Doctor Name ");
    \u0275\u0275elementEnd();
  }
}
function UserListComponent_td_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r3.fullName, " ");
  }
}
function UserListComponent_th_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 26);
    \u0275\u0275text(1, " Email");
    \u0275\u0275elementEnd();
  }
}
function UserListComponent_td_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r4.email, " ");
  }
}
function UserListComponent_th_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 23);
    \u0275\u0275text(1, "Country");
    \u0275\u0275elementEnd();
  }
}
function UserListComponent_td_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(element_r5.country);
  }
}
function UserListComponent_th_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 27);
    \u0275\u0275text(1, "Created Date");
    \u0275\u0275elementEnd();
  }
}
function UserListComponent_td_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r6.createdDate, " ");
  }
}
function UserListComponent_tr_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 28)(1, "td", 29);
    \u0275\u0275text(2, " No Data Available.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r1.displayedColumns.length);
  }
}
function UserListComponent_tr_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 30);
  }
}
function UserListComponent_tr_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 31);
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    \u0275\u0275property("id", row_r7.id);
  }
}
var _UserListComponent = class _UserListComponent {
  constructor() {
    this.displayedColumns = ["Sr no", "Doctor Name", "Email", "Country", "Created Date"];
    this.dataSource = [];
    this.pagination = {
      search_key: "",
      search_column: "",
      page: 1,
      per_page: 10,
      role_id: 2
    };
    this.totalCount = 0;
    this.doctorService = inject(DoctorService);
    this.activatedRoute = inject(ActivatedRoute);
    this.commonService = inject(CommonService);
    this.authService = inject(AuthService);
    this.dateService = inject(DateService);
  }
  ngOnInit() {
    this.searchForm = new FormGroup({
      search: new FormControl("")
    });
    const organisationId = this.activatedRoute.snapshot.paramMap.get("id");
    if (organisationId) {
      this.organisationId = organisationId;
    }
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.loadPatientHIstory(this.pagination);
  }
  loadPatientHIstory(payload) {
    if (this.organisationId) {
      payload = __spreadProps(__spreadValues({}, payload), { created_by_id: this.organisationId });
    }
    this.doctorService.retrieveDoctorHistory(payload).subscribe({
      next: (response) => {
        if (response) {
          const list = response;
          if (list.data.length) {
            this.dataSource = list.data.map((doctorList) => {
              return {
                id: doctorList.id,
                fullName: doctorList.full_name,
                email: doctorList.email,
                role: doctorList.role,
                specialities: doctorList.specialities,
                country: doctorList.country_name,
                createdDate: doctorList.created_at && this.dateService.formatToDDMMYYYY(doctorList.created_at),
                orgName: doctorList.created_by ? doctorList.created_by : "Individual",
                actions: ""
              };
            });
          } else {
            this.dataSource = [];
          }
          this.pagination.page = list.meta.current_page;
          this.pagination.per_page = list.meta.per_page;
          this.totalCount = list.meta.total;
        }
      }
    });
  }
  handlePagination(event) {
    const paginationPayload = __spreadProps(__spreadValues({}, this.pagination), {
      page: event.pageIndex + 1,
      per_page: event.pageSize,
      search_key: this.searchForm.get("search").value
    });
    this.loadPatientHIstory(paginationPayload);
  }
  sortFunction(sortColumn) {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { order: sortColumn.direction, order_by: sortColumn.active });
    this.loadPatientHIstory(payload);
  }
  getIndex(index) {
    return index + 1 + this.paginator.pageIndex * this.paginator.pageSize;
  }
  exportToCSV() {
    this.doctorService.downloadDoctorReport().subscribe({
      next: (response) => {
        if (response) {
          this.commonService.exportDataToCSV(response, "doctor-report");
        }
      }
    });
  }
};
_UserListComponent.\u0275fac = function UserListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _UserListComponent)();
};
_UserListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserListComponent, selectors: [["app-user-list"]], viewQuery: function UserListComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(MatPaginator, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.paginator = _t.first);
  }
}, decls: 34, vars: 7, consts: [[1, "doctorListWrapper"], [1, "tableWrapper1", "p-3", "m-3"], [1, "header", "d-flex", "align-items-center", "justify-content-between", "mx-3"], [1, "title"], [1, "action", "d-flex", "align-items-center", "justify-content-between", "my-3"], [1, "btn", "exportToCSV", "d-flex", "align-items-center", "justify-content-center", 3, "click"], [1, "mb-0", "body"], [1, "tableWrapper", "my-3"], ["mat-table", "", "matSort", "", 3, "matSortChange", "dataSource"], ["matColumnDef", "Sr no"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "Doctor Name"], ["mat-header-cell", "", "mat-sort-header", "full_name", 4, "matHeaderCellDef"], ["matColumnDef", "Email"], ["mat-header-cell", "", "mat-sort-header", "email", 4, "matHeaderCellDef"], ["matColumnDef", "Country"], ["matColumnDef", "Created Date"], ["mat-header-cell", "", "mat-sort-header", "created_at", 4, "matHeaderCellDef"], ["class", "mat-row text-center", "style", "height: 60px;", 4, "matNoDataRow"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 3, "id", 4, "matRowDef", "matRowDefColumns"], ["showFirstLastButtons", "true", "aria-label", "Select page of periodic elements", 3, "page", "pageSizeOptions", "pageSize", "length"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-cell", "", "mat-sort-header", "full_name"], ["mat-header-cell", "", "mat-sort-header", "email"], ["mat-header-cell", "", "mat-sort-header", "created_at"], [1, "mat-row", "text-center", 2, "height", "60px"], [1, "mat-cell"], ["mat-header-row", ""], ["mat-row", "", 3, "id"]], template: function UserListComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "h4");
    \u0275\u0275text(5, "User's Listing");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 4)(7, "button", 5);
    \u0275\u0275listener("click", function UserListComponent_Template_button_click_7_listener() {
      return ctx.exportToCSV();
    });
    \u0275\u0275elementStart(8, "mat-icon");
    \u0275\u0275text(9, " import_export");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 6);
    \u0275\u0275text(11, "Export to CSV");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "div", 7)(13, "table", 8);
    \u0275\u0275listener("matSortChange", function UserListComponent_Template_table_matSortChange_13_listener($event) {
      return ctx.sortFunction($event);
    });
    \u0275\u0275elementContainerStart(14, 9);
    \u0275\u0275template(15, UserListComponent_th_15_Template, 2, 0, "th", 10)(16, UserListComponent_td_16_Template, 2, 1, "td", 11);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(17, 12);
    \u0275\u0275template(18, UserListComponent_th_18_Template, 2, 0, "th", 13)(19, UserListComponent_td_19_Template, 2, 1, "td", 11);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(20, 14);
    \u0275\u0275template(21, UserListComponent_th_21_Template, 2, 0, "th", 15)(22, UserListComponent_td_22_Template, 2, 1, "td", 11);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(23, 16);
    \u0275\u0275template(24, UserListComponent_th_24_Template, 2, 0, "th", 10)(25, UserListComponent_td_25_Template, 2, 1, "td", 11);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(26, 17);
    \u0275\u0275template(27, UserListComponent_th_27_Template, 2, 0, "th", 18)(28, UserListComponent_td_28_Template, 2, 1, "td", 11);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(29);
    \u0275\u0275template(30, UserListComponent_tr_30_Template, 3, 1, "tr", 19);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(31, UserListComponent_tr_31_Template, 1, 0, "tr", 20)(32, UserListComponent_tr_32_Template, 1, 1, "tr", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "mat-paginator", 22);
    \u0275\u0275listener("page", function UserListComponent_Template_mat_paginator_page_33_listener($event) {
      return ctx.handlePagination($event);
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(13);
    \u0275\u0275property("dataSource", ctx.dataSource);
    \u0275\u0275advance(18);
    \u0275\u0275property("matHeaderRowDef", ctx.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("pageSizeOptions", \u0275\u0275pureFunction0(6, _c0))("pageSize", ctx.pagination.per_page)("length", ctx.totalCount);
  }
}, dependencies: [SharedModule, MatIcon, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatNoDataRow, MatPaginator, MatSort, MatSortHeader], styles: ["\n\n.doctorListWrapper[_ngcontent-%COMP%] {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n.doctorListWrapper[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .filterToolbar[_ngcontent-%COMP%] {\n  margin-right: 12px;\n}\n.doctorListWrapper[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .exportToCSV[_ngcontent-%COMP%], \n.doctorListWrapper[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .add-doctor[_ngcontent-%COMP%] {\n  border: 1px solid #827198;\n  border-radius: 64px;\n  margin-right: 12px;\n  padding: 8px 12px;\n}\n.doctorListWrapper[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .exportToCSV[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.doctorListWrapper[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .add-doctor[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  margin-right: 8px;\n}\n.doctorListWrapper[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .exportToCSV[_ngcontent-%COMP%]:hover, \n.doctorListWrapper[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .add-doctor[_ngcontent-%COMP%]:hover {\n  background: #4B26D2;\n  border: 1px solid #4B26D2;\n  color: #fff;\n}"] });
var UserListComponent = _UserListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserListComponent, [{
    type: Component,
    args: [{ selector: "app-user-list", imports: [SharedModule], template: `<div class="doctorListWrapper">\r
    <div class="tableWrapper1 p-3 m-3">\r
      <div class="header d-flex align-items-center justify-content-between mx-3">\r
        <div class="title">\r
          <h4>User's Listing</h4>\r
        </div>\r
        <div class="action d-flex align-items-center justify-content-between my-3">\r
            <button class="btn exportToCSV  d-flex align-items-center justify-content-center" (click)="exportToCSV()">\r
              <mat-icon> import_export</mat-icon>\r
              <p class="mb-0 body">Export to CSV</p>\r
            </button>\r
        </div>\r
      </div>\r
  \r
      <div class="tableWrapper my-3">\r
        <table mat-table [dataSource]="dataSource" matSort (matSortChange)="sortFunction($event)">\r
          <ng-container matColumnDef="Sr no">\r
            <th mat-header-cell *matHeaderCellDef> Sr no </th>\r
            <td mat-cell *matCellDef="let element; let i = index;"> {{getIndex(i)}} </td>\r
          </ng-container>\r
          <ng-container matColumnDef="Doctor Name">\r
            <th mat-header-cell *matHeaderCellDef mat-sort-header="full_name"> Doctor Name </th>\r
            <td mat-cell *matCellDef="let element"> {{element.fullName}} </td>\r
          </ng-container>\r
          <ng-container matColumnDef="Email">\r
            <th mat-header-cell *matHeaderCellDef mat-sort-header="email"> Email</th>\r
            <td mat-cell *matCellDef="let element"> {{element.email}} </td>\r
          </ng-container>\r
          <ng-container matColumnDef="Country">\r
            <th mat-header-cell *matHeaderCellDef>Country</th>\r
            <td mat-cell *matCellDef="let element">{{element.country}}</td>\r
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
      <mat-paginator [pageSizeOptions]="[10, 20, 30]" [pageSize]="pagination.per_page" [length]="totalCount"\r
        showFirstLastButtons="true" (page)="handlePagination($event)" aria-label="Select page of periodic elements">\r
      </mat-paginator>\r
    </div>\r
  </div>`, styles: ["/* src/app/home/sales/user-list/user-list.component.scss */\n.doctorListWrapper {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n.doctorListWrapper .action .filterToolbar {\n  margin-right: 12px;\n}\n.doctorListWrapper .action .exportToCSV,\n.doctorListWrapper .action .add-doctor {\n  border: 1px solid #827198;\n  border-radius: 64px;\n  margin-right: 12px;\n  padding: 8px 12px;\n}\n.doctorListWrapper .action .exportToCSV mat-icon,\n.doctorListWrapper .action .add-doctor mat-icon {\n  margin-right: 8px;\n}\n.doctorListWrapper .action .exportToCSV:hover,\n.doctorListWrapper .action .add-doctor:hover {\n  background: #4B26D2;\n  border: 1px solid #4B26D2;\n  color: #fff;\n}\n"] }]
  }], null, { paginator: [{
    type: ViewChild,
    args: [MatPaginator]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserListComponent, { className: "UserListComponent", filePath: "src/app/home/sales/user-list/user-list.component.ts", lineNumber: 19 });
})();
export {
  UserListComponent
};
