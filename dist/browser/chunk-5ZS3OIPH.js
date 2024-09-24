import {
  AuthService
} from "./chunk-GAUSGWVC.js";
import {
  DoctorService
} from "./chunk-JO6DYWRP.js";
import {
  RoleCode
} from "./chunk-X55ZLKDK.js";
import {
  ToastrService
} from "./chunk-UA3TCM6P.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  MatCheckbox,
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
  Validators,
  emailValidator,
  onlyNumAllowed,
  passStrenValidator,
  spaceNotAllowed,
  ɵNgNoValidate
} from "./chunk-QXCWWFIZ.js";
import "./chunk-J2BVG4PY.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-XR75TZKI.js";
import {
  NgClass,
  NgStyle,
  TitleCasePipe
} from "./chunk-QGOMQCPU.js";
import {
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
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
  ɵɵpropertyInterpolate1,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-IAZ5COUM.js";
import "./chunk-KBUIKKCC.js";

// src/app/auth/signup/signup.component.ts
var _c0 = (a0) => ({ "max-width": a0 });
function SignupComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 9);
    \u0275\u0275element(1, "img", 15);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Register as Doctor");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.currentRoute === "register-doctor" ? "active" : "");
    \u0275\u0275advance();
    \u0275\u0275propertyInterpolate1("src", "../../../assets/icons/auth/", ctx_r0.currentRoute === "register-doctor" ? "doctor-active.svg" : "doctor.svg", "", \u0275\u0275sanitizeUrl);
  }
}
function SignupComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 10);
    \u0275\u0275element(1, "img", 16);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Register as Organization");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.currentRoute === "register-organization" ? "active" : "");
    \u0275\u0275advance();
    \u0275\u0275propertyInterpolate1("src", "../../../assets/icons/auth/", ctx_r0.currentRoute === "register-organization" ? "hospital-active.svg" : "hospital.svg", "", \u0275\u0275sanitizeUrl);
  }
}
function SignupComponent_Conditional_14_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Organisation Name is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_14_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const country_r3 = ctx.$implicit;
    \u0275\u0275property("value", country_r3 == null ? null : country_r3.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(country_r3 == null ? null : country_r3.name);
  }
}
function SignupComponent_Conditional_14_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Country is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_14_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Phone Number is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_14_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Only Numbers allowed");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_14_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Minimum length should be 10 digits");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_14_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Maximum length should be 10 digits");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_14_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_14_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Invalid Email");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_14_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Password is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_14_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Your password is weak");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_14_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Password should be greater than 12 characters!");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_14_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Password can not exceed 20 characters");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_14_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Space not allowed");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "form", 18)(2, "div", 19)(3, "div", 20)(4, "div", 21)(5, "div", 22)(6, "mat-label", 23);
    \u0275\u0275text(7, "Organization Name ");
    \u0275\u0275elementStart(8, "span", 24);
    \u0275\u0275text(9, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "mat-form-field", 25);
    \u0275\u0275element(11, "input", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, SignupComponent_Conditional_14_Conditional_12_Template, 2, 0, "mat-error", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 21)(14, "div", 22)(15, "mat-label", 23);
    \u0275\u0275text(16, "Country ");
    \u0275\u0275elementStart(17, "span", 24);
    \u0275\u0275text(18, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "mat-form-field", 25)(20, "mat-select", 28);
    \u0275\u0275repeaterCreate(21, SignupComponent_Conditional_14_For_22_Template, 2, 2, "mat-option", 29, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(23, SignupComponent_Conditional_14_Conditional_23_Template, 2, 0, "mat-error", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 21)(25, "div", 22)(26, "mat-label", 23);
    \u0275\u0275text(27, "Phone");
    \u0275\u0275elementStart(28, "span", 24);
    \u0275\u0275text(29, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "mat-form-field", 25);
    \u0275\u0275element(31, "input", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275template(32, SignupComponent_Conditional_14_Conditional_32_Template, 2, 0, "mat-error", 27)(33, SignupComponent_Conditional_14_Conditional_33_Template, 2, 0, "mat-error", 27)(34, SignupComponent_Conditional_14_Conditional_34_Template, 2, 0, "mat-error", 27)(35, SignupComponent_Conditional_14_Conditional_35_Template, 2, 0, "mat-error", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 21)(37, "div", 22)(38, "mat-label", 23);
    \u0275\u0275text(39, "Email ");
    \u0275\u0275elementStart(40, "span", 24);
    \u0275\u0275text(41, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "mat-form-field", 25);
    \u0275\u0275element(43, "input", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275template(44, SignupComponent_Conditional_14_Conditional_44_Template, 2, 0, "mat-error", 27)(45, SignupComponent_Conditional_14_Conditional_45_Template, 2, 0, "mat-error", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 21)(47, "div", 22)(48, "mat-label", 23);
    \u0275\u0275text(49, "Password ");
    \u0275\u0275elementStart(50, "span", 24);
    \u0275\u0275text(51, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "mat-form-field", 25);
    \u0275\u0275element(53, "input", 32);
    \u0275\u0275elementStart(54, "mat-icon", 33);
    \u0275\u0275listener("click", function SignupComponent_Conditional_14_Template_mat_icon_click_54_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.isPasswordVisible = !ctx_r0.isPasswordVisible);
    });
    \u0275\u0275text(55);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(56, SignupComponent_Conditional_14_Conditional_56_Template, 2, 0, "mat-error", 27)(57, SignupComponent_Conditional_14_Conditional_57_Template, 2, 0, "mat-error", 27)(58, SignupComponent_Conditional_14_Conditional_58_Template, 2, 0, "mat-error", 27)(59, SignupComponent_Conditional_14_Conditional_59_Template, 2, 0, "mat-error", 27)(60, SignupComponent_Conditional_14_Conditional_60_Template, 2, 0, "mat-error", 27);
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(61, "div", 34)(62, "mat-checkbox", 35);
    \u0275\u0275listener("change", function SignupComponent_Conditional_14_Template_mat_checkbox_change_62_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.termsCondition($event, "org"));
    });
    \u0275\u0275text(63, "I agree with the ");
    \u0275\u0275elementStart(64, "a", 36);
    \u0275\u0275text(65, "Terms & Conditions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(66, "button", 37);
    \u0275\u0275listener("click", function SignupComponent_Conditional_14_Template_button_click_66_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.createOrg());
    });
    \u0275\u0275text(67, "Signup as organization");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_7_0;
    let tmp_8_0;
    let tmp_9_0;
    let tmp_10_0;
    let tmp_13_0;
    let tmp_14_0;
    let tmp_15_0;
    let tmp_16_0;
    let tmp_17_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.createOrgainsationForm);
    \u0275\u0275advance(11);
    \u0275\u0275conditional(((tmp_2_0 = ctx_r0.createOrgainsationForm.get("full_name")) == null ? null : tmp_2_0.hasError("required")) && ((tmp_2_0 = ctx_r0.createOrgainsationForm.get("full_name")) == null ? null : tmp_2_0.touched) ? 12 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r0.countryList);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r0.createOrgainsationForm.get("country")) == null ? null : tmp_4_0.hasError("required")) && ((tmp_4_0 = ctx_r0.createOrgainsationForm.get("country")) == null ? null : tmp_4_0.touched) ? 23 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(((tmp_5_0 = ctx_r0.createOrgainsationForm.get("contact_no")) == null ? null : tmp_5_0.hasError("required")) && ((tmp_5_0 = ctx_r0.createOrgainsationForm.get("contact_no")) == null ? null : tmp_5_0.touched) ? 32 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_6_0 = ctx_r0.createOrgainsationForm.get("contact_no")) == null ? null : tmp_6_0.hasError("notNum")) && ((tmp_6_0 = ctx_r0.createOrgainsationForm.get("contact_no")) == null ? null : tmp_6_0.touched) ? 33 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_7_0 = ctx_r0.createOrgainsationForm.get("contact_no")) == null ? null : tmp_7_0.hasError("minlength")) && ((tmp_7_0 = ctx_r0.createOrgainsationForm.get("contact_no")) == null ? null : tmp_7_0.touched) ? 34 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_8_0 = ctx_r0.createOrgainsationForm.get("contact_no")) == null ? null : tmp_8_0.hasError("maxlength")) && ((tmp_8_0 = ctx_r0.createOrgainsationForm.get("contact_no")) == null ? null : tmp_8_0.touched) ? 35 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(((tmp_9_0 = ctx_r0.createOrgainsationForm.get("email")) == null ? null : tmp_9_0.hasError("required")) && ((tmp_9_0 = ctx_r0.createOrgainsationForm.get("email")) == null ? null : tmp_9_0.touched) ? 44 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_10_0 = ctx_r0.createOrgainsationForm.get("email")) == null ? null : tmp_10_0.hasError("email")) && ((tmp_10_0 = ctx_r0.createOrgainsationForm.get("email")) == null ? null : tmp_10_0.touched) ? 45 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275property("type", !ctx_r0.isPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r0.isPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_13_0 = ctx_r0.createOrgainsationForm.get("password")) == null ? null : tmp_13_0.hasError("required")) && ((tmp_13_0 = ctx_r0.createOrgainsationForm.get("password")) == null ? null : tmp_13_0.touched) ? 56 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_14_0 = ctx_r0.createOrgainsationForm.get("password")) == null ? null : tmp_14_0.hasError("upp")) || ((tmp_14_0 = ctx_r0.createOrgainsationForm.get("password")) == null ? null : tmp_14_0.hasError("lowe")) || ((tmp_14_0 = ctx_r0.createOrgainsationForm.get("password")) == null ? null : tmp_14_0.hasError("numb")) || ((tmp_14_0 = ctx_r0.createOrgainsationForm.get("password")) == null ? null : tmp_14_0.hasError("speci")) && ((tmp_14_0 = ctx_r0.createOrgainsationForm.get("password")) == null ? null : tmp_14_0.touched) ? 57 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_15_0 = ctx_r0.createOrgainsationForm.get("password")) == null ? null : tmp_15_0.hasError("minlength")) ? 58 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_16_0 = ctx_r0.createOrgainsationForm.get("password")) == null ? null : tmp_16_0.hasError("maxlength")) ? 59 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_17_0 = ctx_r0.createOrgainsationForm.get("password")) == null ? null : tmp_17_0.hasError("space")) && ((tmp_17_0 = ctx_r0.createOrgainsationForm.get("password")) == null ? null : tmp_17_0.touched) ? 60 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r0.org_terms_condition);
  }
}
function SignupComponent_Conditional_15_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Doctor Name is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_15_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "titlecase");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    \u0275\u0275property("value", item_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, item_r5.name));
  }
}
function SignupComponent_Conditional_15_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Specialization is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_15_For_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const country_r6 = ctx.$implicit;
    \u0275\u0275property("value", country_r6 == null ? null : country_r6.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(country_r6 == null ? null : country_r6.name);
  }
}
function SignupComponent_Conditional_15_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Country is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_15_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_15_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Invalid Email");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_15_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Password is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_15_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Your password is weak");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_15_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Password should be greater than 12 characters!");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_15_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Password can not exceed 20 characters");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_15_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 27);
    \u0275\u0275text(1, "Space not allowed");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "form", 18)(2, "div", 39)(3, "div", 40)(4, "mat-label", 23);
    \u0275\u0275text(5, "Doctor Name ");
    \u0275\u0275elementStart(6, "span", 24);
    \u0275\u0275text(7, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "mat-form-field", 25);
    \u0275\u0275element(9, "input", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, SignupComponent_Conditional_15_Conditional_10_Template, 2, 0, "mat-error", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 40)(12, "mat-label", 23);
    \u0275\u0275text(13, "Specialization ");
    \u0275\u0275elementStart(14, "span", 24);
    \u0275\u0275text(15, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "mat-form-field", 25)(17, "mat-select", 42);
    \u0275\u0275element(18, "input", 43);
    \u0275\u0275repeaterCreate(19, SignupComponent_Conditional_15_For_20_Template, 3, 4, "mat-option", 29, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(21, SignupComponent_Conditional_15_Conditional_21_Template, 2, 0, "mat-error", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 40)(23, "div", 22)(24, "mat-label", 23);
    \u0275\u0275text(25, "Country ");
    \u0275\u0275elementStart(26, "span", 24);
    \u0275\u0275text(27, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "mat-form-field", 25)(29, "mat-select", 28);
    \u0275\u0275repeaterCreate(30, SignupComponent_Conditional_15_For_31_Template, 2, 2, "mat-option", 29, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(32, SignupComponent_Conditional_15_Conditional_32_Template, 2, 0, "mat-error", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 40)(34, "mat-label", 23);
    \u0275\u0275text(35, "Email ");
    \u0275\u0275elementStart(36, "span", 24);
    \u0275\u0275text(37, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "mat-form-field", 25);
    \u0275\u0275element(39, "input", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275template(40, SignupComponent_Conditional_15_Conditional_40_Template, 2, 0, "mat-error", 27)(41, SignupComponent_Conditional_15_Conditional_41_Template, 2, 0, "mat-error", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div", 40)(43, "mat-label", 23);
    \u0275\u0275text(44, "Password ");
    \u0275\u0275elementStart(45, "span", 24);
    \u0275\u0275text(46, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "mat-form-field", 25);
    \u0275\u0275element(48, "input", 45);
    \u0275\u0275elementStart(49, "mat-icon", 33);
    \u0275\u0275listener("click", function SignupComponent_Conditional_15_Template_mat_icon_click_49_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.isPasswordVisible = !ctx_r0.isPasswordVisible);
    });
    \u0275\u0275text(50);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(51, SignupComponent_Conditional_15_Conditional_51_Template, 2, 0, "mat-error", 27)(52, SignupComponent_Conditional_15_Conditional_52_Template, 2, 0, "mat-error", 27)(53, SignupComponent_Conditional_15_Conditional_53_Template, 2, 0, "mat-error", 27)(54, SignupComponent_Conditional_15_Conditional_54_Template, 2, 0, "mat-error", 27)(55, SignupComponent_Conditional_15_Conditional_55_Template, 2, 0, "mat-error", 27);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(56, "div", 34)(57, "mat-checkbox", 35);
    \u0275\u0275listener("change", function SignupComponent_Conditional_15_Template_mat_checkbox_change_57_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.termsCondition($event, "dr"));
    });
    \u0275\u0275text(58, "I agree with the ");
    \u0275\u0275elementStart(59, "a", 46);
    \u0275\u0275text(60, "Terms & Conditions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(61, "button", 37);
    \u0275\u0275listener("click", function SignupComponent_Conditional_15_Template_button_click_61_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.createDr());
    });
    \u0275\u0275text(62, "Signup as doctor");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_4_0;
    let tmp_6_0;
    let tmp_7_0;
    let tmp_8_0;
    let tmp_11_0;
    let tmp_12_0;
    let tmp_13_0;
    let tmp_14_0;
    let tmp_15_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.createDoctorForm);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(((tmp_2_0 = ctx_r0.createDoctorForm.get("full_name")) == null ? null : tmp_2_0.hasError("required")) && ((tmp_2_0 = ctx_r0.createDoctorForm.get("full_name")) == null ? null : tmp_2_0.touched) ? 10 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r0.specializationData);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r0.createDoctorForm.get("specialization")) == null ? null : tmp_4_0.hasError("required")) && ((tmp_4_0 = ctx_r0.createDoctorForm.get("specialization")) == null ? null : tmp_4_0.touched) ? 21 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r0.countryList);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_6_0 = ctx_r0.createDoctorForm.get("country")) == null ? null : tmp_6_0.hasError("required")) && ((tmp_6_0 = ctx_r0.createDoctorForm.get("country")) == null ? null : tmp_6_0.touched) ? 32 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(((tmp_7_0 = ctx_r0.createDoctorForm.get("email")) == null ? null : tmp_7_0.hasError("required")) && ((tmp_7_0 = ctx_r0.createDoctorForm.get("email")) == null ? null : tmp_7_0.touched) ? 40 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_8_0 = ctx_r0.createDoctorForm.get("email")) == null ? null : tmp_8_0.hasError("email")) && ((tmp_8_0 = ctx_r0.createDoctorForm.get("email")) == null ? null : tmp_8_0.touched) ? 41 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275property("type", !ctx_r0.isPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r0.isPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_11_0 = ctx_r0.createDoctorForm.get("password")) == null ? null : tmp_11_0.hasError("required")) && ((tmp_11_0 = ctx_r0.createDoctorForm.get("password")) == null ? null : tmp_11_0.touched) ? 51 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_12_0 = ctx_r0.createDoctorForm.get("password")) == null ? null : tmp_12_0.hasError("upp")) || ((tmp_12_0 = ctx_r0.createDoctorForm.get("password")) == null ? null : tmp_12_0.hasError("lowe")) || ((tmp_12_0 = ctx_r0.createDoctorForm.get("password")) == null ? null : tmp_12_0.hasError("numb")) || ((tmp_12_0 = ctx_r0.createDoctorForm.get("password")) == null ? null : tmp_12_0.hasError("speci")) && ((tmp_12_0 = ctx_r0.createDoctorForm.get("password")) == null ? null : tmp_12_0.touched) ? 52 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_13_0 = ctx_r0.createDoctorForm.get("password")) == null ? null : tmp_13_0.hasError("minlength")) ? 53 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_14_0 = ctx_r0.createDoctorForm.get("password")) == null ? null : tmp_14_0.hasError("maxlength")) ? 54 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_15_0 = ctx_r0.createDoctorForm.get("password")) == null ? null : tmp_15_0.hasError("space")) && ((tmp_15_0 = ctx_r0.createDoctorForm.get("password")) == null ? null : tmp_15_0.touched) ? 55 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r0.dr_terms_condition);
  }
}
var SignupComponent = class _SignupComponent {
  constructor(doctorService, toasterService, actRoute, router, authService) {
    this.doctorService = doctorService;
    this.toasterService = toasterService;
    this.actRoute = actRoute;
    this.router = router;
    this.authService = authService;
    this.isPasswordVisible = false;
    this.isConfirmPasswordVisible = false;
    this.countryList = [
      { name: "USA", code: "+1" },
      { name: "UAE", code: "+971" },
      { name: "UK", code: "+44" },
      { name: "Singapore", code: "+65" },
      { name: "Indonesia", code: "+62" }
    ];
    this.specializationData = [];
    this.currentRoute = "";
    this.dr_terms_condition = false;
    this.org_terms_condition = false;
    this.currentRoute = this.actRoute?.snapshot?.routeConfig?.path;
  }
  ngOnInit() {
    this.initForm();
    if (this.currentRoute === "register-doctor") {
      this.specializationList();
    }
  }
  initForm() {
    this.createOrgainsationForm = new FormGroup({
      full_name: new FormControl("", [Validators.required]),
      email: new FormControl("", [Validators.required, emailValidator]),
      contact_no: new FormControl("", [Validators.required, onlyNumAllowed, Validators.minLength(10), Validators.maxLength(10)]),
      country: new FormControl("", [Validators.required]),
      password: new FormControl("", [Validators.required, passStrenValidator, Validators.minLength(12), Validators.maxLength(20), spaceNotAllowed])
    });
    this.createDoctorForm = new FormGroup({
      full_name: new FormControl("", [Validators.required]),
      email: new FormControl("", [Validators.required, emailValidator]),
      password: new FormControl("", [Validators.required, passStrenValidator, Validators.minLength(12), Validators.maxLength(20), spaceNotAllowed]),
      specialization: new FormControl("", [Validators.required]),
      organization: new FormControl("", []),
      country: new FormControl("", [Validators.required])
    });
  }
  specializationList() {
    const payload = { search_key: "", search_column: "", page: 1, per_page: 9999 };
    this.doctorService.retrieveSpecialization(payload).subscribe({
      next: (response) => {
        if (response) {
          this.specializationData = response.data;
        } else {
          this.toasterService.error("Failed to retrieve specialization data.");
        }
      },
      error: (err) => {
        this.toasterService.error(err.error.message);
      }
    });
  }
  createOrg() {
    if (this.createOrgainsationForm.invalid) {
      this.createOrgainsationForm.markAllAsTouched();
      this.createOrgainsationForm.markAsDirty();
      return;
    }
    const country = this.createOrgainsationForm.get("country")?.value;
    const country_code = this.countryList.find((el) => el?.name === country)?.code;
    const payload = {
      full_name: this.createOrgainsationForm.get("full_name")?.value,
      email: this.createOrgainsationForm.get("email")?.value,
      country: this.createOrgainsationForm.get("country")?.value,
      contact_no: this.createOrgainsationForm.get("contact_no")?.value,
      password: this.createOrgainsationForm.get("password")?.value,
      country_code,
      role_id: RoleCode.Organisation
    };
    if (this.org_terms_condition) {
      this.authService.createOrgnDoc(payload).subscribe({
        next: (res) => {
          if (res.status === 200) {
            this.toasterService.success(res.message);
            this.router.navigate(["/login"]);
          } else {
            this.toasterService.error("Failed to retrieve specialization data.");
          }
        },
        error: (err) => {
          this.toasterService.error(err?.error?.message);
        }
      });
    } else {
      this.toasterService.error("Please check Terms & Conditions");
    }
  }
  createDr() {
    if (this.createDoctorForm.invalid) {
      this.createDoctorForm.markAllAsTouched();
      this.createDoctorForm.markAsDirty();
      return;
    }
    const country = this.createDoctorForm.get("country")?.value;
    const country_code = this.countryList.find((el) => el?.name === country)?.code;
    const payload = {
      country: this.createDoctorForm.get("country")?.value,
      country_code,
      email: this.createDoctorForm.get("email")?.value,
      full_name: this.createDoctorForm.get("full_name")?.value,
      organization: this.createDoctorForm.get("organization")?.value,
      password: this.createDoctorForm.get("password")?.value,
      specialization: this.createDoctorForm.get("specialization")?.value?.join(","),
      role_id: RoleCode.Doctor
    };
    if (this.dr_terms_condition) {
      this.authService.createOrgnDoc(payload).subscribe({
        next: (res) => {
          if (res.status === 200) {
            this.toasterService.success(res.message);
            this.router.navigate(["/login"]);
          } else {
            this.toasterService.error("Failed to retrieve specialization data.");
          }
        },
        error: (err) => {
          this.toasterService.error(err?.error?.message);
        }
      });
    } else {
      this.toasterService.error("Please check Terms & Conditions");
    }
  }
  termsCondition(event, type) {
    if (type === "dr") {
      this.dr_terms_condition = event.checked;
    }
    if (type === "org") {
      this.org_terms_condition = event.checked;
    }
  }
  static {
    this.\u0275fac = function SignupComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SignupComponent)(\u0275\u0275directiveInject(DoctorService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SignupComponent, selectors: [["app-signup"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 21, vars: 6, consts: [[1, "signupFormWrapper"], [1, "signupForm", 3, "ngStyle"], [1, "header"], [1, "title"], ["src", "../../../assets/icons/sidebar/logo.svg", 1, "formLogo"], [1, "font42-500", "m-0"], [1, "body"], ["hidden", "", 1, "option"], [1, "doctororganization"], ["routerLink", "/register-doctor", 3, "ngClass"], ["routerLink", "/register-organization", 3, "ngClass"], [1, "formWrapper"], [1, "already-have"], [1, "mb-0", "body"], ["routerLink", "/login", 1, "body-medium"], ["alt", "doctor", 3, "src"], ["alt", "organization", 3, "src"], [1, "org-form"], [3, "formGroup"], [1, "patientCard"], [1, "row"], [1, "col-12", "mt-2"], [1, "form-group"], [1, "control-label1"], [1, "text-danger"], ["appearance", "outline", 1, "form-field", "small"], ["matInput", "", "placeholder", "Enter organization name", "formControlName", "full_name", "autocomplete", "off"], [1, "error-msg"], ["formControlName", "country", "placeholder", "Select country"], [3, "value"], ["matInput", "", "placeholder", "Enter phone number", "formControlName", "contact_no", "autocomplete", "off"], ["matInput", "", "type", "email", "placeholder", "Email", "formControlName", "email", "autocomplete", "off"], ["matInput", "", "type", "password", "placeholder", "Password", "formControlName", "password", "autocomplete", "off", 3, "type"], ["matSuffix", "", 3, "click"], [1, "mt-2", "terms-conditions"], ["color", "primary", 1, "mb-0", 3, "change", "checked"], ["routerLink", "/login"], [1, "submit-button", "mt-1", 3, "click"], [1, "doctor-form"], [1, "patientCard", "row"], [1, "form-group", "mt-2", "col-12"], ["matInput", "", "placeholder", "Enter full name", "formControlName", "full_name"], ["formControlName", "specialization", "placeholder", "Select specialization", "multiple", "true"], ["matInput", "", "placeholder", "Search"], ["matInput", "", "type", "email", "placeholder", "Email", "formControlName", "email"], ["matInput", "", "placeholder", "Password", "formControlName", "password", 3, "type"], ["href", "https://healthorbit.ai/healthorbit-ai-terms-of-use"]], template: function SignupComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1", 3);
        \u0275\u0275element(4, "img", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 5);
        \u0275\u0275text(6, "Join HealthOrbit");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 6);
        \u0275\u0275text(8, "Register to access our AI-powered healthcare platform. Whether you're a doctor or an organisation, HealthOrbit simplifies patient care and streamlines consultations.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 7)(10, "div", 8);
        \u0275\u0275template(11, SignupComponent_Conditional_11_Template, 4, 3, "a", 9)(12, SignupComponent_Conditional_12_Template, 4, 3, "a", 10);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(13, "div", 11);
        \u0275\u0275template(14, SignupComponent_Conditional_14_Template, 68, 17)(15, SignupComponent_Conditional_15_Template, 63, 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 12)(17, "p", 13);
        \u0275\u0275text(18, "Do you already have an account? ");
        \u0275\u0275elementStart(19, "a", 14);
        \u0275\u0275text(20, "Login");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(4, _c0, ctx.currentRoute === "register-organization" ? "540px" : ctx.currentRoute === "register-doctor" ? "540px" : "480px"));
        \u0275\u0275advance(10);
        \u0275\u0275conditional(ctx.currentRoute === "register-doctor" ? 11 : ctx.currentRoute === "register-organization" ? 12 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.currentRoute === "register-organization" ? 14 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.currentRoute === "register-doctor" ? 15 : -1);
      }
    }, dependencies: [SharedModule, NgClass, NgStyle, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatError, MatSuffix, MatIcon, RouterLink, MatSelect, MatOption, MatCheckbox, TitleCasePipe], styles: ['\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.control-label1[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%], \n.control-label1[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.signupFormWrapper[_ngcontent-%COMP%] {\n  padding: 24px;\n  background: url("./media/background.gif") no-repeat;\n  background-size: cover;\n  height: 100%;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.9);\n  border-radius: 12px;\n  padding: 24px;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%] {\n    margin-left: 0;\n    padding: 20px;\n    max-width: unset;\n    border-radius: 20px;\n  }\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 400;\n  display: flex;\n  align-items: center;\n  margin: 0;\n  margin-bottom: 12px;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    flex-direction: column;\n    font-weight: 600;\n  }\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]   .formLogo[_ngcontent-%COMP%] {\n  margin-left: 4px;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .subText[_ngcontent-%COMP%] {\n  font-size: 55px;\n  font-weight: 500;\n  margin: 0;\n  margin-bottom: 12px;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .subText[_ngcontent-%COMP%] {\n    font-size: 40px;\n  }\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 20px;\n  margin: 2rem 0px;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 20px;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  width: 178px;\n  border: 1px solid #EAE7EE;\n  background-color: #FCFCFD;\n  height: 72px;\n  padding: 18px;\n  border-radius: 12px;\n  transition: all ease 0.5s;\n  text-decoration: none;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #2B2532;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  padding: 6px;\n  border-radius: 8px;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {\n  background-color: #4B26D2;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #fff;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  background-color: #6d4fdb;\n  padding: 6px;\n  border-radius: 8px;\n}\n.error-msg[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\nmat-form-field.small[_ngcontent-%COMP%] {\n  --mat-form-field-container-height: 40px;\n  --mat-form-field-container-vertical-padding: 8px;\n}\n.goBack[_ngcontent-%COMP%] {\n  top: 20px;\n  left: 20px;\n  border-radius: 4px;\n  cursor: pointer;\n  color: #673ab7;\n  transition: all ease 0.4s;\n}\n.goBack[_ngcontent-%COMP%]:hover {\n  color: #fff;\n  background: #673ab7;\n}\n.terms-conditions[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n}\n.terms-conditions[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #592DE8;\n  text-decoration: none;\n}\n.already-have[_ngcontent-%COMP%] {\n  margin-top: auto;\n}\n.already-have[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #554864;\n}\n.already-have[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #592DE8;\n  text-decoration: none;\n}\n/*# sourceMappingURL=signup.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SignupComponent, { className: "SignupComponent", filePath: "src\\app\\auth\\signup\\signup.component.ts", lineNumber: 20 });
})();
export {
  SignupComponent
};
//# sourceMappingURL=chunk-5ZS3OIPH.js.map
