import {
  DoctorService
} from "./chunk-3MBIAXQN.js";
import {
  emailValidator,
  mustMatch,
  passStrenValidator,
  spaceNotAllowed
} from "./chunk-KAOTVO76.js";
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
  AuthService
} from "./chunk-HMEL6CAM.js";
import {
  Router,
  TitleCasePipe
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
  ɵɵpipe,
  ɵɵpipeBind1,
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

// src/app/home/organisation/create-doctor/create-doctor.component.ts
function CreateDoctorComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 11);
    \u0275\u0275text(1, "Doctor Name is required");
    \u0275\u0275elementEnd();
  }
}
function CreateDoctorComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 11);
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function CreateDoctorComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 11);
    \u0275\u0275text(1, "Invalid Email");
    \u0275\u0275elementEnd();
  }
}
function CreateDoctorComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 11);
    \u0275\u0275text(1, "Password is required");
    \u0275\u0275elementEnd();
  }
}
function CreateDoctorComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 15);
    \u0275\u0275text(1, "Your password is weak");
    \u0275\u0275elementEnd();
  }
}
function CreateDoctorComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 11);
    \u0275\u0275text(1, "Password should be greater than 12 characters!");
    \u0275\u0275elementEnd();
  }
}
function CreateDoctorComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 11);
    \u0275\u0275text(1, "Password can not exceed 20 characters");
    \u0275\u0275elementEnd();
  }
}
function CreateDoctorComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 11);
    \u0275\u0275text(1, "Space not allowed");
    \u0275\u0275elementEnd();
  }
}
function CreateDoctorComponent_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 11);
    \u0275\u0275text(1, "Confirm Password is required");
    \u0275\u0275elementEnd();
  }
}
function CreateDoctorComponent_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 11);
    \u0275\u0275text(1, "Password & Confirm Password must be same!");
    \u0275\u0275elementEnd();
  }
}
function CreateDoctorComponent_For_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 20);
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
function CreateDoctorComponent_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 15);
    \u0275\u0275text(1, "Country is required");
    \u0275\u0275elementEnd();
  }
}
function CreateDoctorComponent_For_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "titlecase");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275property("value", item_r2.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, item_r2.name));
  }
}
function CreateDoctorComponent_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 11);
    \u0275\u0275text(1, "Specialization is required");
    \u0275\u0275elementEnd();
  }
}
function CreateDoctorComponent_Conditional_61_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "titlecase");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275property("value", item_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, item_r3.name));
  }
}
function CreateDoctorComponent_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "mat-label", 8);
    \u0275\u0275text(2, "Organization");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-form-field", 9)(4, "mat-select", 23)(5, "mat-option", 24);
    \u0275\u0275text(6, "None");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(7, CreateDoctorComponent_Conditional_61_For_8_Template, 3, 4, "mat-option", 20, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r3.organizationData);
  }
}
function CreateDoctorComponent_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function CreateDoctorComponent_Conditional_62_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.updateUser());
    });
    \u0275\u0275text(1, "Update Details");
    \u0275\u0275elementEnd();
  }
}
function CreateDoctorComponent_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function CreateDoctorComponent_Conditional_63_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.createUser());
    });
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
var _CreateDoctorComponent = class _CreateDoctorComponent {
  ngOnInit() {
    this.initForm();
    this.retrieveSpecialization();
    this.loadOrganization(this.pagination);
    if (this.idEditForm) {
      this.patchValue();
      this.createDoctorForm.get("password")?.removeValidators([Validators.required]);
      this.createDoctorForm.get("cPassword")?.removeValidators([Validators.required]);
    }
  }
  constructor(data) {
    this.data = data;
    this.doctorService = inject(DoctorService);
    this.toasterService = inject(ToasterService);
    this.modalService = inject(MatDialog);
    this.authService = inject(AuthService);
    this.dialogRef = inject(MatDialogRef, {
      optional: true
    });
    this.listingPayload = {
      search_key: "",
      search_column: "",
      page: 1,
      per_page: 9999
    };
    this.pagination = {
      search_key: "",
      search_column: "",
      page: 1,
      role_id: 1
    };
    this.specializationData = [];
    this.router = inject(Router);
    this.idEditForm = false;
    this.isPasswordVisible = false;
    this.isConfirmPasswordVisible = false;
    this.organizationData = [];
    this.countryList = [
      { name: "United States of America", code: "+1" },
      { name: "United Arab Emirates", code: "+971" },
      { name: "United Kingdom", code: "+44" },
      { name: "India", code: "+91" },
      { name: "Singapore", code: "+65" },
      { name: "Indonesia", code: "+62" },
      { name: "European Union", code: "" }
    ];
    this.featuresListing = [];
    this.featuresAcces = [];
    this.checked = true;
    this.isOrganisation = false;
    if (this.data) {
      this.idEditForm = this.data.isEdit;
      this.doctorId = this.data.doctorId;
      if (this.data.organisationId) {
        this.isOrganisation = true;
      }
    }
    if (this.authService.loginRole === "Organization") {
      this.isOrganisation = true;
    }
  }
  patchValue() {
    this.fetchDetailsForEdit();
  }
  loadFeaturesList() {
    const payload = { search_key: "", page: 1, per_page: 10, role_id: 2 };
    this.doctorService.getFeatures(payload).subscribe({
      next: (res) => {
        if (res) {
          const list = res?.data;
          if (list.length) {
            this.featuresListing = list.map((el) => {
              return __spreadProps(__spreadValues({}, el), { checked: 1 });
            });
            this.featuresAcces = list.map((el) => {
              return { feature_id: el.id, enable: 1 };
            });
          } else {
            this.featuresListing = [];
          }
        }
      }
    });
  }
  fetchDetailsForEdit() {
    this.doctorService.retrieveDoctorHistory(this.listingPayload, this.doctorId).subscribe({
      next: (response) => {
        if (response) {
          this.patchValueOnEdit = {
            fullName: response?.data?.full_name,
            email: response?.data?.email,
            password: "",
            country: response?.data?.country_name,
            specialization: response?.data?.specialities?.map((data) => data.specialization_id),
            organization: response?.data?.organization_id
          };
          if (!this.patchValueOnEdit.organization) {
            this.isOrganisation = true;
          }
          this.createDoctorForm.patchValue(this.patchValueOnEdit);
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
    this.createDoctorForm = new FormGroup({
      fullName: new FormControl("", [Validators.required]),
      email: new FormControl("", [Validators.required, emailValidator]),
      password: new FormControl("", [
        Validators.required,
        passStrenValidator,
        Validators.minLength(12),
        Validators.maxLength(20),
        spaceNotAllowed
      ]),
      specialization: new FormControl("", [Validators.required]),
      organization: new FormControl("", []),
      country: new FormControl("", [Validators.required]),
      cPassword: new FormControl("", [Validators.required])
    }, {
      validators: mustMatch("password", "cPassword")
    });
  }
  retrieveSpecialization() {
    this.doctorService.retrieveSpecialization(this.listingPayload).subscribe({
      next: (response) => {
        if (response) {
          this.specializationData = response.data?.sort((a, b) => {
            const nameA = a.name.toUpperCase();
            const nameB = b.name.toUpperCase();
            if (nameA < nameB) {
              return -1;
            }
            if (nameA > nameB) {
              return 1;
            }
            return 0;
          });
        } else {
          this.toasterService.showToaster({
            title: "Error",
            message: "Failed to retrieve specialization data."
          }, "error-light");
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
  createUser() {
    if (this.createDoctorForm.valid) {
      const password = this.createDoctorForm.get("password")?.value;
      const cPassword = this.createDoctorForm.get("cPassword")?.value;
      if (password === cPassword) {
        const payload = {
          full_name: this.createDoctorForm.get("fullName")?.value,
          email: this.createDoctorForm.get("email")?.value,
          password: this.createDoctorForm.get("password")?.value,
          role_id: 2,
          specialization: this.createDoctorForm.get("specialization")?.value.join(),
          organization_id: this.createDoctorForm.get("organization")?.value ? this.createDoctorForm.get("organization")?.value : this.data.organisationId,
          country: this.createDoctorForm.get("country")?.value,
          feature_access: JSON.stringify(this.featuresAcces)
        };
        this.doctorService.createUser(payload).subscribe({
          next: (response) => {
            const result = response;
            if (result && result.status === 200) {
              this.toasterService.showToaster({
                title: "Success",
                message: "Doctor created Successfully"
              }, "success-light");
              this.createDoctorForm.reset();
              this.dialogRef?.close(true);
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
      }
    } else {
      this.createDoctorForm.markAllAsTouched();
      this.createDoctorForm.markAsDirty();
    }
  }
  updateUser() {
    if (this.createDoctorForm.valid) {
      const password = this.createDoctorForm.get("password")?.value;
      const cPassword = this.createDoctorForm.get("cPassword")?.value;
      if (password === cPassword) {
        const payload = {
          full_name: this.createDoctorForm.get("fullName")?.value,
          email: this.createDoctorForm.get("email")?.value,
          password: this.createDoctorForm.get("password")?.value,
          role_id: 2,
          specialization: this.createDoctorForm.get("specialization")?.value.join(),
          organization_id: this.createDoctorForm.get("organization")?.value ? this.createDoctorForm.get("organization")?.value : this.data.organisationId,
          country: this.createDoctorForm.get("country")?.value,
          feature_access: JSON.stringify(this.featuresAcces)
        };
        this.doctorService.updateUser(payload, this.doctorId).subscribe({
          next: (response) => {
            const result = response;
            if (result && result.status === 200) {
              this.toasterService.showToaster({
                title: "Success",
                message: result.message
              }, "success-light");
              this.createDoctorForm.reset();
              this.dialogRef?.close(true);
            } else {
              this.toasterService.showToaster({
                title: "Error",
                message: `Error: ${result?.message || "Unknown error occurred"}`
              }, "error-light");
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
        this.toasterService.showToaster({
          title: "Error",
          message: "Password and confirm password doesn't match"
        }, "error-light");
      }
    } else {
      this.createDoctorForm.markAllAsTouched();
      this.createDoctorForm.markAsDirty();
      this.toasterService.showToaster({
        title: "Error",
        message: "Please fill out the form correctly before submitting."
      }, "error-light");
    }
  }
  selectFeatures(event, index) {
    this.featuresAcces[index].enable = event.checked ? 1 : 0;
  }
  closeModel(value) {
    this.dialogRef?.close(value);
  }
  loadOrganization(payload) {
    this.doctorService.retrieveDoctorHistory(payload).subscribe({
      next: (response) => {
        if (response) {
          this.organizationData = response?.data.map((el) => {
            return { id: el?.id, name: el?.full_name };
          });
        }
      }
    });
  }
};
_CreateDoctorComponent.\u0275fac = function CreateDoctorComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CreateDoctorComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA, 8));
};
_CreateDoctorComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CreateDoctorComponent, selectors: [["app-create-doctor"]], decls: 64, vars: 22, consts: [[1, "doctorCreateWrapper"], [1, "container"], [1, "doctorForm"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "btn", 3, "click", "mat-dialog-close"], [3, "formGroup"], [1, "patientCard", "row"], [1, "form-group", "my-3", "col-6"], [1, "control-label"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "Doctor name", "formControlName", "fullName"], [1, "error-msg"], ["matInput", "", "type", "email", "placeholder", "Email", "formControlName", "email"], ["matInput", "", "placeholder", "Password", "formControlName", "password", 3, "type"], ["matSuffix", "", 3, "click"], [1, "error-msg", "mt-2"], ["matInput", "", "placeholder", "Confirm password", "formControlName", "cPassword", 3, "type"], [1, "form-group", "my-3", "col-12"], [1, "form-group"], ["formControlName", "country", "placeholder", "Select country"], [3, "value"], ["formControlName", "specialization", "placeholder", "Select specialization", "multiple", "true"], [1, "submit-btn", "btn"], ["formControlName", "organization", "placeholder", "Select organization"], [1, "bg-light", "border", "rounded", "border-info", 3, "value"], [1, "submit-btn", "btn", 3, "click"]], template: function CreateDoctorComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h2", 3);
    \u0275\u0275text(4);
    \u0275\u0275elementStart(5, "button", 4);
    \u0275\u0275listener("click", function CreateDoctorComponent_Template_button_click_5_listener() {
      return ctx.closeModel(false);
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "form", 5)(9, "div", 6)(10, "div", 7)(11, "mat-label", 8);
    \u0275\u0275text(12, "Username");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "mat-form-field", 9);
    \u0275\u0275element(14, "input", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, CreateDoctorComponent_Conditional_15_Template, 2, 0, "mat-error", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 7)(17, "mat-label", 8);
    \u0275\u0275text(18, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-form-field", 9);
    \u0275\u0275element(20, "input", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, CreateDoctorComponent_Conditional_21_Template, 2, 0, "mat-error", 11)(22, CreateDoctorComponent_Conditional_22_Template, 2, 0, "mat-error", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 7)(24, "mat-label", 8);
    \u0275\u0275text(25, "Create Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "mat-form-field", 9);
    \u0275\u0275element(27, "input", 13);
    \u0275\u0275elementStart(28, "mat-icon", 14);
    \u0275\u0275listener("click", function CreateDoctorComponent_Template_mat_icon_click_28_listener() {
      return ctx.isPasswordVisible = !ctx.isPasswordVisible;
    });
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(30, CreateDoctorComponent_Conditional_30_Template, 2, 0, "mat-error", 11)(31, CreateDoctorComponent_Conditional_31_Template, 2, 0, "mat-error", 15)(32, CreateDoctorComponent_Conditional_32_Template, 2, 0, "mat-error", 11)(33, CreateDoctorComponent_Conditional_33_Template, 2, 0, "mat-error", 11)(34, CreateDoctorComponent_Conditional_34_Template, 2, 0, "mat-error", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 7)(36, "mat-label", 8);
    \u0275\u0275text(37, "Confirm Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "mat-form-field", 9);
    \u0275\u0275element(39, "input", 16);
    \u0275\u0275elementStart(40, "mat-icon", 14);
    \u0275\u0275listener("click", function CreateDoctorComponent_Template_mat_icon_click_40_listener() {
      return ctx.isConfirmPasswordVisible = !ctx.isConfirmPasswordVisible;
    });
    \u0275\u0275text(41);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(42, CreateDoctorComponent_Conditional_42_Template, 2, 0, "mat-error", 11)(43, CreateDoctorComponent_Conditional_43_Template, 2, 0, "mat-error", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 17)(45, "div", 18)(46, "mat-label", 8);
    \u0275\u0275text(47, "Country");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "mat-form-field", 9)(49, "mat-select", 19);
    \u0275\u0275repeaterCreate(50, CreateDoctorComponent_For_51_Template, 2, 2, "mat-option", 20, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(52, CreateDoctorComponent_Conditional_52_Template, 2, 0, "mat-error", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 17)(54, "mat-label", 8);
    \u0275\u0275text(55, "Specialization");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "mat-form-field", 9)(57, "mat-select", 21);
    \u0275\u0275repeaterCreate(58, CreateDoctorComponent_For_59_Template, 3, 4, "mat-option", 20, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(60, CreateDoctorComponent_Conditional_60_Template, 2, 0, "mat-error", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275template(61, CreateDoctorComponent_Conditional_61_Template, 9, 0, "div", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(62, CreateDoctorComponent_Conditional_62_Template, 2, 0, "button", 22)(63, CreateDoctorComponent_Conditional_63_Template, 2, 0, "button", 22);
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
    let tmp_18_0;
    let tmp_20_0;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", ctx.idEditForm ? "Update" : "Create", " Doctor ", ctx.idEditForm ? "Details" : "", " ");
    \u0275\u0275advance();
    \u0275\u0275property("mat-dialog-close", true);
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx.createDoctorForm);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(((tmp_3_0 = ctx.createDoctorForm.get("fullName")) == null ? null : tmp_3_0.hasError("required")) && ((tmp_3_0 = ctx.createDoctorForm.get("fullName")) == null ? null : tmp_3_0.touched) ? 15 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_4_0 = ctx.createDoctorForm.get("email")) == null ? null : tmp_4_0.hasError("required")) && ((tmp_4_0 = ctx.createDoctorForm.get("email")) == null ? null : tmp_4_0.touched) ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_5_0 = ctx.createDoctorForm.get("email")) == null ? null : tmp_5_0.hasError("email")) && ((tmp_5_0 = ctx.createDoctorForm.get("email")) == null ? null : tmp_5_0.touched) ? 22 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("type", !ctx.isPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx.isPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_8_0 = ctx.createDoctorForm.get("password")) == null ? null : tmp_8_0.hasError("required")) && ((tmp_8_0 = ctx.createDoctorForm.get("password")) == null ? null : tmp_8_0.touched) ? 30 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_9_0 = ctx.createDoctorForm.get("password")) == null ? null : tmp_9_0.hasError("upp")) || ((tmp_9_0 = ctx.createDoctorForm.get("password")) == null ? null : tmp_9_0.hasError("lowe")) || ((tmp_9_0 = ctx.createDoctorForm.get("password")) == null ? null : tmp_9_0.hasError("numb")) || ((tmp_9_0 = ctx.createDoctorForm.get("password")) == null ? null : tmp_9_0.hasError("speci")) && ((tmp_9_0 = ctx.createDoctorForm.get("password")) == null ? null : tmp_9_0.touched) ? 31 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_10_0 = ctx.createDoctorForm.get("password")) == null ? null : tmp_10_0.hasError("minlength")) ? 32 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_11_0 = ctx.createDoctorForm.get("password")) == null ? null : tmp_11_0.hasError("maxlength")) ? 33 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_12_0 = ctx.createDoctorForm.get("password")) == null ? null : tmp_12_0.hasError("space")) && ((tmp_12_0 = ctx.createDoctorForm.get("password")) == null ? null : tmp_12_0.touched) ? 34 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("type", !ctx.isConfirmPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx.isConfirmPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_15_0 = ctx.createDoctorForm.get("cPassword")) == null ? null : tmp_15_0.hasError("required")) && ((tmp_15_0 = ctx.createDoctorForm.get("cPassword")) == null ? null : tmp_15_0.touched) ? 42 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_16_0 = ctx.createDoctorForm.get("cPassword")) == null ? null : tmp_16_0.hasError("mustMatch")) && ((tmp_16_0 = ctx.createDoctorForm.get("cPassword")) == null ? null : tmp_16_0.touched) ? 43 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx.countryList);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_18_0 = ctx.createDoctorForm.get("country")) == null ? null : tmp_18_0.hasError("required")) && ((tmp_18_0 = ctx.createDoctorForm.get("country")) == null ? null : tmp_18_0.touched) ? 52 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx.specializationData);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_20_0 = ctx.createDoctorForm.get("specialization")) == null ? null : tmp_20_0.hasError("required")) && ((tmp_20_0 = ctx.createDoctorForm.get("specialization")) == null ? null : tmp_20_0.touched) ? 60 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx.isOrganisation ? 61 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.idEditForm ? 62 : 63);
  }
}, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatError, MatSuffix, MatIcon, MatDialogClose, MatSelect, MatOption, TitleCasePipe], styles: ["\n\n.doctorCreateWrapper[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.doctorCreateWrapper[_ngcontent-%COMP%]   .doctorForm[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-top: 20px;\n  flex-direction: column;\n  max-width: 500px;\n  margin: 0 auto;\n}\n.doctorCreateWrapper[_ngcontent-%COMP%]   .doctorForm[_ngcontent-%COMP%]   form[_ngcontent-%COMP%] {\n  flex: 0 0 50%;\n}\n.doctorCreateWrapper[_ngcontent-%COMP%]   .patientCard[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.doctorCreateWrapper[_ngcontent-%COMP%]   .form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.doctorCreateWrapper[_ngcontent-%COMP%]   .control-label[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 500;\n  margin-bottom: 8px;\n  display: inline-block;\n}\n.doctorCreateWrapper[_ngcontent-%COMP%]   .submit-btn[_ngcontent-%COMP%] {\n  border-radius: 10px;\n  font-size: 16px;\n  background: #442BC6;\n  padding: 16px;\n  color: #fff;\n  margin-top: 14px;\n}\n.doctorCreateWrapper[_ngcontent-%COMP%]   .submit-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #838D99;\n}\n.doctorCreateWrapper[_ngcontent-%COMP%]   .submit-btn[_ngcontent-%COMP%]:hover {\n  border: 1px solid #442BC6;\n  color: #442BC6;\n}"] });
var CreateDoctorComponent = _CreateDoctorComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CreateDoctorComponent, [{
    type: Component,
    args: [{ selector: "app-create-doctor", imports: [SharedModule], template: `<div class="doctorCreateWrapper">\r
    <div class="container">\r
\r
        <div class="doctorForm">\r
            <h2 class="d-flex align-items-center justify-content-between">{{idEditForm?'Update':'Create'}} Doctor\r
                {{idEditForm?'Details':''}}\r
                <button class="btn" [mat-dialog-close]="true" (click)="closeModel(false)">\r
                    <mat-icon>close</mat-icon>\r
                </button>\r
            </h2>\r
            <form [formGroup]="createDoctorForm">\r
                <div class="patientCard row">\r
                    <div class="form-group my-3 col-6">\r
                        <mat-label class="control-label">Username</mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <input matInput placeholder="Doctor name" formControlName="fullName" />\r
                        </mat-form-field>\r
                        @if(createDoctorForm.get('fullName')?.hasError('required') &&\r
                        createDoctorForm.get('fullName')?.touched){\r
                        <mat-error class="error-msg">Doctor Name is required</mat-error>\r
                        }\r
                    </div>\r
                    <div class="form-group my-3 col-6">\r
                        <mat-label class="control-label">Email</mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <input matInput type="email" placeholder="Email" formControlName="email" />\r
                        </mat-form-field>\r
                        @if(createDoctorForm.get('email')?.hasError('required') &&\r
                        createDoctorForm.get('email')?.touched){\r
                        <mat-error class="error-msg">Email is required</mat-error>\r
                        }\r
                        @if(createDoctorForm.get('email')?.hasError('email') &&\r
                        createDoctorForm.get('email')?.touched){\r
                        <mat-error class="error-msg">Invalid Email</mat-error>\r
                        }\r
\r
                    </div>\r
                    <div class="form-group my-3 col-6">\r
                        <mat-label class="control-label">Create Password</mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <input matInput placeholder="Password" formControlName="password"  [type]="!isPasswordVisible ? 'password' : 'text'"/>\r
                            <mat-icon matSuffix (click)="isPasswordVisible = !isPasswordVisible">{{isPasswordVisible?\r
                        'visibility':'visibility_off'}} </mat-icon>\r
                        </mat-form-field>\r
                        @if(createDoctorForm.get('password')?.hasError('required') &&\r
                        createDoctorForm.get('password')?.touched){\r
                        <mat-error class="error-msg">Password is required</mat-error>\r
                        }\r
                        @if(createDoctorForm.get('password')?.hasError('upp') ||\r
                        createDoctorForm.get('password')?.hasError('lowe') ||\r
                        createDoctorForm.get('password')?.hasError('numb') ||\r
                        createDoctorForm.get('password')?.hasError('speci') &&\r
                        createDoctorForm.get('password')?.touched){\r
                        <mat-error class="error-msg mt-2">Your password is weak</mat-error>\r
                        }\r
                        @if(createDoctorForm.get('password')?.hasError('minlength')){\r
                        <mat-error class="error-msg">Password should be greater than 12 characters!</mat-error>\r
                        }\r
                        @if(createDoctorForm.get('password')?.hasError('maxlength')){\r
                        <mat-error class="error-msg">Password can not exceed 20 characters</mat-error>\r
                        }\r
                        @if(createDoctorForm.get('password')?.hasError('space') &&\r
                                createDoctorForm.get('password')?.touched){\r
                                <mat-error class="error-msg">Space not allowed</mat-error>\r
                                }\r
                    </div>\r
                    <div class="form-group my-3 col-6">\r
                        <mat-label class="control-label">Confirm Password</mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <input matInput placeholder="Confirm password" formControlName="cPassword"  [type]="!isConfirmPasswordVisible ? 'password' : 'text'" />\r
                            <mat-icon matSuffix (click)="isConfirmPasswordVisible = !isConfirmPasswordVisible">{{isConfirmPasswordVisible?\r
                        'visibility':'visibility_off'}} </mat-icon>\r
                        </mat-form-field>\r
                        @if(createDoctorForm.get('cPassword')?.hasError('required') &&\r
                        createDoctorForm.get('cPassword')?.touched){\r
                        <mat-error class="error-msg">Confirm Password is required</mat-error>\r
                        }\r
                        @if(createDoctorForm.get('cPassword')?.hasError('mustMatch') &&\r
                        createDoctorForm.get('cPassword')?.touched){\r
                        <mat-error class="error-msg">Password & Confirm Password must be same!</mat-error>\r
                        }\r
                    </div>\r
                    <div class="form-group my-3 col-12">\r
                        <div class="form-group">\r
                            <mat-label class="control-label">Country</mat-label>\r
                            <mat-form-field appearance="outline" class="form-field">\r
                                <mat-select formControlName="country" placeholder="Select country">\r
                                    @for (country of countryList; track $index) {\r
                                    <mat-option [value]="country?.name">{{country?.name}}</mat-option>\r
                                    }\r
                                </mat-select>\r
                            </mat-form-field>\r
                            @if(createDoctorForm.get('country')?.hasError('required') &&\r
                            createDoctorForm.get('country')?.touched){\r
                            <mat-error class="error-msg mt-2">Country is required</mat-error>\r
                            }\r
                        </div>\r
                    </div>\r
                    <div class="form-group my-3 col-12">\r
                        <mat-label class="control-label">Specialization</mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <mat-select formControlName="specialization" placeholder="Select specialization"\r
                            multiple="true">\r
                                @for (item of specializationData; track $index) {\r
                                <mat-option [value]="item.id">{{item.name | titlecase}}</mat-option>\r
                                }\r
                            </mat-select>\r
                        </mat-form-field>\r
                        @if(createDoctorForm.get('specialization')?.hasError('required') &&\r
                        createDoctorForm.get('specialization')?.touched){\r
                        <mat-error class="error-msg">Specialization is required</mat-error>\r
                        }\r
                    </div>\r
                    @if(!this.isOrganisation){\r
                        <div class="form-group my-3 col-12">\r
                            <mat-label class="control-label">Organization</mat-label>\r
                            <mat-form-field appearance="outline" class="form-field">\r
                                <mat-select formControlName="organization" placeholder="Select organization">\r
                                    <mat-option [value]="" class="bg-light border rounded border-info">None</mat-option>\r
                                    @for (item of organizationData; track $index) {\r
                                    <mat-option [value]="item.id">{{item.name | titlecase}}</mat-option>\r
                                    }\r
                                </mat-select>\r
                            </mat-form-field>\r
                        </div>\r
                    }\r
                    <!-- <div class="form-group my-3 col-12">\r
                        <mat-label class="control-label">Features</mat-label>\r
\r
                        \r
                        @if(featuresListing && featuresListing.length){\r
                            <div class="row">\r
                                \r
                                @for (checkbox of featuresListing; track $index) {\r
                                    <div class="col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6">\r
                                            <mat-checkbox class="example-margin"  color="primary" [value]="checkbox.id" (change)="selectFeatures($event, $index)" [checked]="checkbox.checked === 1 ? true : false">{{checkbox.name}}{{checkbox.checked}}</mat-checkbox>\r
                                        </div>\r
            \r
                                        }\r
                                    </div>\r
                                }\r
                    </div> -->\r
                </div>\r
            </form>\r
            @if(this.idEditForm){\r
            <button class="submit-btn btn" (click)=" updateUser()">Update Details</button>\r
            }@else {\r
            <button class="submit-btn btn" (click)="createUser()">Save</button>\r
            }\r
        </div>\r
    </div>\r
</div>`, styles: ["/* src/app/home/organisation/create-doctor/create-doctor.component.scss */\n.doctorCreateWrapper {\n  padding: 24px;\n}\n.doctorCreateWrapper .doctorForm {\n  display: flex;\n  justify-content: center;\n  margin-top: 20px;\n  flex-direction: column;\n  max-width: 500px;\n  margin: 0 auto;\n}\n.doctorCreateWrapper .doctorForm form {\n  flex: 0 0 50%;\n}\n.doctorCreateWrapper .patientCard {\n  margin-bottom: 12px;\n}\n.doctorCreateWrapper .form-field {\n  width: 100%;\n}\n.doctorCreateWrapper .control-label {\n  font-size: 16px;\n  font-weight: 500;\n  margin-bottom: 8px;\n  display: inline-block;\n}\n.doctorCreateWrapper .submit-btn {\n  border-radius: 10px;\n  font-size: 16px;\n  background: #442BC6;\n  padding: 16px;\n  color: #fff;\n  margin-top: 14px;\n}\n.doctorCreateWrapper .submit-btn:disabled {\n  background-color: #838D99;\n}\n.doctorCreateWrapper .submit-btn:hover {\n  border: 1px solid #442BC6;\n  color: #442BC6;\n}\n"] }]
  }], () => [{ type: void 0, decorators: [{
    type: Optional
  }, {
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CreateDoctorComponent, { className: "CreateDoctorComponent", filePath: "src/app/home/organisation/create-doctor/create-doctor.component.ts", lineNumber: 36 });
})();

export {
  CreateDoctorComponent
};
