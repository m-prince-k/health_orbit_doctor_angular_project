import {
  DoctorService
} from "./chunk-L4EHAPSA.js";
import {
  emailValidator,
  onlyNumAllowed,
  passStrenValidator,
  spaceNotAllowed
} from "./chunk-GJ2CK5PD.js";
import {
  RoleCode
} from "./chunk-HHEVPOTA.js";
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
  NumberValueAccessor,
  SharedModule,
  ToasterService,
  Validators,
  ɵNgNoValidate
} from "./chunk-B2CTN77N.js";
import "./chunk-U2OHEHOU.js";
import {
  AuthService
} from "./chunk-FIL5LHZH.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-RGVM6YLI.js";
import {
  NgStyle,
  TitleCasePipe
} from "./chunk-IM4TJEU5.js";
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
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-5IRMTUZH.js";
import "./chunk-CIDBZ36H.js";

// src/app/auth/signup/signup.component.ts
var _c0 = ["otpInput"];
var _c1 = (a0) => ({ "max-width": a0 });
function SignupComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-icon", 11);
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
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Organisation Name is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const country_r4 = ctx.$implicit;
    \u0275\u0275property("value", country_r4 == null ? null : country_r4.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(country_r4 == null ? null : country_r4.name);
  }
}
function SignupComponent_Conditional_11_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Country is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Phone Number is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Only Numbers allowed");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Minimum length should be 10 digits");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Maximum length should be 10 digits");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Invalid Email");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Password is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Your password is weak");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Password should be greater than 12 characters!");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Password can not exceed 20 characters");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Space not allowed");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Conditional_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Address is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "form", 13)(2, "div", 14)(3, "div", 15)(4, "div", 16)(5, "div", 17)(6, "mat-label", 18);
    \u0275\u0275text(7, "Organization Name ");
    \u0275\u0275elementStart(8, "span", 19);
    \u0275\u0275text(9, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "mat-form-field", 20);
    \u0275\u0275element(11, "input", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, SignupComponent_Conditional_11_Conditional_12_Template, 2, 0, "mat-error", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 16)(14, "div", 17)(15, "mat-label", 18);
    \u0275\u0275text(16, "Country ");
    \u0275\u0275elementStart(17, "span", 19);
    \u0275\u0275text(18, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "mat-form-field", 20)(20, "mat-select", 23);
    \u0275\u0275repeaterCreate(21, SignupComponent_Conditional_11_For_22_Template, 2, 2, "mat-option", 24, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(23, SignupComponent_Conditional_11_Conditional_23_Template, 2, 0, "mat-error", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 16)(25, "div", 17)(26, "mat-label", 18);
    \u0275\u0275text(27, "Phone");
    \u0275\u0275elementStart(28, "span", 19);
    \u0275\u0275text(29, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "mat-form-field", 20);
    \u0275\u0275element(31, "input", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275template(32, SignupComponent_Conditional_11_Conditional_32_Template, 2, 0, "mat-error", 22)(33, SignupComponent_Conditional_11_Conditional_33_Template, 2, 0, "mat-error", 22)(34, SignupComponent_Conditional_11_Conditional_34_Template, 2, 0, "mat-error", 22)(35, SignupComponent_Conditional_11_Conditional_35_Template, 2, 0, "mat-error", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 16)(37, "div", 17)(38, "mat-label", 18);
    \u0275\u0275text(39, "Email ");
    \u0275\u0275elementStart(40, "span", 19);
    \u0275\u0275text(41, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "mat-form-field", 20);
    \u0275\u0275element(43, "input", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275template(44, SignupComponent_Conditional_11_Conditional_44_Template, 2, 0, "mat-error", 22)(45, SignupComponent_Conditional_11_Conditional_45_Template, 2, 0, "mat-error", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 16)(47, "div", 17)(48, "mat-label", 18);
    \u0275\u0275text(49, "Password ");
    \u0275\u0275elementStart(50, "span", 19);
    \u0275\u0275text(51, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "mat-form-field", 20);
    \u0275\u0275element(53, "input", 27);
    \u0275\u0275elementStart(54, "mat-icon", 28);
    \u0275\u0275listener("click", function SignupComponent_Conditional_11_Template_mat_icon_click_54_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.isPasswordVisible = !ctx_r1.isPasswordVisible);
    });
    \u0275\u0275text(55);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(56, SignupComponent_Conditional_11_Conditional_56_Template, 2, 0, "mat-error", 22)(57, SignupComponent_Conditional_11_Conditional_57_Template, 2, 0, "mat-error", 22)(58, SignupComponent_Conditional_11_Conditional_58_Template, 2, 0, "mat-error", 22)(59, SignupComponent_Conditional_11_Conditional_59_Template, 2, 0, "mat-error", 22)(60, SignupComponent_Conditional_11_Conditional_60_Template, 2, 0, "mat-error", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "div", 16)(62, "div", 17)(63, "mat-label", 18);
    \u0275\u0275text(64, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "mat-form-field", 20);
    \u0275\u0275element(66, "textarea", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275template(67, SignupComponent_Conditional_11_Conditional_67_Template, 2, 0, "mat-error", 22);
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(68, "div", 30)(69, "mat-checkbox", 31);
    \u0275\u0275listener("change", function SignupComponent_Conditional_11_Template_mat_checkbox_change_69_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.termsCondition($event, "org"));
    });
    \u0275\u0275text(70, "I agree with the ");
    \u0275\u0275elementStart(71, "a", 32);
    \u0275\u0275text(72, "Terms & Conditions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(73, "button", 33);
    \u0275\u0275listener("click", function SignupComponent_Conditional_11_Template_button_click_73_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createOrg());
    });
    \u0275\u0275text(74, "Signup");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "div", 10)(76, "p", 34);
    \u0275\u0275text(77, "Do you already have an account? ");
    \u0275\u0275elementStart(78, "a", 35);
    \u0275\u0275text(79, "Login");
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
    \u0275\u0275conditional(((tmp_14_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_14_0.hasError("upp")) || ((tmp_14_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_14_0.hasError("lowe")) || ((tmp_14_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_14_0.hasError("numb")) || ((tmp_14_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_14_0.hasError("speci")) && ((tmp_14_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_14_0.touched) ? 57 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_15_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_15_0.hasError("minlength")) ? 58 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_16_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_16_0.hasError("maxlength")) ? 59 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_17_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_17_0.hasError("space")) && ((tmp_17_0 = ctx_r1.createOrgainsationForm.get("password")) == null ? null : tmp_17_0.touched) ? 60 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(((tmp_18_0 = ctx_r1.createOrgainsationForm.get("address")) == null ? null : tmp_18_0.hasError("required")) && ((tmp_18_0 = ctx_r1.createOrgainsationForm.get("address")) == null ? null : tmp_18_0.touched) ? 67 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r1.org_terms_condition);
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Doctor Name is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 24);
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
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Specialization is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_For_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const country_r7 = ctx.$implicit;
    \u0275\u0275property("value", country_r7 == null ? null : country_r7.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(country_r7 == null ? null : country_r7.name);
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Country is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Invalid Email");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Password is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Your password is weak");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Password should be greater than 12 characters!");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Password can not exceed 20 characters");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "Space not allowed");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "form", 13)(2, "div", 38)(3, "div", 39)(4, "mat-label", 18);
    \u0275\u0275text(5, "Username ");
    \u0275\u0275elementStart(6, "span", 19);
    \u0275\u0275text(7, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "mat-form-field", 20);
    \u0275\u0275element(9, "input", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, SignupComponent_Conditional_12_Conditional_0_Conditional_10_Template, 2, 0, "mat-error", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 39)(12, "mat-label", 18);
    \u0275\u0275text(13, "Specialization ");
    \u0275\u0275elementStart(14, "span", 19);
    \u0275\u0275text(15, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "mat-form-field", 20)(17, "mat-select", 41);
    \u0275\u0275repeaterCreate(18, SignupComponent_Conditional_12_Conditional_0_For_19_Template, 3, 4, "mat-option", 24, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(20, SignupComponent_Conditional_12_Conditional_0_Conditional_20_Template, 2, 0, "mat-error", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 39)(22, "div", 17)(23, "mat-label", 18);
    \u0275\u0275text(24, "Country ");
    \u0275\u0275elementStart(25, "span", 19);
    \u0275\u0275text(26, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "mat-form-field", 20)(28, "mat-select", 23);
    \u0275\u0275repeaterCreate(29, SignupComponent_Conditional_12_Conditional_0_For_30_Template, 2, 2, "mat-option", 24, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(31, SignupComponent_Conditional_12_Conditional_0_Conditional_31_Template, 2, 0, "mat-error", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 39)(33, "mat-label", 18);
    \u0275\u0275text(34, "Email ");
    \u0275\u0275elementStart(35, "span", 19);
    \u0275\u0275text(36, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "mat-form-field", 20);
    \u0275\u0275element(38, "input", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275template(39, SignupComponent_Conditional_12_Conditional_0_Conditional_39_Template, 2, 0, "mat-error", 22)(40, SignupComponent_Conditional_12_Conditional_0_Conditional_40_Template, 2, 0, "mat-error", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 39)(42, "mat-label", 18);
    \u0275\u0275text(43, "Password ");
    \u0275\u0275elementStart(44, "span", 19);
    \u0275\u0275text(45, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "mat-form-field", 20);
    \u0275\u0275element(47, "input", 43);
    \u0275\u0275elementStart(48, "mat-icon", 28);
    \u0275\u0275listener("click", function SignupComponent_Conditional_12_Conditional_0_Template_mat_icon_click_48_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.isPasswordVisible = !ctx_r1.isPasswordVisible);
    });
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(50, SignupComponent_Conditional_12_Conditional_0_Conditional_50_Template, 2, 0, "mat-error", 22)(51, SignupComponent_Conditional_12_Conditional_0_Conditional_51_Template, 2, 0, "mat-error", 22)(52, SignupComponent_Conditional_12_Conditional_0_Conditional_52_Template, 2, 0, "mat-error", 22)(53, SignupComponent_Conditional_12_Conditional_0_Conditional_53_Template, 2, 0, "mat-error", 22)(54, SignupComponent_Conditional_12_Conditional_0_Conditional_54_Template, 2, 0, "mat-error", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(55, "div", 30)(56, "mat-checkbox", 31);
    \u0275\u0275listener("change", function SignupComponent_Conditional_12_Conditional_0_Template_mat_checkbox_change_56_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.termsCondition($event, "dr"));
    });
    \u0275\u0275text(57, "I agree with the ");
    \u0275\u0275elementStart(58, "a", 44);
    \u0275\u0275text(59, "Terms & Conditions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(60, "button", 33);
    \u0275\u0275listener("click", function SignupComponent_Conditional_12_Conditional_0_Template_button_click_60_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createDr());
    });
    \u0275\u0275text(61, "Signup");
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
    \u0275\u0275conditional(((tmp_13_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_13_0.hasError("upp")) || ((tmp_13_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_13_0.hasError("lowe")) || ((tmp_13_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_13_0.hasError("numb")) || ((tmp_13_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_13_0.hasError("speci")) && ((tmp_13_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_13_0.touched) ? 51 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_14_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_14_0.hasError("minlength")) ? 52 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_15_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_15_0.hasError("maxlength")) ? 53 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_16_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_16_0.hasError("space")) && ((tmp_16_0 = ctx_r1.createDoctorForm.get("password")) == null ? null : tmp_16_0.touched) ? 54 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r1.dr_terms_condition);
  }
}
function SignupComponent_Conditional_12_Conditional_1_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 47)(1, "input", 49, 0);
    \u0275\u0275listener("keydown", function SignupComponent_Conditional_12_Conditional_1_For_6_Template_input_keydown_1_listener($event) {
      const \u0275$index_338_r10 = \u0275\u0275restoreView(_r9).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onKeyDown($event, \u0275$index_338_r10));
    })("input", function SignupComponent_Conditional_12_Conditional_1_For_6_Template_input_input_1_listener($event) {
      const \u0275$index_338_r10 = \u0275\u0275restoreView(_r9).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onInput($event, \u0275$index_338_r10));
    })("paste", function SignupComponent_Conditional_12_Conditional_1_For_6_Template_input_paste_1_listener($event) {
      const \u0275$index_338_r10 = \u0275\u0275restoreView(_r9).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onPaste($event, \u0275$index_338_r10));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const \u0275$index_338_r10 = ctx.$index;
    \u0275\u0275advance();
    \u0275\u0275property("formControlName", "otp" + \u0275$index_338_r10);
  }
}
function SignupComponent_Conditional_12_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 22);
    \u0275\u0275text(1, "OTP is required");
    \u0275\u0275elementEnd();
  }
}
function SignupComponent_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 13)(1, "div", 45)(2, "mat-label", 18);
    \u0275\u0275text(3, "Enter OTP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 46);
    \u0275\u0275repeaterCreate(5, SignupComponent_Conditional_12_Conditional_1_For_6_Template, 3, 1, "mat-form-field", 47, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SignupComponent_Conditional_12_Conditional_1_Conditional_7_Template, 2, 0, "mat-error", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 48);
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
    \u0275\u0275elementStart(0, "p", 37);
    \u0275\u0275text(1, "Did not get OTP? ");
    \u0275\u0275elementStart(2, "a", 50);
    \u0275\u0275listener("click", function SignupComponent_Conditional_12_Conditional_4_Template_a_click_2_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.sendOTPAgain());
    });
    \u0275\u0275elementStart(3, "span", 51);
    \u0275\u0275text(4, "Resend it");
    \u0275\u0275elementEnd()()();
  }
}
function SignupComponent_Conditional_12_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1, "Do you already have an account? ");
    \u0275\u0275elementStart(2, "a", 35);
    \u0275\u0275text(3, "Login");
    \u0275\u0275elementEnd()();
  }
}
function SignupComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SignupComponent_Conditional_12_Conditional_0_Template, 62, 14, "div", 36)(1, SignupComponent_Conditional_12_Conditional_1_Template, 10, 3, "form", 13)(2, SignupComponent_Conditional_12_Conditional_2_Template, 0, 0);
    \u0275\u0275elementStart(3, "div", 10);
    \u0275\u0275template(4, SignupComponent_Conditional_12_Conditional_4_Template, 5, 0, "p", 37)(5, SignupComponent_Conditional_12_Conditional_5_Template, 4, 0, "p", 34);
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
      { name: "United States of America", code: "+1", timezone: "America/New_York" },
      { name: "United Arab Emirates", code: "+971", timezone: "Asia/Dubai" },
      { name: "United Kingdom", code: "+44", timezone: "Europe/London" },
      { name: "India", code: "+91", timezone: "Asia/Kolkata" },
      { name: "Singapore", code: "+65", timezone: "Asia/Singapore" },
      { name: "Indonesia", code: "+62", timezone: "Asia/Jakarta" },
      { name: "European Union", code: "", timezone: "Europe/Brussels" }
    ];
    this.specializationData = [];
    this.currentRoute = "";
    this.dr_terms_condition = false;
    this.org_terms_condition = false;
    this.registerOtp = false;
    this.resendOtp = false;
    this.otpBox = new Array(6).fill("");
    this.otpControlArray = [];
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
      ])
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
      country: new FormControl("", [Validators.required])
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
      this.authService.createOrgnDoc(payload).subscribe({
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
    } else {
      this.toasterService.showToaster({
        title: "Error",
        message: "Please check Terms & Conditions"
      }, "error-light");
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
      this.authService.createOrgnDoc(payload).subscribe({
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
    } else {
      this.toasterService.showToaster({
        title: "Error",
        message: "Please check Terms & Conditions"
      }, "error-light");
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
    const nextInput = this.otpInputs.toArray()[index + 1];
    if (nextInput) {
      nextInput.nativeElement.focus();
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
}, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 13, vars: 6, consts: [["otpInput", ""], [1, "signupFormWrapper"], [1, "signupForm", "custom-scroll", 3, "ngStyle"], [1, "header"], ["matTooltip", "Back to login", "matTooltipPosition", "above", 1, "goBack"], ["routerLink", "/login", 1, "title"], ["src", "../../../assets/icons/logo.svg", 1, "formLogo"], [1, "font42-500", "m-0"], [1, "body"], [1, "formWrapper"], [1, "already-have"], ["matTooltip", "Back to login", "matTooltipPosition", "above", 1, "goBack", 3, "click"], [1, "org-form"], [3, "formGroup"], [1, "patientCard"], [1, "row"], [1, "col-12", "mt-2"], [1, "form-group"], [1, "control-label1"], [1, "text-danger"], ["appearance", "outline", 1, "form-field", "small"], ["matInput", "", "placeholder", "Enter organization name", "formControlName", "full_name", "autocomplete", "off"], [1, "error-msg"], ["formControlName", "country", "placeholder", "Select country"], [3, "value"], ["matInput", "", "placeholder", "Enter phone number", "formControlName", "contact_no", "autocomplete", "off"], ["matInput", "", "type", "email", "placeholder", "Email", "formControlName", "email", "autocomplete", "off"], ["matInput", "", "type", "password", "placeholder", "Password", "formControlName", "password", "autocomplete", "off", 3, "type"], ["matSuffix", "", 3, "click"], ["matInput", "", "placeholder", "Enter your address", "formControlName", "address", "autocomplete", "off"], [1, "mt-2", "terms-conditions"], ["color", "primary", 1, "mb-0", 3, "change", "checked"], ["routerLink", "/login"], [1, "submit-button", "mt-1", 3, "click"], [1, "mb-0", "body-medium", "mt-4"], ["routerLink", "/login", 1, "body-medium"], [1, "doctor-form"], [1, "mb-0", "body"], [1, "patientCard", "row"], [1, "form-group", "mt-2", "col-12"], ["matInput", "", "placeholder", "Enter full name", "formControlName", "full_name"], ["formControlName", "specialization", "placeholder", "Select specialization", "multiple", "true"], ["matInput", "", "type", "email", "placeholder", "Email", "formControlName", "email"], ["matInput", "", "placeholder", "Password", "formControlName", "password", 3, "type"], ["href", "https://healthorbit.ai/healthorbit-ai-terms-of-use", "target", "_blank"], [1, "form-group", "my-3"], [1, "otp-container"], ["appearance", "outline", 1, "form-field"], ["type", "submit", 1, "submit-button", "my-2", 3, "click", "disabled"], ["matInput", "", "type", "number", "maxlength", "1", 1, "otp_input_fields", 3, "keydown", "input", "paste", "formControlName"], [3, "click"], [1, "body-medium"]], template: function SignupComponent_Template(rf, ctx) {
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
    \u0275\u0275template(11, SignupComponent_Conditional_11_Template, 80, 18)(12, SignupComponent_Conditional_12_Template, 6, 2, "div", 10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(4, _c1, ctx.currentRoute === "register-organization" ? "540px" : ctx.currentRoute === "register-doctor" ? "540px" : "480px"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.registerOtp ? 3 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx.currentRoute === "register-organization" ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.currentRoute === "register-doctor" ? 12 : -1);
  }
}, dependencies: [SharedModule, NgStyle, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatError, MatSuffix, MatIcon, RouterLink, MatSelect, MatOption, MatTooltip, MatCheckbox, TitleCasePipe], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.control-label1[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%], \n.control-label1[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.signupFormWrapper[_ngcontent-%COMP%] {\n  padding: 24px;\n  background: url("./media/background.gif") no-repeat;\n  background-size: cover;\n  height: 100%;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper[_ngcontent-%COMP%] {\n    padding: 20px;\n    background: none;\n  }\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.9);\n  border-radius: 12px;\n  padding: 3px 24px 3px 24px;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  overflow: auto;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%] {\n    margin-left: 0;\n    padding: 20px;\n    max-width: unset;\n    border-radius: 20px;\n  }\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 400;\n  display: flex;\n  align-items: center;\n  margin: 0;\n  height: 78px;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    flex-direction: column;\n    font-weight: 600;\n  }\n}\n@media screen and (max-width: 576px) {\n  .signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]   .formLogo[_ngcontent-%COMP%] {\n  margin-left: 4px;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .subText[_ngcontent-%COMP%] {\n  font-size: 55px;\n  font-weight: 500;\n  margin: 0;\n  margin-bottom: 12px;\n}\n@media screen and (max-width: 768px) {\n  .signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .subText[_ngcontent-%COMP%] {\n    font-size: 40px;\n  }\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 20px;\n  margin: 2rem 0px;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 20px;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  width: 178px;\n  border: 1px solid #EAE7EE;\n  background-color: #FCFCFD;\n  height: 72px;\n  padding: 18px;\n  border-radius: 12px;\n  transition: all ease 0.5s;\n  text-decoration: none;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #2B2532;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  padding: 6px;\n  border-radius: 8px;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {\n  background-color: #4B26D2;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #fff;\n}\n.signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .option[_ngcontent-%COMP%]   .doctororganization[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  background-color: #6d4fdb;\n  padding: 6px;\n  border-radius: 8px;\n}\n@media screen and (max-width: 425px) {\n  .signupFormWrapper[_ngcontent-%COMP%]   .signupForm[_ngcontent-%COMP%]   .font42-500[_ngcontent-%COMP%] {\n    font-size: 3.7rem;\n  }\n}\n.error-msg[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\nmat-form-field.small[_ngcontent-%COMP%] {\n  --mat-form-field-container-height: 40px;\n  --mat-form-field-container-vertical-padding: 8px;\n}\n.goBack[_ngcontent-%COMP%] {\n  top: 20px;\n  left: 20px;\n  border-radius: 4px;\n  cursor: pointer;\n  color: #673ab7;\n  transition: all ease 0.4s;\n}\n.goBack[_ngcontent-%COMP%]:hover {\n  color: #fff;\n  background: #673ab7;\n}\n.terms-conditions[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n}\n.terms-conditions[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #592DE8;\n  text-decoration: none;\n}\n.already-have[_ngcontent-%COMP%] {\n  margin-top: auto;\n}\n.already-have[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #554864;\n}\n.already-have[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #592DE8;\n  text-decoration: none;\n}\n.otp-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 10px;\n}\n.otp_input_fields[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 2.2rem;\n}\n.formLogo[_ngcontent-%COMP%]:hover {\n  cursor: pointer;\n}'] });
var SignupComponent = _SignupComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SignupComponent, { className: "SignupComponent", filePath: "src\\app\\auth\\signup\\signup.component.ts", lineNumber: 26 });
})();
export {
  SignupComponent
};
