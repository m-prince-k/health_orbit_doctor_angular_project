import {
  DoctorService
} from "./chunk-3MBIAXQN.js";
import {
  emailValidator,
  mustMatch,
  onlyNumAllowed,
  passStrenValidator,
  spaceNotAllowed
} from "./chunk-KAOTVO76.js";
import {
  RoleCode
} from "./chunk-GS46VU7W.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogClose,
  MatDialogRef,
  MatError,
  MatFormField,
  MatIcon,
  MatInput,
  MatLabel,
  MatOption,
  MatSelect,
  MatSuffix,
  NgControlStatus,
  NgControlStatusGroup,
  SharedModule,
  ToasterService,
  Validators,
  ɵNgNoValidate
} from "./chunk-6KKJVXVL.js";
import {
  Router
} from "./chunk-6I2U4332.js";
import {
  Component,
  Inject,
  Optional,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-BHQEO4K2.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-CIDBZ36H.js";

// src/app/home/admin/create-organisation/create-organisation.component.ts
function CreateOrganisationComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 13);
    \u0275\u0275text(1, "Organisation Name is required");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 13);
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 13);
    \u0275\u0275text(1, "Invalid Email");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 18);
    \u0275\u0275text(1, "Confirm Password is required");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 13);
    \u0275\u0275text(1, "Your password is weak");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 18);
    \u0275\u0275text(1, "Password should be greater than 12 characters!");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 18);
    \u0275\u0275text(1, "Password can not exceed 20 characters");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 18);
    \u0275\u0275text(1, "Space not allowed");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 18);
    \u0275\u0275text(1, "Confirm Password is required");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 13);
    \u0275\u0275text(1, "Your password is weak");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 18);
    \u0275\u0275text(1, "Password & Confirm Password must be same!");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_For_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const country_r1 = ctx.$implicit;
    \u0275\u0275property("value", country_r1 == null ? null : country_r1.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(country_r1 == null ? null : country_r1.name);
  }
}
function CreateOrganisationComponent_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 13);
    \u0275\u0275text(1, "Country is required");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 13);
    \u0275\u0275text(1, "Phone Number is required");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 13);
    \u0275\u0275text(1, "Only Numbers allowed");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 13);
    \u0275\u0275text(1, "Minimum length should be 10 digits");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 13);
    \u0275\u0275text(1, "Maximum length should be 10 digits");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 13);
    \u0275\u0275text(1, "Address is required");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_77_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function CreateOrganisationComponent_Conditional_77_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateOrganisation());
    });
    \u0275\u0275text(1, "Update Details");
    \u0275\u0275elementEnd();
  }
}
function CreateOrganisationComponent_Conditional_78_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function CreateOrganisationComponent_Conditional_78_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.createOrganisation());
    });
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
var _CreateOrganisationComponent = class _CreateOrganisationComponent {
  constructor(data) {
    this.data = data;
    this.commonService = inject(DoctorService);
    this.toasterService = inject(ToasterService);
    this.modalService = inject(MatDialog);
    this.idEditForm = false;
    this.isPasswordVisible = false;
    this.isConfirmPasswordVisible = false;
    this.router = inject(Router);
    this.countryList = [
      { name: "United States of America", code: "+1" },
      { name: "United Arab Emirates", code: "+971" },
      { name: "United Kingdom", code: "+44" },
      { name: "India", code: "+91" },
      { name: "Singapore", code: "+65" },
      { name: "Indonesia", code: "+62" },
      { name: "European Union", code: "" }
    ];
    this.dialogRef = inject(MatDialogRef, {
      optional: true
    });
    if (this.data && this.data.isEdit) {
      this.idEditForm = this.data.isEdit;
      this.orgId = this.data.organisationId;
    }
  }
  ngOnInit() {
    this.initForm();
    if (this.idEditForm) {
      this.patchValue();
      this.createOrgainsationForm.get("password")?.removeValidators([Validators.required]);
      this.createOrgainsationForm.get("cPassword")?.removeValidators([Validators.required]);
    }
  }
  patchValue() {
    this.fetchDetailsForEdit();
  }
  fetchDetailsForEdit() {
    this.commonService.retrieveDoctorHistory({}, this.orgId).subscribe({
      next: (response) => {
        if (response) {
          this.patchValueOnEdit = {
            full_name: response?.data?.full_name,
            email: response?.data?.email,
            password: "",
            contact_no: response?.data?.contact_no,
            country: response?.data?.country_name,
            address: response?.data?.address,
            country_code: response?.data?.country_code
          };
          this.createOrgainsationForm.patchValue(this.patchValueOnEdit);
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
  initForm() {
    this.createOrgainsationForm = new FormGroup({
      full_name: new FormControl("", [Validators.required]),
      email: new FormControl("", [Validators.required, emailValidator]),
      contact_no: new FormControl("", [
        Validators.required,
        onlyNumAllowed,
        Validators.minLength(10),
        Validators.maxLength(10)
      ]),
      country: new FormControl("", [Validators.required]),
      address: new FormControl("", [Validators.required]),
      // country_code: new FormControl(''),
      password: new FormControl("", [
        Validators.required,
        passStrenValidator,
        Validators.minLength(12),
        Validators.maxLength(20),
        spaceNotAllowed
      ]),
      cPassword: new FormControl("", [Validators.required])
    }, {
      validators: mustMatch("password", "cPassword")
    });
  }
  updateFormforAdmin() {
    this.createOrgainsationForm.get("password")?.removeValidators(Validators.required);
  }
  createOrganisation() {
    if (this.createOrgainsationForm.valid) {
      const country = this.createOrgainsationForm.get("country")?.value;
      const country_code = this.countryList.find((el) => el?.name === country)?.code;
      const payload = __spreadProps(__spreadValues({}, this.createOrgainsationForm.value), {
        country_code,
        role_id: RoleCode.ROLE_O
      });
      this.commonService.createUser(payload).subscribe({
        next: (response) => {
          if (response) {
            const data = response;
            if (data.status === 200) {
              this.toasterService.showToaster({
                title: "Success",
                message: "Organisation created Successfully"
              }, "success-light");
              this.createOrgainsationForm.reset();
              this.dialogRef?.close(true);
            } else {
              this.toasterService.showToaster({
                title: "Error",
                message: data.message
              }, "error-light");
            }
          }
        },
        error: (err) => {
          this.toasterService.showToaster({
            title: "Error",
            message: err?.error?.message
          }, "error-light");
        }
      });
    } else {
      this.createOrgainsationForm.markAllAsTouched();
      this.createOrgainsationForm.markAsDirty();
      this.toasterService.showToaster({
        title: "Error",
        message: "Please fill out the form correctly before submitting."
      }, "error-light");
    }
  }
  updateOrganisation() {
    if (this.createOrgainsationForm.valid) {
      const country = this.createOrgainsationForm.get("country")?.value;
      const country_code = this.countryList.find((el) => el?.name === country)?.code;
      const payload = __spreadProps(__spreadValues({}, this.createOrgainsationForm.value), {
        country_code,
        role_id: RoleCode.ROLE_O
      });
      this.commonService.updateUser(payload, this.orgId).subscribe({
        next: (response) => {
          if (response) {
            const data = response;
            if (data.status === 200) {
              this.toasterService.showToaster({
                title: "Success",
                message: data.message
              }, "success-light");
              this.createOrgainsationForm.reset();
              this.dialogRef?.close(true);
            } else {
              this.toasterService.showToaster({
                title: "Error",
                message: data.message
              }, "error-light");
            }
          }
        },
        error: (err) => {
          this.toasterService.showToaster({
            title: "Error",
            message: err?.error?.message
          }, "error-light");
        }
      });
    } else {
      this.createOrgainsationForm.markAllAsTouched();
      this.createOrgainsationForm.markAsDirty();
      this.toasterService.showToaster({
        title: "Error",
        message: "Please fill out the form correctly before submitting."
      }, "error-light");
    }
  }
  closeModel(value) {
    this.dialogRef?.close(value);
  }
};
_CreateOrganisationComponent.\u0275fac = function CreateOrganisationComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CreateOrganisationComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA, 8));
};
_CreateOrganisationComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CreateOrganisationComponent, selectors: [["app-create-organisation"]], decls: 79, vars: 26, consts: [[1, "organisationWrapper"], [1, "container"], [1, "organisationForm"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "btn", 3, "click", "mat-dialog-close"], [3, "formGroup"], [1, "patientCard"], [1, "row"], [1, "col-12", "col-sm-12", "col-md-", "12", "col-lg-12", "my-2"], [1, "form-group"], [1, "control-label"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "Organisation name", "formControlName", "full_name", "autocomplete", "off"], [1, "error-msg", "mt-2"], ["matInput", "", "type", "email", "placeholder", "Email", "formControlName", "email", "autocomplete", "off"], [1, "col-6", "col-sm-6", "col-md-6", "col-lg-6", "my-2"], ["matInput", "", "type", "password", "placeholder", "Password", "formControlName", "password", "autocomplete", "off", 3, "type"], ["matSuffix", "", 3, "click"], [1, "error-msg"], ["matInput", "", "type", "password", "placeholder", "Confirm password", "formControlName", "cPassword", "autocomplete", "off", 3, "type"], [1, "row", "my-2"], [1, "col-12", "col-sm-12", "col-md-6", "col-lg-6"], ["formControlName", "country", "placeholder", "Select country"], [3, "value"], ["matInput", "", "placeholder", "Phone number", "formControlName", "contact_no", "autocomplete", "off"], [1, "col-12", "col-sm-12", "col-md-12", "col-lg-12"], ["matInput", "", "placeholder", " Address", "formControlName", "address", "rows", "4"], [1, "submit-btn", "btn"], [1, "submit-btn", "btn", 3, "click"]], template: function CreateOrganisationComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h2", 3);
    \u0275\u0275text(4);
    \u0275\u0275elementStart(5, "button", 4);
    \u0275\u0275listener("click", function CreateOrganisationComponent_Template_button_click_5_listener() {
      return ctx.closeModel(false);
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "form", 5)(9, "div", 6)(10, "div", 7)(11, "div", 8)(12, "div", 9)(13, "mat-label", 10);
    \u0275\u0275text(14, "Organisation Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-form-field", 11);
    \u0275\u0275element(16, "input", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, CreateOrganisationComponent_Conditional_17_Template, 2, 0, "mat-error", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 8)(19, "div", 9)(20, "mat-label", 10);
    \u0275\u0275text(21, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "mat-form-field", 11);
    \u0275\u0275element(23, "input", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, CreateOrganisationComponent_Conditional_24_Template, 2, 0, "mat-error", 13)(25, CreateOrganisationComponent_Conditional_25_Template, 2, 0, "mat-error", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 15)(27, "div", 9)(28, "mat-label", 10);
    \u0275\u0275text(29, "Create Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "mat-form-field", 11);
    \u0275\u0275element(31, "input", 16);
    \u0275\u0275elementStart(32, "mat-icon", 17);
    \u0275\u0275listener("click", function CreateOrganisationComponent_Template_mat_icon_click_32_listener() {
      return ctx.isPasswordVisible = !ctx.isPasswordVisible;
    });
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(34, CreateOrganisationComponent_Conditional_34_Template, 2, 0, "mat-error", 18)(35, CreateOrganisationComponent_Conditional_35_Template, 2, 0, "mat-error", 13)(36, CreateOrganisationComponent_Conditional_36_Template, 2, 0, "mat-error", 18)(37, CreateOrganisationComponent_Conditional_37_Template, 2, 0, "mat-error", 18)(38, CreateOrganisationComponent_Conditional_38_Template, 2, 0, "mat-error", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 15)(40, "div", 9)(41, "mat-label", 10);
    \u0275\u0275text(42, "Confirm Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "mat-form-field", 11);
    \u0275\u0275element(44, "input", 19);
    \u0275\u0275elementStart(45, "mat-icon", 17);
    \u0275\u0275listener("click", function CreateOrganisationComponent_Template_mat_icon_click_45_listener() {
      return ctx.isConfirmPasswordVisible = !ctx.isConfirmPasswordVisible;
    });
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(47, CreateOrganisationComponent_Conditional_47_Template, 2, 0, "mat-error", 18)(48, CreateOrganisationComponent_Conditional_48_Template, 2, 0, "mat-error", 13)(49, CreateOrganisationComponent_Conditional_49_Template, 2, 0, "mat-error", 18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(50, "div", 20)(51, "div", 21)(52, "div", 9)(53, "mat-label", 10);
    \u0275\u0275text(54, "Country");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "mat-form-field", 11)(56, "mat-select", 22);
    \u0275\u0275repeaterCreate(57, CreateOrganisationComponent_For_58_Template, 2, 2, "mat-option", 23, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(59, CreateOrganisationComponent_Conditional_59_Template, 2, 0, "mat-error", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "div", 21)(61, "div", 9)(62, "mat-label", 10);
    \u0275\u0275text(63, "Phone Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "mat-form-field", 11);
    \u0275\u0275element(65, "input", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275template(66, CreateOrganisationComponent_Conditional_66_Template, 2, 0, "mat-error", 13)(67, CreateOrganisationComponent_Conditional_67_Template, 2, 0, "mat-error", 13)(68, CreateOrganisationComponent_Conditional_68_Template, 2, 0, "mat-error", 13)(69, CreateOrganisationComponent_Conditional_69_Template, 2, 0, "mat-error", 13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(70, "div", 20)(71, "div", 25)(72, "mat-label", 10);
    \u0275\u0275text(73, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "mat-form-field", 11);
    \u0275\u0275element(75, "textarea", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275template(76, CreateOrganisationComponent_Conditional_76_Template, 2, 0, "mat-error", 13);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(77, CreateOrganisationComponent_Conditional_77_Template, 2, 0, "button", 27)(78, CreateOrganisationComponent_Conditional_78_Template, 2, 0, "button", 27);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    let tmp_8_0;
    let tmp_9_0;
    let tmp_10_0;
    let tmp_11_0;
    let tmp_12_0;
    let tmp_15_0;
    let tmp_16_0;
    let tmp_17_0;
    let tmp_19_0;
    let tmp_20_0;
    let tmp_21_0;
    let tmp_22_0;
    let tmp_23_0;
    let tmp_24_0;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", ctx.idEditForm ? "Update" : "Create", " Organisation ", ctx.idEditForm ? "Details" : "", " ");
    \u0275\u0275advance();
    \u0275\u0275property("mat-dialog-close", true);
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx.createOrgainsationForm);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(((tmp_3_0 = ctx.createOrgainsationForm.get("full_name")) == null ? null : tmp_3_0.hasError("required")) && ((tmp_3_0 = ctx.createOrgainsationForm.get("full_name")) == null ? null : tmp_3_0.touched) ? 17 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(((tmp_4_0 = ctx.createOrgainsationForm.get("email")) == null ? null : tmp_4_0.hasError("required")) && ((tmp_4_0 = ctx.createOrgainsationForm.get("email")) == null ? null : tmp_4_0.touched) ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_5_0 = ctx.createOrgainsationForm.get("email")) == null ? null : tmp_5_0.hasError("email")) && ((tmp_5_0 = ctx.createOrgainsationForm.get("email")) == null ? null : tmp_5_0.touched) ? 25 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275property("type", !ctx.isPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx.isPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_8_0 = ctx.createOrgainsationForm.get("password")) == null ? null : tmp_8_0.hasError("required")) && ((tmp_8_0 = ctx.createOrgainsationForm.get("password")) == null ? null : tmp_8_0.touched) ? 34 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_9_0 = ctx.createOrgainsationForm.get("password")) == null ? null : tmp_9_0.hasError("upp")) || ((tmp_9_0 = ctx.createOrgainsationForm.get("password")) == null ? null : tmp_9_0.hasError("lowe")) || ((tmp_9_0 = ctx.createOrgainsationForm.get("password")) == null ? null : tmp_9_0.hasError("numb")) || ((tmp_9_0 = ctx.createOrgainsationForm.get("password")) == null ? null : tmp_9_0.hasError("speci")) && ((tmp_9_0 = ctx.createOrgainsationForm.get("password")) == null ? null : tmp_9_0.touched) ? 35 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_10_0 = ctx.createOrgainsationForm.get("password")) == null ? null : tmp_10_0.hasError("minlength")) ? 36 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_11_0 = ctx.createOrgainsationForm.get("password")) == null ? null : tmp_11_0.hasError("maxlength")) ? 37 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_12_0 = ctx.createOrgainsationForm.get("password")) == null ? null : tmp_12_0.hasError("space")) && ((tmp_12_0 = ctx.createOrgainsationForm.get("password")) == null ? null : tmp_12_0.touched) ? 38 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275property("type", !ctx.isConfirmPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx.isConfirmPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_15_0 = ctx.createOrgainsationForm.get("cPassword")) == null ? null : tmp_15_0.hasError("required")) && ((tmp_15_0 = ctx.createOrgainsationForm.get("cPassword")) == null ? null : tmp_15_0.touched) ? 47 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_16_0 = ctx.createOrgainsationForm.get("cPassword")) == null ? null : tmp_16_0.hasError("upp")) || ((tmp_16_0 = ctx.createOrgainsationForm.get("cPassword")) == null ? null : tmp_16_0.hasError("lowe")) || ((tmp_16_0 = ctx.createOrgainsationForm.get("cPassword")) == null ? null : tmp_16_0.hasError("numb")) || ((tmp_16_0 = ctx.createOrgainsationForm.get("cPassword")) == null ? null : tmp_16_0.hasError("speci")) && ((tmp_16_0 = ctx.createOrgainsationForm.get("cPassword")) == null ? null : tmp_16_0.touched) ? 48 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_17_0 = ctx.createOrgainsationForm.get("cPassword")) == null ? null : tmp_17_0.hasError("mustMatch")) && ((tmp_17_0 = ctx.createOrgainsationForm.get("cPassword")) == null ? null : tmp_17_0.touched) ? 49 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx.countryList);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_19_0 = ctx.createOrgainsationForm.get("country")) == null ? null : tmp_19_0.hasError("required")) && ((tmp_19_0 = ctx.createOrgainsationForm.get("country")) == null ? null : tmp_19_0.touched) ? 59 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(((tmp_20_0 = ctx.createOrgainsationForm.get("contact_no")) == null ? null : tmp_20_0.hasError("required")) && ((tmp_20_0 = ctx.createOrgainsationForm.get("contact_no")) == null ? null : tmp_20_0.touched) ? 66 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_21_0 = ctx.createOrgainsationForm.get("contact_no")) == null ? null : tmp_21_0.hasError("notNum")) && ((tmp_21_0 = ctx.createOrgainsationForm.get("contact_no")) == null ? null : tmp_21_0.touched) ? 67 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_22_0 = ctx.createOrgainsationForm.get("contact_no")) == null ? null : tmp_22_0.hasError("minlength")) && ((tmp_22_0 = ctx.createOrgainsationForm.get("contact_no")) == null ? null : tmp_22_0.touched) ? 68 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_23_0 = ctx.createOrgainsationForm.get("contact_no")) == null ? null : tmp_23_0.hasError("maxlength")) && ((tmp_23_0 = ctx.createOrgainsationForm.get("contact_no")) == null ? null : tmp_23_0.touched) ? 69 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(((tmp_24_0 = ctx.createOrgainsationForm.get("address")) == null ? null : tmp_24_0.hasError("required")) && ((tmp_24_0 = ctx.createOrgainsationForm.get("address")) == null ? null : tmp_24_0.touched) ? 76 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.idEditForm ? 77 : 78);
  }
}, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatError, MatSuffix, MatIcon, MatDialogClose, MatSelect, MatOption], styles: ["\n\n.organisationWrapper[_ngcontent-%COMP%] {\n  padding: 24px;\n  position: relative;\n}\n.organisationWrapper[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  background-color: #442BC6;\n  z-index: 99;\n  right: 0;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.organisationWrapper[_ngcontent-%COMP%]   .organisationForm[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-top: 20px;\n  flex-direction: column;\n}\n.organisationWrapper[_ngcontent-%COMP%]   .organisationForm[_ngcontent-%COMP%]   form[_ngcontent-%COMP%] {\n  flex: 0 0 50%;\n}\n.organisationWrapper[_ngcontent-%COMP%]   .patientCard[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.organisationWrapper[_ngcontent-%COMP%]   .form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.organisationWrapper[_ngcontent-%COMP%]   .control-label[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 500;\n  margin-bottom: 8px;\n  display: inline-block;\n}"] });
var CreateOrganisationComponent = _CreateOrganisationComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CreateOrganisationComponent, [{
    type: Component,
    args: [{ selector: "app-create-organisation", imports: [SharedModule], template: `<div class="organisationWrapper">\r
    <div class="container">\r
        <div class="organisationForm">\r
            <h2 class="d-flex align-items-center justify-content-between">{{idEditForm?'Update':'Create'}} Organisation {{idEditForm?'Details':''}}\r
                <button class="btn" [mat-dialog-close]="true" (click)="closeModel(false)">\r
                    <mat-icon>close</mat-icon>\r
                </button>\r
            </h2>\r
            <form [formGroup]="createOrgainsationForm">\r
                <div class="patientCard">\r
                    <div class="row">\r
                        <div class="col-12 col-sm-12 col-md- 12 col-lg-12 my-2">\r
                            <div class="form-group">\r
                                <mat-label class="control-label">Organisation Name</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput placeholder="Organisation name" formControlName="full_name"\r
                                        autocomplete="off" />\r
                                </mat-form-field>\r
                                @if(createOrgainsationForm.get('full_name')?.hasError('required') &&\r
                                createOrgainsationForm.get('full_name')?.touched){\r
                                <mat-error class="error-msg mt-2">Organisation Name is required</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-sm-12 col-md- 12 col-lg-12 my-2">\r
                            <div class="form-group">\r
                                <mat-label class="control-label">Email</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput type="email" placeholder="Email" formControlName="email"\r
                                        autocomplete="off" />\r
                                </mat-form-field>\r
                                @if(createOrgainsationForm.get('email')?.hasError('required') &&\r
                                createOrgainsationForm.get('email')?.touched){\r
                                <mat-error class="error-msg mt-2">Email is required</mat-error>\r
                                }\r
                                @if(createOrgainsationForm.get('email')?.hasError('email') &&\r
                                createOrgainsationForm.get('email')?.touched){\r
                                <mat-error class="error-msg mt-2">Invalid Email</mat-error>\r
                                }\r
\r
                            </div>\r
                        </div>\r
                        <div class="col-6 col-sm-6 col-md-6 col-lg-6 my-2">\r
                            <div class="form-group">\r
                                <mat-label class="control-label">Create Password</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput type="password" placeholder="Password" formControlName="password"\r
                                        autocomplete="off" [type]="!isPasswordVisible ? 'password' : 'text'"/>\r
                                        <mat-icon matSuffix (click)="isPasswordVisible = !isPasswordVisible">{{isPasswordVisible?\r
                                    'visibility':'visibility_off'}} </mat-icon>\r
                                </mat-form-field>\r
                                @if(createOrgainsationForm.get('password')?.hasError('required') &&\r
                                createOrgainsationForm.get('password')?.touched){\r
                                <mat-error class="error-msg">Confirm Password is required</mat-error>\r
                                }\r
                                @if(createOrgainsationForm.get('password')?.hasError('upp') ||\r
                                createOrgainsationForm.get('password')?.hasError('lowe') ||\r
                                createOrgainsationForm.get('password')?.hasError('numb') ||\r
                                createOrgainsationForm.get('password')?.hasError('speci') &&\r
                                createOrgainsationForm.get('password')?.touched){\r
                                <mat-error class="error-msg mt-2">Your password is weak</mat-error>\r
                                }\r
                                @if(createOrgainsationForm.get('password')?.hasError('minlength')){\r
                                <mat-error class="error-msg">Password should be greater than 12 characters!</mat-error>\r
                                }\r
                                @if(createOrgainsationForm.get('password')?.hasError('maxlength')){\r
                                <mat-error class="error-msg">Password can not exceed 20 characters</mat-error>\r
                                }\r
                                @if(createOrgainsationForm.get('password')?.hasError('space') &&\r
                                createOrgainsationForm.get('password')?.touched){\r
                                <mat-error class="error-msg">Space not allowed</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                        <div class="col-6 col-sm-6 col-md-6 col-lg-6 my-2">\r
                            <div class="form-group">\r
                                <mat-label class="control-label">Confirm Password</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput type="password" placeholder="Confirm password"\r
                                        formControlName="cPassword" autocomplete="off" [type]="!isConfirmPasswordVisible ? 'password' : 'text'"  />\r
                                        <mat-icon matSuffix (click)="isConfirmPasswordVisible = !isConfirmPasswordVisible">{{isConfirmPasswordVisible?\r
                        'visibility':'visibility_off'}} </mat-icon>\r
                                </mat-form-field>\r
                                @if(createOrgainsationForm.get('cPassword')?.hasError('required') &&\r
                                createOrgainsationForm.get('cPassword')?.touched){\r
                                <mat-error class="error-msg">Confirm Password is required</mat-error>\r
                                }\r
                                @if(createOrgainsationForm.get('cPassword')?.hasError('upp') ||\r
                                createOrgainsationForm.get('cPassword')?.hasError('lowe') ||\r
                                createOrgainsationForm.get('cPassword')?.hasError('numb') ||\r
                                createOrgainsationForm.get('cPassword')?.hasError('speci') &&\r
                                createOrgainsationForm.get('cPassword')?.touched){\r
                                <mat-error class="error-msg mt-2">Your password is weak</mat-error>\r
                                }\r
                                @if(createOrgainsationForm.get('cPassword')?.hasError('mustMatch') &&\r
                                createOrgainsationForm.get('cPassword')?.touched){\r
                                <mat-error class="error-msg">Password & Confirm Password must be same!</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                    </div>\r
                    <div class="row my-2">\r
                        <div class="col-12 col-sm-12 col-md-6 col-lg-6">\r
                            <div class="form-group">\r
                                <mat-label class="control-label">Country</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <mat-select formControlName="country" placeholder="Select country">\r
                                        @for (country of countryList; track $index) {\r
                                        <mat-option [value]="country?.name">{{country?.name}}</mat-option>\r
                                        }\r
                                    </mat-select>\r
                                </mat-form-field>\r
                                @if(createOrgainsationForm.get('country')?.hasError('required') &&\r
                                createOrgainsationForm.get('country')?.touched){\r
                                <mat-error class="error-msg mt-2">Country is required</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-sm-12 col-md-6 col-lg-6">\r
                            <div class="form-group">\r
                                <mat-label class="control-label">Phone Number</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput placeholder="Phone number" formControlName="contact_no"\r
                                        autocomplete="off" />\r
                                </mat-form-field>\r
                                @if(createOrgainsationForm.get('contact_no')?.hasError('required') &&\r
                                createOrgainsationForm.get('contact_no')?.touched){\r
                                <mat-error class="error-msg mt-2">Phone Number is required</mat-error>\r
                                }\r
                                @if(createOrgainsationForm.get('contact_no')?.hasError('notNum') &&\r
                                createOrgainsationForm.get('contact_no')?.touched){\r
                                <mat-error class="error-msg mt-2">Only Numbers allowed</mat-error>\r
                                }\r
                                @if(createOrgainsationForm.get('contact_no')?.hasError('minlength') &&\r
                                createOrgainsationForm.get('contact_no')?.touched){\r
                                <mat-error class="error-msg mt-2">Minimum length should be 10 digits</mat-error>\r
                                }\r
                                @if(createOrgainsationForm.get('contact_no')?.hasError('maxlength') &&\r
                                createOrgainsationForm.get('contact_no')?.touched){\r
                                <mat-error class="error-msg mt-2">Maximum length should be 10 digits</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                    \r
                    </div>\r
                    <div class="row my-2">\r
                        <div class="col-12 col-sm-12 col-md-12 col-lg-12">\r
                            <mat-label class="control-label">Address</mat-label>\r
                            <mat-form-field appearance="outline" class="form-field">\r
                                <textarea matInput placeholder=" Address" formControlName="address" rows="4"></textarea>\r
                            </mat-form-field>\r
                            @if(createOrgainsationForm.get('address')?.hasError('required') &&\r
                            createOrgainsationForm.get('address')?.touched){\r
                            <mat-error class="error-msg mt-2">Address is required</mat-error>\r
                            }\r
                        </div>\r
                    </div>\r
                </div>\r
            </form>\r
\r
            @if(this.idEditForm){\r
            <button class="submit-btn btn" (click)=" updateOrganisation()">Update Details</button>\r
            }@else {\r
            <button class="submit-btn btn" (click)="createOrganisation()">Save</button>\r
            }\r
        </div>\r
    </div>\r
</div>`, styles: ["/* src/app/home/admin/create-organisation/create-organisation.component.scss */\n.organisationWrapper {\n  padding: 24px;\n  position: relative;\n}\n.organisationWrapper .close-btn {\n  position: absolute;\n  background-color: #442BC6;\n  z-index: 99;\n  right: 0;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.organisationWrapper .organisationForm {\n  display: flex;\n  justify-content: center;\n  margin-top: 20px;\n  flex-direction: column;\n}\n.organisationWrapper .organisationForm form {\n  flex: 0 0 50%;\n}\n.organisationWrapper .patientCard {\n  margin-bottom: 12px;\n}\n.organisationWrapper .form-field {\n  width: 100%;\n}\n.organisationWrapper .control-label {\n  font-size: 16px;\n  font-weight: 500;\n  margin-bottom: 8px;\n  display: inline-block;\n}\n"] }]
  }], () => [{ type: void 0, decorators: [{
    type: Optional
  }, {
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CreateOrganisationComponent, { className: "CreateOrganisationComponent", filePath: "src/app/home/admin/create-organisation/create-organisation.component.ts", lineNumber: 30 });
})();

export {
  CreateOrganisationComponent
};
