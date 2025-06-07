import {
  TemplateService
} from "./chunk-JBUV3PI7.js";
import {
  DoctorService
} from "./chunk-3MBIAXQN.js";
import {
  Role
} from "./chunk-GS46VU7W.js";
import {
  CommonService
} from "./chunk-7BCVM662.js";
import "./chunk-2GICYEBV.js";
import {
  CdkConnectedOverlay,
  CdkOverlayOrigin,
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  FormsModule,
  MatCheckbox,
  MatChip,
  MatDialog,
  MatDialogContent,
  MatFormField,
  MatHint,
  MatInput,
  MatLabel,
  MatRadioButton,
  MatRadioGroup,
  MatSelectModule,
  NG_VALUE_ACCESSOR,
  NgControlStatus,
  NgControlStatusGroup,
  SharedModule,
  ToasterService,
  Validators,
  ɵNgNoValidate
} from "./chunk-6KKJVXVL.js";
import "./chunk-V7IHUSW6.js";
import {
  AuthService
} from "./chunk-HMEL6CAM.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-6I2U4332.js";
import {
  ChangeDetectorRef,
  Component,
  DestroyRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  ViewChild,
  forwardRef,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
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
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵresolveDocument,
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

// src/app/shared/components/permission-dropdown/permission-dropdown.component.ts
var _c0 = ["dropdownTriggerButton"];
var _c1 = ["dropdownPanel"];
function PermissionDropdownComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function PermissionDropdownComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-hint", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.hintMessage);
  }
}
function PermissionDropdownComponent_Conditional_12_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-chip", 11)(1, "div", 12)(2, "span", 13);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 14);
    \u0275\u0275listener("click", function PermissionDropdownComponent_Conditional_12_For_2_Template_button_click_4_listener() {
      const selected_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeChip(selected_r4));
    });
    \u0275\u0275element(5, "img", 15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const selected_r4 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(selected_r4.full_name || selected_r4.name);
  }
}
function PermissionDropdownComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275repeaterCreate(1, PermissionDropdownComponent_Conditional_12_For_2_Template, 6, 1, "mat-chip", 11, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.control.value);
  }
}
function PermissionDropdownComponent_ng_template_13_Conditional_9_For_1_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "mat-checkbox", 23);
  }
  if (rf & 2) {
    const option_r7 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(option_r7.full_name || option_r7.name);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.selectedOptions.has(option_r7));
  }
}
function PermissionDropdownComponent_ng_template_13_Conditional_9_For_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function PermissionDropdownComponent_ng_template_13_Conditional_9_For_1_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const option_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleSelection(option_r7));
    });
    \u0275\u0275template(1, PermissionDropdownComponent_ng_template_13_Conditional_9_For_1_Conditional_0_Conditional_1_Template, 3, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(option_r7.full_name || option_r7.name ? 1 : -1);
  }
}
function PermissionDropdownComponent_ng_template_13_Conditional_9_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PermissionDropdownComponent_ng_template_13_Conditional_9_For_1_Conditional_0_Template, 2, 1, "button", 24);
  }
  if (rf & 2) {
    const option_r7 = ctx.$implicit;
    \u0275\u0275conditional(option_r7 ? 0 : -1);
  }
}
function PermissionDropdownComponent_ng_template_13_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PermissionDropdownComponent_ng_template_13_Conditional_9_For_1_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r1.dropdownOption);
  }
}
function PermissionDropdownComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "div", 17);
    \u0275\u0275element(2, "img", 18);
    \u0275\u0275elementStart(3, "input", 19);
    \u0275\u0275listener("keydown", function PermissionDropdownComponent_ng_template_13_Template_input_keydown_3_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.filterOption($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 20)(5, "button", 21);
    \u0275\u0275listener("click", function PermissionDropdownComponent_ng_template_13_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectAll());
    });
    \u0275\u0275elementStart(6, "p", 22);
    \u0275\u0275text(7, "Select All");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "mat-checkbox", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, PermissionDropdownComponent_ng_template_13_Conditional_9_Template, 2, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", ctx_r1.searchByLabel)("value", ctx_r1.searchKey);
    \u0275\u0275advance(5);
    \u0275\u0275property("checked", ctx_r1.isAllSelected);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.dropdownOption.length > 0 ? 9 : -1);
  }
}
var _PermissionDropdownComponent = class _PermissionDropdownComponent {
  constructor() {
    this.isValueSelected = new EventEmitter();
    this.onRemoveFromSelection = new EventEmitter();
    this.selectedOptions = /* @__PURE__ */ new Set();
    this.selectedValues = [];
    this.isAllSelected = false;
    this.isDropdownOpen = false;
    this.showSearch = false;
    this.backupDropdownOption = [];
    this.searchKey = "";
    this.onChange = () => {
    };
    this.onTouched = () => {
    };
    this.triggerButtonWidth = "";
  }
  writeValue(value) {
    if (value) {
      this.selectedOptions = new Set(value);
      this.selectedValues = Array.from(this.selectedOptions);
    } else {
      this.selectedOptions.clear();
      this.selectedValues = [];
    }
  }
  onClickOutside(event) {
    let target = event.target;
    if (!target.closest(".dropdownContent") && this.isDropdownOpen) {
      this.closeDropdown();
    } else if (target.closest(".dropDownTrigger") && this.isDropdownOpen) {
      this.closeDropdown();
    }
  }
  registerOnChange(fn) {
    this.onChange = fn;
  }
  registerOnTouched(fn) {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled) {
    if (isDisabled) {
      this.control.disable();
    } else {
      this.control.enable();
    }
  }
  ngOnChanges() {
    this.initControl();
    this.dropdownOption = this.dropdownOption;
    this.backupDropdownOption = this.dropdownOption;
    if (this.control.value && this.control.value.length > 0 && this.dropdownOption) {
      this.setPreselectedValues();
    }
  }
  onSearchBlur() {
  }
  ngOnInit() {
    this.initControl();
    this.backupDropdownOption = [...this.dropdownOption];
  }
  initControl() {
    this.control = this.formGroup.get(this.formControlName);
  }
  toggleDropdown() {
    setTimeout(() => {
      this.isDropdownOpen = !this.isDropdownOpen;
      this.triggerButtonWidth = this.dropdownTriggerButton.nativeElement.offsetWidth + "px";
    }, 0);
  }
  setPreselectedValues() {
    this.selectedOptions.clear();
    this.control.value.forEach((value) => {
      const matchedOption = this.dropdownOption.find((option) => option && option.id === value.id);
      if (matchedOption) {
        this.selectedOptions.add(matchedOption);
        this.isValueSelected.emit(Array.from(this.selectedOptions));
      }
    });
    this.selectedValues = Array.from(this.selectedOptions);
    this.isAllSelected = this.selectedOptions.size === this.dropdownOption?.length;
    this.updateFormControl();
  }
  selectAll() {
    if (this.isAllSelected) {
      this.selectedOptions.clear();
      this.isValueSelected.emit([]);
    } else {
      this.dropdownOption.forEach((option) => this.selectedOptions.add(option));
      this.isValueSelected.emit(Array.from(this.selectedOptions));
    }
    this.isAllSelected = !this.isAllSelected;
    this.updateFormControl();
  }
  toggleSelection(option) {
    if (this.selectedOptions.has(option)) {
      this.selectedOptions.delete(option);
      this.isValueSelected.emit(Array.from(this.selectedOptions));
    } else {
      this.selectedOptions.add(option);
      this.dropdownOption = this.backupDropdownOption;
      if (this.selectedOptions.size > 0) {
        this.isValueSelected.emit(Array.from(this.selectedOptions));
      }
    }
    this.isAllSelected = this.selectedOptions.size === this.dropdownOption?.length;
    this.updateFormControl();
  }
  removeChip(option) {
    this.isAllSelected = false;
    this.selectedOptions.delete(option);
    this.selectedValues = Array.from(this.selectedOptions);
    this.onRemoveFromSelection.emit(this.selectedValues);
    this.updateFormControl();
  }
  filterOption(event) {
    this.searchKey = event.target.value;
    let value = event.target.value.trim().toLowerCase();
    this.dropdownOption = value ? this.backupDropdownOption.filter((option) => (option.full_name || option.name).toLowerCase().includes(value)) : [...this.backupDropdownOption];
  }
  updateFormControl() {
    const value = Array.from(this.selectedOptions);
    this.control.setValue(value);
    this.onChange(value);
    this.onTouched();
  }
  closeDropdown() {
    this.isDropdownOpen = false;
  }
  patchFormControlValue(value) {
    if (!value) {
      value = this.control?.value;
    }
    if (Array.isArray(value)) {
      this.selectedOptions.clear();
      value.forEach((option) => {
        const match = this.dropdownOption.find((o) => o.id === option.id);
        if (match) {
          this.selectedOptions.add(match);
        }
      });
      this.selectedValues = Array.from(this.selectedOptions);
      this.isAllSelected = this.selectedOptions.size === this.dropdownOption?.length;
    }
  }
};
_PermissionDropdownComponent.\u0275fac = function PermissionDropdownComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PermissionDropdownComponent)();
};
_PermissionDropdownComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PermissionDropdownComponent, selectors: [["app-permission-dropdown"]], viewQuery: function PermissionDropdownComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5);
    \u0275\u0275viewQuery(_c1, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.dropdownTriggerButton = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.dropdownPanel = _t.first);
  }
}, hostBindings: function PermissionDropdownComponent_HostBindings(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275listener("click", function PermissionDropdownComponent_click_HostBindingHandler($event) {
      return ctx.onClickOutside($event);
    }, false, \u0275\u0275resolveDocument);
  }
}, inputs: { formGroup: "formGroup", formControlName: "formControlName", controlLabel: "controlLabel", placeholder: "placeholder", dropdownOption: "dropdownOption", searchByLabel: "searchByLabel", isRequired: "isRequired", preSelectedValues: "preSelectedValues", isShowHint: "isShowHint", hintMessage: "hintMessage" }, outputs: { isValueSelected: "isValueSelected", onRemoveFromSelection: "onRemoveFromSelection" }, features: [\u0275\u0275ProvidersFeature([
  {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => _PermissionDropdownComponent),
    multi: true
  }
]), \u0275\u0275NgOnChangesFeature], decls: 14, vars: 10, consts: [["trigger", "cdkOverlayOrigin", "dropdownTriggerButton", ""], [3, "formGroup"], [1, "dropdownWrapper"], [1, "controlLabel", "subtitle-medium"], [1, "text-danger"], ["cdkOverlayOrigin", "", 1, "dropDownTrigger", 3, "click"], [1, "dropdownText", "body-medium", "m-0"], ["src", "assets/icons/header/arrow-down.svg", "alt", "arrowDown"], [1, "subtitle", "mt-2", 2, "font-style", "italic"], [1, "selectedChipsWrapper", "custom-scroll"], ["cdkConnectedOverlay", "", 3, "detach", "backdropClick", "cdkConnectedOverlayOrigin", "cdkConnectedOverlayOpen", "cdkConnectedOverlayPanelClass", "cdkConnectedOverlayWidth"], [1, "selectedChip"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "chipText", "body"], [1, "btn", 3, "click"], ["src", "assets/icons/close.svg", "alt", "remove"], [1, "dropdownContent"], [1, "dropDownSearch"], ["src", "../../../../assets/icons/search.svg", "alt", "dropdownSearch"], ["type", "text", 1, "searchInput", "body", 3, "keydown", "placeholder", "value"], [1, "dropdownOptionWrapper", "custom-scroll"], ["id", "selectAll", 1, "dropdownOptionItem", 3, "click"], [1, "optionLabel", "mb-0", "body"], ["color", "primary", 3, "checked"], [1, "dropdownOptionItem"], [1, "dropdownOptionItem", 3, "click"]], template: function PermissionDropdownComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "label", 3);
    \u0275\u0275text(3);
    \u0275\u0275template(4, PermissionDropdownComponent_Conditional_4_Template, 2, 0, "span", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 5, 0);
    \u0275\u0275listener("click", function PermissionDropdownComponent_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.toggleDropdown());
    });
    \u0275\u0275elementStart(8, "p", 6);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "img", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, PermissionDropdownComponent_Conditional_11_Template, 2, 1, "mat-hint", 8)(12, PermissionDropdownComponent_Conditional_12_Template, 3, 0, "div", 9)(13, PermissionDropdownComponent_ng_template_13_Template, 10, 4, "ng-template", 10);
    \u0275\u0275listener("detach", function PermissionDropdownComponent_Template_ng_template_detach_13_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.isDropdownOpen = false);
    })("backdropClick", function PermissionDropdownComponent_Template_ng_template_backdropClick_13_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.closeDropdown());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const trigger_r8 = \u0275\u0275reference(6);
    \u0275\u0275property("formGroup", ctx.formGroup);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx.controlLabel, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.isRequired ? 4 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx.controlLabel);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.isShowHint ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.control.value && ctx.control.value.length > 0 ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("cdkConnectedOverlayOrigin", trigger_r8)("cdkConnectedOverlayOpen", ctx.isDropdownOpen)("cdkConnectedOverlayPanelClass", "customSearchDropdown")("cdkConnectedOverlayWidth", ctx.triggerButtonWidth);
  }
}, dependencies: [SharedModule, NgControlStatusGroup, FormGroupDirective, MatHint, MatChip, MatCheckbox, CdkConnectedOverlay, CdkOverlayOrigin, MatSelectModule, FormsModule], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dropdownWrapper[_ngcontent-%COMP%] {\n  position: relative;\n  margin-top: 12px;\n}\n.dropdownWrapper[_ngcontent-%COMP%]   .controlLabel[_ngcontent-%COMP%] {\n  color: #A5666C;\n  display: block;\n  margin-bottom: 12px;\n}\n.dropdownWrapper[_ngcontent-%COMP%]   .selectedChipsWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  padding: 12px 0;\n  gap: 8px;\n  flex-wrap: wrap;\n  overflow: auto;\n  max-height: 150px;\n}\n.dropdownWrapper[_ngcontent-%COMP%]   .selectedChipsWrapper[_ngcontent-%COMP%]   .selectedChip[_ngcontent-%COMP%] {\n  background-color: transparent;\n  border: 1px solid #AFA3BC;\n}\n.dropdownWrapper[_ngcontent-%COMP%]   .dropDownTrigger[_ngcontent-%COMP%] {\n  border: 1px solid #E3DFE7;\n  border-radius: 8px;\n  background-color: transparent;\n  display: flex;\n  width: 100%;\n  padding: 10px 12px;\n  align-items: center;\n  justify-content: space-between;\n}\n.dropdownWrapper[_ngcontent-%COMP%]   .dropDownTrigger[_ngcontent-%COMP%]   .dropdownText[_ngcontent-%COMP%] {\n  color: #827198;\n}\nbutton.btn[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  padding: 0;\n}\nbutton.btn[_ngcontent-%COMP%]:focus, \nbutton.btn[_ngcontent-%COMP%]:active, \nbutton.btn[_ngcontent-%COMP%]:focus-visible {\n  outline: none !important;\n  box-shadow: none !important;\n  border: none !important;\n}'] });
var PermissionDropdownComponent = _PermissionDropdownComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PermissionDropdownComponent, [{
    type: Component,
    args: [{ selector: "app-permission-dropdown", imports: [SharedModule, MatSelectModule, FormsModule], providers: [
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => PermissionDropdownComponent),
        multi: true
      }
    ], template: `<div [formGroup]="formGroup">\r
    <div class="dropdownWrapper">\r
        <label class="controlLabel subtitle-medium">{{controlLabel}}\r
            @if(isRequired){\r
            <span class="text-danger">*</span>\r
            }\r
        </label>\r
        <button class="dropDownTrigger" cdkOverlayOrigin #trigger="cdkOverlayOrigin" (click)="toggleDropdown()"\r
            #dropdownTriggerButton>\r
            <p class="dropdownText body-medium m-0">{{controlLabel}}</p>\r
            <img src="assets/icons/header/arrow-down.svg" alt="arrowDown" />\r
        </button>\r
\r
        @if(isShowHint){\r
        <mat-hint class="subtitle mt-2" style="font-style: italic;">{{hintMessage}}</mat-hint>\r
        }\r
\r
        <!-- Selected Mat Chips -->\r
        @if(control.value && control.value.length > 0) {\r
        <div class="selectedChipsWrapper custom-scroll">\r
            @for (selected of control.value; track $index) {\r
            <mat-chip class="selectedChip">\r
                <div class="d-flex align-items-center justify-content-between">\r
                    <span class="chipText body">{{ selected.full_name || selected.name}}</span>\r
                    <button class="btn" (click)="removeChip(selected)">\r
                        <img src="assets/icons/close.svg" alt="remove" />\r
                    </button>\r
                </div>\r
            </mat-chip>\r
            }\r
        </div>\r
        }\r
        <!-- Selected Mat Chips -->\r
\r
        <ng-template cdkConnectedOverlay [cdkConnectedOverlayOrigin]="trigger"\r
            [cdkConnectedOverlayOpen]="isDropdownOpen" (detach)="isDropdownOpen = false"\r
            [cdkConnectedOverlayPanelClass]="'customSearchDropdown'" [cdkConnectedOverlayWidth]="triggerButtonWidth"\r
            (backdropClick)="closeDropdown()">\r
            <div class="dropdownContent">\r
                <div class="dropDownSearch">\r
                    <img src="../../../../assets/icons/search.svg" alt="dropdownSearch">\r
                    <input type="text" [placeholder]="searchByLabel" class="searchInput body"\r
                        (keydown)="filterOption($event)" [value]="searchKey" />\r
                </div>\r
                <div class="dropdownOptionWrapper custom-scroll">\r
                    <button class="dropdownOptionItem" (click)="selectAll()" id="selectAll">\r
                        <p class="optionLabel mb-0 body">Select All</p>\r
                        <mat-checkbox color="primary" [checked]="isAllSelected"></mat-checkbox>\r
                    </button>\r
                    @if(dropdownOption.length > 0) {\r
                    @for (option of dropdownOption; track $index) {\r
                    @if(option){\r
                    <button class="dropdownOptionItem" (click)="toggleSelection(option)">\r
                        @if(option.full_name || option.name){\r
                        <p class="optionLabel mb-0 body">{{ option.full_name || option.name }}</p>\r
                        <mat-checkbox color="primary" [checked]="selectedOptions.has(option)"></mat-checkbox>\r
                        }\r
                    </button>\r
                    }\r
                    }\r
                    }\r
                </div>\r
            </div>\r
        </ng-template>\r
    </div>\r
</div>`, styles: ['/* src/app/shared/components/permission-dropdown/permission-dropdown.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.dropdownWrapper {\n  position: relative;\n  margin-top: 12px;\n}\n.dropdownWrapper .controlLabel {\n  color: #A5666C;\n  display: block;\n  margin-bottom: 12px;\n}\n.dropdownWrapper .selectedChipsWrapper {\n  display: flex;\n  padding: 12px 0;\n  gap: 8px;\n  flex-wrap: wrap;\n  overflow: auto;\n  max-height: 150px;\n}\n.dropdownWrapper .selectedChipsWrapper .selectedChip {\n  background-color: transparent;\n  border: 1px solid #AFA3BC;\n}\n.dropdownWrapper .dropDownTrigger {\n  border: 1px solid #E3DFE7;\n  border-radius: 8px;\n  background-color: transparent;\n  display: flex;\n  width: 100%;\n  padding: 10px 12px;\n  align-items: center;\n  justify-content: space-between;\n}\n.dropdownWrapper .dropDownTrigger .dropdownText {\n  color: #827198;\n}\nbutton.btn {\n  border: none;\n  background: none;\n  padding: 0;\n}\nbutton.btn:focus,\nbutton.btn:active,\nbutton.btn:focus-visible {\n  outline: none !important;\n  box-shadow: none !important;\n  border: none !important;\n}\n'] }]
  }], null, { formGroup: [{
    type: Input
  }], formControlName: [{
    type: Input
  }], controlLabel: [{
    type: Input
  }], placeholder: [{
    type: Input
  }], dropdownOption: [{
    type: Input
  }], searchByLabel: [{
    type: Input
  }], isRequired: [{
    type: Input
  }], preSelectedValues: [{
    type: Input
  }], isShowHint: [{
    type: Input
  }], hintMessage: [{
    type: Input
  }], isValueSelected: [{
    type: Output
  }], onRemoveFromSelection: [{
    type: Output
  }], dropdownTriggerButton: [{
    type: ViewChild,
    args: ["dropdownTriggerButton"]
  }], dropdownPanel: [{
    type: ViewChild,
    args: ["dropdownPanel"]
  }], onClickOutside: [{
    type: HostListener,
    args: ["document:click", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PermissionDropdownComponent, { className: "PermissionDropdownComponent", filePath: "src/app/shared/components/permission-dropdown/permission-dropdown.component.ts", lineNumber: 19 });
})();

// src/app/template-management/template-create-form/template-create-form.component.ts
var _c02 = ["createTemplate"];
var _c12 = ["changeToCommunity"];
function TemplateCreateFormComponent_For_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-radio-button", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const permission_r2 = ctx.$implicit;
    \u0275\u0275property("value", permission_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", permission_r2, " ");
  }
}
function TemplateCreateFormComponent_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "button", 24);
    \u0275\u0275listener("click", function TemplateCreateFormComponent_Conditional_42_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.setPermission());
    });
    \u0275\u0275elementStart(2, "p", 25);
    \u0275\u0275text(3, "Manage Permissions & Access");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "button", 26);
    \u0275\u0275listener("click", function TemplateCreateFormComponent_Conditional_42_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.saveAsDraft());
    });
    \u0275\u0275elementStart(5, "p", 25);
    \u0275\u0275text(6, "Save as Draft");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.createTemplateForm.invalid);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r3.createTemplateForm.invalid);
  }
}
function TemplateCreateFormComponent_Conditional_43_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "p", 12);
    \u0275\u0275text(2, "Template Permission");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 38)(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r3.patchTemplatePermission);
  }
}
function TemplateCreateFormComponent_Conditional_43_Conditional_10_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", data_r6.full_name || data_r6.name, ",");
  }
}
function TemplateCreateFormComponent_Conditional_43_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "p", 12);
    \u0275\u0275text(2, "Template Access to organisation ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 38);
    \u0275\u0275repeaterCreate(4, TemplateCreateFormComponent_Conditional_43_Conditional_10_For_5_Template, 2, 1, "span", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r3.patchOraginationDropdown);
  }
}
function TemplateCreateFormComponent_Conditional_43_Conditional_11_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", data_r7.full_name || data_r7.name, ",");
  }
}
function TemplateCreateFormComponent_Conditional_43_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "p", 12);
    \u0275\u0275text(2, "Template Access to specialities ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 38);
    \u0275\u0275repeaterCreate(4, TemplateCreateFormComponent_Conditional_43_Conditional_11_For_5_Template, 2, 1, "span", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r3.patchSpealDropdown);
  }
}
function TemplateCreateFormComponent_Conditional_43_Conditional_12_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const doctorData_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", doctorData_r8.full_name || doctorData_r8.name, ",");
  }
}
function TemplateCreateFormComponent_Conditional_43_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "p", 12);
    \u0275\u0275text(2, "Doctors");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 38);
    \u0275\u0275repeaterCreate(4, TemplateCreateFormComponent_Conditional_43_Conditional_12_For_5_Template, 2, 1, "span", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r3.patchDoctorDropdown);
  }
}
function TemplateCreateFormComponent_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 27)(2, "div", 28)(3, "p", 29);
    \u0275\u0275text(4, "Manage Permissions & Access");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 30);
    \u0275\u0275listener("click", function TemplateCreateFormComponent_Conditional_43_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.editPermission());
    });
    \u0275\u0275element(6, "img", 31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 32);
    \u0275\u0275template(8, TemplateCreateFormComponent_Conditional_43_Conditional_8_Template, 6, 1, "div", 10);
    \u0275\u0275elementStart(9, "div", 32);
    \u0275\u0275template(10, TemplateCreateFormComponent_Conditional_43_Conditional_10_Template, 6, 0, "div", 10)(11, TemplateCreateFormComponent_Conditional_43_Conditional_11_Template, 6, 0, "div", 33)(12, TemplateCreateFormComponent_Conditional_43_Conditional_12_Template, 6, 0, "div", 33);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 34)(14, "button", 35);
    \u0275\u0275listener("click", function TemplateCreateFormComponent_Conditional_43_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.saveAsDraft());
    });
    \u0275\u0275elementStart(15, "p", 36);
    \u0275\u0275text(16, "Save as draft");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 37);
    \u0275\u0275listener("click", function TemplateCreateFormComponent_Conditional_43_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.createTemplatePayload());
    });
    \u0275\u0275elementStart(18, "p", 36);
    \u0275\u0275text(19, "Publish");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r3.patchTemplatePermission ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.patchOraginationDropdown && ctx_r3.patchOraginationDropdown.length > 0 ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.patchSpealDropdown && ctx_r3.patchSpealDropdown.length > 0 ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.patchDoctorDropdown && ctx_r3.patchDoctorDropdown.length > 0 ? 12 : -1);
  }
}
function TemplateCreateFormComponent_ng_template_44_Conditional_8_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-radio-button", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const permission_r11 = ctx.$implicit;
    \u0275\u0275property("value", permission_r11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", permission_r11, " ");
  }
}
function TemplateCreateFormComponent_ng_template_44_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11)(2, "mat-label", 12);
    \u0275\u0275text(3, " Template Permission");
    \u0275\u0275elementStart(4, "span", 13);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-radio-group", 46);
    \u0275\u0275listener("change", function TemplateCreateFormComponent_ng_template_44_Conditional_8_Template_mat_radio_group_change_6_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onPermissionChange($event));
    });
    \u0275\u0275repeaterCreate(7, TemplateCreateFormComponent_ng_template_44_Conditional_8_For_8_Template, 2, 2, "mat-radio-button", 21, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r3.templatePermission);
  }
}
function TemplateCreateFormComponent_ng_template_44_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "p", 47);
    \u0275\u0275text(2, "Note : ");
    \u0275\u0275elementStart(3, "span", 48);
    \u0275\u0275text(4, "This template can be access by everyone.");
    \u0275\u0275elementEnd()()();
  }
}
function TemplateCreateFormComponent_ng_template_44_Case_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "app-permission-dropdown", 49);
    \u0275\u0275elementStart(2, "p", 47);
    \u0275\u0275text(3, "Note : ");
    \u0275\u0275elementStart(4, "span", 48);
    \u0275\u0275text(5, "By default, all doctors under this category will have access. To limit access, manually select specific doctors below.");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r3.templatePermissionForm)("formControlName", "visibility_to")("controlLabel", "Select Doctor")("dropdownOption", ctx_r3.doctorList)("searchByLabel", "search by doctor name")("isRequired", true);
  }
}
function TemplateCreateFormComponent_ng_template_44_Case_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-permission-dropdown", 51);
    \u0275\u0275listener("isValueSelected", function TemplateCreateFormComponent_ng_template_44_Case_11_Conditional_1_Template_app_permission_dropdown_isValueSelected_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onSpecialitySelected($event));
    })("onRemoveFromSelection", function TemplateCreateFormComponent_ng_template_44_Case_11_Conditional_1_Template_app_permission_dropdown_onRemoveFromSelection_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onSpecialityRemovedSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(1, "app-permission-dropdown", 52);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("formGroup", ctx_r3.templatePermissionForm)("formControlName", "specialities")("controlLabel", "Select Speciality")("dropdownOption", ctx_r3.orgSelectedSpecialities)("searchByLabel", "search by specialty name");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r3.templatePermissionForm)("formControlName", "visibility_to")("controlLabel", "Select Doctor")("dropdownOption", ctx_r3.orgSelectedDoctors)("searchByLabel", "search by doctor name");
  }
}
function TemplateCreateFormComponent_ng_template_44_Case_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-permission-dropdown", 50);
    \u0275\u0275listener("isValueSelected", function TemplateCreateFormComponent_ng_template_44_Case_11_Template_app_permission_dropdown_isValueSelected_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onOrganisationSelected($event));
    })("onRemoveFromSelection", function TemplateCreateFormComponent_ng_template_44_Case_11_Template_app_permission_dropdown_onRemoveFromSelection_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onOrganisationRemoved($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(1, TemplateCreateFormComponent_ng_template_44_Case_11_Conditional_1_Template, 2, 10);
    \u0275\u0275elementStart(2, "p", 47);
    \u0275\u0275text(3, "Note : ");
    \u0275\u0275elementStart(4, "span", 48);
    \u0275\u0275text(5, "By default, all doctors under this category will have access. To limit access, manually select specific doctors.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroup", ctx_r3.templatePermissionForm)("formControlName", "organisations")("controlLabel", "Select Organizations")("dropdownOption", ctx_r3.organizationList)("searchByLabel", "search by organization name")("isRequired", true);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.orgSelectedSpecialities && ctx_r3.orgSelectedSpecialities.length > 0 ? 1 : -1);
  }
}
function TemplateCreateFormComponent_ng_template_44_Case_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-permission-dropdown", 52);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("formGroup", ctx_r3.templatePermissionForm)("formControlName", "visibility_to")("controlLabel", "Select Doctor")("dropdownOption", ctx_r3.orgSelectedDoctors)("searchByLabel", "search by doctor name");
  }
}
function TemplateCreateFormComponent_ng_template_44_Case_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-permission-dropdown", 50);
    \u0275\u0275listener("isValueSelected", function TemplateCreateFormComponent_ng_template_44_Case_12_Template_app_permission_dropdown_isValueSelected_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onSpecialityChanged($event));
    })("onRemoveFromSelection", function TemplateCreateFormComponent_ng_template_44_Case_12_Template_app_permission_dropdown_onRemoveFromSelection_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onSpecialityRemoved($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(1, TemplateCreateFormComponent_ng_template_44_Case_12_Conditional_1_Template, 1, 5, "app-permission-dropdown", 52);
    \u0275\u0275elementStart(2, "p", 47);
    \u0275\u0275text(3, "Note : ");
    \u0275\u0275elementStart(4, "span", 48);
    \u0275\u0275text(5, "By default, all doctors under this category will have access. To limit access, manually select specific doctors below.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroup", ctx_r3.templatePermissionForm)("formControlName", "specialities")("controlLabel", "Select Speciality")("dropdownOption", ctx_r3.specialityList)("searchByLabel", "search by Speciality name")("isRequired", true);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.orgSelectedDoctors && ctx_r3.orgSelectedDoctors.length > 0 ? 1 : -1);
  }
}
function TemplateCreateFormComponent_ng_template_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39)(1, "div", 40)(2, "h1", 41);
    \u0275\u0275text(3, "Manage Permissions & Access");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 42);
    \u0275\u0275listener("click", function TemplateCreateFormComponent_ng_template_44_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeDialog());
    });
    \u0275\u0275element(5, "img", 43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "form", 44)(7, "div", 9);
    \u0275\u0275template(8, TemplateCreateFormComponent_ng_template_44_Conditional_8_Template, 9, 0, "div", 10)(9, TemplateCreateFormComponent_ng_template_44_Case_9_Template, 5, 0, "div", 11)(10, TemplateCreateFormComponent_ng_template_44_Case_10_Template, 6, 6, "div", 10)(11, TemplateCreateFormComponent_ng_template_44_Case_11_Template, 6, 7)(12, TemplateCreateFormComponent_ng_template_44_Case_12_Template, 6, 7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 34)(14, "button", 35);
    \u0275\u0275listener("click", function TemplateCreateFormComponent_ng_template_44_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeDialog());
    });
    \u0275\u0275elementStart(15, "p", 36);
    \u0275\u0275text(16, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 45);
    \u0275\u0275listener("click", function TemplateCreateFormComponent_ng_template_44_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.savePermissions());
    });
    \u0275\u0275elementStart(18, "p", 36);
    \u0275\u0275text(19, "Save");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("formGroup", ctx_r3.templatePermissionForm);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.authService.loginRole === ctx_r3.loginRole.ROLE_A || ctx_r3.authService.loginRole === ctx_r3.loginRole.ROLE_O ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_4_0 = ctx_r3.templatePermissionForm.value.template_type) === "Global" ? 9 : tmp_4_0 === "Doctor" ? 10 : tmp_4_0 === "Organisation" ? 11 : tmp_4_0 === "Speciality" ? 12 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", ctx_r3.templatePermissionForm.invalid);
  }
}
var _TemplateCreateFormComponent = class _TemplateCreateFormComponent {
  constructor(router) {
    this.router = router;
    this.modalService = inject(MatDialog);
    this.authService = inject(AuthService);
    this.doctorService = inject(DoctorService);
    this.templateService = inject(TemplateService);
    this.CommonService = inject(CommonService);
    this.cdRef = inject(ChangeDetectorRef);
    this.toasterService = inject(ToasterService);
    this.activedRoute = inject(ActivatedRoute);
    this.destroyRef = inject(DestroyRef);
    this.loginRole = Role;
    this.orgSelectedDoctors = [];
    this.templatePermission = ["Global", "Organisation", "Speciality", "Doctor"];
    this.extensionPermission = ["Yes", "No"];
    this.selectedPermission = "Global";
    this.isShowAnotherDropdown = false;
    this.template_Permission = [];
    this.patchTemplateAccess = "";
    this.showEditPermissions = false;
    this.save_asDraft = false;
    this.orgSelectedSpecialities = null;
    this.isPermissionChanged = false;
  }
  ngOnInit() {
    this.intitializeTemplateForm();
    if (this.authService.loginRole === this.loginRole.ROLE_O) {
      this.templatePermission = ["Doctor", "Speciality"];
    }
    this.template_id = +this.activedRoute.snapshot.paramMap.get("id");
    if (this.template_id) {
      this.fetchTemplateBasedOnTemplateId(this.template_id);
    }
  }
  onOrganisationRemoved(selectedOrg) {
    if (!selectedOrg || selectedOrg.length === 0) {
      this.allOrgDoctors = [];
      this.orgSelectedDoctors = [];
      this.orgSelectedSpecialities = [];
      this.templatePermissionForm.get("organisations")?.setValue([]);
      this.templatePermissionForm.get("specialities")?.setValue([]);
      this.templatePermissionForm.get("visibility_to")?.setValue([]);
      this.templatePermissionForm.get("organisations")?.setValidators(Validators.required);
      this.templatePermissionForm.updateValueAndValidity();
      return;
    }
    let remainingDoctors = [];
    let remainingSpecialities = [];
    selectedOrg.forEach((org) => {
      if (org.doctors && org.doctors.length > 0) {
        remainingDoctors.push(...org.doctors);
        org.doctors.forEach((doctor) => {
          if (doctor.specialities && doctor.specialities.length > 0) {
            const filteredSpecialities = doctor.specialities.filter((s) => s.name?.trim());
            remainingSpecialities.push(...filteredSpecialities);
          }
        });
      }
    });
    this.orgSelectedSpecialities = Array.from(new Set(remainingSpecialities.map((s) => JSON.stringify(s)))).map((s) => JSON.parse(s));
    this.allOrgDoctors = remainingDoctors;
    this.orgSelectedDoctors = [...this.allOrgDoctors];
  }
  fetchTemplateBasedOnTemplateId(templateId) {
    this.templateService.getTemplatePreview(templateId).pipe().subscribe((res) => {
      if (res && res.status === 200) {
        const templateData = res.data[0];
        this.createTemplateForm.patchValue({
          name: templateData?.name,
          description: templateData?.description,
          content: templateData?.content,
          is_web_extension: templateData?.is_web_extension ? "Yes" : "No"
        });
        this.orgSelectedDoctors = [];
        this.orgSelectedSpecialities = [];
        this.templatePermissionForm.patchValue({
          template_type: this.capitalizeFirstLetter(templateData?.template_type),
          organisations: templateData?.template_access_records?.[0]?.organisations,
          specialities: templateData?.template_access_records?.[0]?.specialities,
          visibility_to: templateData?.template_access_records?.[0]?.visibility_to
        });
        this.patchTemplatePermission = this.capitalizeFirstLetter(templateData?.template_type);
        this.patchDoctorDropdown = templateData?.template_access_records?.[0]?.visibility_to || [];
        this.patchOraginationDropdown = templateData?.template_access_records?.[0]?.organisations || [];
        this.patchSpealDropdown = templateData?.template_access_records?.[0]?.specialities || [];
        this.showEditPermissions = true;
        this.toasterService.showToaster({ title: "Success", message: res?.message }, "success-light");
      } else {
        this.toasterService.showToaster({ title: "Error", message: "Failed to Fetching templates!" }, "error-light");
      }
    });
  }
  intitializeTemplateForm() {
    this.createTemplateForm = new FormGroup({
      name: new FormControl("", [Validators.required]),
      content: new FormControl("", [Validators.required]),
      description: new FormControl("", [Validators.required]),
      is_web_extension: new FormControl("No")
    });
    this.templatePermissionForm = new FormGroup({
      template_type: new FormControl("Global"),
      organisations: new FormControl(),
      specialities: new FormControl(),
      visibility_to: new FormControl()
    });
  }
  patchTemplateForm(data) {
    this.createTemplateForm.patchValue({
      name: data.name || "",
      content: data.content || "",
      description: data.description || ""
    });
  }
  setPermission() {
    this.fetchDoctorList();
    this.fetchSpecialityList();
    this.fetchOrganizationList();
    this.modalService.open(this.createTemplate, {
      panelClass: "createTemplate",
      width: "800px",
      disableClose: true
    });
    this.showEditPermissions = true;
  }
  capitalizeFirstLetter(value) {
    if (!value)
      return "";
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
  }
  onPermissionChange(event) {
    this.templatePermissionForm.get("visibility_to")?.clearValidators();
    this.templatePermissionForm.get("specialities")?.clearValidators();
    this.templatePermissionForm.get("organisations")?.clearValidators();
    this.orgSelectedSpecialities = [];
    this.orgSelectedDoctors = [];
    this.templatePermissionForm.patchValue({
      "visibility_to": [],
      "organisations": [],
      "specialities": []
    });
    this.isPermissionChanged = true;
    switch (event.value) {
      case "Doctor":
        this.templatePermissionForm.get("visibility_to")?.setValidators(Validators.required);
        break;
      case "Organisation":
        this.templatePermissionForm.get("organisations")?.setValidators(Validators.required);
        break;
      case "Speciality":
        this.templatePermissionForm.get("specialities")?.setValidators(Validators.required);
        break;
    }
    this.templatePermissionForm.get("visibility_to")?.updateValueAndValidity();
    this.templatePermissionForm.get("specialities")?.updateValueAndValidity();
    this.templatePermissionForm.get("organisations")?.updateValueAndValidity();
  }
  closeDialog() {
    this.showEditPermissions = true;
    this.templatePermissionForm.patchValue({
      template_type: this.capitalizeFirstLetter(this.patchTemplatePermission),
      visibility_to: this.patchDoctorDropdown,
      organisations: this.patchOraginationDropdown,
      specialities: this.patchSpealDropdown
    });
    this.modalService.closeAll();
  }
  createTemplatePayload() {
    if (this.createTemplateForm.invalid) {
      this.toasterService.showToaster({
        title: "Error",
        message: "Please fill the required fields"
      }, "error-light");
      return;
    }
    const payload = __spreadProps(__spreadValues({}, this.createTemplateForm.value), {
      is_web_extension: this.createTemplateForm.value.is_web_extension === "Yes" ? true : false,
      template_type: this.templatePermissionForm.value.template_type?.toLowerCase() || "draft",
      visibility_to: this.templatePermissionForm.value.visibility_to?.map((doctor) => doctor.id),
      organisations: this.templatePermissionForm.value.organisations?.map((organisations) => organisations.id),
      specialities: this.templatePermissionForm.value.specialities?.map((specialities) => specialities.id)
    });
    if (this.save_asDraft) {
      payload.is_draft = true;
    }
    if (this.template_id) {
      payload.template_id = this.template_id;
      payload.template_type = this.templatePermissionForm.value.template_type?.toLowerCase();
      if (payload.template_type === "") {
        delete payload.template_type;
      }
    }
    this.generateTemplate(payload);
  }
  savePermissions() {
    this.showEditPermissions = true;
    this.patchTemplatePermission = this.templatePermissionForm.value.template_type;
    this.patchOraginationDropdown = this.templatePermissionForm.value.organisations;
    this.patchSpealDropdown = this.templatePermissionForm.value.specialities;
    this.patchDoctorDropdown = this.templatePermissionForm.value.visibility_to;
    this.closeDialog();
  }
  fetchSpecialityList() {
    const payload = { search_key: "", search_column: "", page: 1, per_page: 9999 };
    this.doctorService.retrieveSpecialization(payload).subscribe({
      next: (response) => {
        if (response) {
          this.specialityList = response.data?.map((speciallityList) => {
            return {
              id: speciallityList.id,
              name: speciallityList.name,
              doctors: speciallityList.doctors?.map((doctor) => {
                return {
                  id: doctor?.id,
                  name: doctor?.name,
                  email: doctor?.email
                };
              })
            };
          });
        }
      }
    });
  }
  generateTemplate(payload) {
    if (payload) {
      const apiCall = payload?.template_id ? this.templateService.editTemplate(payload) : this.templateService.createTemplate(payload);
      apiCall.subscribe({
        next: (response) => {
          if (response && response.status === 200) {
            this.toasterService.showToaster({
              title: "Success",
              message: response?.message
            }, "success-light");
            this.template_id = void 0;
            this.showEditPermissions = false;
            this.save_asDraft = false;
            sessionStorage.removeItem("templateData");
            this.createTemplateForm.reset();
            this.router.navigate(["/home/organisation/templatelist/template"]);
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
  }
  onOrganisationSelected(event) {
    let allSpecialties = [];
    let allDoctors = [];
    event.forEach((org) => {
      if (org.doctors && org.doctors.length > 0) {
        allDoctors.push(...org.doctors);
        org.doctors.forEach((doctor) => {
          if (doctor.specialities && doctor.specialities.length > 0) {
            const filteredSpecialities = doctor.specialities.filter((s) => s.name?.trim());
            allSpecialties.push(...filteredSpecialities);
          }
          ``;
        });
      }
    });
    this.orgSelectedSpecialities = Array.from(new Set(allSpecialties.map((s) => JSON.stringify(s)))).map((s) => JSON.parse(s));
    this.allOrgDoctors = allDoctors;
    this.orgSelectedDoctors = this.allOrgDoctors;
  }
  isValueSelected(event) {
    let allSpecialties = [];
    let allDoctors = [];
    event.forEach((org) => {
      if (org.doctors && org.doctors.length > 0) {
        allDoctors.push(...org.doctors);
        org.doctors.forEach((doctor) => {
          if (doctor.specialities && doctor.specialities.length > 0) {
            allSpecialties.push(...doctor.specialities);
          }
        });
      }
    });
    this.orgSelectedSpecialities = Array.from(new Set(allSpecialties.map((s) => JSON.stringify(s)))).map((s) => JSON.parse(s));
    this.allOrgDoctors = allDoctors;
    this.orgSelectedDoctors = [];
  }
  fetchList(roleId) {
    const payload = {
      search_key: "",
      search_column: "",
      page: 1,
      per_page: 9999,
      role_id: roleId
    };
    return this.doctorService.retrieveDoctorHistory(payload);
  }
  fetchDoctorList() {
    this.fetchList(2).subscribe({
      next: (response) => {
        if (response) {
          this.doctorList = response.data.filter((doctorList) => doctorList.role === Role.ROLE_D);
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
  fetchOrganizationList() {
    this.fetchList(1).subscribe({
      next: (response) => {
        if (response) {
          this.organizationList = response.data.filter((doctorList) => doctorList.role === Role.ROLE_O);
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
  editPermission() {
    this.setPermission();
  }
  saveAsDraft() {
    this.save_asDraft = true;
    this.createTemplatePayload();
  }
  naviagteTOtemplatelist() {
    this.router.navigate(["/home/organisation/templatelist/template"]);
  }
  onSpecialityChanged(selectedSep) {
    this.orgSelectedDoctors = selectedSep?.flatMap((obj) => obj.doctors || null);
  }
  onSpecialityRemoved(selectedSep) {
    if (selectedSep.length) {
      this.orgSelectedDoctors = selectedSep?.flatMap((obj) => obj.doctors || null);
    } else {
      this.orgSelectedDoctors = [];
      this.templatePermissionForm.get("specialities")?.setValue(this.orgSelectedDoctors);
      this.templatePermissionForm.get("specialities")?.setValidators(Validators.required);
      this.templatePermissionForm.updateValueAndValidity();
    }
  }
  onSpecialitySelected(selectedSpecialties) {
    this.orgSelectedDoctors = this.allOrgDoctors.filter((doctor) => doctor.specialities.some((specialty) => selectedSpecialties.some((sel) => sel.id === specialty.id)));
  }
  onSpecialityRemovedSelected(selectedSpel) {
    if (!selectedSpel || selectedSpel.length === 0) {
      this.orgSelectedDoctors = [...this.allOrgDoctors];
      return;
    }
    this.orgSelectedDoctors = this.allOrgDoctors.filter((doctor) => doctor.specialities.some((specialty) => selectedSpel.some((sel) => sel.id === specialty.id)));
  }
};
_TemplateCreateFormComponent.\u0275fac = function TemplateCreateFormComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TemplateCreateFormComponent)(\u0275\u0275directiveInject(Router));
};
_TemplateCreateFormComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TemplateCreateFormComponent, selectors: [["app-template-create-form"]], viewQuery: function TemplateCreateFormComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c02, 7);
    \u0275\u0275viewQuery(_c12, 7);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.createTemplate = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.changeToCommunity = _t.first);
  }
}, decls: 46, vars: 3, consts: [["createTemplate", ""], [1, "createTemplateWrapper"], [1, "btn", 3, "click"], [1, "subtitle-medium", "mb-0", "d-flex", "align-items-center"], ["src", "assets/icons/backbtn.svg", "alt", "backbtn", 1, "me-3"], [1, "createTemplateFormWrapper"], [1, "d-flex", "justify-content-between", "align-items-center"], [1, "headline-medium", "mb-3"], [1, "createTemplateForm", 3, "formGroup"], [1, "row"], [1, "col-12"], [1, "form-control-group"], [1, "custom-label", "body-medium"], [1, "text-danger"], ["appearance", "outline", 1, "custom-form-field", "mt-3"], ["type", "text", "name", "name", "id", "name", "matInput", "", "formControlName", "name", "placeholder", "Template Name", 1, "custom-form-control", "body"], [1, "form-control-group", "mt-4"], ["type", "text", "name", "description", "id", "description", "matInput", "", "formControlName", "description", "placeholder", "Template Description", 1, "custom-form-control", "body"], ["name", "content", "id", "content", "matInput", "", "formControlName", "content", "placeholder", "Template Content", "rows", "10", 1, "custom-form-control", "body"], [1, "form-control-group", "mt-4", "gap-4"], ["aria-labelledby", "example-radio-group-label", "formControlName", "is_web_extension", "color", "primary", 1, "custom-form-field", 3, "change"], [1, "example-radio-button", "pr-2", 3, "value"], [1, "ctaWrapper"], [1, "permission"], [1, "managePermission", 3, "click", "disabled"], [1, "mb-0", "body-medium"], [1, "saveAsDraft", 3, "click", "disabled"], [1, "editTemplateWrapper", "mt-4"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "mb-0", "headline-medium"], [1, "edit", "btn", 3, "click"], ["src", "../../../assets/icons/edit.svg", "alt", "edit"], [1, "row", "mt-2"], [1, "col-12", "mt-2"], [1, "ctaWrapper", "d-flex", "align-items-center", "justify-content-end"], [1, "cancelBtn", 3, "click"], [1, "mb-0", "body"], [1, "save", 3, "click"], [1, "editFormField", "mt-3"], [1, "createTemplateModalWrapper"], [1, "modalHeader", "d-flex", "align-items-center", "justify-content-between"], [1, "headline-medium"], ["id", "closeDelete", 1, "closeBtn", "btn", 3, "click"], ["src", "assets/icons/close.svg"], ["matDialogContent", "", 1, "createTemplateForm", 3, "formGroup"], [1, "save", 3, "click", "disabled"], ["aria-labelledby", "example-radio-group-label", "formControlName", "template_type", "color", "primary", 1, "custom-form-field", 3, "change"], [1, "body-bold", "globalNote"], [1, "subtitle"], [3, "formGroup", "formControlName", "controlLabel", "dropdownOption", "searchByLabel", "isRequired"], [3, "isValueSelected", "onRemoveFromSelection", "formGroup", "formControlName", "controlLabel", "dropdownOption", "searchByLabel", "isRequired"], [3, "isValueSelected", "onRemoveFromSelection", "formGroup", "formControlName", "controlLabel", "dropdownOption", "searchByLabel"], [3, "formGroup", "formControlName", "controlLabel", "dropdownOption", "searchByLabel"]], template: function TemplateCreateFormComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "button", 2);
    \u0275\u0275listener("click", function TemplateCreateFormComponent_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.naviagteTOtemplatelist());
    });
    \u0275\u0275elementStart(2, "p", 3);
    \u0275\u0275element(3, "img", 4);
    \u0275\u0275text(4, " Back to templates ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 5)(6, "div", 6)(7, "h1", 7);
    \u0275\u0275text(8, "Create New Templates");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "form", 8)(10, "div", 9)(11, "div", 10)(12, "div", 11)(13, "mat-label", 12);
    \u0275\u0275text(14, "Template Name");
    \u0275\u0275elementStart(15, "span", 13);
    \u0275\u0275text(16, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "mat-form-field", 14);
    \u0275\u0275element(18, "input", 15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "div", 10)(20, "div", 16)(21, "mat-label", 12);
    \u0275\u0275text(22, "Template Description");
    \u0275\u0275elementStart(23, "span", 13);
    \u0275\u0275text(24, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "mat-form-field", 14);
    \u0275\u0275element(26, "input", 17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 10)(28, "div", 16)(29, "mat-label", 12);
    \u0275\u0275text(30, "Template Content");
    \u0275\u0275elementStart(31, "span", 13);
    \u0275\u0275text(32, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "mat-form-field", 14);
    \u0275\u0275element(34, "textarea", 18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div", 10)(36, "div", 19)(37, "mat-label", 12);
    \u0275\u0275text(38, "Do you want to show this template on Chrome extension");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "mat-radio-group", 20);
    \u0275\u0275listener("change", function TemplateCreateFormComponent_Template_mat_radio_group_change_39_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onPermissionChange($event));
    });
    \u0275\u0275repeaterCreate(40, TemplateCreateFormComponent_For_41_Template, 2, 2, "mat-radio-button", 21, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(42, TemplateCreateFormComponent_Conditional_42_Template, 7, 2, "div", 22)(43, TemplateCreateFormComponent_Conditional_43_Template, 20, 4, "div", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(44, TemplateCreateFormComponent_ng_template_44_Template, 20, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(9);
    \u0275\u0275property("formGroup", ctx.createTemplateForm);
    \u0275\u0275advance(31);
    \u0275\u0275repeater(ctx.extensionPermission);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx.showEditPermissions ? 42 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.showEditPermissions ? 43 : -1);
  }
}, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatDialogContent, MatRadioGroup, MatRadioButton, PermissionDropdownComponent], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.createTemplateWrapper[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid #EAE7EE;\n  height: 100%;\n  overflow: auto;\n}\n.createTemplateWrapper[_ngcontent-%COMP%]   .createTemplateFormWrapper[_ngcontent-%COMP%] {\n  padding: 24px;\n  margin-top: 10px;\n  background-color: #fff;\n}\n.createTemplateWrapper[_ngcontent-%COMP%]   .createTemplateFormWrapper[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-top: 24px;\n}\n.createTemplateWrapper[_ngcontent-%COMP%]   .createTemplateFormWrapper[_ngcontent-%COMP%]   .managePermission[_ngcontent-%COMP%] {\n  background-color: transparent;\n  padding: 6px 12px;\n  border: 2px solid #4121B3;\n  color: #4121B3;\n  border-radius: 8px;\n}\n.createTemplateWrapper[_ngcontent-%COMP%]   .createTemplateFormWrapper[_ngcontent-%COMP%]   .managePermission[_ngcontent-%COMP%]:disabled {\n  border: none;\n}\n.createTemplateWrapper[_ngcontent-%COMP%]   .createTemplateFormWrapper[_ngcontent-%COMP%]   .saveAsDraft[_ngcontent-%COMP%] {\n  background-color: #4121B3;\n  padding: 6px 12px;\n  color: #fff;\n  border-radius: 8px;\n  border: none;\n}\n.createTemplateWrapper[_ngcontent-%COMP%]   .modalHeader[_ngcontent-%COMP%] {\n  border-bottom: 1px solid;\n}\n.createTemplateModalWrapper[_ngcontent-%COMP%]   .modalHeader[_ngcontent-%COMP%], \n.createTemplateModalWrapper[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%] {\n  padding: 12px 10px;\n}\n.createTemplateModalWrapper[_ngcontent-%COMP%]   .globalNote[_ngcontent-%COMP%] {\n  margin-top: 12px;\n}\n.createTemplateModalWrapper[_ngcontent-%COMP%]   .createTemplateForm[_ngcontent-%COMP%] {\n  padding: 24px;\n  border-top: 1px solid #E3DFE7;\n  border-bottom: 1px solid #E3DFE7;\n}\n.permission[_ngcontent-%COMP%] {\n  border-top: 2px solid #E3DFE7;\n}\n.createTemplateForm[_ngcontent-%COMP%]   .custom-label[_ngcontent-%COMP%] {\n  display: block;\n  color: #A5666C;\n}\n.createTemplateForm[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.createTemplateForm[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-form-field-infix[_ngcontent-%COMP%] {\n  padding: 0;\n}\n.createTemplateForm[_ngcontent-%COMP%]   .custom-form-control[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 1px solid #DBD6E1 !important;\n  outline: none;\n  border-radius: 8px;\n  background: #FCFCFD;\n  padding: 10px 12px;\n  font-size: 1.4rem !important;\n  font-weight: 400 !important;\n  color: #000 !important;\n}\n  .mat-mdc-form-field-infix {\n  min-height: 0px !important;\n  padding: 0px !important;\n}\n.ctaWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  background-color: #ccc !important;\n  color: #888 !important;\n  cursor: not-allowed !important;\n  pointer-events: none !important;\n  opacity: 0.6;\n}\n.ctaWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled:hover {\n  background-color: #ccc !important;\n  color: #888 !important;\n}\n.ctaWrapper[_ngcontent-%COMP%] {\n  gap: 8px;\n}\n.ctaWrapper[_ngcontent-%COMP%]   .cancelBtn[_ngcontent-%COMP%] {\n  border: 2px solid #4121B3;\n  background-color: transparent;\n  color: #4121B3;\n  padding: 10px 8px;\n  border-radius: 8px;\n}\n.ctaWrapper[_ngcontent-%COMP%]   .save[_ngcontent-%COMP%] {\n  background-color: #4121B3;\n  color: #fff;\n  border: none;\n  padding: 12px 23px;\n  border-radius: 8px;\n}\n.ctaWrapper[_ngcontent-%COMP%]   .edit[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.editTemplateWrapper[_ngcontent-%COMP%]   .editFormField[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 1px solid #DBD6E1 !important;\n  border-radius: 8px;\n  background: #FCFCFD;\n  padding: 10px 12px;\n  font-size: 1.4rem !important;\n  font-weight: 400 !important;\n  color: #000 !important;\n}\n.backButton[_ngcontent-%COMP%] {\n  padding: 11px;\n  background-color: #4121B3;\n  color: #fff;\n  border-radius: 8px;\n}'] });
var TemplateCreateFormComponent = _TemplateCreateFormComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TemplateCreateFormComponent, [{
    type: Component,
    args: [{ selector: "app-template-create-form", imports: [SharedModule, PermissionDropdownComponent], template: `<div class="createTemplateWrapper">\r
    <button class="btn" (click)="naviagteTOtemplatelist()">\r
        <p class="subtitle-medium mb-0 d-flex align-items-center">\r
            <img src="assets/icons/backbtn.svg" alt="backbtn" class="me-3">\r
            Back to templates\r
        </p>\r
    </button>\r
    <div class="createTemplateFormWrapper">\r
        <div class="d-flex justify-content-between align-items-center">\r
            <h1 class="headline-medium mb-3">Create New Templates</h1>\r
        </div>\r
\r
        <form class="createTemplateForm" [formGroup]="createTemplateForm">\r
            <div class="row">\r
                <div class="col-12">\r
                    <div class="form-control-group">\r
                        <mat-label class="custom-label body-medium">Template Name<span\r
                                class="text-danger">*</span></mat-label>\r
                        <mat-form-field appearance="outline" class="custom-form-field mt-3">\r
                            <input type="text" name="name" id="name" matInput class="custom-form-control body"\r
                                formControlName="name" placeholder="Template Name">\r
                        </mat-form-field>\r
                    </div>\r
                </div>\r
                <div class="col-12">\r
                    <div class="form-control-group mt-4">\r
                        <mat-label class="custom-label body-medium">Template Description<span\r
                                class="text-danger">*</span></mat-label>\r
                        <mat-form-field appearance="outline" class="custom-form-field mt-3">\r
                            <input type="text" name="description" id="description" matInput\r
                                class="custom-form-control body" formControlName="description"\r
                                placeholder="Template Description">\r
                        </mat-form-field>\r
                    </div>\r
                </div>\r
                <div class="col-12">\r
                    <div class="form-control-group  mt-4">\r
                        <mat-label class="custom-label body-medium">Template Content<span\r
                                class="text-danger">*</span></mat-label>\r
                        <mat-form-field appearance="outline" class="custom-form-field mt-3">\r
                            <textarea name="content" id="content" class="custom-form-control body" matInput\r
                                formControlName="content" placeholder="Template Content" rows="10"></textarea>\r
                        </mat-form-field>\r
                    </div>\r
                </div>\r
                <div class="col-12">\r
                    <div class="form-control-group mt-4 gap-4">\r
                        <mat-label class="custom-label body-medium">Do you want to show this template on Chrome\r
                            extension</mat-label>\r
                        <mat-radio-group aria-labelledby="example-radio-group-label" class="custom-form-field"\r
                            formControlName="is_web_extension" color="primary" (change)="onPermissionChange($event)">\r
                            @for (permission of extensionPermission; track permission) {\r
                            <mat-radio-button class="example-radio-button pr-2" [value]="permission">\r
                                {{ permission }}\r
                            </mat-radio-button>\r
                            }\r
                        </mat-radio-group>\r
                    </div>\r
                </div>\r
            </div>\r
            @if (!showEditPermissions) {\r
            <div class="ctaWrapper">\r
                <button class="managePermission" (click)="setPermission()" [disabled]="createTemplateForm.invalid">\r
                    <p class="mb-0 body-medium">Manage Permissions & Access</p>\r
                </button>\r
                <button class="saveAsDraft" (click)="saveAsDraft()" [disabled]="createTemplateForm.invalid">\r
                    <p class="mb-0 body-medium">Save as Draft</p>\r
                </button>\r
            </div>\r
            }\r
            @if (showEditPermissions) {\r
            <div class="permission">\r
                <div class="editTemplateWrapper mt-4">\r
                    <!-- <p class="managePermission"> -->\r
                    <div class="d-flex align-items-center justify-content-between">\r
                        <p class="mb-0 headline-medium">Manage Permissions & Access</p>\r
                        <button class="edit btn" (click)="editPermission()">\r
                            <img src="../../../assets/icons/edit.svg" alt="edit">\r
                        </button>\r
                    </div>\r
                    <div class="row mt-2">\r
                        @if(patchTemplatePermission){\r
                        <div class="col-12">\r
                            <p class="custom-label body-medium">Template Permission</p>\r
                            <div class="editFormField mt-3">\r
                                <span>{{patchTemplatePermission}}</span>\r
\r
                            </div>\r
                        </div>\r
                        }\r
                        <div class="row mt-2">\r
                            @if(patchOraginationDropdown &&\r
                            patchOraginationDropdown.length >\r
                            0){\r
                            <div class="col-12">\r
                                <p class="custom-label body-medium">Template Access to organisation </p>\r
                                <div class="editFormField mt-3">\r
                                    @for (data of patchOraginationDropdown; track $index) {\r
                                    <span>{{ data.full_name || data.name}},</span>\r
                                    }\r
                                </div>\r
                            </div>\r
                            }\r
\r
                            @if(patchSpealDropdown &&\r
                            patchSpealDropdown.length >\r
                            0){\r
                            <div class="col-12 mt-2">\r
                                <p class="custom-label body-medium">Template Access to specialities </p>\r
                                <div class="editFormField mt-3">\r
                                    @for (data of patchSpealDropdown; track $index) {\r
                                    <span>{{ data.full_name || data.name}},</span>\r
                                    }\r
                                </div>\r
                            </div>\r
                            }\r
\r
                            @if(patchDoctorDropdown &&\r
                            patchDoctorDropdown.length >\r
                            0){\r
                            <div class="col-12 mt-2">\r
                                <p class="custom-label body-medium">Doctors</p>\r
                                <div class="editFormField mt-3">\r
                                    @for (doctorData of patchDoctorDropdown; track $index) {\r
                                    <span>{{ doctorData.full_name || doctorData.name}},</span>\r
                                    }\r
                                </div>\r
                            </div>\r
                            }\r
\r
                        </div>\r
                    </div>\r
                </div>\r
                <div class="ctaWrapper d-flex align-items-center justify-content-end">\r
                    <button class="cancelBtn" (click)="saveAsDraft()">\r
                        <p class=" mb-0 body">Save as draft</p>\r
                    </button>\r
                    <button class="save" (click)="createTemplatePayload()">\r
                        <p class=" mb-0 body">Publish</p>\r
                    </button>\r
                </div>\r
            </div>\r
            }\r
        </form>\r
    </div>\r
    <!-- </ng-template> -->\r
    <ng-template #createTemplate>\r
        <div class="createTemplateModalWrapper">\r
            <div class="modalHeader d-flex align-items-center justify-content-between">\r
                <h1 class="headline-medium">Manage Permissions & Access</h1>\r
                <button class="closeBtn btn" id="closeDelete" (click)="closeDialog()">\r
                    <img src="assets/icons/close.svg" />\r
                </button>\r
            </div>\r
            <form class="createTemplateForm" [formGroup]="templatePermissionForm" matDialogContent>\r
                <div class="row">\r
                    @if (authService.loginRole === loginRole.ROLE_A || authService.loginRole === loginRole.ROLE_O) {\r
                    <div class="col-12">\r
                        <div class="form-control-group">\r
                            <mat-label class="custom-label body-medium">\r
                                Template Permission<span class="text-danger">*</span>\r
                            </mat-label>\r
                            <mat-radio-group aria-labelledby="example-radio-group-label" class="custom-form-field"\r
                                formControlName="template_type" color="primary" (change)="onPermissionChange($event)">\r
                                @for (permission of templatePermission; track permission) {\r
                                <mat-radio-button class="example-radio-button pr-2" [value]="permission">\r
                                    {{ permission }}\r
                                </mat-radio-button>\r
                                }\r
                            </mat-radio-group>\r
                        </div>\r
                    </div>\r
                    }\r
                    @switch (templatePermissionForm.value.template_type) {\r
\r
                    @case ('Global') {\r
                    <div class="form-control-group">\r
                        <p class="body-bold globalNote">Note : <span class="subtitle">This template can be access by\r
                                everyone.</span></p>\r
                    </div>\r
                    }\r
                    @case ('Doctor') {\r
                    <div class="col-12">\r
                        <app-permission-dropdown [formGroup]="templatePermissionForm"\r
                            [formControlName]="'visibility_to'" [controlLabel]="'Select Doctor'"\r
                            [dropdownOption]="doctorList" [searchByLabel]="'search by doctor name'"\r
                         [isRequired]="true"></app-permission-dropdown>\r
\r
                        <p class="body-bold globalNote">Note : <span class="subtitle">By default, all doctors under this\r
                                category will have access. To limit access, manually select specific doctors\r
                                below.</span></p>\r
                    </div>\r
                    }\r
                    @case ('Organisation') {\r
                    <app-permission-dropdown [formGroup]="templatePermissionForm" [formControlName]="'organisations'"\r
                        [controlLabel]="'Select Organizations'" [dropdownOption]="organizationList"\r
                        [searchByLabel]="'search by organization name'"\r
                        (isValueSelected)="onOrganisationSelected($event)"\r
                        [isRequired]="true" (onRemoveFromSelection)="onOrganisationRemoved($event)">\r
                    </app-permission-dropdown>\r
\r
                    @if (orgSelectedSpecialities && orgSelectedSpecialities.length > 0) {\r
                    <app-permission-dropdown [formGroup]="templatePermissionForm" [formControlName]="'specialities'"\r
                        [controlLabel]="'Select Speciality'" [dropdownOption]="orgSelectedSpecialities"\r
                        [searchByLabel]="'search by specialty name'" (isValueSelected)="onSpecialitySelected($event)" (onRemoveFromSelection)="onSpecialityRemovedSelected($event)">\r
                    </app-permission-dropdown>\r
                    <app-permission-dropdown [formGroup]="templatePermissionForm" [formControlName]="'visibility_to'"\r
                        [controlLabel]="'Select Doctor'" [dropdownOption]="orgSelectedDoctors"\r
                        [searchByLabel]="'search by doctor name'">\r
                    </app-permission-dropdown>\r
                    }\r
                    <p class="body-bold globalNote">Note : <span class="subtitle">By default, all doctors under this\r
                            category will have access. To limit access, manually select specific doctors.</span></p>\r
                    }\r
\r
                    @case ('Speciality') {\r
                    <app-permission-dropdown [formGroup]="templatePermissionForm" [formControlName]="'specialities'"\r
                        [controlLabel]="'Select Speciality'" [dropdownOption]="specialityList"\r
                        [searchByLabel]="'search by Speciality name'" (isValueSelected)="onSpecialityChanged($event)"\r
                        [isRequired]="true" (onRemoveFromSelection)="onSpecialityRemoved($event)"></app-permission-dropdown>\r
                    @if(orgSelectedDoctors && orgSelectedDoctors.length > 0){\r
                    <app-permission-dropdown [formGroup]="templatePermissionForm" [formControlName]="'visibility_to'"\r
                        [controlLabel]="'Select Doctor'" [dropdownOption]="orgSelectedDoctors"\r
                        [searchByLabel]="'search by doctor name'"></app-permission-dropdown>\r
                    }\r
                    <p class="body-bold globalNote">Note : <span class="subtitle">By default, all doctors under this\r
                            category will have access. To limit access, manually select specific doctors below.</span>\r
                    </p>\r
                    }\r
                    }\r
                </div>\r
            </form>\r
            <div class="ctaWrapper d-flex align-items-center justify-content-end">\r
                <button class="cancelBtn" (click)="closeDialog()">\r
                    <p class=" mb-0 body">Cancel</p>\r
                </button>\r
                <button class="save" (click)="savePermissions()" [disabled]="templatePermissionForm.invalid">\r
                    <p class=" mb-0 body">Save</p>\r
                </button>\r
            </div>\r
        </div>\r
    </ng-template>\r
</div>`, styles: ['/* src/app/template-management/template-create-form/template-create-form.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.createTemplateWrapper {\n  background-color: #F2F0F4;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid #EAE7EE;\n  height: 100%;\n  overflow: auto;\n}\n.createTemplateWrapper .createTemplateFormWrapper {\n  padding: 24px;\n  margin-top: 10px;\n  background-color: #fff;\n}\n.createTemplateWrapper .createTemplateFormWrapper .ctaWrapper {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-top: 24px;\n}\n.createTemplateWrapper .createTemplateFormWrapper .managePermission {\n  background-color: transparent;\n  padding: 6px 12px;\n  border: 2px solid #4121B3;\n  color: #4121B3;\n  border-radius: 8px;\n}\n.createTemplateWrapper .createTemplateFormWrapper .managePermission:disabled {\n  border: none;\n}\n.createTemplateWrapper .createTemplateFormWrapper .saveAsDraft {\n  background-color: #4121B3;\n  padding: 6px 12px;\n  color: #fff;\n  border-radius: 8px;\n  border: none;\n}\n.createTemplateWrapper .modalHeader {\n  border-bottom: 1px solid;\n}\n.createTemplateModalWrapper .modalHeader,\n.createTemplateModalWrapper .ctaWrapper {\n  padding: 12px 10px;\n}\n.createTemplateModalWrapper .globalNote {\n  margin-top: 12px;\n}\n.createTemplateModalWrapper .createTemplateForm {\n  padding: 24px;\n  border-top: 1px solid #E3DFE7;\n  border-bottom: 1px solid #E3DFE7;\n}\n.permission {\n  border-top: 2px solid #E3DFE7;\n}\n.createTemplateForm .custom-label {\n  display: block;\n  color: #A5666C;\n}\n.createTemplateForm .custom-form-field {\n  width: 100%;\n}\n.createTemplateForm .custom-form-field .mat-mdc-form-field-infix {\n  padding: 0;\n}\n.createTemplateForm .custom-form-control {\n  width: 100%;\n  border: 1px solid #DBD6E1 !important;\n  outline: none;\n  border-radius: 8px;\n  background: #FCFCFD;\n  padding: 10px 12px;\n  font-size: 1.4rem !important;\n  font-weight: 400 !important;\n  color: #000 !important;\n}\n::ng-deep .mat-mdc-form-field-infix {\n  min-height: 0px !important;\n  padding: 0px !important;\n}\n.ctaWrapper button:disabled {\n  background-color: #ccc !important;\n  color: #888 !important;\n  cursor: not-allowed !important;\n  pointer-events: none !important;\n  opacity: 0.6;\n}\n.ctaWrapper button:disabled:hover {\n  background-color: #ccc !important;\n  color: #888 !important;\n}\n.ctaWrapper {\n  gap: 8px;\n}\n.ctaWrapper .cancelBtn {\n  border: 2px solid #4121B3;\n  background-color: transparent;\n  color: #4121B3;\n  padding: 10px 8px;\n  border-radius: 8px;\n}\n.ctaWrapper .save {\n  background-color: #4121B3;\n  color: #fff;\n  border: none;\n  padding: 12px 23px;\n  border-radius: 8px;\n}\n.ctaWrapper .edit img {\n  cursor: pointer;\n}\n.editTemplateWrapper .editFormField {\n  width: 100%;\n  border: 1px solid #DBD6E1 !important;\n  border-radius: 8px;\n  background: #FCFCFD;\n  padding: 10px 12px;\n  font-size: 1.4rem !important;\n  font-weight: 400 !important;\n  color: #000 !important;\n}\n.backButton {\n  padding: 11px;\n  background-color: #4121B3;\n  color: #fff;\n  border-radius: 8px;\n}\n'] }]
  }], () => [{ type: Router }], { createTemplate: [{
    type: ViewChild,
    args: ["createTemplate", { static: true }]
  }], changeToCommunity: [{
    type: ViewChild,
    args: ["changeToCommunity", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TemplateCreateFormComponent, { className: "TemplateCreateFormComponent", filePath: "src/app/template-management/template-create-form/template-create-form.component.ts", lineNumber: 29 });
})();
export {
  TemplateCreateFormComponent
};
