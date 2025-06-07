import {
  PendoService
} from "./chunk-L3Q6MXVF.js";
import {
  ReCaptchaV3Service
} from "./chunk-5LW5HW7N.js";
import {
  ConversationService
} from "./chunk-RTGDCVZP.js";
import {
  emailValidator,
  mustMatch,
  passStrenValidator,
  spaceNotAllowed
} from "./chunk-KAOTVO76.js";
import {
  RoleCode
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
  MatButton,
  MatCheckbox,
  MatError,
  MatFormField,
  MatIcon,
  MatInput,
  MatLabel,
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
  AuthService,
  EncryptionService
} from "./chunk-HMEL6CAM.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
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
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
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

// src/app/auth/login/login.component.ts
var _c0 = ["otpInput"];
function LoginComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-icon", 7);
    \u0275\u0275listener("click", function LoginComponent_Conditional_3_Template_mat_icon_click_0_listener() {
      let tmp_3_0;
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.loginOTP = !ctx_r1.loginOTP;
      return \u0275\u0275resetView((tmp_3_0 = ctx_r1.loginForm.get("otp")) == null ? null : tmp_3_0.reset());
    });
    \u0275\u0275text(1, "arrow_back");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_8_Conditional_5_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 17);
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_8_Conditional_5_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 17);
    \u0275\u0275text(1, "Enter valid email");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_8_Conditional_5_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 17);
    \u0275\u0275text(1, "Space not allowed");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_8_Conditional_5_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 17);
    \u0275\u0275text(1, "Password is required");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_8_Conditional_5_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-checkbox", 24);
    \u0275\u0275listener("change", function LoginComponent_Conditional_8_Conditional_5_Conditional_21_Template_mat_checkbox_change_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.rememberMe($event));
    });
    \u0275\u0275text(1, "Remember me");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 25)(3, "a", 26);
    \u0275\u0275text(4, "Forgot Password?");
    \u0275\u0275elementEnd()();
  }
}
function LoginComponent_Conditional_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "mat-label", 13);
    \u0275\u0275text(2, "Email Address ");
    \u0275\u0275elementStart(3, "span", 14);
    \u0275\u0275text(4, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "mat-form-field", 15);
    \u0275\u0275element(6, "input", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, LoginComponent_Conditional_8_Conditional_5_Conditional_7_Template, 2, 0, "mat-error", 17)(8, LoginComponent_Conditional_8_Conditional_5_Conditional_8_Template, 2, 0, "mat-error", 17)(9, LoginComponent_Conditional_8_Conditional_5_Conditional_9_Template, 2, 0, "mat-error", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 12)(11, "mat-label", 13);
    \u0275\u0275text(12, "Password ");
    \u0275\u0275elementStart(13, "span", 14);
    \u0275\u0275text(14, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "mat-form-field", 15);
    \u0275\u0275element(16, "input", 18);
    \u0275\u0275elementStart(17, "mat-icon", 19);
    \u0275\u0275listener("click", function LoginComponent_Conditional_8_Conditional_5_Template_mat_icon_click_17_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.isPasswordVisible = !ctx_r1.isPasswordVisible);
    });
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(19, LoginComponent_Conditional_8_Conditional_5_Conditional_19_Template, 2, 0, "mat-error", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 20);
    \u0275\u0275template(21, LoginComponent_Conditional_8_Conditional_5_Conditional_21_Template, 5, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 21);
    \u0275\u0275listener("click", function LoginComponent_Conditional_8_Conditional_5_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.login());
    });
    \u0275\u0275text(23, "Sign in");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "p", 22);
    \u0275\u0275text(25, "Don't have an account? ");
    \u0275\u0275elementStart(26, "a", 23);
    \u0275\u0275text(27, "Sign up");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_3_0;
    let tmp_4_0;
    let tmp_7_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(((tmp_2_0 = ctx_r1.loginForm.get("email")) == null ? null : tmp_2_0.hasError("required")) && ((tmp_2_0 = ctx_r1.loginForm.get("email")) == null ? null : tmp_2_0.touched) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_3_0 = ctx_r1.loginForm.get("email")) == null ? null : tmp_3_0.hasError("email")) && ((tmp_3_0 = ctx_r1.loginForm.get("email")) == null ? null : tmp_3_0.touched) ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.loginForm.get("email")) == null ? null : tmp_4_0.hasError("space")) && ((tmp_4_0 = ctx_r1.loginForm.get("email")) == null ? null : tmp_4_0.touched) ? 9 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275property("type", !ctx_r1.isPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.isPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_7_0 = ctx_r1.loginForm.get("password")) == null ? null : tmp_7_0.hasError("required")) && ((tmp_7_0 = ctx_r1.loginForm.get("password")) == null ? null : tmp_7_0.touched) ? 19 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.currentRoute === "login" && !ctx_r1.loginOTP && !ctx_r1.validateForgPass ? 21 : -1);
  }
}
function LoginComponent_Conditional_8_Conditional_6_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 15)(1, "input", 32, 0);
    \u0275\u0275listener("keydown", function LoginComponent_Conditional_8_Conditional_6_For_6_Template_input_keydown_1_listener($event) {
      const \u0275$index_102_r7 = \u0275\u0275restoreView(_r6).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onKeyDown($event, \u0275$index_102_r7));
    })("input", function LoginComponent_Conditional_8_Conditional_6_For_6_Template_input_input_1_listener($event) {
      const \u0275$index_102_r7 = \u0275\u0275restoreView(_r6).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onInput($event, \u0275$index_102_r7));
    })("paste", function LoginComponent_Conditional_8_Conditional_6_For_6_Template_input_paste_1_listener($event) {
      const \u0275$index_102_r7 = \u0275\u0275restoreView(_r6).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onPaste($event, \u0275$index_102_r7));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const \u0275$index_102_r7 = ctx.$index;
    \u0275\u0275advance();
    \u0275\u0275property("formControlName", "otp" + \u0275$index_102_r7);
  }
}
function LoginComponent_Conditional_8_Conditional_6_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "OTP is required");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 11)(1, "div", 12)(2, "mat-label", 13);
    \u0275\u0275text(3, "Enter OTP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 27);
    \u0275\u0275repeaterCreate(5, LoginComponent_Conditional_8_Conditional_6_For_6_Template, 3, 1, "mat-form-field", 15, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, LoginComponent_Conditional_8_Conditional_6_Conditional_7_Template, 2, 0, "mat-error", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 29);
    \u0275\u0275listener("click", function LoginComponent_Conditional_8_Conditional_6_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.loginValidateOTP());
    });
    \u0275\u0275text(9, "Validate OTP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 30);
    \u0275\u0275text(11, "Did not get OTP? ");
    \u0275\u0275elementStart(12, "span", 31);
    \u0275\u0275listener("click", function LoginComponent_Conditional_8_Conditional_6_Template_span_click_12_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.resendOtp(ctx_r1.loginOTP));
    });
    \u0275\u0275text(13, "Resend it");
    \u0275\u0275elementEnd()()();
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
function LoginComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1, "Welcome");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 9);
    \u0275\u0275text(3, "Streamline your consultations with HealthOrbit. Easily set up and manage patient interactions. Log in to experience the future of healthcare.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "form", 10);
    \u0275\u0275template(5, LoginComponent_Conditional_8_Conditional_5_Template, 28, 7)(6, LoginComponent_Conditional_8_Conditional_6_Template, 14, 3, "form", 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("formGroup", ctx_r1.loginForm);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.loginOTP ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loginOTP ? 6 : -1);
  }
}
function LoginComponent_Conditional_9_Conditional_6_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-icon", 41);
    \u0275\u0275listener("click", function LoginComponent_Conditional_9_Conditional_6_Conditional_8_Template_mat_icon_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.editMail());
    });
    \u0275\u0275text(1, "edit");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_6_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_6_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "Enter valid email");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_6_Conditional_11_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 15)(1, "input", 32, 0);
    \u0275\u0275listener("keydown", function LoginComponent_Conditional_9_Conditional_6_Conditional_11_For_6_Template_input_keydown_1_listener($event) {
      const \u0275$index_168_r11 = \u0275\u0275restoreView(_r10).$index;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onKeyDown($event, \u0275$index_168_r11));
    })("input", function LoginComponent_Conditional_9_Conditional_6_Conditional_11_For_6_Template_input_input_1_listener($event) {
      const \u0275$index_168_r11 = \u0275\u0275restoreView(_r10).$index;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onInput($event, \u0275$index_168_r11));
    })("paste", function LoginComponent_Conditional_9_Conditional_6_Conditional_11_For_6_Template_input_paste_1_listener($event) {
      const \u0275$index_168_r11 = \u0275\u0275restoreView(_r10).$index;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onPaste($event, \u0275$index_168_r11));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const \u0275$index_168_r11 = ctx.$index;
    \u0275\u0275advance();
    \u0275\u0275property("formControlName", "otp" + \u0275$index_168_r11);
  }
}
function LoginComponent_Conditional_9_Conditional_6_Conditional_11_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "OTP is required");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_6_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 10)(1, "div", 12)(2, "mat-label", 13);
    \u0275\u0275text(3, "Enter OTP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 27);
    \u0275\u0275repeaterCreate(5, LoginComponent_Conditional_9_Conditional_6_Conditional_11_For_6_Template, 3, 1, "mat-form-field", 15, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, LoginComponent_Conditional_9_Conditional_6_Conditional_11_Conditional_7_Template, 2, 0, "mat-error", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 42)(9, "span", 43);
    \u0275\u0275listener("click", function LoginComponent_Conditional_9_Conditional_6_Conditional_11_Template_span_click_9_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.resendOtp(ctx_r1.loginOTP));
    });
    \u0275\u0275text(10, "Resend OTP");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 29);
    \u0275\u0275listener("click", function LoginComponent_Conditional_9_Conditional_6_Conditional_11_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.validateforgOTP());
    });
    \u0275\u0275text(12, "Validate OTP");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("formGroup", ctx_r1.otpForm);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r1.otpControlArray);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.otpForm.invalid && ctx_r1.otpForm.touched ? 7 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.otpForm.invalid);
  }
}
function LoginComponent_Conditional_9_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "div", 38)(2, "mat-label", 13);
    \u0275\u0275text(3, "Email Address ");
    \u0275\u0275elementStart(4, "span", 14);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-form-field", 15);
    \u0275\u0275element(7, "input", 39);
    \u0275\u0275template(8, LoginComponent_Conditional_9_Conditional_6_Conditional_8_Template, 2, 0, "mat-icon", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, LoginComponent_Conditional_9_Conditional_6_Conditional_9_Template, 2, 0, "mat-error", 28)(10, LoginComponent_Conditional_9_Conditional_6_Conditional_10_Template, 2, 0, "mat-error", 28);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, LoginComponent_Conditional_9_Conditional_6_Conditional_11_Template, 13, 3, "form", 10);
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r1.validateForgPass ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_3_0 = ctx_r1.forgotPassForm.get("email")) == null ? null : tmp_3_0.hasError("required")) && ((tmp_3_0 = ctx_r1.forgotPassForm.get("email")) == null ? null : tmp_3_0.touched) ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.forgotPassForm.get("email")) == null ? null : tmp_4_0.hasError("email")) && ((tmp_4_0 = ctx_r1.forgotPassForm.get("email")) == null ? null : tmp_4_0.touched) ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.validateForgPass ? 11 : -1);
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "Password is required");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "Must contain at least one uppercase letter");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "Must contain at least one lowercase letter");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "Must contain at least one number");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "Must contain at least one special character");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "Password should be greater than 12 characters");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "Password can not exceed 20 characters");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "Space not allowed");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "Confirm new password is required");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "New password & Confirm new password must be same!");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 38)(2, "mat-label", 13);
    \u0275\u0275text(3, "New password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-form-field", 15);
    \u0275\u0275element(5, "input", 45);
    \u0275\u0275elementStart(6, "mat-icon", 19);
    \u0275\u0275listener("click", function LoginComponent_Conditional_9_Conditional_7_Template_mat_icon_click_6_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.isPasswordVisible = !ctx_r1.isPasswordVisible);
    });
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, LoginComponent_Conditional_9_Conditional_7_Conditional_8_Template, 2, 0, "mat-error", 28)(9, LoginComponent_Conditional_9_Conditional_7_Conditional_9_Template, 2, 0, "mat-error", 28)(10, LoginComponent_Conditional_9_Conditional_7_Conditional_10_Template, 2, 0, "mat-error", 28)(11, LoginComponent_Conditional_9_Conditional_7_Conditional_11_Template, 2, 0, "mat-error", 28)(12, LoginComponent_Conditional_9_Conditional_7_Conditional_12_Template, 2, 0, "mat-error", 28)(13, LoginComponent_Conditional_9_Conditional_7_Conditional_13_Template, 2, 0, "mat-error", 28)(14, LoginComponent_Conditional_9_Conditional_7_Conditional_14_Template, 2, 0, "mat-error", 28)(15, LoginComponent_Conditional_9_Conditional_7_Conditional_15_Template, 2, 0, "mat-error", 28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 44)(17, "div", 38)(18, "mat-label", 13);
    \u0275\u0275text(19, "Confirm new password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "mat-form-field", 15);
    \u0275\u0275element(21, "input", 46);
    \u0275\u0275elementStart(22, "mat-icon", 19);
    \u0275\u0275listener("click", function LoginComponent_Conditional_9_Conditional_7_Template_mat_icon_click_22_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.isConfirmPasswordVisible = !ctx_r1.isConfirmPasswordVisible);
    });
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(24, LoginComponent_Conditional_9_Conditional_7_Conditional_24_Template, 2, 0, "mat-error", 28)(25, LoginComponent_Conditional_9_Conditional_7_Conditional_25_Template, 2, 0, "mat-error", 28);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_7_0;
    let tmp_8_0;
    let tmp_9_0;
    let tmp_10_0;
    let tmp_11_0;
    let tmp_14_0;
    let tmp_15_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275property("type", !ctx_r1.isPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.isPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_4_0.hasError("required")) && ((tmp_4_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_4_0.touched) ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_5_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_5_0.hasError("upp")) && ((tmp_5_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_5_0.touched) ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_6_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_6_0.hasError("lowe")) && ((tmp_6_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_6_0.touched) ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_7_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_7_0.hasError("numb")) && ((tmp_7_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_7_0.touched) ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_8_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_8_0.hasError("speci")) && ((tmp_8_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_8_0.touched) ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_9_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_9_0.hasError("minlength")) ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_10_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_10_0.hasError("maxlength")) ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_11_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_11_0.hasError("space")) && ((tmp_11_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_11_0.touched) ? 15 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275property("type", !ctx_r1.isConfirmPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.isConfirmPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_14_0 = ctx_r1.forgotPassForm.get("c_new_assword")) == null ? null : tmp_14_0.hasError("required")) && ((tmp_14_0 = ctx_r1.forgotPassForm.get("c_new_assword")) == null ? null : tmp_14_0.touched) ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_15_0 = ctx_r1.forgotPassForm.get("c_new_assword")) == null ? null : tmp_15_0.hasError("mustMatch")) && ((tmp_15_0 = ctx_r1.forgotPassForm.get("c_new_assword")) == null ? null : tmp_15_0.touched) ? 25 : -1);
  }
}
function LoginComponent_Conditional_9_Conditional_8_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 47)(1, "a", 48);
    \u0275\u0275text(2, "Back to Login");
    \u0275\u0275elementEnd()();
  }
}
function LoginComponent_Conditional_9_Conditional_8_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 25);
    \u0275\u0275text(1, "Did not get OTP? ");
    \u0275\u0275elementStart(2, "span", 49);
    \u0275\u0275listener("click", function LoginComponent_Conditional_9_Conditional_8_Conditional_4_Template_span_click_2_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.resendOtp(ctx_r1.loginOTP));
    });
    \u0275\u0275text(3, "Resend it");
    \u0275\u0275elementEnd()();
  }
}
function LoginComponent_Conditional_9_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function LoginComponent_Conditional_9_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.sendOtptoForgotpass());
    });
    \u0275\u0275text(1, "Send OTP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 36);
    \u0275\u0275template(3, LoginComponent_Conditional_9_Conditional_8_Conditional_3_Template, 3, 0, "p", 47)(4, LoginComponent_Conditional_9_Conditional_8_Conditional_4_Template, 4, 0, "p", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.currentRoute === "forgot-password" ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loginOTP || ctx_r1.validateForgPass ? 4 : -1);
  }
}
function LoginComponent_Conditional_9_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 47)(1, "a", 48);
    \u0275\u0275text(2, "Back to Login");
    \u0275\u0275elementEnd()();
  }
}
function LoginComponent_Conditional_9_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275template(1, LoginComponent_Conditional_9_Conditional_9_Conditional_1_Template, 3, 0, "p", 47);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.currentRoute === "forgot-password" ? 1 : -1);
  }
}
function LoginComponent_Conditional_9_Conditional_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 47)(1, "a", 48);
    \u0275\u0275text(2, "Back to Login");
    \u0275\u0275elementEnd()();
  }
}
function LoginComponent_Conditional_9_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function LoginComponent_Conditional_9_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.resetPass());
    });
    \u0275\u0275text(1, "Reset");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 36);
    \u0275\u0275template(3, LoginComponent_Conditional_9_Conditional_10_Conditional_3_Template, 3, 0, "p", 47);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.currentRoute === "forgot-password" ? 3 : -1);
  }
}
function LoginComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33);
    \u0275\u0275text(1, "Sorry to hear that");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 34);
    \u0275\u0275text(3, "No worries! we\u2019ll help you out. Please enter your registered email to receive instructions on how to reset your password. We'll help you get back into your account quickly.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "form", 10)(5, "div", 35);
    \u0275\u0275template(6, LoginComponent_Conditional_9_Conditional_6_Template, 12, 4)(7, LoginComponent_Conditional_9_Conditional_7_Template, 26, 14);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, LoginComponent_Conditional_9_Conditional_8_Template, 5, 2)(9, LoginComponent_Conditional_9_Conditional_9_Template, 2, 1, "div", 36)(10, LoginComponent_Conditional_9_Conditional_10_Template, 4, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("formGroup", ctx_r1.forgotPassForm);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.sentOtp || ctx_r1.validateForgPass ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.ResetOTP ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.sentOtp ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.validateForgPass ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.ResetOTP ? 10 : -1);
  }
}
var _LoginComponent = class _LoginComponent {
  constructor(authService, toasterService, actRoute, routerService, encryptionService) {
    this.authService = authService;
    this.toasterService = toasterService;
    this.actRoute = actRoute;
    this.routerService = routerService;
    this.encryptionService = encryptionService;
    this.isPasswordVisible = false;
    this.isConfirmPasswordVisible = false;
    this.currentRoute = "";
    this.sentOtp = true;
    this.ResetOTP = false;
    this.otpBox = new Array(6).fill("");
    this.loginOTP = false;
    this.validateForgPass = false;
    this.remember_Me = false;
    this.otpControlArray = [];
    this.conversationService = inject(ConversationService);
    this.pendoService = inject(PendoService);
    this.commonService = inject(CommonService);
    this.captchaService = inject(ReCaptchaV3Service);
    this.currentRoute = this.actRoute?.snapshot?.routeConfig?.path;
  }
  ngOnInit() {
    if (this.authService.getAuthToken) {
      this.authService.logoutUser().subscribe({
        next: (response) => {
          this.authService.clearSessionData();
          this.authService.clearSessionData();
        }
      });
    }
    this.initForm();
  }
  initForm() {
    this.loginForm = new FormGroup({
      email: new FormControl("", [Validators.required, emailValidator, spaceNotAllowed]),
      password: new FormControl("", [Validators.required]),
      otp: new FormControl("", [Validators.required])
    });
    this.forgotPassForm = new FormGroup({
      email: new FormControl("", [Validators.required, emailValidator]),
      new_password: new FormControl("", [Validators.required, passStrenValidator, Validators.minLength(12), Validators.maxLength(20), spaceNotAllowed]),
      c_new_assword: new FormControl("", [Validators.required])
    }, {
      validators: mustMatch("new_password", "c_new_assword")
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
  login() {
    if (this.loginForm.get("email")?.valid && this.loginForm.get("password")?.valid) {
      const payload = {
        email: this.loginForm.get("email")?.value,
        password: this.loginForm.get("password")?.value,
        remember: this.remember_Me
      };
      this.captchaService.execute("login").subscribe({
        next: (response) => {
          if (response) {
            this.loginUser(__spreadProps(__spreadValues({}, payload), { captcha_value: response }));
          }
        },
        error: (error) => {
          this.toasterService.showToaster({
            title: "Error",
            message: error?.error?.message || error?.error
          }, "error-light");
        }
      });
    } else {
      this.loginForm.markAllAsTouched();
      this.loginForm.markAsDirty();
    }
    this.loginForm.get("otp")?.clearValidators();
  }
  loginUser(payload) {
    this.authService.loginUser(payload).subscribe({
      next: (res) => {
        if (res.message === "Login successfully" && res.status === 200 && res) {
          if (res && res.status === 200) {
            localStorage.clear();
            this.toasterService.showToaster({
              title: "Success",
              message: res?.message
            }, "success-light");
            const encryptedToken = this.encryptionService.encrypt(res.data.token);
            localStorage.setItem("token", encryptedToken);
            localStorage.setItem("role", res.data.role);
            localStorage.setItem("roleId", res.data.role_id.toString());
            const encryptedData = this.encryptionService.encrypt(res.data);
            localStorage.setItem("userData", encryptedData);
            this.authService.userData$.update((prevValue) => prevValue = __spreadValues({}, res.data));
            if (res?.data?.role_id === RoleCode.ROLE_A) {
              this.routerService.navigateByUrl("/home/organisation/dashboard");
            } else if (res?.data?.role_id === RoleCode.ROLE_O) {
              this.routerService.navigateByUrl("/home/doctor/dashboard");
            } else if (res?.data?.role_id === RoleCode.ROLE_D) {
              localStorage.setItem("doctorId", res.data.id.toString());
              this.routerService.navigateByUrl("/doctor/home");
            } else if (res?.data?.role_id === RoleCode.ROLE_S) {
              this.routerService.navigateByUrl("/home/sales/user-list");
            }
          } else {
            this.toasterService.showToaster({
              title: "Error",
              message: res.message
            }, "error-light");
          }
        } else if (res && res?.status === 401 && !res?.verified) {
          this.loginOTP = true;
          this.toasterService.showToaster({
            title: "Error",
            message: res?.message
          }, "error-light");
        }
        this.pendoService.sendMetaData(res?.data);
      },
      error: (err) => {
        this.toasterService.showToaster({
          title: "Error",
          message: err?.error?.message
        }, "error-light");
      }
    });
  }
  loginValidateOTP() {
    if (this.otpForm.valid) {
      const payload = {
        email: this.loginForm.get("email").value,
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
            this.login();
            const encryptedToken = this.encryptionService.encrypt(res.data.token);
            localStorage.setItem("token", encryptedToken);
            localStorage.setItem("role", res.data.role);
            localStorage.setItem("roleId", res.data.role_id.toString());
            const encryptedData = this.encryptionService.encrypt(res.data);
            localStorage.setItem("userData", encryptedData);
            if (res?.data?.role_id === RoleCode.ROLE_A) {
              this.routerService.navigateByUrl("/home/organisation/dashboard");
            } else if (res?.data?.role_id === RoleCode.ROLE_O) {
              this.routerService.navigateByUrl("/home/doctor/dashboard");
            } else if (res?.data?.role_id === RoleCode.ROLE_D) {
              localStorage.setItem("doctorId", res.data.id.toString());
              this.routerService.navigateByUrl("/doctor/home");
            }
            this.toasterService.showToaster({
              title: "Success",
              message: "Logged in successfully"
            }, "success-light");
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
  sendOtptoForgotpass() {
    this.forgotPassForm.get("otp")?.clearValidators();
    if (this.forgotPassForm.get("email")?.invalid) {
      this.forgotPassForm.markAllAsTouched();
      this.forgotPassForm.markAsDirty();
      return;
    }
    if (this.forgotPassForm.get("email")?.valid) {
      const payload = {
        email: this.forgotPassForm.get("email")?.value
      };
      this.captchaService.execute("forgetPass").subscribe({
        next: (token) => {
          this.authService.forgotPass(__spreadProps(__spreadValues({}, payload), { captcha_value: token })).subscribe({
            next: (res) => {
              if (res && res.status === 200) {
                this.sentOtp = false;
                this.validateForgPass = true;
                this.ResetOTP = false;
                this.forgotPassForm.get("email")?.disable();
                this.toasterService.showToaster({
                  title: "Success",
                  message: res?.message
                }, "success-light");
              } else {
                this.toasterService.showToaster({
                  title: "Error",
                  message: res.message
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
      });
    }
  }
  editMail() {
    this.sentOtp = true;
    this.validateForgPass = false;
    this.ResetOTP = false;
    this.forgotPassForm.get("email")?.enable();
    this.loginForm.get("otp")?.reset();
    this.forgotPassForm.get("otp")?.reset();
  }
  validateforgOTP() {
    this.forgotPassForm.get("otp")?.addValidators([Validators.required]);
    if (this.otpForm.invalid) {
      this.forgotPassForm.markAllAsTouched();
      this.forgotPassForm.markAsDirty();
      return;
    }
    const otp = this.otpBox.join("");
    if (this.otpForm.valid) {
      const payload = {
        email: this.forgotPassForm.get("email")?.value,
        email_otp: this.otpControlArray.map((control) => control.value).join("")
      };
      this.authService.validateOtp(payload).subscribe({
        next: (res) => {
          if (res && res.status === 200) {
            this.sentOtp = false;
            this.validateForgPass = false;
            this.ResetOTP = true;
            this.toasterService.showToaster({
              title: "Success",
              message: res?.message
            }, "success-light");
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
  }
  resetPass() {
    if (this.forgotPassForm.invalid) {
      this.forgotPassForm.markAllAsTouched();
      this.forgotPassForm.markAsDirty();
      return;
    } else {
      const payload = {
        email: this.forgotPassForm.get("email")?.value,
        password: this.forgotPassForm.get("new_password")?.value,
        password_confirmation: this.forgotPassForm.get("c_new_assword")?.value
      };
      this.authService.resetPass(payload).subscribe({
        next: (res) => {
          if (res && res.status === 200) {
            this.routerService.navigate(["/login"]);
            this.toasterService.showToaster({
              title: "Success",
              message: res?.message
            }, "success-light");
          }
        },
        error: (err) => {
          this.toasterService.showToaster({
            title: "Error",
            message: err?.error?.error
          }, "error-light");
        }
      });
    }
  }
  resendOtp(loginOTP) {
    this.loginForm.get("otp")?.reset();
    this.forgotPassForm.get("otp")?.reset();
    const email = loginOTP ? this.loginForm.get("email").value : this.forgotPassForm.get("email").value;
    const payload = {
      email
    };
    if (email) {
      this.captchaService.execute("forgetPassword").subscribe({
        next: (token) => {
          if (token) {
            this.authService.resendOtp(__spreadProps(__spreadValues({}, payload), { captcha_value: token })).subscribe({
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
  ngAfterViewChecked() {
  }
  rememberMe(event) {
    this.remember_Me = event.checked;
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
  navigateToLogin() {
    this.routerService.navigate(["/login"]);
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
};
_LoginComponent.\u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LoginComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(ToasterService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(EncryptionService));
};
_LoginComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], viewQuery: function LoginComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.otpInputs = _t);
  }
}, decls: 10, vars: 3, consts: [["otpInput", ""], [1, "loginFormWrapper"], [1, "loginForm"], ["matTooltip", "Back to login", "matTooltipPosition", "above", 1, "goBack"], ["routerLink", "/login", 1, "title"], ["src", "../../../assets/icons/logo.svg", 1, "formLogo"], [1, "formWrapper"], ["matTooltip", "Back to login", "matTooltipPosition", "above", 1, "goBack", 3, "click"], [1, "font42-500", "m-0"], [1, "body"], [3, "formGroup"], [1, "formWrapper", 3, "formGroup"], [1, "form-group", "my-3"], [1, "control-label1"], [1, "text-danger"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "Enter your email", "formControlName", "email", 1, "input-control"], [1, "error-msg", "mt-2"], ["matInput", "", "placeholder", "Enter password", "formControlName", "password", 1, "input-control", 3, "type"], ["matSuffix", "", 3, "click"], [1, "mt-3", "remember-me"], ["mat-flat-button", "", "color", "primary", "type", "submit", 1, "loginBtn", "my-2", 3, "click"], [1, "mb-0", "do-not-have", "body-medium", "mt-4"], ["routerLink", "/register", 1, "body-medium"], ["color", "primary", 1, "mb-0", 3, "change"], [1, "mb-0"], ["routerLink", "/forgot-password"], [1, "otp-container"], [1, "error-msg"], ["type", "submit", 1, "submit-button", "my-2", 3, "click", "disabled"], [1, "mb-0", "mt-3", "subtitle-medium", "text-center"], [1, "resend_it", 3, "click"], ["matInput", "", "type", "text", "maxlength", "1", 1, "otp_input_fields", 3, "keydown", "input", "paste", "formControlName"], [1, "subText1"], [1, "subText2"], [1, "form-group", "row"], [1, "mt-3", "dont-have-an-account"], [1, "col-12", "col-sm-12", "col-md-12", "col-lg-12"], [1, "form-group"], ["matInput", "", "type", "email", "placeholder", "Enter your registered email", "formControlName", "email", "autocomplete", "off"], ["matSuffix", "", 2, "cursor", "pointer"], ["matSuffix", "", 2, "cursor", "pointer", 3, "click"], [1, "mb-0", "dont-have-an-account", "body", "text-center"], [1, "body", "back-to-login", 3, "click"], [1, "col-12", "col-sm-12", "col-md-12", "col-lg-12", "my-2"], ["matInput", "", "type", "password", "placeholder", "Enter new password", "formControlName", "new_password", "autocomplete", "off", 3, "type"], ["matInput", "", "type", "password", "placeholder", "Re-enter new password", "formControlName", "c_new_assword", "autocomplete", "off", 3, "type"], [1, "back-to-login"], ["routerLink", "/login"], [1, "Resend_it", 3, "click"]], template: function LoginComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div");
    \u0275\u0275template(3, LoginComponent_Conditional_3_Template, 2, 0, "mat-icon", 3);
    \u0275\u0275elementStart(4, "a", 4);
    \u0275\u0275element(5, "img", 5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 6)(7, "div");
    \u0275\u0275template(8, LoginComponent_Conditional_8_Template, 7, 3)(9, LoginComponent_Conditional_9_Template, 11, 6);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.loginOTP ? 3 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx.currentRoute === "login" ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.currentRoute === "forgot-password" ? 9 : -1);
  }
}, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatError, MatSuffix, MatButton, MatIcon, RouterLink, MatTooltip, MatCheckbox], styles: ['\n\n.loginFormWrapper[_ngcontent-%COMP%] {\n  height: 100%;\n  padding: 24px;\n  background: url("./media/loginBackground.png") no-repeat center center fixed;\n  background-size: cover;\n  display: flex;\n  align-items: center;\n}\n@media screen and (max-width: 768px) {\n  .loginFormWrapper[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .loginFormWrapper[_ngcontent-%COMP%] {\n  }\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.9);\n  width: 100%;\n  max-width: 500px;\n  border-radius: 12px;\n  padding: 24px;\n  display: flex;\n  margin: 0 auto;\n  flex-direction: column;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .formWrapper[_ngcontent-%COMP%] {\n  max-width: 430px;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-evenly;\n  height: 100%;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .formWrapper[_ngcontent-%COMP%]   .dont-have-an-account[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  text-align: left;\n  color: #592DE8;\n  text-decoration: none;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .formWrapper[_ngcontent-%COMP%]   .dont-have-an-account[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 400;\n  text-align: center;\n  color: #554864;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .formWrapper[_ngcontent-%COMP%]   .dont-have-an-account[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  text-align: left;\n  color: #592DE8 !important;\n  text-decoration: none;\n  cursor: pointer;\n}\n@media screen and (max-width: 768px) {\n  .loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%] {\n    margin-left: 0;\n    padding: 20px;\n    max-width: unset;\n    border-radius: 20px;\n  }\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 400;\n  display: flex;\n  align-items: center;\n  margin: 0;\n  margin-bottom: 12px;\n}\n@media screen and (max-width: 768px) {\n  .loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    flex-direction: column;\n    font-weight: 600;\n  }\n}\n@media screen and (max-width: 576px) {\n  .loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]   .formLogo[_ngcontent-%COMP%] {\n  margin-left: 4px;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .subText[_ngcontent-%COMP%] {\n  font-size: 55px;\n  font-weight: 500;\n  margin: 0;\n  margin-bottom: 12px;\n}\n@media screen and (max-width: 768px) {\n  .loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .subText[_ngcontent-%COMP%] {\n    font-size: 4rem;\n  }\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .control-label[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 500;\n  margin-bottom: 12px;\n  display: inline-block;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .form-field[_ngcontent-%COMP%]   .mdc-text-field[_ngcontent-%COMP%] {\n  border-radius: 10px !important;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .loginBtn[_ngcontent-%COMP%] {\n  width: 100%;\n  border-radius: 10px;\n  font-size: 1.6rem;\n  background: #442BC6;\n  padding: 24px;\n  box-shadow: 0px 4px 19px 0px #442BC6;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .error-msg[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .remember-me[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #554864;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .remember-me[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #592DE8;\n  text-decoration: none;\n}\nmat-form-field.form-field[_ngcontent-%COMP%] {\n  --mat-form-field-container-height: 40px;\n  --mat-form-field-container-vertical-padding: 8px;\n}\n.subText1[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 500;\n  margin: 0;\n  margin-bottom: 12px;\n}\n@media screen and (max-width: 768px) {\n  .subText1[_ngcontent-%COMP%] {\n    font-size: 2.8rem;\n  }\n}\n.subText2[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #554864;\n}\n.otp-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 10px;\n}\n.otp_input_fields[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 2.2rem;\n}\n.goBack[_ngcontent-%COMP%] {\n  top: 20px;\n  left: 20px;\n  border-radius: 4px;\n  cursor: pointer;\n  color: #673ab7;\n  transition: all ease 0.4s;\n}\n.goBack[_ngcontent-%COMP%]:hover {\n  color: #fff;\n  background: #673ab7;\n}\n.control-label1[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2B2532;\n}\n.do-not-have[_ngcontent-%COMP%] {\n  margin-top: auto;\n  text-align: center;\n}\n.do-not-have[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #4121B3;\n  text-decoration: none;\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .do-not-have[_ngcontent-%COMP%] {\n    bottom: unset;\n    margin-top: 10px;\n  }\n}\n.back-to-login[_ngcontent-%COMP%] {\n  text-align: center;\n  margin: 12px 0px;\n}\n.resend_it[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  text-align: left;\n  color: #592DE8 !important;\n  text-decoration: none;\n  cursor: pointer;\n}\n.formLogo[_ngcontent-%COMP%]:hover {\n  cursor: pointer;\n}'] });
var LoginComponent = _LoginComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", imports: [SharedModule], template: `<div class="loginFormWrapper">\r
    <div class="loginForm">\r
        <div>\r
            @if(loginOTP){\r
            <mat-icon class="goBack" matTooltip="Back to login" matTooltipPosition="above"\r
                (click)="loginOTP = !loginOTP; loginForm.get('otp')?.reset()">arrow_back</mat-icon>\r
            }\r
            <a routerLink="/login" class="title">\r
                <img src="../../../assets/icons/logo.svg" class="formLogo" />\r
            </a>\r
        </div>\r
        <div class="formWrapper">\r
            <div>\r
                @if(currentRoute==='login'){\r
                <p class="font42-500 m-0">Welcome</p>\r
                <p class="body">Streamline your consultations with HealthOrbit. Easily set up and manage patient\r
                    interactions. Log in to experience the future of healthcare.</p>\r
                <form [formGroup]="loginForm">\r
                    @if(!loginOTP){\r
                    <div class="form-group my-3">\r
                        <mat-label class="control-label1">Email Address <span class="text-danger">*</span> </mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <input matInput placeholder="Enter your email" class="input-control"\r
                                formControlName="email">\r
                        </mat-form-field>\r
                        @if(loginForm.get('email')?.hasError('required') && loginForm.get('email')?.touched){\r
                        <mat-error class="error-msg mt-2">Email is required</mat-error>\r
                        }\r
                        @if(loginForm.get('email')?.hasError('email') && loginForm.get('email')?.touched){\r
                        <mat-error class="error-msg mt-2">Enter valid email</mat-error>\r
                        }\r
                        @if(loginForm.get('email')?.hasError('space') && loginForm.get('email')?.touched){\r
                        <mat-error class="error-msg mt-2">Space not allowed</mat-error>\r
                        }\r
                    </div>\r
                    <div class="form-group my-3">\r
                        <mat-label class="control-label1">Password <span class="text-danger">*</span></mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <input matInput placeholder="Enter password"\r
                                [type]="!isPasswordVisible ? 'password' : 'text'" class="input-control"\r
                                formControlName="password">\r
                            <mat-icon matSuffix (click)="isPasswordVisible = !isPasswordVisible">{{isPasswordVisible?\r
                                'visibility':'visibility_off'}} </mat-icon>\r
                        </mat-form-field>\r
                        @if(loginForm.get('password')?.hasError('required') && loginForm.get('password')?.touched){\r
                        <mat-error class="error-msg mt-2">Password is required</mat-error>\r
                        }\r
                    </div>\r
                    <div class="mt-3 remember-me">\r
                        @if(currentRoute==='login' && !loginOTP && !validateForgPass){\r
                        <mat-checkbox class="mb-0" color="primary" (change)="rememberMe($event)">Remember\r
                            me</mat-checkbox>\r
                        <p class="mb-0"><a routerLink="/forgot-password">Forgot Password?</a></p>\r
                        }\r
                    </div>\r
                    <button mat-flat-button color="primary" type="submit" class="loginBtn my-2" (click)="login()">Sign\r
                        in</button>\r
                    <p class="mb-0 do-not-have body-medium mt-4">Don't have an account? <a routerLink="/register"\r
                            class="body-medium">Sign up</a></p>\r
\r
                    }\r
                    @if(loginOTP){\r
                    <form [formGroup]="otpForm" class="formWrapper">\r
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
                        <p class="mb-0 mt-3 subtitle-medium text-center">Did not get OTP? <span class="resend_it"\r
                                (click)="resendOtp(loginOTP)">Resend\r
                                it</span>\r
                        </p>\r
                    </form>\r
                    }\r
                </form>\r
                }\r
                @if(currentRoute==='forgot-password'){\r
                <p class="subText1">Sorry to hear that</p>\r
                <p class="subText2">No worries! we\u2019ll help you out. Please enter your registered email to receive\r
                    instructions on how to reset your password. We'll help you get back into your account quickly.</p>\r
                <form [formGroup]="forgotPassForm">\r
                    <div class="form-group row">\r
                        @if(sentOtp || validateForgPass){\r
                        <div class="col-12 col-sm-12 col-md-12 col-lg-12">\r
                            <div class="form-group">\r
                                <mat-label class="control-label1">Email Address <span\r
                                        class="text-danger">*</span></mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput type="email" placeholder="Enter your registered email"\r
                                        formControlName="email" autocomplete="off" />\r
                                    @if(validateForgPass){\r
                                    <mat-icon matSuffix (click)="editMail()" style="cursor: pointer;">edit</mat-icon>\r
                                    }\r
                                </mat-form-field>\r
                                @if(forgotPassForm.get('email')?.hasError('required') &&\r
                                forgotPassForm.get('email')?.touched){\r
                                <mat-error class="error-msg">Email is required</mat-error>\r
                                }\r
                                @if(forgotPassForm.get('email')?.hasError('email') &&\r
                                forgotPassForm.get('email')?.touched){\r
                                <mat-error class="error-msg">Enter valid email</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                        @if(validateForgPass){\r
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
                            <p class="mb-0  dont-have-an-account body text-center"><span class="body back-to-login"\r
                                    (click)="resendOtp(loginOTP)">Resend OTP</span></p>\r
                            <button type="submit" class="submit-button my-2" (click)="validateforgOTP()"\r
                                [disabled]="otpForm.invalid">Validate OTP</button>\r
                        </form>\r
                        }\r
                        }\r
                        @if(ResetOTP){\r
                        <div class="col-12 col-sm-12 col-md-12 col-lg-12 my-2">\r
                            <div class="form-group">\r
                                <mat-label class="control-label1">New password</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput type="password" placeholder="Enter new password"\r
                                        formControlName="new_password" autocomplete="off"\r
                                        [type]="!isPasswordVisible ? 'password' : 'text'" />\r
                                    <mat-icon matSuffix\r
                                        (click)="isPasswordVisible = !isPasswordVisible">{{isPasswordVisible?\r
                                        'visibility':'visibility_off'}} </mat-icon>\r
                                </mat-form-field>\r
                                    @if(forgotPassForm.get('new_password')?.hasError('required') &&\r
                                    forgotPassForm.get('new_password')?.touched){\r
                                    <mat-error class="error-msg">Password is required</mat-error>\r
                                    }\r
                                    @if(forgotPassForm.get('new_password')?.hasError('upp') &&\r
                                    forgotPassForm.get('new_password')?.touched){\r
                                    <mat-error class="error-msg">Must contain at least one uppercase letter</mat-error>\r
                                    }\r
                                    @if(forgotPassForm.get('new_password')?.hasError('lowe') &&\r
                                    forgotPassForm.get('new_password')?.touched){\r
                                    <mat-error class="error-msg">Must contain at least one lowercase letter</mat-error>\r
                                    }\r
                                    @if(forgotPassForm.get('new_password')?.hasError('numb') &&\r
                                    forgotPassForm.get('new_password')?.touched){\r
                                    <mat-error class="error-msg">Must contain at least one number</mat-error>\r
                                    }\r
                                    @if(forgotPassForm.get('new_password')?.hasError('speci') &&\r
                                    forgotPassForm.get('new_password')?.touched){\r
                                    <mat-error class="error-msg">Must contain at least one special character</mat-error>\r
                                    }\r
                                    @if(forgotPassForm.get('new_password')?.hasError('minlength')){\r
                                    <mat-error class="error-msg">Password should be greater than 12 characters</mat-error>\r
                                    }\r
                                    @if(forgotPassForm.get('new_password')?.hasError('maxlength')){\r
                                    <mat-error class="error-msg">Password can not exceed 20 characters</mat-error>\r
                                    }\r
                                    @if(forgotPassForm.get('new_password')?.hasError('space') &&\r
                                    forgotPassForm.get('new_password')?.touched){\r
                                    <mat-error class="error-msg">Space not allowed</mat-error>\r
                                    }\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-sm-12 col-md-12 col-lg-12 my-2">\r
                            <div class="form-group">\r
                                <mat-label class="control-label1">Confirm new password</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput type="password" placeholder="Re-enter new password"\r
                                        formControlName="c_new_assword" autocomplete="off"\r
                                        [type]="!isConfirmPasswordVisible ? 'password' : 'text'" />\r
                                    <mat-icon matSuffix\r
                                        (click)="isConfirmPasswordVisible = !isConfirmPasswordVisible">{{isConfirmPasswordVisible?\r
                                        'visibility':'visibility_off'}} </mat-icon>\r
                                </mat-form-field>\r
                                @if(forgotPassForm.get('c_new_assword')?.hasError('required') &&\r
                                forgotPassForm.get('c_new_assword')?.touched){\r
                                <mat-error class="error-msg">Confirm new password is required</mat-error>\r
                                }\r
                                @if(forgotPassForm.get('c_new_assword')?.hasError('mustMatch') &&\r
                                forgotPassForm.get('c_new_assword')?.touched){\r
                                <mat-error class="error-msg">New password & Confirm new password must be\r
                                    same!</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                        }\r
                    </div>\r
                    @if(sentOtp){\r
                    <button mat-flat-button color="primary" type="submit" class="loginBtn my-2"\r
                        (click)="sendOtptoForgotpass()">Send\r
                        OTP</button>\r
                    <div class="mt-3 dont-have-an-account">\r
                        @if(currentRoute==='forgot-password'){\r
                        <p class="back-to-login"><a routerLink="/login">Back to Login</a></p>\r
                        }\r
                        @if(loginOTP || validateForgPass){\r
                        <p class="mb-0">Did not get OTP? <span class="Resend_it" (click)="resendOtp(loginOTP)">Resend\r
                                it</span>\r
                        </p>\r
                        }\r
                    </div>\r
                    }\r
                    @if(validateForgPass){\r
                    <!-- <button mat-flat-button color="primary" type="submit" class="loginBtn my-2"\r
                        (click)="validateforgOTP()">Validate OTP</button> -->\r
                    <div class="mt-3 dont-have-an-account">\r
                        @if(currentRoute==='forgot-password'){\r
                        <p class="back-to-login"><a routerLink="/login">Back to Login</a></p>\r
                        }\r
                    </div>\r
                    }\r
                    @if(ResetOTP) {\r
                    <button mat-flat-button color="primary" type="submit" class="loginBtn my-2"\r
                        (click)="resetPass()">Reset</button>\r
                    <div class="mt-3 dont-have-an-account">\r
                        @if(currentRoute==='forgot-password'){\r
                        <p class="back-to-login"><a routerLink="/login">Back to Login</a></p>\r
                        }\r
                    </div>\r
                    }\r
                </form>\r
                }\r
            </div>\r
\r
        </div>\r
    </div>\r
    <!-- <video autoplay muted loop class="background">\r
        <source src="../../../assets/video/loginFormBackground.mp4">\r
    </video> -->\r
</div>`, styles: ['/* src/app/auth/login/login.component.scss */\n.loginFormWrapper {\n  height: 100%;\n  padding: 24px;\n  background: url("./media/loginBackground.png") no-repeat center center fixed;\n  background-size: cover;\n  display: flex;\n  align-items: center;\n}\n@media screen and (max-width: 768px) {\n  .loginFormWrapper {\n    padding: 20px;\n  }\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .loginFormWrapper {\n  }\n}\n.loginFormWrapper .loginForm {\n  background: rgba(255, 255, 255, 0.9);\n  width: 100%;\n  max-width: 500px;\n  border-radius: 12px;\n  padding: 24px;\n  display: flex;\n  margin: 0 auto;\n  flex-direction: column;\n}\n.loginFormWrapper .loginForm .formWrapper {\n  max-width: 430px;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-evenly;\n  height: 100%;\n}\n.loginFormWrapper .loginForm .formWrapper .dont-have-an-account a {\n  font-size: 1.4rem;\n  font-weight: 500;\n  text-align: left;\n  color: #592DE8;\n  text-decoration: none;\n}\n.loginFormWrapper .loginForm .formWrapper .dont-have-an-account p {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 400;\n  text-align: center;\n  color: #554864;\n}\n.loginFormWrapper .loginForm .formWrapper .dont-have-an-account span {\n  font-size: 1.4rem;\n  font-weight: 500;\n  text-align: left;\n  color: #592DE8 !important;\n  text-decoration: none;\n  cursor: pointer;\n}\n@media screen and (max-width: 768px) {\n  .loginFormWrapper .loginForm {\n    margin-left: 0;\n    padding: 20px;\n    max-width: unset;\n    border-radius: 20px;\n  }\n}\n.loginFormWrapper .loginForm .title {\n  font-size: 2rem;\n  font-weight: 400;\n  display: flex;\n  align-items: center;\n  margin: 0;\n  margin-bottom: 12px;\n}\n@media screen and (max-width: 768px) {\n  .loginFormWrapper .loginForm .title {\n    flex-direction: column;\n    font-weight: 600;\n  }\n}\n@media screen and (max-width: 576px) {\n  .loginFormWrapper .loginForm .title {\n    display: block;\n  }\n}\n.loginFormWrapper .loginForm .title .formLogo {\n  margin-left: 4px;\n}\n.loginFormWrapper .loginForm .form-group {\n  margin-bottom: 12px;\n}\n.loginFormWrapper .loginForm .subText {\n  font-size: 55px;\n  font-weight: 500;\n  margin: 0;\n  margin-bottom: 12px;\n}\n@media screen and (max-width: 768px) {\n  .loginFormWrapper .loginForm .subText {\n    font-size: 4rem;\n  }\n}\n.loginFormWrapper .loginForm .control-label {\n  font-size: 1.6rem;\n  font-weight: 500;\n  margin-bottom: 12px;\n  display: inline-block;\n}\n.loginFormWrapper .loginForm .form-field {\n  width: 100%;\n}\n.loginFormWrapper .loginForm .form-field .mdc-text-field {\n  border-radius: 10px !important;\n}\n.loginFormWrapper .loginForm .loginBtn {\n  width: 100%;\n  border-radius: 10px;\n  font-size: 1.6rem;\n  background: #442BC6;\n  padding: 24px;\n  box-shadow: 0px 4px 19px 0px #442BC6;\n}\n.loginFormWrapper .loginForm .error-msg {\n  font-size: 1.6rem;\n}\n.loginFormWrapper .loginForm .remember-me {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #554864;\n}\n.loginFormWrapper .loginForm .remember-me a {\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #592DE8;\n  text-decoration: none;\n}\nmat-form-field.form-field {\n  --mat-form-field-container-height: 40px;\n  --mat-form-field-container-vertical-padding: 8px;\n}\n.subText1 {\n  font-size: 3.5rem;\n  font-weight: 500;\n  margin: 0;\n  margin-bottom: 12px;\n}\n@media screen and (max-width: 768px) {\n  .subText1 {\n    font-size: 2.8rem;\n  }\n}\n.subText2 {\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #554864;\n}\n.otp-container {\n  display: flex;\n  justify-content: center;\n  gap: 10px;\n}\n.otp_input_fields {\n  text-align: center;\n  font-size: 2.2rem;\n}\n.goBack {\n  top: 20px;\n  left: 20px;\n  border-radius: 4px;\n  cursor: pointer;\n  color: #673ab7;\n  transition: all ease 0.4s;\n}\n.goBack:hover {\n  color: #fff;\n  background: #673ab7;\n}\n.control-label1 {\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2B2532;\n}\n.do-not-have {\n  margin-top: auto;\n  text-align: center;\n}\n.do-not-have a {\n  color: #4121B3;\n  text-decoration: none;\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .do-not-have {\n    bottom: unset;\n    margin-top: 10px;\n  }\n}\n.back-to-login {\n  text-align: center;\n  margin: 12px 0px;\n}\n.resend_it {\n  font-size: 1.4rem;\n  font-weight: 500;\n  text-align: left;\n  color: #592DE8 !important;\n  text-decoration: none;\n  cursor: pointer;\n}\n.formLogo:hover {\n  cursor: pointer;\n}\n'] }]
  }], () => [{ type: AuthService }, { type: ToasterService }, { type: ActivatedRoute }, { type: Router }, { type: EncryptionService }], { otpInputs: [{
    type: ViewChildren,
    args: ["otpInput"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/auth/login/login.component.ts", lineNumber: 26 });
})();
export {
  LoginComponent
};
