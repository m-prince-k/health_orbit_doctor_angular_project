import {
  CreateDoctorComponent
} from "./chunk-SYJCUXWC.js";
import {
  DoctorService
} from "./chunk-3MBIAXQN.js";
import {
  DateService
} from "./chunk-AZXVNF2Q.js";
import {
  CommonService
} from "./chunk-7BCVM662.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  MatAutocomplete,
  MatAutocompleteTrigger,
  MatCell,
  MatCellDef,
  MatCheckbox,
  MatChipGrid,
  MatChipInput,
  MatChipRemove,
  MatChipRow,
  MatColumnDef,
  MatDialog,
  MatDialogClose,
  MatDialogRef,
  MatFormField,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatIcon,
  MatLabel,
  MatNoDataRow,
  MatOption,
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
  NgForm,
  SharedModule,
  ɵNgNoValidate
} from "./chunk-6KKJVXVL.js";
import {
  AuthService
} from "./chunk-HMEL6CAM.js";
import {
  ActivatedRoute,
  RouterLink
} from "./chunk-6I2U4332.js";
import {
  Component,
  Input,
  ViewChild,
  debounceTime,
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
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-BHQEO4K2.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-CIDBZ36H.js";

// src/app/shared/components/features-flag/features-flag.component.ts
var _forTrack0 = ($index, $item) => $item == null ? null : $item.id;
function FeaturesFlagComponent_Conditional_8_For_1_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-chip-row", 21);
    \u0275\u0275listener("removed", function FeaturesFlagComponent_Conditional_8_For_1_For_13_Template_mat_chip_row_removed_0_listener() {
      const doctor_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const feature_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.remove(doctor_r5, feature_r2));
    });
    \u0275\u0275elementStart(1, "span", 22);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 23)(4, "mat-icon");
    \u0275\u0275text(5, "cancel");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const doctor_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", doctor_r5 == null ? null : doctor_r5.email);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(doctor_r5 == null ? null : doctor_r5.full_name);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "remove " + (doctor_r5 == null ? null : doctor_r5.full_name));
  }
}
function FeaturesFlagComponent_Conditional_8_For_1_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 20)(1, "mat-checkbox", 24)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const alldr_r6 = ctx.$implicit;
    \u0275\u0275property("value", alldr_r6);
    \u0275\u0275advance();
    \u0275\u0275property("checked", false);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(alldr_r6 == null ? null : alldr_r6.email);
  }
}
function FeaturesFlagComponent_Conditional_8_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11)(2, "span", 12);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-icon", 13);
    \u0275\u0275text(5, "info_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-slide-toggle", 14);
    \u0275\u0275listener("change", function FeaturesFlagComponent_Conditional_8_For_1_Template_mat_slide_toggle_change_6_listener($event) {
      const feature_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.getSlideValue($event, feature_r2));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 15)(8, "form")(9, "mat-form-field", 16)(10, "mat-chip-grid", 17, 0);
    \u0275\u0275repeaterCreate(12, FeaturesFlagComponent_Conditional_8_For_1_For_13_Template, 6, 3, "mat-chip-row", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "input", 18);
    \u0275\u0275listener("input", function FeaturesFlagComponent_Conditional_8_For_1_Template_input_input_14_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.searchDoctors($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-autocomplete", 19, 1);
    \u0275\u0275listener("optionSelected", function FeaturesFlagComponent_Conditional_8_For_1_Template_mat_autocomplete_optionSelected_15_listener($event) {
      const feature_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selected($event, feature_r2));
    });
    \u0275\u0275repeaterCreate(17, FeaturesFlagComponent_Conditional_8_For_1_For_18_Template, 4, 3, "mat-option", 20, _forTrack0);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const feature_r2 = ctx.$implicit;
    const chipGrid_r7 = \u0275\u0275reference(11);
    const auto_r8 = \u0275\u0275reference(16);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", feature_r2.name, " ");
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", feature_r2.description);
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", feature_r2 == null ? null : feature_r2.checked)("name", feature_r2 == null ? null : feature_r2.name);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(feature_r2.selectedDoctor);
    \u0275\u0275advance(2);
    \u0275\u0275property("matChipInputFor", chipGrid_r7)("matAutocomplete", auto_r8);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.allDoctors);
  }
}
function FeaturesFlagComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, FeaturesFlagComponent_Conditional_8_For_1_Template, 19, 6, null, null, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.featuresListing);
  }
}
function FeaturesFlagComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1, "Features not found!");
    \u0275\u0275elementEnd();
  }
}
var _FeaturesFlagComponent = class _FeaturesFlagComponent {
  constructor() {
    this.dialogRef = inject(MatDialogRef, { optional: true });
    this.selectedDoctor = [];
    this.allDoctors = [];
    this.doctorService = inject(DoctorService);
    this.featuresListing = [];
  }
  ngOnInit() {
    this.loadDoctorsList({ search_key: "" });
  }
  remove(doctor, feature) {
    const index = this.featuresListing.indexOf(feature);
    if (index >= 0) {
      const selectedindex = this.featuresListing[index].selectedDoctor.indexOf(doctor);
      if (selectedindex >= 0) {
        this.featuresListing[index].selectedDoctor.splice(selectedindex, 1);
      }
    }
  }
  selected(event, feature) {
    const value = event.option.value;
    const index = this.featuresListing.indexOf(feature);
    if (index >= 0) {
      const selectedDoctor = this.featuresListing[index].selectedDoctor;
      if (!selectedDoctor.includes(value)) {
        selectedDoctor.push(value);
      }
    }
  }
  searchDoctors(event) {
    const searchValue = event.target.value.toLowerCase();
    this.loadDoctorsList({ search_key: searchValue });
  }
  closeModel(value) {
    this.dialogRef?.close(value);
  }
  loadDoctorsList(data) {
    const payload = { search_key: data?.search_key, page: 1, per_page: 10, role_id: 2 };
    this.doctorService.retrieveDoctorHistory(payload).pipe(debounceTime(300)).subscribe({
      next: (res) => {
        if (res) {
          const list = res?.data;
          if (list.length) {
            this.allDoctors = list;
          } else {
            this.allDoctors = [];
          }
        }
      }
    });
  }
  loadFeaturesList() {
    const payload = { search_key: "", page: 1, per_page: 10, role_id: 2 };
    this.doctorService.getFeatures(payload).subscribe({
      next: (res) => {
        if (res) {
          const list = res?.data;
          if (list.length) {
            this.featuresListing = list.map((el) => {
              return __spreadProps(__spreadValues({}, el), { selectedDoctor: [], checked: false });
            });
          } else {
            this.featuresListing = [];
          }
        }
      }
    });
  }
  saveFeatures() {
    const payload = this.featuresListing.map((el) => {
      return { feature_id: el?.id, checked: el?.checked, selectedDoctor: el?.selectedDoctor?.map((d) => d?.id) };
    });
    this.closeModel(true);
  }
  getSlideValue(event, value) {
    if (event) {
      const index = this.featuresListing.indexOf(value);
      this.featuresListing[index].checked = event.checked;
    }
  }
};
_FeaturesFlagComponent.\u0275fac = function FeaturesFlagComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FeaturesFlagComponent)();
};
_FeaturesFlagComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FeaturesFlagComponent, selectors: [["app-features-flag"]], decls: 15, vars: 2, consts: [["chipGrid", ""], ["auto", "matAutocomplete"], [1, "features-fluid"], [1, "closemodel", "btn", 3, "click", "mat-dialog-close"], [1, "features-list"], [1, "feature-form"], [1, "control-label"], [1, "text-center"], [1, "action", "my-3", "d-flex", "justify-content-end"], [1, "submit-btn1", "btn", 3, "click"], [1, "listing"], [1, "feature"], [1, "name"], ["matTooltipPosition", "above", 1, "ms-2", 3, "matTooltip"], ["color", "primary", 3, "change", "checked", "name"], [1, "flag-data"], ["appearance", "outline", 1, "example-chip-list"], ["aria-label", "Doctor selection"], ["placeholder", "Search doctor...", 3, "input", "matChipInputFor", "matAutocomplete"], [3, "optionSelected"], [3, "value"], [3, "removed"], ["matTooltipPosition", "above", 3, "matTooltip"], ["matChipRemove", ""], ["color", "primary", 3, "checked"]], template: function FeaturesFlagComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "button", 3);
    \u0275\u0275listener("click", function FeaturesFlagComponent_Template_button_click_1_listener() {
      return ctx.closeModel(false);
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 4)(5, "form", 5)(6, "mat-label", 6);
    \u0275\u0275text(7, "Features and Flags");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, FeaturesFlagComponent_Conditional_8_Template, 2, 0)(9, FeaturesFlagComponent_Conditional_9_Template, 2, 0, "p", 7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 8)(11, "button", 9);
    \u0275\u0275listener("click", function FeaturesFlagComponent_Template_button_click_11_listener() {
      return ctx.saveFeatures();
    });
    \u0275\u0275elementStart(12, "mat-icon");
    \u0275\u0275text(13, "save");
    \u0275\u0275elementEnd();
    \u0275\u0275text(14, "Save");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("mat-dialog-close", true);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx.featuresListing.length ? 8 : 9);
  }
}, dependencies: [SharedModule, \u0275NgNoValidate, NgControlStatusGroup, NgForm, MatFormField, MatLabel, MatIcon, MatDialogClose, MatSlideToggle, MatOption, MatTooltip, MatChipGrid, MatChipInput, MatChipRemove, MatChipRow, MatAutocomplete, MatAutocompleteTrigger, MatCheckbox], styles: ["\n\n.features-fluid[_ngcontent-%COMP%] {\n  padding: 16px;\n  position: relative;\n}\n.features-fluid[_ngcontent-%COMP%]   .closemodel[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0px;\n  right: 0px;\n}\n.features-fluid[_ngcontent-%COMP%]   .flag-data[_ngcontent-%COMP%] {\n  padding: 10px 0px;\n}\n.features-fluid[_ngcontent-%COMP%]   .flag-data[_ngcontent-%COMP%]   .example-chip-list[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.features-fluid[_ngcontent-%COMP%]   .features-list[_ngcontent-%COMP%]   .feature-form[_ngcontent-%COMP%]   .listing[_ngcontent-%COMP%] {\n  display: flex;\n  padding: 6px 4px;\n  margin: 4px 0px;\n  justify-content: space-between;\n}\n.features-fluid[_ngcontent-%COMP%]   .features-list[_ngcontent-%COMP%]   .feature-form[_ngcontent-%COMP%]   .listing[_ngcontent-%COMP%]   mat-slide-toggle[_ngcontent-%COMP%] {\n  margin-right: 4px;\n}\n.features-fluid[_ngcontent-%COMP%]   .features-list[_ngcontent-%COMP%]   .feature-form[_ngcontent-%COMP%]   .listing[_ngcontent-%COMP%]   .feature[_ngcontent-%COMP%] {\n  display: flex;\n}\n.features-fluid[_ngcontent-%COMP%]   .features-list[_ngcontent-%COMP%]   .feature-form[_ngcontent-%COMP%]   .listing[_ngcontent-%COMP%]   .feature[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.features-fluid[_ngcontent-%COMP%]   .features-list[_ngcontent-%COMP%]   .feature-form[_ngcontent-%COMP%]   .listing[_ngcontent-%COMP%]   .feature[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 600;\n}\n.features-fluid[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.features-fluid[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 4px 8px;\n}\n.features-fluid[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  margin-right: 6px;\n}\n.features-fluid[_ngcontent-%COMP%]   .control-label[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 600;\n}\nmat-chip-grid[_ngcontent-%COMP%] {\n  max-height: 80px;\n  overflow: auto;\n}\nmat-chip-grid[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 12px;\n}\nmat-chip-grid[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #f1f1f1;\n}\nmat-chip-grid[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #888;\n  border-radius: 10px;\n}\nmat-chip-grid[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #555;\n}\nmat-chip-grid[_ngcontent-%COMP%] {\n  scrollbar-width: thin;\n  scrollbar-color: #888 #f1f1f1;\n}\nmat-chip-grid[_ngcontent-%COMP%]::-ms-scrollbar {\n  width: 12px;\n}\nmat-chip-grid[_ngcontent-%COMP%]::-ms-scrollbar-track {\n  background: #f1f1f1;\n}\nmat-chip-grid[_ngcontent-%COMP%]::-ms-scrollbar-thumb {\n  background: #888;\n  border-radius: 10px;\n}\nmat-chip-grid[_ngcontent-%COMP%]::-ms-scrollbar-thumb:hover {\n  background: #555;\n}"] });
var FeaturesFlagComponent = _FeaturesFlagComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FeaturesFlagComponent, [{
    type: Component,
    args: [{ selector: "app-features-flag", imports: [SharedModule], template: `<div class="features-fluid">
    <button class="closemodel btn" [mat-dialog-close]="true" (click)="closeModel(false)">
        <mat-icon>close</mat-icon>
    </button>
    <div class="features-list">
        <form class="feature-form">
            <mat-label class="control-label">Features and Flags</mat-label>
            @if (featuresListing.length) {
            @for (feature of featuresListing; track $index) {
            <div class="listing">
                <div class="feature">
                    <span class="name">{{feature.name}} </span>
                    <mat-icon class="ms-2" [matTooltip]="feature.description"
                        matTooltipPosition="above">info_outline</mat-icon>
                </div>
                <mat-slide-toggle [checked]="feature?.checked" [name]="feature?.name" color="primary"
                    (change)="getSlideValue($event, feature)"></mat-slide-toggle>
            </div>
            <div class="flag-data">
                <form>
                    <mat-form-field class="example-chip-list" appearance="outline">
                        <mat-chip-grid #chipGrid aria-label="Doctor selection">
                            @for (doctor of feature.selectedDoctor; track $index) {
                            <mat-chip-row (removed)="remove(doctor, feature)">
                                <span [matTooltip]="doctor?.email"
                                    matTooltipPosition="above">{{doctor?.full_name}}</span>
                                <button matChipRemove
                                    [attr.aria-label]="'remove ' + doctor?.full_name"><mat-icon>cancel</mat-icon></button>
                            </mat-chip-row>
                            }
                        </mat-chip-grid>
                        <input placeholder="Search doctor..." (input)="searchDoctors($event)"
                            [matChipInputFor]="chipGrid" [matAutocomplete]="auto" />
                        <mat-autocomplete #auto="matAutocomplete" (optionSelected)="selected($event, feature)">
                            @for (alldr of allDoctors; track alldr?.id) {
                            <!-- <mat-option>
                                <mat-checkbox [checked]="isAllSelected" (change)="toggleSelectAll()"
                                    (click)="$event.stopPropagation()">
                                    Select All
                                </mat-checkbox>
                            </mat-option> -->
                            <mat-option [value]="alldr">
                                <mat-checkbox color="primary" [checked]="false">
                                    <span>{{alldr?.email}}</span></mat-checkbox>
                            </mat-option>
                            }
                        </mat-autocomplete>
                    </mat-form-field>
                </form>
            </div>
            }
            }@else{
            <p class="text-center">Features not found!</p>
            }
        </form>
    </div>
    <div class="action my-3 d-flex justify-content-end">
        <button class="submit-btn1 btn" (click)="saveFeatures()"><mat-icon>save</mat-icon>Save</button>
    </div>
</div>`, styles: ["/* src/app/shared/components/features-flag/features-flag.component.scss */\n.features-fluid {\n  padding: 16px;\n  position: relative;\n}\n.features-fluid .closemodel {\n  position: absolute;\n  top: 0px;\n  right: 0px;\n}\n.features-fluid .flag-data {\n  padding: 10px 0px;\n}\n.features-fluid .flag-data .example-chip-list {\n  width: 100%;\n}\n.features-fluid .features-list .feature-form .listing {\n  display: flex;\n  padding: 6px 4px;\n  margin: 4px 0px;\n  justify-content: space-between;\n}\n.features-fluid .features-list .feature-form .listing mat-slide-toggle {\n  margin-right: 4px;\n}\n.features-fluid .features-list .feature-form .listing .feature {\n  display: flex;\n}\n.features-fluid .features-list .feature-form .listing .feature mat-icon {\n  cursor: pointer;\n}\n.features-fluid .features-list .feature-form .listing .feature .name {\n  font-size: 16px;\n  font-weight: 600;\n}\n.features-fluid .action {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.features-fluid .action button {\n  display: flex;\n  align-items: center;\n  padding: 4px 8px;\n}\n.features-fluid .action button mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  margin-right: 6px;\n}\n.features-fluid .control-label {\n  font-size: 18px;\n  font-weight: 600;\n}\nmat-chip-grid {\n  max-height: 80px;\n  overflow: auto;\n}\nmat-chip-grid::-webkit-scrollbar {\n  width: 12px;\n}\nmat-chip-grid::-webkit-scrollbar-track {\n  background: #f1f1f1;\n}\nmat-chip-grid::-webkit-scrollbar-thumb {\n  background: #888;\n  border-radius: 10px;\n}\nmat-chip-grid::-webkit-scrollbar-thumb:hover {\n  background: #555;\n}\nmat-chip-grid {\n  scrollbar-width: thin;\n  scrollbar-color: #888 #f1f1f1;\n}\nmat-chip-grid::-ms-scrollbar {\n  width: 12px;\n}\nmat-chip-grid::-ms-scrollbar-track {\n  background: #f1f1f1;\n}\nmat-chip-grid::-ms-scrollbar-thumb {\n  background: #888;\n  border-radius: 10px;\n}\nmat-chip-grid::-ms-scrollbar-thumb:hover {\n  background: #555;\n}\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FeaturesFlagComponent, { className: "FeaturesFlagComponent", filePath: "src/app/shared/components/features-flag/features-flag.component.ts", lineNumber: 15 });
})();

// src/app/home/organisation/doctor-list/doctor-list.component.ts
var _c0 = () => [10, 20, 30];
function DoctorListComponent_Conditional_10_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function DoctorListComponent_Conditional_10_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.exportToCSV());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, " import_export");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 34);
    \u0275\u0275text(4, "Export to CSV");
    \u0275\u0275elementEnd()();
  }
}
function DoctorListComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function DoctorListComponent_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createDoctor());
    });
    \u0275\u0275elementStart(1, "mat-icon", 30);
    \u0275\u0275text(2, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 31);
    \u0275\u0275text(4, "Create Doctor");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, DoctorListComponent_Conditional_10_Conditional_5_Template, 5, 0, "button", 32);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.authService.loginRole === "Admin" ? 5 : -1);
  }
}
function DoctorListComponent_th_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 35);
    \u0275\u0275text(1, " Sr no ");
    \u0275\u0275elementEnd();
  }
}
function DoctorListComponent_td_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r4 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getIndex(i_r4), " ");
  }
}
function DoctorListComponent_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 37);
    \u0275\u0275text(1, " Doctor Name ");
    \u0275\u0275elementEnd();
  }
}
function DoctorListComponent_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r5.fullName, " ");
  }
}
function DoctorListComponent_th_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 38);
    \u0275\u0275text(1, " Email");
    \u0275\u0275elementEnd();
  }
}
function DoctorListComponent_td_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r6.email, " ");
  }
}
function DoctorListComponent_th_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 35);
    \u0275\u0275text(1, "Role");
    \u0275\u0275elementEnd();
  }
}
function DoctorListComponent_td_24_Template(rf, ctx) {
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
function DoctorListComponent_th_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 35);
    \u0275\u0275text(1, "Specialities");
    \u0275\u0275elementEnd();
  }
}
function DoctorListComponent_td_27_Conditional_1_For_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext();
    const item_r9 = ctx_r7.$implicit;
    const \u0275$index_102_r10 = ctx_r7.$index;
    const \u0275$count_102_r11 = ctx_r7.$count;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", item_r9.name, "", !(\u0275$index_102_r10 === \u0275$count_102_r11 - 1) ? ", " : "", "");
  }
}
function DoctorListComponent_td_27_Conditional_1_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DoctorListComponent_td_27_Conditional_1_For_1_Conditional_0_Template, 2, 2, "span");
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    \u0275\u0275conditional(item_r9.name ? 0 : -1);
  }
}
function DoctorListComponent_td_27_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DoctorListComponent_td_27_Conditional_1_For_1_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const element_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275repeater(element_r12.specialities);
  }
}
function DoctorListComponent_td_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275template(1, DoctorListComponent_td_27_Conditional_1_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(element_r12.specialities && element_r12.specialities.length ? 1 : -1);
  }
}
function DoctorListComponent_th_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 35);
    \u0275\u0275text(1, "Country");
    \u0275\u0275elementEnd();
  }
}
function DoctorListComponent_td_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(element_r13.country);
  }
}
function DoctorListComponent_th_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 39);
    \u0275\u0275text(1, "Organization Name");
    \u0275\u0275elementEnd();
  }
}
function DoctorListComponent_td_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r14 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r14.orgName, " ");
  }
}
function DoctorListComponent_th_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 40);
    \u0275\u0275text(1, "Created Date");
    \u0275\u0275elementEnd();
  }
}
function DoctorListComponent_td_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r15 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r15.createdDate, " ");
  }
}
function DoctorListComponent_th_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 35);
    \u0275\u0275text(1, "Actions");
    \u0275\u0275elementEnd();
  }
}
function DoctorListComponent_td_39_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 43);
    \u0275\u0275listener("click", function DoctorListComponent_td_39_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const element_r17 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showDoctorEditForm(element_r17.id));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "edit");
    \u0275\u0275elementEnd()();
  }
}
function DoctorListComponent_td_39_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 42)(1, "mat-icon");
    \u0275\u0275text(2, "visibility");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r17 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", "/home/patient/patient-history/" + element_r17.id);
  }
}
function DoctorListComponent_td_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275template(1, DoctorListComponent_td_39_Conditional_1_Template, 3, 0, "button", 41)(2, DoctorListComponent_td_39_Conditional_2_Template, 3, 1, "a", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isDashboard ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.authService.loginRole !== "Admin" ? 2 : -1);
  }
}
function DoctorListComponent_tr_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 44)(1, "td", 45);
    \u0275\u0275text(2, " No Data Available.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r1.displayedColumns.length);
  }
}
function DoctorListComponent_tr_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 46);
  }
}
function DoctorListComponent_tr_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 47);
  }
  if (rf & 2) {
    const row_r18 = ctx.$implicit;
    \u0275\u0275property("id", row_r18.id);
  }
}
var _DoctorListComponent = class _DoctorListComponent {
  constructor() {
    this.isDashboard = false;
    this.displayedColumns = ["Sr no", "Doctor Name", "Email", "Role", "Specialities", "Country", "Organization Name", "Created Date", "Actions"];
    this.dataSource = [];
    this.pagination = {
      search_key: "",
      search_column: "",
      page: 1,
      per_page: 10,
      role_id: 2
    };
    this.totalCount = 0;
    this.modalService = inject(MatDialog);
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
  showDoctorEditForm(doctorId) {
    const dialogRef = this.modalService.open(CreateDoctorComponent, {
      width: "600px",
      maxHeight: "90vh",
      data: {
        isEdit: true,
        doctorId,
        organisationId: this.organisationId
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPatientHIstory(this.pagination);
      }
    });
  }
  searchFunction(searchText) {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { search_key: searchText });
    this.loadPatientHIstory(payload);
  }
  createDoctor() {
    const dialogRef = this.modalService.open(CreateDoctorComponent, {
      width: "600px",
      maxHeight: "90vh",
      data: {
        isEdit: false,
        organisationId: this.organisationId
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPatientHIstory(this.pagination);
      }
    });
  }
  getIndex(index) {
    return index + 1 + this.paginator.pageIndex * this.paginator.pageSize;
  }
  giveFeatures() {
    const dialogRef = this.modalService.open(FeaturesFlagComponent, {
      width: "600px",
      maxHeight: "90vh",
      data: {},
      disableClose: true
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
      }
    });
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
_DoctorListComponent.\u0275fac = function DoctorListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DoctorListComponent)();
};
_DoctorListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorListComponent, selectors: [["app-doctor-list"]], viewQuery: function DoctorListComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(MatPaginator, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.paginator = _t.first);
  }
}, inputs: { isDashboard: "isDashboard" }, decls: 45, vars: 9, consts: [[1, "doctorListWrapper"], [1, "tableWrapper1", "p-3", "m-3"], [1, "header", "d-flex", "align-items-center", "justify-content-between", "mx-3"], [1, "title"], [1, "action", "d-flex", "align-items-center", "justify-content-between", "my-3"], [1, "filterToolbar"], [3, "formGroup"], ["type", "search", "placeholder", "Search", "formControlName", "search", 1, "input-grey-rounded"], [1, "tableWrapper", "my-3"], ["mat-table", "", "matSort", "", 3, "matSortChange", "dataSource"], ["matColumnDef", "Sr no"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "Doctor Name"], ["mat-header-cell", "", "mat-sort-header", "full_name", 4, "matHeaderCellDef"], ["matColumnDef", "Email"], ["mat-header-cell", "", "mat-sort-header", "email", 4, "matHeaderCellDef"], ["matColumnDef", "Role"], ["matColumnDef", "Specialities"], ["matColumnDef", "Country"], ["matColumnDef", "Organization Name"], ["mat-header-cell", "", "mat-sort-header", "created_by", 4, "matHeaderCellDef"], ["matColumnDef", "Created Date"], ["mat-header-cell", "", "mat-sort-header", "created_at", 4, "matHeaderCellDef"], ["matColumnDef", "Actions"], ["class", "mat-row text-center", "style", "height: 60px;", 4, "matNoDataRow"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 3, "id", 4, "matRowDef", "matRowDefColumns"], ["showFirstLastButtons", "true", "aria-label", "Select page of periodic elements", 3, "page", "pageSizeOptions", "pageSize", "length"], [1, "add-doctor", "btn", "d-flex", "align-items-center", "justify-content-center", 2, "width", "auto", 3, "click"], [1, "me-2"], [1, "body", "mb-0"], [1, "btn", "exportToCSV", "d-flex", "align-items-center", "justify-content-center"], [1, "btn", "exportToCSV", "d-flex", "align-items-center", "justify-content-center", 3, "click"], [1, "mb-0", "body"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-cell", "", "mat-sort-header", "full_name"], ["mat-header-cell", "", "mat-sort-header", "email"], ["mat-header-cell", "", "mat-sort-header", "created_by"], ["mat-header-cell", "", "mat-sort-header", "created_at"], [1, "btn"], [1, "btn", 3, "routerLink"], [1, "btn", 3, "click"], [1, "mat-row", "text-center", 2, "height", "60px"], [1, "mat-cell"], ["mat-header-row", ""], ["mat-row", "", 3, "id"]], template: function DoctorListComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "h4");
    \u0275\u0275text(5, "Doctor's Listing");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 4)(7, "div", 5)(8, "form", 6);
    \u0275\u0275element(9, "input", 7);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, DoctorListComponent_Conditional_10_Template, 6, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 8)(12, "table", 9);
    \u0275\u0275listener("matSortChange", function DoctorListComponent_Template_table_matSortChange_12_listener($event) {
      return ctx.sortFunction($event);
    });
    \u0275\u0275elementContainerStart(13, 10);
    \u0275\u0275template(14, DoctorListComponent_th_14_Template, 2, 0, "th", 11)(15, DoctorListComponent_td_15_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(16, 13);
    \u0275\u0275template(17, DoctorListComponent_th_17_Template, 2, 0, "th", 14)(18, DoctorListComponent_td_18_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(19, 15);
    \u0275\u0275template(20, DoctorListComponent_th_20_Template, 2, 0, "th", 16)(21, DoctorListComponent_td_21_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(22, 17);
    \u0275\u0275template(23, DoctorListComponent_th_23_Template, 2, 0, "th", 11)(24, DoctorListComponent_td_24_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(25, 18);
    \u0275\u0275template(26, DoctorListComponent_th_26_Template, 2, 0, "th", 11)(27, DoctorListComponent_td_27_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(28, 19);
    \u0275\u0275template(29, DoctorListComponent_th_29_Template, 2, 0, "th", 11)(30, DoctorListComponent_td_30_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(31, 20);
    \u0275\u0275template(32, DoctorListComponent_th_32_Template, 2, 0, "th", 21)(33, DoctorListComponent_td_33_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(34, 22);
    \u0275\u0275template(35, DoctorListComponent_th_35_Template, 2, 0, "th", 23)(36, DoctorListComponent_td_36_Template, 2, 1, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(37, 24);
    \u0275\u0275template(38, DoctorListComponent_th_38_Template, 2, 0, "th", 11)(39, DoctorListComponent_td_39_Template, 3, 2, "td", 12);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(40);
    \u0275\u0275template(41, DoctorListComponent_tr_41_Template, 3, 1, "tr", 25);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(42, DoctorListComponent_tr_42_Template, 1, 0, "tr", 26)(43, DoctorListComponent_tr_43_Template, 1, 1, "tr", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "mat-paginator", 28);
    \u0275\u0275listener("page", function DoctorListComponent_Template_mat_paginator_page_44_listener($event) {
      return ctx.handlePagination($event);
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275property("formGroup", ctx.searchForm);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx.isDashboard ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("dataSource", ctx.dataSource);
    \u0275\u0275advance(30);
    \u0275\u0275property("matHeaderRowDef", ctx.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("pageSizeOptions", \u0275\u0275pureFunction0(8, _c0))("pageSize", ctx.pagination.per_page)("length", ctx.totalCount);
  }
}, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatIcon, RouterLink, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatNoDataRow, MatPaginator, MatSort, MatSortHeader], styles: ["\n\n.doctorListWrapper[_ngcontent-%COMP%] {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n.doctorListWrapper[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .filterToolbar[_ngcontent-%COMP%] {\n  margin-right: 12px;\n}\n.doctorListWrapper[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .exportToCSV[_ngcontent-%COMP%], \n.doctorListWrapper[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .add-doctor[_ngcontent-%COMP%] {\n  border: 1px solid #827198;\n  border-radius: 64px;\n  margin-right: 12px;\n  padding: 8px 12px;\n}\n.doctorListWrapper[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .exportToCSV[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.doctorListWrapper[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .add-doctor[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  margin-right: 8px;\n}\n.doctorListWrapper[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .exportToCSV[_ngcontent-%COMP%]:hover, \n.doctorListWrapper[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .add-doctor[_ngcontent-%COMP%]:hover {\n  background: #4B26D2;\n  border: 1px solid #4B26D2;\n  color: #fff;\n}"] });
var DoctorListComponent = _DoctorListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorListComponent, [{
    type: Component,
    args: [{ selector: "app-doctor-list", imports: [SharedModule], template: `<div class="doctorListWrapper">\r
  <div class="tableWrapper1 p-3 m-3">\r
    <div class="header d-flex align-items-center justify-content-between mx-3">\r
      <div class="title">\r
        <h4>Doctor's Listing</h4>\r
      </div>\r
      <div class="action d-flex align-items-center justify-content-between my-3">\r
        <div class="filterToolbar">\r
          <form [formGroup]="searchForm">\r
            <input class="input-grey-rounded" type="search" placeholder="Search" formControlName="search">\r
          </form>\r
        </div>\r
        @if(!isDashboard){\r
        <button class="add-doctor btn d-flex align-items-center justify-content-center" style="width: auto;"\r
          (click)="createDoctor()"><mat-icon class="me-2">add</mat-icon><p class="body mb-0">Create Doctor</p></button>\r
         @if(authService.loginRole === 'Admin'){\r
          <button class="btn exportToCSV  d-flex align-items-center justify-content-center" (click)="exportToCSV()">\r
            <mat-icon> import_export</mat-icon>\r
            <p class="mb-0 body">Export to CSV</p>\r
          </button>\r
         }\r
        <!-- <button class="btn submit-btn1 d-flex align-items-center justify-content-center" style="width: auto;"\r
            (click)="giveFeatures()" matTooltipPosition="above" matTooltip="Features and Flag"><mat-icon>settings</mat-icon></button> -->\r
        }\r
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
        <ng-container matColumnDef="Role">\r
          <th mat-header-cell *matHeaderCellDef>Role</th>\r
          <td mat-cell *matCellDef="let element"> {{element.role}} </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Specialities">\r
          <th mat-header-cell *matHeaderCellDef>Specialities</th>\r
          <td mat-cell *matCellDef="let element">\r
            @if(element.specialities && element.specialities.length){\r
            @for (item of element.specialities; track $index; let isLast = $last; let isFirst = $first) {\r
\r
            @if(item.name){\r
            <span>{{item.name}}{{!isLast ? ', ':''}}</span>\r
            }\r
            }\r
            }\r
          </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Country">\r
          <th mat-header-cell *matHeaderCellDef>Country</th>\r
          <td mat-cell *matCellDef="let element">{{element.country}}</td>\r
        </ng-container>\r
        <ng-container matColumnDef="Organization Name">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="created_by">Organization Name</th>\r
          <td mat-cell *matCellDef="let element"> {{element.orgName}} </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Created Date">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="created_at">Created Date</th>\r
          <td mat-cell *matCellDef="let element">\r
            {{element.createdDate}}\r
          </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Actions">\r
          <th mat-header-cell *matHeaderCellDef>Actions</th>\r
          <td mat-cell *matCellDef="let element">\r
            @if(!isDashboard){\r
            <button class="btn" (click)="showDoctorEditForm(element.id)">\r
              <mat-icon>edit</mat-icon>\r
            </button>\r
            }\r
            @if(authService.loginRole !== 'Admin'){\r
            <a [routerLink]="'/home/patient/patient-history/'+ element.id" class="btn">\r
              <mat-icon>visibility</mat-icon>\r
            </a>\r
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
    <mat-paginator [pageSizeOptions]="[10, 20, 30]" [pageSize]="pagination.per_page" [length]="totalCount"\r
      showFirstLastButtons="true" (page)="handlePagination($event)" aria-label="Select page of periodic elements">\r
    </mat-paginator>\r
  </div>\r
</div>`, styles: ["/* src/app/home/organisation/doctor-list/doctor-list.component.scss */\n.doctorListWrapper {\n  max-width: 1800px;\n  margin: 0 auto;\n}\n.doctorListWrapper .action .filterToolbar {\n  margin-right: 12px;\n}\n.doctorListWrapper .action .exportToCSV,\n.doctorListWrapper .action .add-doctor {\n  border: 1px solid #827198;\n  border-radius: 64px;\n  margin-right: 12px;\n  padding: 8px 12px;\n}\n.doctorListWrapper .action .exportToCSV mat-icon,\n.doctorListWrapper .action .add-doctor mat-icon {\n  margin-right: 8px;\n}\n.doctorListWrapper .action .exportToCSV:hover,\n.doctorListWrapper .action .add-doctor:hover {\n  background: #4B26D2;\n  border: 1px solid #4B26D2;\n  color: #fff;\n}\n"] }]
  }], null, { isDashboard: [{
    type: Input
  }], paginator: [{
    type: ViewChild,
    args: [MatPaginator]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorListComponent, { className: "DoctorListComponent", filePath: "src/app/home/organisation/doctor-list/doctor-list.component.ts", lineNumber: 24 });
})();

export {
  DoctorListComponent
};
