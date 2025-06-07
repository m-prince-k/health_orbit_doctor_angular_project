import {
  CreateOrganisationComponent
} from "./chunk-NM3C7BEZ.js";
import {
  DoctorService
} from "./chunk-3MBIAXQN.js";
import "./chunk-KAOTVO76.js";
import "./chunk-GS46VU7W.js";
import {
  DateService
} from "./chunk-AZXVNF2Q.js";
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
  MatDialogRef,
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
  ToasterService,
  ɵNgNoValidate
} from "./chunk-6KKJVXVL.js";
import "./chunk-V7IHUSW6.js";
import {
  RouterLink
} from "./chunk-6I2U4332.js";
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
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-BHQEO4K2.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-CIDBZ36H.js";

// src/app/home/admin/organisation-list/organisation-list.component.ts
var _c0 = () => [10, 20, 30];
function OrganisationListComponent_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 29);
    \u0275\u0275text(1, " Sr no ");
    \u0275\u0275elementEnd();
  }
}
function OrganisationListComponent_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 30);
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
function OrganisationListComponent_th_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 31);
    \u0275\u0275text(1, " Organization Name ");
    \u0275\u0275elementEnd();
  }
}
function OrganisationListComponent_td_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r3.fullName, " ");
  }
}
function OrganisationListComponent_th_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 32);
    \u0275\u0275text(1, " Email");
    \u0275\u0275elementEnd();
  }
}
function OrganisationListComponent_td_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r4.email, " ");
  }
}
function OrganisationListComponent_th_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 33);
    \u0275\u0275text(1, "Country");
    \u0275\u0275elementEnd();
  }
}
function OrganisationListComponent_td_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r5.country, " ");
  }
}
function OrganisationListComponent_th_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 34);
    \u0275\u0275text(1, "Created Date");
    \u0275\u0275elementEnd();
  }
}
function OrganisationListComponent_td_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r6.createdDate, " ");
  }
}
function OrganisationListComponent_th_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 29);
    \u0275\u0275text(1, "Edit");
    \u0275\u0275elementEnd();
  }
}
function OrganisationListComponent_td_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 30)(1, "button", 35);
    \u0275\u0275listener("click", function OrganisationListComponent_td_33_Template_button_click_1_listener() {
      const element_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showEditOrganisationModal(element_r8.id));
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "edit");
    \u0275\u0275elementEnd()()();
  }
}
function OrganisationListComponent_th_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 29);
    \u0275\u0275text(1, "View");
    \u0275\u0275elementEnd();
  }
}
function OrganisationListComponent_td_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 30)(1, "a", 36)(2, "mat-icon");
    \u0275\u0275text(3, "visibility");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const element_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", "/home/doctor/doctor-list/" + element_r9.id);
  }
}
function OrganisationListComponent_tr_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 37)(1, "td", 38);
    \u0275\u0275text(2, " No Data Available.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r1.displayedColumns.length);
  }
}
function OrganisationListComponent_tr_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 39);
  }
}
function OrganisationListComponent_tr_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 40);
  }
  if (rf & 2) {
    const row_r10 = ctx.$implicit;
    \u0275\u0275property("id", row_r10.id);
  }
}
var _OrganisationListComponent = class _OrganisationListComponent {
  constructor(cdr) {
    this.cdr = cdr;
    this.displayedColumns = ["Sr no", "Organization Name", "Email", "Country", "Created Date", "Edit", "View"];
    this.dataSource = [];
    this.pagination = {
      search_key: "",
      search_column: "",
      page: 1,
      per_page: 10,
      role_id: 1
    };
    this.totalCount = 0;
    this.modalService = inject(MatDialog);
    this.doctorService = inject(DoctorService);
    this.toasterService = inject(ToasterService);
    this.dateService = inject(DateService);
    this.dialogRef = inject(MatDialogRef, { optional: true });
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
    this.loadDoctorList(this.pagination);
  }
  loadDoctorList(payload) {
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
              createdDate: doctorList.created_at && this.dateService.formatToDDMMYYYY(doctorList.created_at),
              edit: "",
              view: "",
              state_id: doctorList.state_id
            };
          });
          this.pagination.page = list.meta.current_page;
          this.pagination.per_page = list.meta.per_page;
          this.totalCount = list.meta.total;
          this.dialogRef?.close(true);
        }
      }
    });
  }
  showEditOrganisationModal(orgId) {
    const dialogRef = this.modalService.open(CreateOrganisationComponent, {
      width: "700px",
      height: "90vh",
      data: {
        isEdit: true,
        organisationId: orgId
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadDoctorList(this.pagination);
      }
    });
  }
  createOrganisation() {
    const dialogRef = this.modalService.open(CreateOrganisationComponent, {
      width: "700px",
      height: "90vh",
      data: {
        isEdit: false
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadDoctorList(this.pagination);
      }
    });
  }
  handlePagination(event) {
    const paginationPayload = __spreadProps(__spreadValues({}, this.pagination), {
      page: event.pageIndex + 1,
      per_page: event.pageSize,
      search_key: this.searchForm.get("search").value
    });
    this.loadDoctorList(paginationPayload);
  }
  sortFunction(sortColumn) {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { order: sortColumn.direction, order_by: sortColumn.active });
    this.loadDoctorList(payload);
  }
  searchFunction(searchText) {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { search_key: searchText });
    this.loadDoctorList(payload);
  }
  getIndex(index) {
    return index + 1 + this.paginator.pageIndex * this.paginator.pageSize;
  }
  getSlideValue(event, element) {
    this.doctorService.organizationEnableDisable(element?.id, {}).subscribe({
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
_OrganisationListComponent.\u0275fac = function OrganisationListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _OrganisationListComponent)(\u0275\u0275directiveInject(ChangeDetectorRef));
};
_OrganisationListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OrganisationListComponent, selectors: [["app-organisation-list"]], viewQuery: function OrganisationListComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(MatPaginator, 5);
    \u0275\u0275viewQuery(MatSort, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.paginator = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.sort = _t.first);
  }
}, decls: 42, vars: 8, consts: [[1, "organisationListWrapper", "mt-4"], [1, "tableWrapper1"], [1, "header", "d-flex", "align-items-center", "justify-content-between", "mx-3"], [1, "title"], [1, "action", "d-flex", "align-items-center", "justify-content-between", "my-3"], [1, "filterToolbar"], [3, "formGroup"], ["type", "search", "placeholder", "Search", "formControlName", "search", 1, "input-grey-rounded"], [1, "submit-btn1", "btn", "d-flex", "align-items-center", "justify-content-center", 2, "width", "auto", 3, "click"], [1, "me-2"], [1, "tableWrapper", "m-3"], ["mat-table", "", "matSort", "", 3, "matSortChange", "dataSource"], ["matColumnDef", "Sr no"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "Organization Name"], ["mat-header-cell", "", "mat-sort-header", "full_name", 4, "matHeaderCellDef"], ["matColumnDef", "Email"], ["mat-header-cell", "", "mat-sort-header", "email", 4, "matHeaderCellDef"], ["matColumnDef", "Country"], ["mat-header-cell", "", "mat-sort-header", "country", 4, "matHeaderCellDef"], ["matColumnDef", "Created Date"], ["mat-header-cell", "", "mat-sort-header", "created_at", 4, "matHeaderCellDef"], ["matColumnDef", "Edit"], ["matColumnDef", "View"], ["class", "mat-row text-center", "style", "height: 60px;", 4, "matNoDataRow"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 3, "id", 4, "matRowDef", "matRowDefColumns"], ["showFirstLastButtons", "true", "showFirstLastButtons", "true", "aria-label", "Select page of periodic elements", 3, "page", "pageSizeOptions", "pageSize", "length"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-cell", "", "mat-sort-header", "full_name"], ["mat-header-cell", "", "mat-sort-header", "email"], ["mat-header-cell", "", "mat-sort-header", "country"], ["mat-header-cell", "", "mat-sort-header", "created_at"], ["matTooltip", "update organisation details", 1, "btn", 3, "click"], ["matTooltip", "view doctor list", 1, "btn", 3, "routerLink"], [1, "mat-row", "text-center", 2, "height", "60px"], [1, "mat-cell"], ["mat-header-row", ""], ["mat-row", "", 3, "id"]], template: function OrganisationListComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "h4");
    \u0275\u0275text(5, "Organisation's Listing");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 4)(7, "div", 5)(8, "form", 6);
    \u0275\u0275element(9, "input", 7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 8);
    \u0275\u0275listener("click", function OrganisationListComponent_Template_button_click_10_listener() {
      return ctx.createOrganisation();
    });
    \u0275\u0275elementStart(11, "mat-icon", 9);
    \u0275\u0275text(12, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(13, " Create Organisation");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 10)(15, "table", 11);
    \u0275\u0275listener("matSortChange", function OrganisationListComponent_Template_table_matSortChange_15_listener($event) {
      return ctx.sortFunction($event);
    });
    \u0275\u0275elementContainerStart(16, 12);
    \u0275\u0275template(17, OrganisationListComponent_th_17_Template, 2, 0, "th", 13)(18, OrganisationListComponent_td_18_Template, 2, 1, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(19, 15);
    \u0275\u0275template(20, OrganisationListComponent_th_20_Template, 2, 0, "th", 16)(21, OrganisationListComponent_td_21_Template, 2, 1, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(22, 17);
    \u0275\u0275template(23, OrganisationListComponent_th_23_Template, 2, 0, "th", 18)(24, OrganisationListComponent_td_24_Template, 2, 1, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(25, 19);
    \u0275\u0275template(26, OrganisationListComponent_th_26_Template, 2, 0, "th", 20)(27, OrganisationListComponent_td_27_Template, 2, 1, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(28, 21);
    \u0275\u0275template(29, OrganisationListComponent_th_29_Template, 2, 0, "th", 22)(30, OrganisationListComponent_td_30_Template, 2, 1, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(31, 23);
    \u0275\u0275template(32, OrganisationListComponent_th_32_Template, 2, 0, "th", 13)(33, OrganisationListComponent_td_33_Template, 4, 0, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(34, 24);
    \u0275\u0275template(35, OrganisationListComponent_th_35_Template, 2, 0, "th", 13)(36, OrganisationListComponent_td_36_Template, 4, 1, "td", 14);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(37);
    \u0275\u0275template(38, OrganisationListComponent_tr_38_Template, 3, 1, "tr", 25);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(39, OrganisationListComponent_tr_39_Template, 1, 0, "tr", 26)(40, OrganisationListComponent_tr_40_Template, 1, 1, "tr", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "mat-paginator", 28);
    \u0275\u0275listener("page", function OrganisationListComponent_Template_mat_paginator_page_41_listener($event) {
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
}, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatIcon, RouterLink, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatNoDataRow, MatPaginator, MatTooltip, MatSort, MatSortHeader], styles: ["\n\n.organisationListWrapper[_ngcontent-%COMP%] {\n  max-width: 1800px;\n  margin: 0 auto;\n}"] });
var OrganisationListComponent = _OrganisationListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OrganisationListComponent, [{
    type: Component,
    args: [{ selector: "app-organisation-list", imports: [SharedModule], template: `<div class="organisationListWrapper mt-4">\r
  <div class="tableWrapper1">\r
    <div class="header d-flex align-items-center justify-content-between mx-3">\r
      <div class="title">\r
        <h4>Organisation's Listing</h4>\r
      </div>\r
      <div class="action d-flex align-items-center justify-content-between my-3">\r
        <div class="filterToolbar">\r
          <form [formGroup]="searchForm">\r
            <input class="input-grey-rounded" type="search" placeholder="Search" formControlName="search">\r
          </form>\r
        </div>\r
        <button class="submit-btn1 btn d-flex align-items-center justify-content-center" style="width: auto;"\r
          (click)="createOrganisation()"><mat-icon class="me-2">add</mat-icon> Create Organisation</button>\r
      </div>\r
    </div>\r
    <div class="tableWrapper m-3">\r
      <table mat-table [dataSource]="dataSource" matSort (matSortChange)="sortFunction($event)">\r
        <ng-container matColumnDef="Sr no">\r
          <th mat-header-cell *matHeaderCellDef> Sr no </th>\r
          <td mat-cell *matCellDef="let element; let i = index;"> {{getIndex(i)}} </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Organization Name">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="full_name"> Organization Name </th>\r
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
        <ng-container matColumnDef="Created Date">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="created_at">Created Date</th>\r
          <td mat-cell *matCellDef="let element">\r
            {{element.createdDate}}\r
          </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Edit">\r
          <th mat-header-cell *matHeaderCellDef>Edit</th>\r
          <td mat-cell *matCellDef="let element">\r
            <button class="btn" (click)="showEditOrganisationModal(element.id)"\r
              matTooltip="update organisation details">\r
              <mat-icon>edit</mat-icon>\r
            </button>\r
          </td>\r
        </ng-container>\r
        <ng-container matColumnDef="View">\r
          <th mat-header-cell *matHeaderCellDef>View</th>\r
          <td mat-cell *matCellDef="let element">\r
            <a [routerLink]="'/home/doctor/doctor-list/'+ element.id" class="btn" matTooltip="view doctor list">\r
              <mat-icon>visibility</mat-icon>\r
            </a>\r
          </td>\r
        </ng-container>\r
        <!-- <ng-container matColumnDef="Status">\r
          <th mat-header-cell *matHeaderCellDef>Status</th>\r
          <td mat-cell *matCellDef="let element">\r
            <mat-slide-toggle class="example-margin" #togChecked (change)="getSlideValue($event, element)"\r
              [color]="'primary'" [matTooltip]="togChecked?.checked?'Disable':'Enable'" [checked]="element?.state_id===1?true:false">\r
            </mat-slide-toggle>\r
          </td>\r
        </ng-container> -->\r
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
</div>`, styles: ["/* src/app/home/admin/organisation-list/organisation-list.component.scss */\n.organisationListWrapper {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n"] }]
  }], () => [{ type: ChangeDetectorRef }], { paginator: [{
    type: ViewChild,
    args: [MatPaginator]
  }], sort: [{
    type: ViewChild,
    args: [MatSort]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OrganisationListComponent, { className: "OrganisationListComponent", filePath: "src/app/home/admin/organisation-list/organisation-list.component.ts", lineNumber: 21 });
})();
export {
  OrganisationListComponent
};
