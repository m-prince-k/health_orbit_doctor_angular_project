import {
  ReCaptchaV3Service
} from "./chunk-5LW5HW7N.js";
import {
  DoctorService
} from "./chunk-3MBIAXQN.js";
import {
  emailValidator,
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
  MatCheckbox,
  MatError,
  MatFormField,
  MatIcon,
  MatInput,
  MatLabel,
  MatOption,
  MatSelect,
  MatSuffix,
  MatTooltip,
  MaxLengthValidator,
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
  NgStyle,
  Router,
  RouterLink,
  TitleCasePipe
} from "./chunk-6I2U4332.js";
import {
  Component,
  ViewChildren,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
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

// src/app/auth/signup/signup.component.ts
var _c0 = ["otpInput"];
var _c1 = (a0) => ({ "max-width": a0 });
function SignupComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-icon", 10);
    \u0275\u0275listener("click", function SignupComponent_Conditional_3_Template_mat_icon_click_0_listener() {
      let tmp_3_0;
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.registerOtp = !ctx_r1.registerOtp;
      return \u0275\u0275resetView((tmp_3_0 = ctx_r1.otpForm.get("otp")) == null ? null : tmp_3_0.reset());
    });
    \u0275\u0275text(1, "arrow_back");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Organisation Name is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 23)(1, "div", 37);
    \u0275\u0275element(2, "img", 38);
    \u0275\u0275elementStart(3, "p", 39);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const country_r4 = ctx.$implicit;
    \u0275\u0275property("value", country_r4 == null ? null : country_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", country_r4.flag, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(country_r4 == null ? null : country_r4.name);
  }
}
function SignupComponent_Conditional_11_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Country is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Phone Number is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Only Numbers allowed");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Minimum length should be 10 digits");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Maximum length should be 10 digits");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Invalid Email");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Password is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Must contain at least one uppercase letter");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Must contain at least one lowercase letter");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Must contain at least one number");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Must contain at least one special character");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-error", 21);
    \u0275\u0275text(3, "Must contain at least one special character");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Password should be greater than 12 characters");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Password can not exceed 20 characters");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Space not allowed");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Address is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 32);
    \u0275\u0275text(1, "Please agree terms and conditions");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "form", 12)(2, "div", 13)(3, "div", 14)(4, "div", 15)(5, "div", 16)(6, "mat-label", 17);
    \u0275\u0275text(7, "Organization Name ");
    \u0275\u0275elementStart(8, "span", 18);
    \u0275\u0275text(9, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "mat-form-field", 19)(11, "input", 20);
    \u0275\u0275listener("input", function SignupComponent_Conditional_11_Template_input_input_11_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.captalizeFirstLetter(ctx_r1.createOrgainsationForm));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, SignupComponent_Conditional_11_Conditional_12_Template, 2, 0, "mat-error", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 15)(14, "div", 16)(15, "mat-label", 17);
    \u0275\u0275text(16, "Country ");
    \u0275\u0275elementStart(17, "span", 18);
    \u0275\u0275text(18, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "mat-form-field", 19)(20, "mat-select", 22);
    \u0275\u0275repeaterCreate(21, SignupComponent_Conditional_11_For_22_Template, 5, 3, "mat-option", 23, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(23, SignupComponent_Conditional_11_Conditional_23_Template, 2, 0, "mat-error", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 15)(25, "div", 16)(26, "mat-label", 17);
    \u0275\u0275text(27, "Phone");
    \u0275\u0275elementStart(28, "span", 18);
    \u0275\u0275text(29, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "mat-form-field", 19);
    \u0275\u0275element(31, "input", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275template(32, SignupComponent_Conditional_11_Conditional_32_Template, 2, 0, "mat-error", 21)(33, SignupComponent_Conditional_11_Conditional_33_Template, 2, 0, "mat-error", 21)(34, SignupComponent_Conditional_11_Conditional_34_Template, 2, 0, "mat-error", 21)(35, SignupComponent_Conditional_11_Conditional_35_Template, 2, 0, "mat-error", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 15)(37, "div", 16)(38, "mat-label", 17);
    \u0275\u0275text(39, "Email ");
    \u0275\u0275elementStart(40, "span", 18);
    \u0275\u0275text(41, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "mat-form-field", 19);
    \u0275\u0275element(43, "input", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275template(44, SignupComponent_Conditional_11_Conditional_44_Template, 2, 0, "mat-error", 21)(45, SignupComponent_Conditional_11_Conditional_45_Template, 2, 0, "mat-error", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 15)(47, "div", 16)(48, "mat-label", 17);
    \u0275\u0275text(49, "Password ");
    \u0275\u0275elementStart(50, "span", 18);
    \u0275\u0275text(51, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "mat-form-field", 19);
    \u0275\u0275element(53, "input", 26);
    \u0275\u0275elementStart(54, "mat-icon", 27);
    \u0275\u0275listener("click", function SignupComponent_Conditional_11_Template_mat_icon_click_54_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.isPasswordVisible = !ctx_r1.isPasswordVisible);
    });
    \u0275\u0275text(55);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(56, SignupComponent_Conditional_11_Conditional_56_Template, 2, 0, "mat-error", 21)(57, SignupComponent_Conditional_11_Conditional_57_Template, 2, 0, "mat-error", 21)(58, SignupComponent_Conditional_11_Conditional_58_Template, 2, 0, "mat-error", 21)(59, SignupComponent_Conditional_11_Conditional_59_Template, 2, 0, "mat-error", 21)(60, SignupComponent_Conditional_11_Conditional_60_Template, 4, 0)(61, SignupComponent_Conditional_11_Conditional_61_Template, 2, 0, "mat-error", 21)(62, SignupComponent_Conditional_11_Conditional_62_Template, 2, 0, "mat-error", 21)(63, SignupComponent_Conditional_11_Conditional_63_Template, 2, 0, "mat-error", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "div", 15)(65, "div", 16)(66, "mat-label", 17);
    \u0275\u0275text(67, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "mat-form-field", 19);
    \u0275\u0275element(69, "textarea", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275template(70, SignupComponent_Conditional_11_Conditional_70_Template, 2, 0, "mat-error", 21);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(71, "div", 29)(72, "mat-checkbox", 30);
    \u0275\u0275listener("change", function SignupComponent_Conditional_11_Template_mat_checkbox_change_72_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.termsCondition($event, "org"));
    });
    \u0275\u0275text(73, "I agree with the ");
    \u0275\u0275elementStart(74, "a", 31);
    \u0275\u0275text(75, "Terms & Conditions");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(76, SignupComponent_Conditional_11_Conditional_76_Template, 2, 0, "mat-error", 32);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(77, "button", 33);
    \u0275\u0275listener("click", function SignupComponent_Conditional_11_Template_button_click_77_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createOrg());
    });
    \u0275\u0275text(78, "Signup");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(79, "div", 34)(80, "p", 35);
    \u0275\u0275text(81, "Do you already have an account? ");
    \u0275\u0275elementStart(82, "a", 36);
    \u0275\u0275text(83, "Login");
    \u0275\u0275elementEnd()()();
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
    let tmp_18_0;
    let tmp_19_0;
    let tmp_20_0;
    let tmp_21_0;
    let tmp_23_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.createOrgainsationForm);
    \u0275\u0275advance(11);
    \u0275\u0275conditional(((tmp_2_0 = ctx_r1.createOrgainsationForm.get("full_name")) == null ? null : tmp_2_0.hasError("required")) && ((tmp_2_0 = ctx_r1.createOrgainsationForm.get("full_name")) == null ? null : tmp_2_0.touched) ? 12 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r1.countryList);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.createOrgainsationForm.get("country")) == null ? null : tmp_4_0.hasError("required")) && ((tmp_4_0 = ctx_r1.createOrgainsationForm.get("country")) == null ? null : tmp_4_0.touched) ? 23 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(((tmp_5_0 = ctx_r1.createOrgainsationForm.get("contact_no")) == null ? null : tmp_5_0.hasError("required")) && ((tmp_5_0 = ctx_r1.createOrgainsationForm.get("contact_no")) == null ? null : tmp_5_0.touched) ? 32 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_6_0 = ctx_r1.createOrgainsationForm.get("contact_no")) == null ? null : tmp_6_0.hasError("notNum")) && ((tmp_6_0 = ctx_r1.createOrgainsationForm.get("contact_no")) == null ? null : tmp_6_0.touched) ? 33 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_7_0 = ctx_r1.createOrgainsationForm.get("contact_no")) == null ? null : tmp_7_0.hasError("minlength")) && ((tmp_7_0 = ctx_r1.createOrgainsationForm.get("contact_no")) == null ? null : tmp_7_0.touched) ? 34 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_8_0 = ctx_r1.createOrgainsationForm.get("contact_no")) == null ? null : tmp_8_0.hasError("maxlength")) && ((tmp_8_0 = ctx_r1.createOrgainsationForm.get("contact_no")) == null ? null : tmp_8_0.touched) ? 35 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(((tmp_9_0 = ctx_r1.createOrgainsationForm.get("email")) == null ? null : tmp_9_0.hasError("required")) && ((tmp_9_0 = ctx_r1.createOrgainsationForm.get("email")) == null ? null : tmp_9_0.touched) ? 44 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_10_0 = ctx_r1.createOrgainsationForm.get("email")) == null ? null : tmp_10_0.hasError("email")) && ((tmp_10_0 = ctx_r1.createOrgainsationForm.get("email")) == null ? null : tmp_10_0.touched) ? 45 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275property("type", !ctx_r1.isPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.isPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_13_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_13_0.hasError("required")) && ((tmp_13_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_13_0.touched) ? 56 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_14_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_14_0.hasError("upp")) && ((tmp_14_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_14_0.touched) ? 57 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_15_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_15_0.hasError("lowe")) && ((tmp_15_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_15_0.touched) ? 58 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_16_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_16_0.hasError("numb")) && ((tmp_16_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_16_0.touched) ? 59 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_17_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_17_0.hasError("speci")) && ((tmp_17_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_17_0.touched) ? 60 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_18_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_18_0.hasError("minlength")) ? 61 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_19_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_19_0.hasError("maxlength")) ? 62 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_20_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_20_0.hasError("space")) && ((tmp_20_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_20_0.touched) ? 63 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(((tmp_21_0 = ctx_r1.createOrgainsationForm.get("address")) == null ? null : tmp_21_0.hasError("required")) && ((tmp_21_0 = ctx_r1.createOrgainsationForm.get("address")) == null ? null : tmp_21_0.touched) ? 70 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r1.org_terms_condition);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(((tmp_23_0 = ctx_r1.createOrgainsationForm.get("termConditions")) == null ? null : tmp_23_0.hasError("required")) && ((tmp_23_0 = ctx_r1.createOrgainsationForm.get("termConditions")) == null ? null : tmp_23_0.touched) ? 76 : -1);
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 45);
    \u0275\u0275text(1, "Doctor Name is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 23);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "titlecase");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    \u0275\u0275property("value", item_r6.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, item_r6.name));
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Specialization is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_For_30_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 38);
  }
  if (rf & 2) {
    const country_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", country_r7.flag, \u0275\u0275sanitizeUrl);
  }
}
function SignupComponent_Conditional_12_Conditional_0_For_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 23)(1, "div", 37);
    \u0275\u0275template(2, SignupComponent_Conditional_12_Conditional_0_For_30_Conditional_2_Template, 1, 1, "img", 38);
    \u0275\u0275elementStart(3, "p", 39);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const country_r7 = ctx.$implicit;
    \u0275\u0275property("value", country_r7 == null ? null : country_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(country_r7.flag ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(country_r7 == null ? null : country_r7.name);
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Country is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Invalid Email");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Password is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Must contain at least one uppercase letter");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Must contain at least one lowercase letter");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Must contain at least one number");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Must contain at least one special character");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Password should be greater than 12 characters");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Password can not exceed 20 characters");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 21);
    \u0275\u0275text(1, "Space not allowed");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 32);
    \u0275\u0275text(1, "Please agree terms and conditions");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "form", 12)(2, "div", 42)(3, "div", 43)(4, "mat-label", 17);
    \u0275\u0275text(5, "Doctor Name ");
    \u0275\u0275elementStart(6, "span", 18);
    \u0275\u0275text(7, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "mat-form-field", 19)(9, "input", 44);
    \u0275\u0275listener("input", function SignupComponent_Conditional_12_Conditional_0_Template_input_input_9_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.captalizeFirstLetter(ctx_r1.createDoctorForm));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, SignupComponent_Conditional_12_Conditional_0_Conditional_10_Template, 2, 0, "mat-error", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 43)(12, "mat-label", 17);
    \u0275\u0275text(13, "Specialization ");
    \u0275\u0275elementStart(14, "span", 18);
    \u0275\u0275text(15, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "mat-form-field", 19)(17, "mat-select", 46);
    \u0275\u0275repeaterCreate(18, SignupComponent_Conditional_12_Conditional_0_For_19_Template, 3, 4, "mat-option", 23, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(20, SignupComponent_Conditional_12_Conditional_0_Conditional_20_Template, 2, 0, "mat-error", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 43)(22, "div", 16)(23, "mat-label", 17);
    \u0275\u0275text(24, "Country ");
    \u0275\u0275elementStart(25, "span", 18);
    \u0275\u0275text(26, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "mat-form-field", 19)(28, "mat-select", 22);
    \u0275\u0275repeaterCreate(29, SignupComponent_Conditional_12_Conditional_0_For_30_Template, 5, 3, "mat-option", 23, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(31, SignupComponent_Conditional_12_Conditional_0_Conditional_31_Template, 2, 0, "mat-error", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 43)(33, "mat-label", 17);
    \u0275\u0275text(34, "Email ");
    \u0275\u0275elementStart(35, "span", 18);
    \u0275\u0275text(36, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "mat-form-field", 19);
    \u0275\u0275element(38, "input", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275template(39, SignupComponent_Conditional_12_Conditional_0_Conditional_39_Template, 2, 0, "mat-error", 21)(40, SignupComponent_Conditional_12_Conditional_0_Conditional_40_Template, 2, 0, "mat-error", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 43)(42, "mat-label", 17);
    \u0275\u0275text(43, "Password ");
    \u0275\u0275elementStart(44, "span", 18);
    \u0275\u0275text(45, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "mat-form-field", 19);
    \u0275\u0275element(47, "input", 48);
    \u0275\u0275elementStart(48, "mat-icon", 27);
    \u0275\u0275listener("click", function SignupComponent_Conditional_12_Conditional_0_Template_mat_icon_click_48_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.isPasswordVisible = !ctx_r1.isPasswordVisible);
    });
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(50, SignupComponent_Conditional_12_Conditional_0_Conditional_50_Template, 2, 0, "mat-error", 21)(51, SignupComponent_Conditional_12_Conditional_0_Conditional_51_Template, 2, 0, "mat-error", 21)(52, SignupComponent_Conditional_12_Conditional_0_Conditional_52_Template, 2, 0, "mat-error", 21)(53, SignupComponent_Conditional_12_Conditional_0_Conditional_53_Template, 2, 0, "mat-error", 21)(54, SignupComponent_Conditional_12_Conditional_0_Conditional_54_Template, 2, 0, "mat-error", 21)(55, SignupComponent_Conditional_12_Conditional_0_Conditional_55_Template, 2, 0, "mat-error", 21)(56, SignupComponent_Conditional_12_Conditional_0_Conditional_56_Template, 2, 0, "mat-error", 21)(57, SignupComponent_Conditional_12_Conditional_0_Conditional_57_Template, 2, 0, "mat-error", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "div", 29)(59, "mat-checkbox", 30);
    \u0275\u0275listener("change", function SignupComponent_Conditional_12_Conditional_0_Template_mat_checkbox_change_59_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.termsCondition($event, "dr"));
    });
    \u0275\u0275text(60, "I agree with the ");
    \u0275\u0275elementStart(61, "a", 49);
    \u0275\u0275text(62, "Terms & Conditions");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(63, SignupComponent_Conditional_12_Conditional_0_Conditional_63_Template, 2, 0, "mat-error", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "button", 33);
    \u0275\u0275listener("click", function SignupComponent_Conditional_12_Conditional_0_Template_button_click_64_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createDr());
    });
    \u0275\u0275text(65, "Signup");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_5_0;
    let tmp_7_0;
    let tmp_8_0;
    let tmp_9_0;
    let tmp_12_0;
    let tmp_13_0;
    let tmp_14_0;
    let tmp_15_0;
    let tmp_16_0;
    let tmp_17_0;
    let tmp_18_0;
    let tmp_19_0;
    let tmp_21_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.createDoctorForm);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(((tmp_3_0 = ctx_r1.createDoctorForm.get("full_name")) == null ? null : tmp_3_0.hasError("required")) && ((tmp_3_0 = ctx_r1.createDoctorForm.get("full_name")) == null ? null : tmp_3_0.touched) ? 10 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx_r1.specializationData);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_5_0 = ctx_r1.createDoctorForm.get("specialization")) == null ? null : tmp_5_0.hasError("required")) && ((tmp_5_0 = ctx_r1.createDoctorForm.get("specialization")) == null ? null : tmp_5_0.touched) ? 20 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r1.countryList);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_7_0 = ctx_r1.createDoctorForm.get("country")) == null ? null : tmp_7_0.hasError("required")) && ((tmp_7_0 = ctx_r1.createDoctorForm.get("country")) == null ? null : tmp_7_0.touched) ? 31 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(((tmp_8_0 = ctx_r1.createDoctorForm.get("email")) == null ? null : tmp_8_0.hasError("required")) && ((tmp_8_0 = ctx_r1.createDoctorForm.get("email")) == null ? null : tmp_8_0.touched) ? 39 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_9_0 = ctx_r1.createDoctorForm.get("email")) == null ? null : tmp_9_0.hasError("email")) && ((tmp_9_0 = ctx_r1.createDoctorForm.get("email")) == null ? null : tmp_9_0.touched) ? 40 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275property("type", !ctx_r1.isPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.isPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_12_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_12_0.hasError("required")) && ((tmp_12_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_12_0.touched) ? 50 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_13_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_13_0.hasError("upp")) && ((tmp_13_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_13_0.touched) ? 51 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_14_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_14_0.hasError("lowe")) && ((tmp_14_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_14_0.touched) ? 52 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_15_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_15_0.hasError("numb")) && ((tmp_15_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_15_0.touched) ? 53 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_16_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_16_0.hasError("speci")) && ((tmp_16_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_16_0.touched) ? 54 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_17_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_17_0.hasError("minlength")) ? 55 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_18_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_18_0.hasError("maxlength")) ? 56 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_19_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_19_0.hasError("space")) && ((tmp_19_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_19_0.touched) ? 57 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r1.dr_terms_condition);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(((tmp_21_0 = ctx_r1.createDoctorForm.get("termConditions")) == null ? null : tmp_21_0.hasError("required")) && ((tmp_21_0 = ctx_r1.createDoctorForm.get("termConditions")) == null ? null : tmp_21_0.touched) ? 63 : -1);
  }
}
function SignupComponent_Conditional_12_Conditional_1_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 52)(1, "input", 54, 0);
    \u0275\u0275listener("keydown", function SignupComponent_Conditional_12_Conditional_1_For_6_Template_input_keydown_1_listener($event) {
      const \u0275$index_386_r10 = \u0275\u0275restoreView(_r9).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onKeyDown($event, \u0275$index_386_r10));
    })("input", function SignupComponent_Conditional_12_Conditional_1_For_6_Template_input_input_1_listener($event) {
      const \u0275$index_386_r10 = \u0275\u0275restoreView(_r9).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onInput($event, \u0275$index_386_r10));
    })("paste", function SignupComponent_Conditional_12_Conditional_1_For_6_Template_input_paste_1_listener($event) {
      const \u0275$index_386_r10 = \u0275\u0275restoreView(_r9).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onPaste($event, \u0275$index_386_r10));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const \u0275$index_386_r10 = ctx.$index;
    \u0275\u0275advance();
    \u0275\u0275property("formControlName", "otp" + \u0275$index_386_r10);
  }
}
function SignupComponent_Conditional_12_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 45);
    \u0275\u0275text(1, "OTP is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 12)(1, "div", 50)(2, "mat-label", 17);
    \u0275\u0275text(3, "Enter OTP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 51);
    \u0275\u0275repeaterCreate(5, SignupComponent_Conditional_12_Conditional_1_For_6_Template, 3, 1, "mat-form-field", 52, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SignupComponent_Conditional_12_Conditional_1_Conditional_7_Template, 2, 0, "mat-error", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 53);
    \u0275\u0275listener("click", function SignupComponent_Conditional_12_Conditional_1_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.loginValidateOTP());
    });
    \u0275\u0275text(9, "Validate OTP");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroup", ctx_r1.otpForm);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r1.otpControlArray);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.otpForm.invalid && ctx_r1.otpForm.touched ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.otpForm.invalid);
  }
}
function SignupComponent_Conditional_12_Conditional_2_Template(rf, ctx) {
}
function SignupComponent_Conditional_12_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 41);
    \u0275\u0275text(1, "Did not get OTP? ");
    \u0275\u0275elementStart(2, "a", 55);
    \u0275\u0275listener("click", function SignupComponent_Conditional_12_Conditional_4_Template_a_click_2_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.sendOTPAgain());
    });
    \u0275\u0275elementStart(3, "span", 56);
    \u0275\u0275text(4, "Resend it");
    \u0275\u0275elementEnd()()();
  }
}
function SignupComponent_Conditional_12_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35);
    \u0275\u0275text(1, "Do you already have an account? ");
    \u0275\u0275elementStart(2, "a", 36);
    \u0275\u0275text(3, "Login");
    \u0275\u0275elementEnd()();
  }
}
function SignupComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SignupComponent_Conditional_12_Conditional_0_Template, 66, 18, "div", 40)(1, SignupComponent_Conditional_12_Conditional_1_Template, 10, 3, "form", 12)(2, SignupComponent_Conditional_12_Conditional_2_Template, 0, 0);
    \u0275\u0275elementStart(3, "div", 34);
    \u0275\u0275template(4, SignupComponent_Conditional_12_Conditional_4_Template, 5, 0, "p", 41)(5, SignupComponent_Conditional_12_Conditional_5_Template, 4, 0, "p", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!ctx_r1.registerOtp ? 0 : ctx_r1.registerOtp ? 1 : ctx_r1.resendOtp ? 2 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.registerOtp ? 4 : 5);
  }
}
var _SignupComponent = class _SignupComponent {
  constructor(doctorService, toasterService, actRoute, router, authService) {
    this.doctorService = doctorService;
    this.toasterService = toasterService;
    this.actRoute = actRoute;
    this.router = router;
    this.authService = authService;
    this.isPasswordVisible = false;
    this.isConfirmPasswordVisible = false;
    this.countryList = [
      { name: "United States of America", code: "+1", timezone: "America/New_York", flag: "assets/flags/us.png" },
      { name: "United Arab Emirates", code: "+971", timezone: "Asia/Dubai", flag: "assets/flags/ae.png" },
      { name: "United Kingdom", code: "+44", timezone: "Europe/London", flag: "assets/flags/gb.png" },
      { name: "India", code: "+91", timezone: "Asia/Kolkata", flag: "assets/flags/in.png" },
      { name: "Singapore", code: "+65", timezone: "Asia/Singapore", flag: "assets/flags/sg.png" },
      { name: "Indonesia", code: "+62", timezone: "Asia/Jakarta", flag: "assets/flags/id.png" },
      { name: "Kenya", code: "+254", timezone: "Africa/Nairobi", flag: "assets/flags/ke.png" },
      { name: "Qatar ", code: "+974", timezone: "Asia/Qatar", flag: "assets/flags/qa.png" },
      { name: "South Africa ", code: "+27", timezone: "Africa/Johannesburg", flag: "assets/flags/za.png" },
      { name: "European Union", code: "", flag: "assets/flags/eu.png", timezone: "Europe/Brussels" },
      { name: "Other", code: "", flag: "", timezone: "" }
    ];
    this.specializationData = [];
    this.currentRoute = "";
    this.dr_terms_condition = false;
    this.org_terms_condition = false;
    this.registerOtp = false;
    this.resendOtp = false;
    this.otpBox = new Array(6).fill("");
    this.otpControlArray = [];
    this.captchaService = inject(ReCaptchaV3Service);
    this.currentRoute = this.actRoute?.snapshot?.routeConfig?.path;
  }
  ngOnInit() {
    this.initForm();
    if (this.currentRoute === "register-doctor") {
      this.specializationList();
    }
  }
  filterTimeZone() {
    const selectedCountry = this.createDoctorForm.get("country").value;
    let selectedTimeZone = "";
    if (selectedCountry) {
      selectedTimeZone = this.countryList.filter((list) => list.name === selectedCountry)[0]?.timezone;
    }
    return selectedTimeZone;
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
      address: new FormControl(""),
      country: new FormControl("", [Validators.required]),
      password: new FormControl("", [
        Validators.required,
        passStrenValidator,
        Validators.minLength(12),
        Validators.maxLength(20),
        spaceNotAllowed
      ]),
      termConditions: new FormControl(false, [Validators.requiredTrue])
    });
    this.createDoctorForm = new FormGroup({
      full_name: new FormControl("", [Validators.required]),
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
      termConditions: new FormControl(false, [Validators.requiredTrue])
    });
    this.otpForm = new FormGroup({
      otp0: new FormControl("", [Validators.required]),
      otp1: new FormControl("", [Validators.required]),
      otp2: new FormControl("", [Validators.required]),
      otp3: new FormControl("", [Validators.required]),
      otp4: new FormControl("", [Validators.required]),
      otp5: new FormControl("", [Validators.required])
    });
    this.otpControlArray = Object.keys(this.otpForm.controls).map((key) => this.otpForm.controls[key]);
  }
  specializationList() {
    const payload = {
      search_key: "",
      search_column: "",
      page: 1,
      per_page: 9999
    };
    this.doctorService.retrieveSpecialization(payload).subscribe({
      next: (response) => {
        if (response) {
          this.specializationData = response.data.sort((a, b) => {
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
          message: err.error.message
        }, "error-light");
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
      role_id: RoleCode.ROLE_O,
      timezone: this.filterTimeZone()
    };
    if (this.org_terms_condition) {
      this.captchaService.execute("signupOrg").subscribe({
        next: (token) => {
          if (token) {
            this.authService.createOrgnDoc(__spreadProps(__spreadValues({}, payload), { captcha_value: token })).subscribe({
              next: (res) => {
                if (res.status === 200) {
                  this.toasterService.showToaster({
                    title: "Success",
                    message: res.message
                  }, "success-light");
                  this.router.navigate(["/login"]);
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
        },
        error: (error) => {
          this.toasterService.showToaster({
            title: "Error",
            message: error?.error?.message || error?.error
          }, "error-light");
        }
      });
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
      role_id: RoleCode.ROLE_D,
      timezone: this.filterTimeZone()
    };
    if (this.dr_terms_condition) {
      this.captchaService.execute("signupDoc").subscribe({
        next: (token) => {
          if (token) {
            this.authService.createOrgnDoc(__spreadProps(__spreadValues({}, payload), { captcha_value: token })).subscribe({
              next: (res) => {
                if (res.status === 200) {
                  this.toasterService.showToaster({
                    title: "Success",
                    message: res.message
                  }, "success-light");
                  this.registerOtp = true;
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
        },
        error: (error) => {
          this.toasterService.showToaster({
            title: "Error",
            message: error?.error?.message || error?.error
          }, "error-light");
        }
      });
    }
  }
  loginValidateOTP() {
    if (this.otpForm.valid) {
      const otp = this.otpBox.join("");
      const payload = {
        email: this.createDoctorForm.get("email").value,
        email_otp: this.otpControlArray.map((control) => control.value).join("")
      };
      this.authService.validateOtp(payload).subscribe({
        next: (res) => {
          if (res?.status === 400) {
            this.toasterService.showToaster({
              title: "Error",
              message: res?.message
            }, "error-light");
          }
          if (res?.status === 200) {
            this.toasterService.showToaster({
              title: "Success",
              message: res?.message
            }, "success-light");
            this.router.navigateByUrl("login");
          } else {
            this.toasterService.showToaster({
              title: "Error",
              message: res?.message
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
  }
  onKeyDown(event, index) {
    if (event.key === "Backspace" && !this.otpControlArray[index].value) {
      const prevInput = this.otpInputs.toArray()[index - 1];
      if (prevInput) {
        this.otpControlArray[index - 1].setValue("");
        prevInput.nativeElement.focus();
      }
    }
  }
  onInput(event, index) {
    const input = event.target;
    let value = input.value;
    if (value.length > 1) {
      value = value.charAt(value.length - 1);
    }
    if (/^\d$/.test(value)) {
      this.otpControlArray[index].setValue(value);
    } else {
      this.otpControlArray[index].setValue("");
      return;
    }
    if (index < this.otpControlArray.length - 1) {
      const nextInput = this.otpInputs.toArray()[index + 1];
      if (nextInput) {
        nextInput.nativeElement.focus();
      }
    }
  }
  onPaste(event, index) {
    event.preventDefault();
    const clipboardData = event.clipboardData?.getData("text");
    if (clipboardData && clipboardData.length === this.otpControlArray.length) {
      clipboardData.split("").forEach((char, index2) => {
        if (this.otpControlArray[index2]) {
          this.otpControlArray[index2].setValue(char);
        }
      });
      this.otpInputs.last.nativeElement.focus();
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
  navigateToLogin() {
    this.router.navigate(["/login"]);
  }
  sendOTPAgain() {
    if (this.registerOtp) {
      const payload = {
        email: this.createDoctorForm.get("email").value
      };
      this.authService.resendOtp(payload).subscribe({
        next: (res) => {
          if (res?.status === 200) {
            this.toasterService.showToaster({
              title: "Success",
              message: res?.message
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
  }
  captalizeFirstLetter(form) {
    let nameControl = form.get("full_name");
    if (nameControl?.value) {
      nameControl?.setValue((nameControl?.value).charAt(0).toUpperCase() + (nameControl?.value).slice(1));
    }
  }
};
_SignupComponent.\u0275fac = function SignupComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SignupComponent)(\u0275\u0275directiveInject(DoctorService), \u0275\u0275directiveInject(ToasterService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthService));
};
_SignupComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SignupComponent, selectors: [["app-signup"]], viewQuery: function SignupComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.otpInputs = _t);
  }
}, decls: 13, vars: 6, consts: [["otpInput", ""], [1, "signupFormWrapper"], [1, "signupForm", "custom-scroll", 3, "ngStyle"], [1, "header"], ["matTooltip", "Back to login", "matTooltipPosition", "above", 1, "goBack"], ["routerLink", "/login", 1, "title"], ["src", "../../../assets/icons/logo.svg", 1, "formLogo"], [1, "font42-500", "m-0"], [1, "body"], [1, "formWrapper"], ["matTooltip", "Back to login", "matTooltipPosition", "above", 1, "goBack", 3, "click"], [1, "org-form"], [3, "formGroup"], [1, "patientCard"], [1, "row"], [1, "col-12", "mt-2"], [1, "form-group"], [1, "control-label1"], [1, "text-danger"], ["appearance", "outline", 1, "form-field", "small"], ["matInput", "", "placeholder", "Enter organization name", "formControlName", "full_name", "autocomplete", "off", 3, "input"], [1, "error-msg", "subtitle"], ["formControlName", "country", "placeholder", "Select country"], [3, "value"], ["matInput", "", "placeholder", "Enter phone number", "formControlName", "contact_no", "autocomplete", "off"], ["matInput", "", "type", "email", "placeholder", "Enter your email", "formControlName", "email", "autocomplete", "off"], ["matInput", "", "type", "password", "placeholder", "Enter password", "formControlName", "password", "autocomplete", "off", 3, "type"], ["matSuffix", "", 3, "click"], ["matInput", "", "placeholder", "Enter your address", "formControlName", "address", "autocomplete", "off"], [1, "mt-2", "terms-conditions"], ["color", "primary", "formControlName", "termConditions", 1, "mb-0", 3, "change", "checked"], ["routerLink", "/login"], [1, "subtitle", "error-msg"], [1, "submit-button", "mt-1", 3, "click"], [1, "already-have"], [1, "mb-0", "body-medium", "mt-4"], ["routerLink", "/login", 1, "body-medium"], [1, "d-flex", "align-items-center"], ["width", "30px", "height", "20px", 3, "src"], [1, "body", "mb-0", "ms-2"], [1, "doctor-form"], [1, "mb-0", "body"], [1, "patientCard", "row"], [1, "form-group", "mt-2", "col-12"], ["matInput", "", "placeholder", "Enter full name", "formControlName", "full_name", 3, "input"], [1, "error-msg"], ["formControlName", "specialization", "placeholder", "Select specialization", "multiple", "true"], ["matInput", "", "type", "email", "placeholder", "Enter your email", "formControlName", "email"], ["matInput", "", "placeholder", "Enter password", "formControlName", "password", 3, "type"], ["href", "https://healthorbit.ai/healthorbit-ai-terms-of-use", "target", "_blank"], [1, "form-group", "my-3"], [1, "otp-container"], ["appearance", "outline", 1, "form-field"], ["type", "submit", 1, "submit-button", "my-2", 3, "click", "disabled"], ["matInput", "", "type", "text", "maxlength", "1", 1, "otp_input_fields", 3, "keydown", "input", "paste", "formControlName"], [3, "click"], [1, "body-medium", "resend"]], template: function SignupComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3);
    \u0275\u0275template(3, SignupComponent_Conditional_3_Template, 2, 0, "mat-icon", 4);
    \u0275\u0275elementStart(4, "a", 5);
    \u0275\u0275element(5, "img", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 7);
    \u0275\u0275text(7, "Join HealthOrbit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 8);
    \u0275\u0275text(9, "Register to access our AI-powered healthcare platform. Whether you're a doctor or an organisation, HealthOrbit simplifies patient care and streamlines consultations.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 9);
    \u0275\u0275template(11, SignupComponent_Conditional_11_Template, 84, 22)(12, SignupComponent_Conditional_12_Template, 6, 2);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(4, _c1, ctx.currentRoute === "register-organization" ? "650px" : ctx.currentRoute === "register-doctor" ? "650px" : "480px"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.registerOtp ? 3 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx.currentRoute === "register-organization" ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.currentRoute === "register-doctor" ? 12 : -1);
  }
}, dependencies: [SharedModule, NgStyle, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatError, MatSuffix, MatIcon, RouterLink, MatSelect, MatOption, MatTooltip, MatCheckbox, TitleCasePipe], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.control-label1[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%], \n.control-label1[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.signupFormWrapper[_ngcontent-%COMP%] {\n  padding: 24px;\n  background: url("./media/loginBackground.png") no-repeat center center fixed;\n  background-size: cover;\n  height: 100%;\n  display: flex;\n  align-items: center;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper[_ngcontent-%COMP%] {\n    padding: 20px;\n    background: none;\n  }\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.9);\n  border-radius: 12px;\n  padding: 24px;\n  margin: 0 auto;\n  display: flex;\n  flex-direction: column;\n  overflow: auto;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%] {\n    margin-left: 0;\n    padding: 20px;\n    max-width: unset;\n    border-radius: 20px;\n  }\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 400;\n  margin: 0;\n  height: 78px;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    flex-direction: column;\n    font-weight: 600;\n  }\n}\n@media screen and (max-width: 576px) {\n  .signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]   .formLogo[_ngcontent-%COMP%] {\n  margin-left: 4px;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .subText[_ngcontent-%COMP%] {\n  font-size: 55px;\n  font-weight: 500;\n  margin: 0;\n  margin-bottom: 12px;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .subText[_ngcontent-%COMP%] {\n    font-size: 40px;\n  }\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 20px;\n  margin: 2rem 0px;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 20px;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  width: 178px;\n  border: 1px solid #EAE7EE;\n  background-color: #FCFCFD;\n  height: 72px;\n  padding: 18px;\n  border-radius: 12px;\n  transition: all ease 0.5s;\n  text-decoration: none;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #2B2532;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  padding: 6px;\n  border-radius: 8px;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {\n  background-color: #4B26D2;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #fff;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  background-color: #6d4fdb;\n  padding: 6px;\n  border-radius: 8px;\n}\n@media screen and (max-width: 425px) {\n  .signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .font42-500[_ngcontent-%COMP%] {\n    font-size: 3.7rem;\n  }\n}\n.error-msg[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\nmat-form-field.small[_ngcontent-%COMP%] {\n  --mat-form-field-container-height: 40px;\n  --mat-form-field-container-vertical-padding: 8px;\n}\n.goBack[_ngcontent-%COMP%] {\n  top: 20px;\n  left: 20px;\n  border-radius: 4px;\n  cursor: pointer;\n  color: #673ab7;\n  transition: all ease 0.4s;\n}\n.goBack[_ngcontent-%COMP%]:hover {\n  color: #fff;\n  background: #673ab7;\n}\n.terms-conditions[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n}\n.terms-conditions[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #592DE8;\n  text-decoration: none;\n}\n.already-have[_ngcontent-%COMP%] {\n  margin-top: auto;\n}\n.already-have[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #554864;\n}\n.already-have[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #592DE8;\n  text-decoration: none;\n}\n.otp-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 10px;\n}\n.otp_input_fields[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 2.2rem;\n}\n.formLogo[_ngcontent-%COMP%]:hover {\n  cursor: pointer;\n}\n.resend[_ngcontent-%COMP%] {\n  cursor: pointer;\n}'] });
var SignupComponent = _SignupComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SignupComponent, [{
    type: Component,
    args: [{ selector: "app-signup", imports: [SharedModule], template: `<div class="signupFormWrapper">\r
    <div class="signupForm custom-scroll"\r
        [ngStyle]="{'max-width': currentRoute==='register-organization'?'650px':currentRoute==='register-doctor'?'650px':'480px'}">\r
        <div class="header">\r
            @if(registerOtp){\r
            <mat-icon class="goBack" matTooltip="Back to login" matTooltipPosition="above"\r
                (click)="registerOtp = !registerOtp; otpForm.get('otp')?.reset()">arrow_back</mat-icon>\r
            }\r
            <a routerLink="/login" class="title">\r
                <img src="../../../assets/icons/logo.svg" class="formLogo" />\r
            </a>\r
\r
            <p class="font42-500 m-0">Join HealthOrbit</p>\r
            <p class="body">Register to access our AI-powered healthcare platform. Whether you're a doctor or an\r
                organisation, HealthOrbit simplifies patient care and streamlines consultations.</p>\r
            <!-- <div class="option" hidden>\r
                <div class="doctororganization">\r
                    @if(currentRoute==='register-doctor'){\r
                    <a routerLink="/register-doctor" [ngClass]="currentRoute==='register-doctor'?'active':''">\r
                        <img src="../../../assets/icons/auth/{{currentRoute==='register-doctor'?'doctor-active.svg':'doctor.svg'}}"\r
                            alt="doctor">\r
                        <span>Register as Doctor</span>\r
                    </a>\r
                    }@else if(currentRoute==='register-organization'){\r
                    <a routerLink="/register-organization"\r
                        [ngClass]="currentRoute==='register-organization'?'active':''">\r
                        <img src="../../../assets/icons/auth/{{currentRoute==='register-organization'?'hospital-active.svg':'hospital.svg'}}"\r
                            alt="organization">\r
                        <span>Register as Organization</span>\r
                    </a>\r
                    }\r
\r
\r
                </div>\r
            </div> -->\r
        </div>\r
\r
        <div class="formWrapper">\r
            @if(currentRoute==='register-organization'){\r
            <div class="org-form">\r
                <form [formGroup]="createOrgainsationForm">\r
                    <div class="patientCard">\r
                        <div class="row">\r
                            <div class="col-12 mt-2">\r
                                <div class="form-group">\r
                                    <mat-label class="control-label1">Organization Name <span\r
                                            class="text-danger">*</span></mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <input matInput placeholder="Enter organization name"\r
                                            formControlName="full_name" autocomplete="off"\r
                                            (input)="captalizeFirstLetter(createOrgainsationForm)" />\r
                                    </mat-form-field>\r
                                    @if(createOrgainsationForm.get('full_name')?.hasError('required') &&\r
                                    createOrgainsationForm.get('full_name')?.touched){\r
                                    <mat-error class="error-msg subtitle">Organisation Name is required</mat-error>\r
                                    }\r
                                </div>\r
                            </div>\r
                            <div class="col-12 mt-2">\r
                                <div class="form-group">\r
                                    <mat-label class="control-label1">Country <span\r
                                            class="text-danger">*</span></mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <mat-select formControlName="country" placeholder="Select country">\r
                                            @for (country of countryList; track $index) {\r
                                            <mat-option [value]="country?.name">\r
                                                <div class="d-flex align-items-center">\r
                                                    <img [src]="country.flag" width="30px" height="20px" />\r
                                                    <p class="body mb-0 ms-2">{{country?.name}}</p>\r
                                                </div>\r
                                            </mat-option>\r
                                            }\r
                                        </mat-select>\r
                                    </mat-form-field>\r
                                    @if(createOrgainsationForm.get('country')?.hasError('required') &&\r
                                    createOrgainsationForm.get('country')?.touched){\r
                                    <mat-error class="error-msg subtitle">Country is required</mat-error>\r
                                    }\r
                                </div>\r
                            </div>\r
                            <div class="col-12 mt-2">\r
                                <div class="form-group">\r
                                    <mat-label class="control-label1">Phone<span\r
                                            class="text-danger">*</span></mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <input matInput placeholder="Enter phone number" formControlName="contact_no"\r
                                            autocomplete="off" />\r
                                    </mat-form-field>\r
                                    @if(createOrgainsationForm.get('contact_no')?.hasError('required') &&\r
                                    createOrgainsationForm.get('contact_no')?.touched){\r
                                    <mat-error class="error-msg subtitle">Phone Number is required</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('contact_no')?.hasError('notNum') &&\r
                                    createOrgainsationForm.get('contact_no')?.touched){\r
                                    <mat-error class="error-msg subtitle">Only Numbers allowed</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('contact_no')?.hasError('minlength') &&\r
                                    createOrgainsationForm.get('contact_no')?.touched){\r
                                    <mat-error class="error-msg subtitle">Minimum length should be 10 digits</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('contact_no')?.hasError('maxlength') &&\r
                                    createOrgainsationForm.get('contact_no')?.touched){\r
                                    <mat-error class="error-msg subtitle">Maximum length should be 10 digits</mat-error>\r
                                    }\r
                                </div>\r
                            </div>\r
                            <div class="col-12 mt-2">\r
                                <div class="form-group">\r
                                    <mat-label class="control-label1">Email <span\r
                                            class="text-danger">*</span></mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <input matInput type="email" placeholder="Enter your email"\r
                                            formControlName="email" autocomplete="off" />\r
                                    </mat-form-field>\r
                                    @if(createOrgainsationForm.get('email')?.hasError('required') &&\r
                                    createOrgainsationForm.get('email')?.touched){\r
                                    <mat-error class="error-msg subtitle">Email is required</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('email')?.hasError('email') &&\r
                                    createOrgainsationForm.get('email')?.touched){\r
                                    <mat-error class="error-msg subtitle">Invalid Email</mat-error>\r
                                    }\r
                                </div>\r
                            </div>\r
                            <div class="col-12 mt-2">\r
                                <div class="form-group">\r
                                    <mat-label class="control-label1">Password <span\r
                                            class="text-danger">*</span></mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <input matInput type="password" placeholder="Enter password"\r
                                            formControlName="password" autocomplete="off"\r
                                            [type]="!isPasswordVisible ? 'password' : 'text'" />\r
                                        <mat-icon matSuffix\r
                                            (click)="isPasswordVisible = !isPasswordVisible">{{isPasswordVisible?\r
                                            'visibility':'visibility_off'}} </mat-icon>\r
                                    </mat-form-field>\r
                                    @if(createOrgainsationForm.get('password')?.hasError('required') &&\r
                                    createOrgainsationForm.get('password')?.touched){\r
                                    <mat-error class="error-msg subtitle">Password is required</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('password')?.hasError('upp') &&\r
                                    createOrgainsationForm.get('password')?.touched){\r
                                    <mat-error class="error-msg subtitle">Must contain at least one uppercase\r
                                        letter</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('password')?.hasError('lowe') &&\r
                                    createOrgainsationForm.get('password')?.touched){\r
                                    <mat-error class="error-msg subtitle">Must contain at least one lowercase\r
                                        letter</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('password')?.hasError('numb') &&\r
                                    createOrgainsationForm.get('password')?.touched){\r
                                    <mat-error class="error-msg subtitle">Must contain at least one number</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('password')?.hasError('speci') &&\r
                                    createOrgainsationForm.get('password')?.touched){\r
                                    <mat-error class="error-msg subtitle">Must contain at least one special\r
                                        character</mat-error>\r
                                    <mat-error class="error-msg subtitle">Must contain at least one special\r
                                        character</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('password')?.hasError('minlength')){\r
                                    <mat-error class="error-msg subtitle">Password should be greater than 12\r
                                        characters</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('password')?.hasError('maxlength')){\r
                                    <mat-error class="error-msg subtitle">Password can not exceed 20\r
                                        characters</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('password')?.hasError('space') &&\r
                                    createOrgainsationForm.get('password')?.touched){\r
                                    <mat-error class="error-msg subtitle">Space not allowed</mat-error>\r
                                    }\r
                                </div>\r
                            </div>\r
                            <div class="col-12 mt-2">\r
                                <div class="form-group">\r
                                    <mat-label class="control-label1">Address</mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <textarea matInput placeholder="Enter your address" formControlName="address"\r
                                            autocomplete="off"></textarea>\r
                                    </mat-form-field>\r
                                    @if(createOrgainsationForm.get('address')?.hasError('required') &&\r
                                    createOrgainsationForm.get('address')?.touched){\r
                                    <mat-error class="error-msg subtitle">Address is required</mat-error>\r
                                    }\r
                                </div>\r
                            </div>\r
\r
                        </div>\r
                    </div>\r
                    <div class="mt-2 terms-conditions">\r
                        <mat-checkbox class="mb-0" [checked]="org_terms_condition" color="primary"\r
                            (change)="termsCondition($event, 'org')" formControlName="termConditions">I agree with the\r
                            <a routerLink="/login">Terms &\r
                                Conditions</a> </mat-checkbox>\r
                        @if(createOrgainsationForm.get('termConditions')?.hasError('required') &&\r
                        createOrgainsationForm.get('termConditions')?.touched){\r
                        <mat-error class="subtitle error-msg">Please agree terms and conditions</mat-error>\r
                        }\r
                    </div>\r
                </form>\r
            </div>\r
            <button class="submit-button mt-1" (click)="createOrg()">Signup</button>\r
            <div class="already-have">\r
                <p class="mb-0 body-medium mt-4">Do you already have an account? <a routerLink="/login"\r
                        class="body-medium">Login</a></p>\r
            </div>\r
            }\r
\r
            @if(currentRoute==='register-doctor'){\r
            @if(!registerOtp){\r
            <div class="doctor-form">\r
                <form [formGroup]="createDoctorForm">\r
                    <div class="patientCard row">\r
                        <div class="form-group mt-2 col-12">\r
                            <mat-label class="control-label1">Doctor Name <span class="text-danger">*</span></mat-label>\r
                            <mat-form-field appearance="outline" class="form-field small">\r
                                <input matInput placeholder="Enter full name" formControlName="full_name"\r
                                    (input)="captalizeFirstLetter(createDoctorForm)" />\r
                            </mat-form-field>\r
                            @if(createDoctorForm.get('full_name')?.hasError('required') &&\r
                            createDoctorForm.get('full_name')?.touched){\r
                            <mat-error class="error-msg">Doctor Name is required</mat-error>\r
                            }\r
                        </div>\r
                        <div class="form-group mt-2 col-12">\r
                            <mat-label class="control-label1">Specialization <span\r
                                    class="text-danger">*</span></mat-label>\r
                            <mat-form-field appearance="outline" class="form-field small">\r
                                <mat-select formControlName="specialization" placeholder="Select specialization"\r
                                    multiple="true">\r
                                    <!-- <input matInput placeholder="Search"> -->\r
                                    @for (item of specializationData; track $index) {\r
                                    <mat-option [value]="item.id">{{item.name | titlecase}}</mat-option>\r
                                    }\r
                                </mat-select>\r
                            </mat-form-field>\r
                            @if(createDoctorForm.get('specialization')?.hasError('required') &&\r
                            createDoctorForm.get('specialization')?.touched){\r
                            <mat-error class="error-msg subtitle">Specialization is required</mat-error>\r
                            }\r
                        </div>\r
                        <div class="form-group mt-2 col-12">\r
                            <div class="form-group">\r
                                <mat-label class="control-label1">Country <span class="text-danger">*</span></mat-label>\r
                                <mat-form-field appearance="outline" class="form-field small">\r
                                    <mat-select formControlName="country" placeholder="Select country">\r
                                        @for (country of countryList; track $index) {\r
                                        <mat-option [value]="country?.name">\r
                                            <div class="d-flex align-items-center">\r
                                                @if(country.flag){\r
                                                <img [src]="country.flag" width="30px" height="20px" />\r
                                                }\r
                                                <p class="body mb-0 ms-2">{{country?.name}}</p>\r
                                            </div>\r
                                        </mat-option>\r
                                        }\r
                                    </mat-select>\r
                                </mat-form-field>\r
                                @if(createDoctorForm.get('country')?.hasError('required') &&\r
                                createDoctorForm.get('country')?.touched){\r
                                <mat-error class="error-msg subtitle">Country is required</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                        <div class="form-group mt-2 col-12">\r
                            <mat-label class="control-label1">Email <span class="text-danger">*</span></mat-label>\r
                            <mat-form-field appearance="outline" class="form-field small">\r
                                <input matInput type="email" placeholder="Enter your email" formControlName="email" />\r
                            </mat-form-field>\r
                            @if(createDoctorForm.get('email')?.hasError('required') &&\r
                            createDoctorForm.get('email')?.touched){\r
                            <mat-error class="error-msg subtitle">Email is required</mat-error>\r
                            }\r
                            @if(createDoctorForm.get('email')?.hasError('email') &&\r
                            createDoctorForm.get('email')?.touched){\r
                            <mat-error class="error-msg subtitle">Invalid Email</mat-error>\r
                            }\r
\r
                        </div>\r
                        <div class="form-group mt-2 col-12">\r
                            <mat-label class="control-label1">Password <span class="text-danger">*</span></mat-label>\r
                            <mat-form-field appearance="outline" class="form-field small">\r
                                <input matInput placeholder="Enter password" formControlName="password"\r
                                    [type]="!isPasswordVisible ? 'password' : 'text'" />\r
                                <mat-icon matSuffix\r
                                    (click)="isPasswordVisible = !isPasswordVisible">{{isPasswordVisible?\r
                                    'visibility':'visibility_off'}} </mat-icon>\r
                            </mat-form-field>\r
                            @if(createDoctorForm.get('password')?.hasError('required') &&\r
                            createDoctorForm.get('password')?.touched){\r
                            <mat-error class="error-msg subtitle">Password is required</mat-error>\r
                            }\r
                            @if(createDoctorForm.get('password')?.hasError('upp') &&\r
                            createDoctorForm.get('password')?.touched){\r
                            <mat-error class="error-msg subtitle">Must contain at least one uppercase letter</mat-error>\r
                            }\r
                            @if(createDoctorForm.get('password')?.hasError('lowe') &&\r
                            createDoctorForm.get('password')?.touched){\r
                            <mat-error class="error-msg subtitle">Must contain at least one lowercase letter</mat-error>\r
                            }\r
                            @if(createDoctorForm.get('password')?.hasError('numb') &&\r
                            createDoctorForm.get('password')?.touched){\r
                            <mat-error class="error-msg subtitle">Must contain at least one number</mat-error>\r
                            }\r
                            @if(createDoctorForm.get('password')?.hasError('speci') &&\r
                            createDoctorForm.get('password')?.touched){\r
                            <mat-error class="error-msg subtitle">Must contain at least one special\r
                                character</mat-error>\r
                            }\r
                            @if(createDoctorForm.get('password')?.hasError('minlength')){\r
                            <mat-error class="error-msg subtitle">Password should be greater than 12\r
                                characters</mat-error>\r
                            }\r
                            @if(createDoctorForm.get('password')?.hasError('maxlength')){\r
                            <mat-error class="error-msg subtitle">Password can not exceed 20 characters</mat-error>\r
                            }\r
                            @if(createDoctorForm.get('password')?.hasError('space') &&\r
                            createDoctorForm.get('password')?.touched){\r
                            <mat-error class="error-msg subtitle">Space not allowed</mat-error>\r
                            }\r
                        </div>\r
                    </div>\r
                    <div class="mt-2 terms-conditions">\r
                        <mat-checkbox class="mb-0" [checked]="dr_terms_condition" color="primary"\r
                            (change)="termsCondition($event, 'dr')" formControlName="termConditions">I agree with the <a\r
                                href="https://healthorbit.ai/healthorbit-ai-terms-of-use" target="_blank">Terms &\r
                                Conditions</a> </mat-checkbox>\r
                        @if(createDoctorForm.get('termConditions')?.hasError('required') &&\r
                            createDoctorForm.get('termConditions')?.touched){\r
                        <mat-error class="subtitle error-msg">Please agree terms and conditions</mat-error>\r
                        }\r
                    </div>\r
\r
                </form>\r
                <button class="submit-button mt-1" (click)="createDr()">Signup</button>\r
            </div>\r
            }@else if(registerOtp) {\r
            <form [formGroup]="otpForm">\r
                <div class="form-group my-3">\r
                    <mat-label class="control-label1">Enter OTP</mat-label>\r
                    <div class="otp-container">\r
                        @for (otp of otpControlArray; track i; let i = $index;) {\r
                        <mat-form-field class="form-field" appearance="outline" class="form-field">\r
                            <input matInput type="text" maxlength="1" class="otp_input_fields"\r
                                [formControlName]="'otp' + i" (keydown)="onKeyDown($event, i)"\r
                                (input)="onInput($event, i)" (paste)="onPaste($event, i)" #otpInput>\r
                        </mat-form-field>\r
                        }\r
                    </div>\r
                    @if(otpForm.invalid && otpForm.touched){\r
                    <mat-error class="error-msg">OTP is required</mat-error>\r
                    }\r
                </div>\r
                <button type="submit" class="submit-button my-2" (click)="loginValidateOTP()"\r
                    [disabled]="otpForm.invalid">Validate OTP</button>\r
            </form>\r
            } @else if(resendOtp) {\r
\r
            }\r
            <div class="already-have">\r
                @if(registerOtp){\r
                <p class="mb-0 body">Did not get OTP? <a (click)="sendOTPAgain()"><span\r
                            class="body-medium resend">Resend\r
                            it</span></a>\r
                </p>\r
                }@else {\r
                <p class="mb-0 body-medium mt-4">Do you already have an account? <a routerLink="/login"\r
                        class="body-medium">Login</a></p>\r
                }\r
            </div>\r
            }\r
        </div>\r
    </div>\r
    <!-- <video autoplay muted loop class="background">\r
        <source src="../../../assets/video/loginFormBackground.mp4">\r
    </video> -->\r
</div>`, styles: ['/* src/app/auth/signup/signup.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.control-label1,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium,\n.control-label1 {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.signupFormWrapper {\n  padding: 24px;\n  background: url("./media/loginBackground.png") no-repeat center center fixed;\n  background-size: cover;\n  height: 100%;\n  display: flex;\n  align-items: center;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper {\n    padding: 20px;\n    background: none;\n  }\n}\n.signupFormWrapper .signupForm {\n  background: rgba(255, 255, 255, 0.9);\n  border-radius: 12px;\n  padding: 24px;\n  margin: 0 auto;\n  display: flex;\n  flex-direction: column;\n  overflow: auto;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper .signupForm {\n    margin-left: 0;\n    padding: 20px;\n    max-width: unset;\n    border-radius: 20px;\n  }\n}\n.signupFormWrapper .signupForm .title {\n  font-size: 20px;\n  font-weight: 400;\n  margin: 0;\n  height: 78px;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper .signupForm .title {\n    flex-direction: column;\n    font-weight: 600;\n  }\n}\n@media screen and (max-width: 576px) {\n  .signupFormWrapper .signupForm .title {\n    display: block;\n  }\n}\n.signupFormWrapper .signupForm .title .formLogo {\n  margin-left: 4px;\n}\n.signupFormWrapper .signupForm .subText {\n  font-size: 55px;\n  font-weight: 500;\n  margin: 0;\n  margin-bottom: 12px;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper .signupForm .subText {\n    font-size: 40px;\n  }\n}\n.signupFormWrapper .signupForm .option {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 20px;\n  margin: 2rem 0px;\n}\n.signupFormWrapper .signupForm .option .doctororganization {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 20px;\n}\n.signupFormWrapper .signupForm .option .doctororganization a {\n  display: flex;\n  gap: 8px;\n  width: 178px;\n  border: 1px solid #EAE7EE;\n  background-color: #FCFCFD;\n  height: 72px;\n  padding: 18px;\n  border-radius: 12px;\n  transition: all ease 0.5s;\n  text-decoration: none;\n}\n.signupFormWrapper .signupForm .option .doctororganization a span {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #2B2532;\n}\n.signupFormWrapper .signupForm .option .doctororganization img {\n  padding: 6px;\n  border-radius: 8px;\n}\n.signupFormWrapper .signupForm .option .doctororganization .active {\n  background-color: #4B26D2;\n}\n.signupFormWrapper .signupForm .option .doctororganization .active span {\n  color: #fff;\n}\n.signupFormWrapper .signupForm .option .doctororganization .active img {\n  background-color: #6d4fdb;\n  padding: 6px;\n  border-radius: 8px;\n}\n@media screen and (max-width: 425px) {\n  .signupFormWrapper .signupForm .font42-500 {\n    font-size: 3.7rem;\n  }\n}\n.error-msg {\n  font-size: 12px;\n}\nmat-form-field.small {\n  --mat-form-field-container-height: 40px;\n  --mat-form-field-container-vertical-padding: 8px;\n}\n.goBack {\n  top: 20px;\n  left: 20px;\n  border-radius: 4px;\n  cursor: pointer;\n  color: #673ab7;\n  transition: all ease 0.4s;\n}\n.goBack:hover {\n  color: #fff;\n  background: #673ab7;\n}\n.terms-conditions mat-checkbox {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n}\n.terms-conditions mat-checkbox a {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #592DE8;\n  text-decoration: none;\n}\n.already-have {\n  margin-top: auto;\n}\n.already-have p {\n  text-align: center;\n  color: #554864;\n}\n.already-have p a {\n  color: #592DE8;\n  text-decoration: none;\n}\n.otp-container {\n  display: flex;\n  justify-content: center;\n  gap: 10px;\n}\n.otp_input_fields {\n  text-align: center;\n  font-size: 2.2rem;\n}\n.formLogo:hover {\n  cursor: pointer;\n}\n.resend {\n  cursor: pointer;\n}\n'] }]
  }], () => [{ type: DoctorService }, { type: ToasterService }, { type: ActivatedRoute }, { type: Router }, { type: AuthService }], { otpInputs: [{
    type: ViewChildren,
    args: ["otpInput"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SignupComponent, { className: "SignupComponent", filePath: "src/app/auth/signup/signup.component.ts", lineNumber: 27 });
})();
export {
  SignupComponent
};
