import {
  TemplateService
} from "./chunk-JBUV3PI7.js";
import {
  ConversationService
} from "./chunk-RTGDCVZP.js";
import {
  Role
} from "./chunk-GS46VU7W.js";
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
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatMenu,
  MatMenuItem,
  MatMenuTrigger,
  MatPaginator,
  MatRow,
  MatRowDef,
  MatSlideToggle,
  MatSort,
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
  AuthService
} from "./chunk-HMEL6CAM.js";
import {
  CommonModule,
  DatePipe,
  NgIf,
  NgStyle,
  Router
} from "./chunk-6I2U4332.js";
import {
  Component,
  Subject,
  ViewChild,
  ViewChildren,
  debounceTime,
  distinctUntilChanged,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵreference,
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
import "./chunk-CIDBZ36H.js";

// src/app/template-management/template-list/template-list.component.ts
var _c0 = ["createTemplate"];
var _c1 = ["changeToCommunity"];
var _c2 = ["otpInput"];
var _c3 = () => [10, 20, 30];
var _c4 = (a0) => ({ "color": a0 });
function TemplateListComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "Button", 13)(1, "p", 15);
    \u0275\u0275element(2, "img", 20);
    \u0275\u0275text(3, " Browse Community");
    \u0275\u0275elementEnd()();
  }
}
function TemplateListComponent_table_21_th_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, "Sr.No");
    \u0275\u0275elementEnd();
  }
}
function TemplateListComponent_table_21_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 39)(1, "div", 40);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const i_r2 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (ctx_r2.page - 1) * ctx_r2.pageSize + i_r2 + 1, " ");
  }
}
function TemplateListComponent_table_21_th_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, "Template Name");
    \u0275\u0275elementEnd();
  }
}
function TemplateListComponent_table_21_td_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 39)(1, "div", 40);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", element_r4.name, " ");
  }
}
function TemplateListComponent_table_21_th_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, "Created at");
    \u0275\u0275elementEnd();
  }
}
function TemplateListComponent_table_21_td_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 39);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r5.createdAt !== "Invalid Date" ? \u0275\u0275pipeBind1(2, 1, element_r5.created_at) : "---", " ");
  }
}
function TemplateListComponent_table_21_th_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, "Created by");
    \u0275\u0275elementEnd();
  }
}
function TemplateListComponent_table_21_td_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r6.created_by, " ");
  }
}
function TemplateListComponent_table_21_th_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, "Permission");
    \u0275\u0275elementEnd();
  }
}
function TemplateListComponent_table_21_td_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r7.template_type || "--", " ");
  }
}
function TemplateListComponent_table_21_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, "Specialty");
    \u0275\u0275elementEnd();
  }
}
function TemplateListComponent_table_21_td_18_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r8 = ctx.$implicit;
    \u0275\u0275property("matTooltip", data_r8.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(data_r8.name + ", ");
  }
}
function TemplateListComponent_table_21_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 41);
    \u0275\u0275repeaterCreate(1, TemplateListComponent_table_21_td_18_For_2_Template, 2, 2, "span", 42, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(element_r9.template_access_records == null ? null : element_r9.template_access_records[0] == null ? null : element_r9.template_access_records[0].specialities);
  }
}
function TemplateListComponent_table_21_th_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, "Organization");
    \u0275\u0275elementEnd();
  }
}
function TemplateListComponent_table_21_td_21_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r10 = ctx.$implicit;
    \u0275\u0275property("matTooltip", data_r10.name + ", ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(data_r10.name + ", ");
  }
}
function TemplateListComponent_table_21_td_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 41);
    \u0275\u0275repeaterCreate(1, TemplateListComponent_table_21_td_21_For_2_Template, 2, 2, "span", 42, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(element_r11.template_access_records == null ? null : element_r11.template_access_records[0] == null ? null : element_r11.template_access_records[0].organisations);
  }
}
function TemplateListComponent_table_21_th_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, "Status");
    \u0275\u0275elementEnd();
  }
}
function TemplateListComponent_table_21_td_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r12 = ctx.$implicit;
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(2, _c4, element_r12.status === "draft" ? "#554864" : element_r12.is_active ? "green" : "red"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r12.status === "draft" ? "Draft" : element_r12.is_active ? "Active" : "In-active", " ");
  }
}
function TemplateListComponent_table_21_th_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, "Visibility");
    \u0275\u0275elementEnd();
  }
}
function TemplateListComponent_table_21_td_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 39)(1, "section", 44)(2, "mat-slide-toggle", 45);
    \u0275\u0275listener("change", function TemplateListComponent_table_21_td_27_Template_mat_slide_toggle_change_2_listener() {
      const element_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleStatus(element_r14));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const element_r14 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", element_r14.is_active)("disabled", element_r14.status === "draft");
  }
}
function TemplateListComponent_table_21_th_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, "Action");
    \u0275\u0275elementEnd();
  }
}
function TemplateListComponent_table_21_td_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 39)(1, "button", 46);
    \u0275\u0275element(2, "img", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-menu", 48, 1)(5, "button", 49);
    \u0275\u0275listener("click", function TemplateListComponent_table_21_td_30_Template_button_click_5_listener() {
      const element_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.editTemplate(element_r16.id));
    });
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 50);
    \u0275\u0275listener("click", function TemplateListComponent_table_21_td_30_Template_button_click_8_listener() {
      const element_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.deleteTemplate(element_r16.id));
    });
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10, "Delete");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const showDetailMenu_r17 = \u0275\u0275reference(4);
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", showDetailMenu_r17);
  }
}
function TemplateListComponent_table_21_tr_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 51);
  }
}
function TemplateListComponent_table_21_tr_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 52);
  }
  if (rf & 2) {
    const row_r18 = ctx.$implicit;
    \u0275\u0275property("id", row_r18.id);
  }
}
function TemplateListComponent_table_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 21);
    \u0275\u0275elementContainerStart(1, 22);
    \u0275\u0275template(2, TemplateListComponent_table_21_th_2_Template, 2, 0, "th", 23)(3, TemplateListComponent_table_21_td_3_Template, 3, 1, "td", 24);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(4, 25);
    \u0275\u0275template(5, TemplateListComponent_table_21_th_5_Template, 2, 0, "th", 23)(6, TemplateListComponent_table_21_td_6_Template, 3, 1, "td", 24);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(7, 26);
    \u0275\u0275template(8, TemplateListComponent_table_21_th_8_Template, 2, 0, "th", 23)(9, TemplateListComponent_table_21_td_9_Template, 3, 3, "td", 24);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(10, 27);
    \u0275\u0275template(11, TemplateListComponent_table_21_th_11_Template, 2, 0, "th", 23)(12, TemplateListComponent_table_21_td_12_Template, 2, 1, "td", 24);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(13, 28);
    \u0275\u0275template(14, TemplateListComponent_table_21_th_14_Template, 2, 0, "th", 23)(15, TemplateListComponent_table_21_td_15_Template, 2, 1, "td", 24);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(16, 29);
    \u0275\u0275template(17, TemplateListComponent_table_21_th_17_Template, 2, 0, "th", 23)(18, TemplateListComponent_table_21_td_18_Template, 3, 0, "td", 30);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(19, 31);
    \u0275\u0275template(20, TemplateListComponent_table_21_th_20_Template, 2, 0, "th", 23)(21, TemplateListComponent_table_21_td_21_Template, 3, 0, "td", 30);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(22, 32);
    \u0275\u0275template(23, TemplateListComponent_table_21_th_23_Template, 2, 0, "th", 23)(24, TemplateListComponent_table_21_td_24_Template, 2, 4, "td", 33);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(25, 34);
    \u0275\u0275template(26, TemplateListComponent_table_21_th_26_Template, 2, 0, "th", 23)(27, TemplateListComponent_table_21_td_27_Template, 3, 2, "td", 24);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(28, 35);
    \u0275\u0275template(29, TemplateListComponent_table_21_th_29_Template, 2, 0, "th", 23)(30, TemplateListComponent_table_21_td_30_Template, 11, 1, "td", 24);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(31, TemplateListComponent_table_21_tr_31_Template, 1, 0, "tr", 36)(32, TemplateListComponent_table_21_tr_32_Template, 1, 1, "tr", 37);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("dataSource", ctx_r2.dataSource);
    \u0275\u0275advance(31);
    \u0275\u0275property("matHeaderRowDef", ctx_r2.tableColumn)("matHeaderRowDefSticky", true);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r2.tableColumn);
  }
}
function TemplateListComponent_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53)(1, "p", 54);
    \u0275\u0275text(2, "No data found");
    \u0275\u0275elementEnd()();
  }
}
var _TemplateListComponent = class _TemplateListComponent {
  constructor(conversationService, router, toasterService) {
    this.conversationService = conversationService;
    this.router = router;
    this.toasterService = toasterService;
    this.tableColumn = [
      "sr.no",
      "Template Name",
      "Created By",
      "Created At",
      "Permission",
      "Template Specialty",
      "Organization",
      "Status",
      "Visibility",
      "Action"
    ];
    this.checked = false;
    this.disabled = false;
    this.modalService = inject(MatDialog);
    this.destroy$ = new Subject();
    this.otpBox = new Array(6).fill("");
    this.CommonService = inject(CommonService);
    this.authService = inject(AuthService);
    this.templateService = inject(TemplateService);
    this.commonService = inject(CommonService);
    this.loginRole = Role;
    this.otpControlArray = [];
    this.selectedDoctors = [];
    this.templatePermission = ["Public", "Individual", "Organisation", "Speciality"];
    this.pageSize = 10;
  }
  ngOnInit() {
    this.fetchtemplateList();
    this.searchForm = new FormGroup({
      search: new FormControl("")
    });
    this.searchForm.get("search")?.valueChanges.pipe(debounceTime(500), distinctUntilChanged()).subscribe((searchKey) => {
      this.templateService.fetchTemplateSearched(searchKey || "").pipe(takeUntil(this.destroy$)).subscribe({
        next: (response) => {
          if (response && response?.status === 200) {
            this.dataSource = response?.data;
            this.totalItem = response?.meta?.total;
            this.page = response?.meta?.current_page;
            this.templateListBackup = this.dataSource;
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
    });
    if (this.authService.loginRole === this.loginRole.ROLE_O) {
      this.templatePermission = ["Individual", "Speciality"];
    }
  }
  onPageChange(event) {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.fetchtemplateList();
  }
  // Sample methods for table actions
  addToCommunity(element, i) {
    this.modalService.open(this.changeToCommunity, {
      panelClass: "changeToCommunity",
      width: "450px",
      disableClose: true
    });
  }
  addTemplate() {
    sessionStorage.removeItem("templateData");
    this.router.navigate(["/home/organisation/templatelist/template-form"]);
  }
  onPermissionChange(event) {
    this.createTemplateForm.reset();
    this.selectedDoctors = [];
    this.selectedPermission = event.value;
    this.createTemplateForm.patchValue({
      Individual_doctors: null,
      organization: null,
      speciality: null,
      organizationDoctors: [],
      specialityDoctors: []
    });
  }
  closeDialog() {
    this.createTemplateForm.reset();
    this.onPermissionChange({ value: "Public" });
    this.modalService.closeAll();
  }
  onOrganizationsChange(selectedOrganizationIds) {
    const organizationDoctorsControl = this.createTemplateForm.get("organizationDoctors");
    if (!organizationDoctorsControl) {
      console.error("Form control organizationDoctors is not defined.");
      return;
    }
    if (selectedOrganizationIds?.length > 0) {
      organizationDoctorsControl.enable();
      const selectedDoctors = this.organizationList.filter((org) => selectedOrganizationIds.includes(org.id)).flatMap((org) => org.doctors);
      const uniqueDoctors = Array.from(new Map(selectedDoctors.map((doc) => [doc.id, doc])).values());
      this.selectedDoctors = uniqueDoctors;
    } else {
      organizationDoctorsControl.disable();
      this.selectedDoctors = [];
    }
  }
  onSpeciallityChange(selectedSpecialiizationIds) {
    const specializationControl = this.createTemplateForm.get("specialityDoctors");
    if (!specializationControl) {
      console.error("Form control specialityDoctors is not defined.");
      return;
    }
    if (selectedSpecialiizationIds?.length > 0) {
      specializationControl.enable();
      const selectedDoctors = this.specialityList.filter((speciality) => selectedSpecialiizationIds.includes(speciality.id)).flatMap((speciality) => speciality.doctors);
      const uniqueDoctors = Array.from(new Map(selectedDoctors.map((doc) => [doc.id, doc])).values());
      this.selectedDoctors = uniqueDoctors;
    } else {
      specializationControl.disable();
      this.selectedDoctors = [];
    }
  }
  fetchtemplateList() {
    this.templateService.fetchTemplateList(this.page, this.pageSize).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        if (response && response?.status === 200) {
          this.dataSource = response?.data;
          this.totalItem = response?.meta?.total;
          this.page = response?.meta?.current_page;
          this.templateListBackup = this.dataSource;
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
  getSearchedData() {
    this.templateService.fetchTemplateList().pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        if (response && response?.status === 200) {
          this.dataSource = response?.data;
          this.totalItem = response?.meta?.total;
          this.page = response?.meta?.current_page;
          this.templateListBackup = this.dataSource;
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
  toggleStatus(element) {
    let payload = { template_id: element.id, is_active: !element.is_active };
    this.templateService.setTemplateStatus(payload).subscribe({
      next: (response) => {
        if (response && response.status === 200) {
          element.is_active = !element.is_active;
          element.status = element.is_active ? "Active" : "In-active";
          this.toasterService.showToaster({
            title: "Success",
            message: response?.message
          }, "success-light");
        }
      },
      error: (error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error.error.message || error.error
        }, "error-light");
      }
    });
  }
  deleteTemplate(element) {
    this.templateService.deleteTemplate(element).subscribe({
      next: (response) => {
        if (response && response.status === 200) {
          this.toasterService.showToaster({
            title: "Success",
            message: response?.message
          }, "success-light");
          this.fetchtemplateList();
        }
      },
      error: (error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error.error.message || error.error
        }, "error-light");
      }
    });
  }
  editTemplate(templateId) {
    this.router.navigate(["/home/organisation/templatelist/template-form/" + templateId]);
  }
};
_TemplateListComponent.\u0275fac = function TemplateListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TemplateListComponent)(\u0275\u0275directiveInject(ConversationService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ToasterService));
};
_TemplateListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TemplateListComponent, selectors: [["app-template-list"]], viewQuery: function TemplateListComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 7);
    \u0275\u0275viewQuery(_c1, 7);
    \u0275\u0275viewQuery(_c2, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.createTemplate = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.changeToCommunity = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.otpInputs = _t);
  }
}, decls: 26, vars: 10, consts: [["noDataTemplate", ""], ["showDetailMenu", "matMenu"], [1, "container-fluid", "template_listing"], [1, "toolBar", "d-flex", "align-items-center"], [1, "patientDetails"], [1, "headline-medium", "mb-0"], [1, "subtitle", "mb-0"], [1, "actionItems", "d-flex", "align-items-center", "gap-3", "p-2"], [1, "searchBarWrapper", "d-flex", "align-items-center"], [1, "w-100", 3, "formGroup"], ["type", "search", "id", "patientSearch", "placeholder", "Search for templates by name", "formControlName", "search", 1, "searchBar", "body"], ["id", "searchButton", 1, "btn"], ["src", "assets/icons/search.svg", "alt", "search"], [1, "btn", "communityBtn"], [1, "btn", "addPatientBtn", 3, "click"], [1, "subtitle-medium", "mb-0", "d-flex", "align-items-center"], ["src", "assets/icons/add.svg", "alt", "createTemplate", 1, "me-3"], [1, "tableLayout", "custom-scroll"], ["mat-table", "", "matSort", "", "class", "patientLisiting", 3, "dataSource", 4, "ngIf", "ngIfElse"], ["showFirstLastButtons", "true", "showFirstLastButtons", "true", 3, "page", "pageSize", "pageSizeOptions", "length"], ["src", "assets/icons/global.svg", "alt", "community", 1, "me-3"], ["mat-table", "", "matSort", "", 1, "patientLisiting", 3, "dataSource"], ["matColumnDef", "sr.no"], ["mat-header-cell", "", "class", "body-bold", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "body-medium", 4, "matCellDef"], ["matColumnDef", "Template Name"], ["matColumnDef", "Created At"], ["matColumnDef", "Created By"], ["matColumnDef", "Permission"], ["matColumnDef", "Template Specialty"], ["mat-cell", "", "class", "body-medium ellipsis", 4, "matCellDef"], ["matColumnDef", "Organization"], ["matColumnDef", "Status"], ["mat-cell", "", "class", "body-medium", 3, "ngStyle", 4, "matCellDef"], ["matColumnDef", "Visibility"], ["matColumnDef", "Action"], ["mat-header-row", "", 4, "matHeaderRowDef", "matHeaderRowDefSticky"], ["mat-row", "", 3, "id", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", "", 1, "body-bold"], ["mat-cell", "", 1, "body-medium"], [1, "patientName", "d-flex", "align-items-center"], ["mat-cell", "", 1, "body-medium", "ellipsis"], [3, "matTooltip"], ["mat-cell", "", 1, "body-medium", 3, "ngStyle"], [1, "example-section"], ["color", "primary", 1, "example-margin", "custom-slide-toggle", 3, "change", "checked", "disabled"], [1, "btn", 3, "matMenuTriggerFor"], ["src", "assets/icons/Union.svg", "alt", "more"], ["yPosition", "below", "xPosition", "after", 1, "showMoreMenu"], ["mat-menu-item", "", "id", "editPatientDetails", 1, "editPatientDetails", 3, "click"], ["mat-menu-item", "", "id", "removePatient", 1, "removePatient", 3, "click"], ["mat-header-row", ""], ["mat-row", "", 3, "id"], [1, "no-data"], [1, "text-center", "body-bold"]], template: function TemplateListComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "div", 4)(3, "p", 5);
    \u0275\u0275text(4, "My Templates");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 6);
    \u0275\u0275text(6, "Total Template(s) - ");
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 7)(10, "div", 8)(11, "form", 9);
    \u0275\u0275element(12, "input", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 11);
    \u0275\u0275element(14, "img", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(15, TemplateListComponent_Conditional_15_Template, 4, 0, "Button", 13);
    \u0275\u0275elementStart(16, "button", 14);
    \u0275\u0275listener("click", function TemplateListComponent_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.addTemplate());
    });
    \u0275\u0275elementStart(17, "p", 15);
    \u0275\u0275element(18, "img", 16);
    \u0275\u0275text(19, " Create Template");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(20, "div", 17);
    \u0275\u0275template(21, TemplateListComponent_table_21_Template, 33, 4, "table", 18)(22, TemplateListComponent_ng_template_22_Template, 3, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div")(25, "mat-paginator", 19);
    \u0275\u0275listener("page", function TemplateListComponent_Template_mat_paginator_page_25_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onPageChange($event));
    })("page", function TemplateListComponent_Template_mat_paginator_page_25_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onPageChange($event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const noDataTemplate_r19 = \u0275\u0275reference(23);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx.totalItem);
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx.searchForm);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx.authService.loginRole === ctx.loginRole.ROLE_D ? 15 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", (ctx.dataSource == null ? null : ctx.dataSource.length) > 0)("ngIfElse", noDataTemplate_r19);
    \u0275\u0275advance(4);
    \u0275\u0275property("pageSize", ctx.pageSize)("pageSizeOptions", \u0275\u0275pureFunction0(9, _c3))("length", ctx.totalItem)("length", ctx.totalItem);
  }
}, dependencies: [SharedModule, NgIf, NgStyle, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatPaginator, MatSlideToggle, MatTooltip, MatSort, MatMenu, MatMenuItem, MatMenuTrigger, DatePipe, CommonModule], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.template_listing[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid #EAE7EE;\n  height: 100%;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n.tableLayout[_ngcontent-%COMP%] {\n  height: 100%;\n  overflow: auto;\n}\n.tableLayout[_ngcontent-%COMP%]   .patientLisiting[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background-color: red;\n  color: #fff;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  margin-right: 8px;\n}\n.toolBar[_ngcontent-%COMP%] {\n  margin-bottom: 10px;\n}\n@media screen and (max-width: 568px) {\n  .toolBar[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n}\n.toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n@media screen and (max-width: 568px) {\n  .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n}\n.toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .searchBarWrapper[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  background-color: #FCFCFD;\n  border: 1px solid #DBD6E1;\n  border-radius: 8px;\n  width: 650px;\n}\n@media screen and (max-width: 568px) {\n  .toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .searchBarWrapper[_ngcontent-%COMP%] {\n    width: 100%;\n    margin: 12px 0;\n  }\n}\n.toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .searchBarWrapper[_ngcontent-%COMP%]   .searchBar[_ngcontent-%COMP%] {\n  border: none;\n  width: 100%;\n}\n.toolBar[_ngcontent-%COMP%]   .actionItems[_ngcontent-%COMP%]   .searchBarWrapper[_ngcontent-%COMP%]   .searchBar[_ngcontent-%COMP%]:focus {\n  border: none;\n  outline: none;\n}\n.toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%] {\n  border-right: 1px solid #DBD6E1;\n  margin-inline: 12px;\n}\n.toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background-color: #fff;\n  padding: 10px;\n  margin-right: 12px;\n  border-radius: 8px;\n  border: none;\n  transition: all 0.3s ease-in;\n}\n@media screen and (max-width: 568px) {\n  .toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    margin-left: auto !important;\n  }\n}\n.toolBar[_ngcontent-%COMP%]   .layoutWrapper[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background-color: #ECE4FC;\n  border: none;\n}\n.addPatientBtn[_ngcontent-%COMP%] {\n  padding: 11px;\n  background-color: #4121B3;\n  color: #fff;\n  border-radius: 8px;\n}\n.communityBtn[_ngcontent-%COMP%] {\n  background-color: #FAF9FB;\n  border-radius: 8px;\n  padding: 11px;\n}\n.otp-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 10px;\n}\n.otp_input_fields[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 2.2rem;\n}\n.otpText[_ngcontent-%COMP%] {\n  color: #827198;\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.form-label[_ngcontent-%COMP%] {\n  margin-bottom: 4px;\n  display: block;\n}\n.form-field[_ngcontent-%COMP%] {\n  font-family: "Poppins", sans-serif;\n}\n.custom-slide-toggle[_ngcontent-%COMP%] {\n  transform: scale(1.5);\n}\n.ellipsis[_ngcontent-%COMP%] {\n  max-width: 150px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}'] });
var TemplateListComponent = _TemplateListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TemplateListComponent, [{
    type: Component,
    args: [{ selector: "app-template-list", imports: [SharedModule, CommonModule, DatePipe], template: `<div class="container-fluid template_listing">\r
    <div class="toolBar d-flex align-items-center">\r
        <div class="patientDetails">\r
            <p class="headline-medium mb-0">My Templates</p>\r
            <p class="subtitle mb-0">Total Template(s) - <span>{{totalItem}}</span></p>\r
        </div>\r
        <div class="actionItems d-flex align-items-center gap-3 p-2">\r
            <div class="searchBarWrapper d-flex align-items-center">\r
                <form [formGroup]="searchForm" class="w-100">\r
\r
                    <input type="search" class="searchBar body" id="patientSearch"\r
                        placeholder="Search for templates by name" formControlName="search" />\r
                </form>\r
                <button class="btn" id="searchButton">\r
                    <img src="assets/icons/search.svg" alt="search">\r
                </button>\r
            </div>\r
            @if(authService.loginRole === loginRole.ROLE_D){\r
            <Button class="btn communityBtn">\r
                <p class="subtitle-medium mb-0 d-flex align-items-center"> <img src="assets/icons/global.svg"\r
                        alt="community" class="me-3">\r
                    Browse Community</p>\r
            </Button>\r
            }\r
            <button class="btn addPatientBtn" (click)="addTemplate()">\r
                <p class="subtitle-medium mb-0 d-flex align-items-center"> <img src="assets/icons/add.svg"\r
                        alt="createTemplate" class="me-3">\r
                    Create Template</p>\r
            </button>\r
        </div>\r
    </div>\r
    <div class="tableLayout custom-scroll">\r
        <table mat-table [dataSource]="dataSource" matSort class="patientLisiting"\r
            *ngIf="dataSource?.length > 0; else noDataTemplate">\r
            <ng-container matColumnDef="sr.no">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Sr.No</th>\r
                <td mat-cell *matCellDef="let element; let i = index;" class="body-medium">\r
                    <div class="patientName d-flex align-items-center">\r
                        {{ (page - 1) * pageSize + i + 1 }}\r
                    </div>\r
                </td>\r
            </ng-container>\r
            <ng-container matColumnDef="Template Name">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Template Name</th>\r
                <td mat-cell *matCellDef="let element; let i = index;" class="body-medium">\r
                    <div class="patientName d-flex align-items-center">\r
                        {{ element.name }}\r
                    </div>\r
                </td>\r
            </ng-container>\r
            <ng-container matColumnDef="Created At">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Created at</th>\r
                <td mat-cell *matCellDef="let element" class="body-medium">\r
                    {{ element.createdAt !== 'Invalid Date' ? (element.created_at | date) : '---' }}\r
                </td>\r
            </ng-container>\r
            <ng-container matColumnDef="Created By">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Created by</th>\r
                <td mat-cell *matCellDef="let element" class="body-medium">\r
                    {{ element.created_by}}\r
            </ng-container>\r
            <ng-container matColumnDef="Permission">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Permission</th>\r
                <td mat-cell *matCellDef="let element" class="body-medium">\r
                    {{ element.template_type|| '--'}}\r
                </td>\r
            </ng-container>\r
            <ng-container matColumnDef="Template Specialty">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Specialty</th>\r
                <td mat-cell *matCellDef="let element" class="body-medium ellipsis">\r
                    @for (data of element.template_access_records?.[0]?.specialities; track $index) {\r
                        <span [matTooltip]="data.name">{{data.name +', '}}</span>\r
                    }\r
                </td>\r
            </ng-container>\r
\r
            <ng-container matColumnDef="Organization">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Organization</th>\r
                <td mat-cell *matCellDef="let element" class="body-medium ellipsis">\r
                    @for (data of element.template_access_records?.[0]?.organisations; track $index) {\r
                        <span [matTooltip]="data.name + ', '">{{data.name +', '}}</span>\r
                    }\r
                </td>\r
            </ng-container>\r
\r
            <ng-container matColumnDef="Status">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Status</th>\r
                <td mat-cell *matCellDef="let element" class="body-medium"\r
                    [ngStyle]="{'color': element.status === 'draft' ? '#554864' : (element.is_active ? 'green' : 'red')}">\r
                    {{ element.status === 'draft' ? 'Draft' : (element.is_active ? 'Active' : 'In-active') }}\r
                </td>\r
            </ng-container>\r
            <ng-container matColumnDef="Visibility">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Visibility</th>\r
                <td mat-cell *matCellDef="let element" class="body-medium">\r
                    <section class="example-section">\r
                        <mat-slide-toggle color="primary" class="example-margin custom-slide-toggle"\r
                            [checked]="element.is_active" [disabled]="element.status === 'draft'"\r
                            (change)="toggleStatus(element)">\r
                        </mat-slide-toggle>\r
                    </section>\r
                </td>\r
            </ng-container>\r
\r
            <ng-container matColumnDef="Action">\r
                <th mat-header-cell *matHeaderCellDef class="body-bold">Action</th>\r
                <td mat-cell *matCellDef="let element; let i = index;" class="body-medium">\r
                    <button class="btn" [matMenuTriggerFor]="showDetailMenu">\r
                        <img src="assets/icons/Union.svg" alt="more" />\r
                    </button>\r
                    <mat-menu #showDetailMenu="matMenu" yPosition="below" xPosition="after" class="showMoreMenu">\r
                        <button mat-menu-item id="editPatientDetails" class="editPatientDetails"\r
                            (click)="editTemplate(element.id)">\r
                            <span>Edit</span>\r
                        </button>\r
                        <button mat-menu-item id="removePatient" class="removePatient"\r
                            (click)="deleteTemplate(element.id)">\r
                            <span>Delete</span>\r
                        </button>\r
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
    <div>\r
        <mat-paginator [pageSize]="pageSize" [pageSizeOptions]="[10, 20, 30]" showFirstLastButtons="true"\r
            [length]="totalItem" (page)="onPageChange($event)" showFirstLastButtons="true" [length]="totalItem"\r
            (page)="onPageChange($event)"></mat-paginator>\r
    </div>\r
</div>`, styles: ['/* src/app/template-management/template-list/template-list.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.template_listing {\n  background-color: #F2F0F4;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid #EAE7EE;\n  height: 100%;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n.tableLayout {\n  height: 100%;\n  overflow: auto;\n}\n.tableLayout .patientLisiting .patientProfile {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background-color: red;\n  color: #fff;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  margin-right: 8px;\n}\n.toolBar {\n  margin-bottom: 10px;\n}\n@media screen and (max-width: 568px) {\n  .toolBar {\n    flex-wrap: wrap;\n  }\n}\n.toolBar .actionItems {\n  margin-left: auto;\n}\n@media screen and (max-width: 568px) {\n  .toolBar .actionItems {\n    flex-wrap: wrap;\n  }\n}\n.toolBar .actionItems .searchBarWrapper {\n  padding: 10px 12px;\n  background-color: #FCFCFD;\n  border: 1px solid #DBD6E1;\n  border-radius: 8px;\n  width: 650px;\n}\n@media screen and (max-width: 568px) {\n  .toolBar .actionItems .searchBarWrapper {\n    width: 100%;\n    margin: 12px 0;\n  }\n}\n.toolBar .actionItems .searchBarWrapper .searchBar {\n  border: none;\n  width: 100%;\n}\n.toolBar .actionItems .searchBarWrapper .searchBar:focus {\n  border: none;\n  outline: none;\n}\n.toolBar .layoutWrapper {\n  border-right: 1px solid #DBD6E1;\n  margin-inline: 12px;\n}\n.toolBar .layoutWrapper button {\n  background-color: #fff;\n  padding: 10px;\n  margin-right: 12px;\n  border-radius: 8px;\n  border: none;\n  transition: all 0.3s ease-in;\n}\n@media screen and (max-width: 568px) {\n  .toolBar .layoutWrapper button {\n    margin-left: auto !important;\n  }\n}\n.toolBar .layoutWrapper button.active {\n  background-color: #ECE4FC;\n  border: none;\n}\n.addPatientBtn {\n  padding: 11px;\n  background-color: #4121B3;\n  color: #fff;\n  border-radius: 8px;\n}\n.communityBtn {\n  background-color: #FAF9FB;\n  border-radius: 8px;\n  padding: 11px;\n}\n.otp-container {\n  display: flex;\n  justify-content: center;\n  gap: 10px;\n}\n.otp_input_fields {\n  text-align: center;\n  font-size: 2.2rem;\n}\n.otpText {\n  color: #827198;\n}\n.form-group {\n  margin-bottom: 12px;\n}\n.form-label {\n  margin-bottom: 4px;\n  display: block;\n}\n.form-field {\n  font-family: "Poppins", sans-serif;\n}\n.custom-slide-toggle {\n  transform: scale(1.5);\n}\n.ellipsis {\n  max-width: 150px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n'] }]
  }], () => [{ type: ConversationService }, { type: Router }, { type: ToasterService }], { createTemplate: [{
    type: ViewChild,
    args: ["createTemplate", { static: true }]
  }], changeToCommunity: [{
    type: ViewChild,
    args: ["changeToCommunity", { static: true }]
  }], otpInputs: [{
    type: ViewChildren,
    args: ["otpInput"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TemplateListComponent, { className: "TemplateListComponent", filePath: "src/app/template-management/template-list/template-list.component.ts", lineNumber: 27 });
})();
export {
  TemplateListComponent
};
