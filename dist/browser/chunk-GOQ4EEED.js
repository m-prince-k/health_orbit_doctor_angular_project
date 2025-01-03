import {
  PendoService
} from "./chunk-BDZT5QS7.js";
import {
  ConversationService
} from "./chunk-G3IF7JRF.js";
import {
  emailValidator,
  mustMatch,
  passStrenValidator,
  spaceNotAllowed
} from "./chunk-GJ2CK5PD.js";
import {
  RoleCode
} from "./chunk-HHEVPOTA.js";
import {
  CommonService
} from "./chunk-DI32CTKY.js";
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
  NumberValueAccessor,
  SharedModule,
  ToasterService,
  Validators,
  ɵNgNoValidate
} from "./chunk-B2CTN77N.js";
import "./chunk-U2OHEHOU.js";
import {
  AuthService,
  EncryptionService
} from "./chunk-FIL5LHZH.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-RGVM6YLI.js";
import "./chunk-IM4TJEU5.js";
import {
  ChangeDetectorRef,
  inject,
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
} from "./chunk-5IRMTUZH.js";
import {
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
    \u0275\u0275text(1, "Invalid Email");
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
    \u0275\u0275text(1, "Invalid Email");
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
    \u0275\u0275text(10, "Resend otp");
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
    \u0275\u0275text(1, "New password is required");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "Your new password is weak");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "New password should be greater than 12 characters!");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "New password can not exceed 20 characters");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "Space not allowed");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error", 28);
    \u0275\u0275text(1, "Confirm new password is required");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_7_Conditional_22_Template(rf, ctx) {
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
    \u0275\u0275template(8, LoginComponent_Conditional_9_Conditional_7_Conditional_8_Template, 2, 0, "mat-error", 28)(9, LoginComponent_Conditional_9_Conditional_7_Conditional_9_Template, 2, 0, "mat-error", 28)(10, LoginComponent_Conditional_9_Conditional_7_Conditional_10_Template, 2, 0, "mat-error", 28)(11, LoginComponent_Conditional_9_Conditional_7_Conditional_11_Template, 2, 0, "mat-error", 28)(12, LoginComponent_Conditional_9_Conditional_7_Conditional_12_Template, 2, 0, "mat-error", 28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 44)(14, "div", 38)(15, "mat-label", 13);
    \u0275\u0275text(16, "Confirm new password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-form-field", 15);
    \u0275\u0275element(18, "input", 46);
    \u0275\u0275elementStart(19, "mat-icon", 19);
    \u0275\u0275listener("click", function LoginComponent_Conditional_9_Conditional_7_Template_mat_icon_click_19_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.isConfirmPasswordVisible = !ctx_r1.isConfirmPasswordVisible);
    });
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(21, LoginComponent_Conditional_9_Conditional_7_Conditional_21_Template, 2, 0, "mat-error", 28)(22, LoginComponent_Conditional_9_Conditional_7_Conditional_22_Template, 2, 0, "mat-error", 28);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_7_0;
    let tmp_8_0;
    let tmp_11_0;
    let tmp_12_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275property("type", !ctx_r1.isPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.isPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_4_0.hasError("required")) && ((tmp_4_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_4_0.touched) ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_5_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_5_0.hasError("upp")) || ((tmp_5_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_5_0.hasError("lowe")) || ((tmp_5_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_5_0.hasError("numb")) || ((tmp_5_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_5_0.hasError("speci")) && ((tmp_5_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_5_0.touched) ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_6_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_6_0.hasError("minlength")) ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_7_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_7_0.hasError("maxlength")) ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_8_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_8_0.hasError("space")) && ((tmp_8_0 = ctx_r1.forgotPassForm.get("new_password")) == null ? null : tmp_8_0.touched) ? 12 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275property("type", !ctx_r1.isConfirmPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.isConfirmPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_11_0 = ctx_r1.forgotPassForm.get("c_new_assword")) == null ? null : tmp_11_0.hasError("required")) && ((tmp_11_0 = ctx_r1.forgotPassForm.get("c_new_assword")) == null ? null : tmp_11_0.touched) ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_12_0 = ctx_r1.forgotPassForm.get("c_new_assword")) == null ? null : tmp_12_0.hasError("mustMatch")) && ((tmp_12_0 = ctx_r1.forgotPassForm.get("c_new_assword")) == null ? null : tmp_12_0.touched) ? 22 : -1);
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
    \u0275\u0275template(6, LoginComponent_Conditional_9_Conditional_6_Template, 12, 4)(7, LoginComponent_Conditional_9_Conditional_7_Template, 23, 11);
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
  constructor(authService, toasterService, actRoute, routerService, cdr, encryptionService) {
    this.authService = authService;
    this.toasterService = toasterService;
    this.actRoute = actRoute;
    this.routerService = routerService;
    this.cdr = cdr;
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
    this.currentRoute = this.actRoute?.snapshot?.routeConfig?.path;
  }
  ngOnInit() {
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
      otp: new FormControl("", [Validators.required]),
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
    } else {
      this.loginForm.markAllAsTouched();
      this.loginForm.markAsDirty();
    }
    this.loginForm.get("otp")?.clearValidators();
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
      this.authService.forgotPass(payload).subscribe({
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
    if (this.forgotPassForm.get("new_password")?.invalid && this.forgotPassForm.get("c_new_assword")?.invalid) {
      this.forgotPassForm.markAllAsTouched();
      this.forgotPassForm.markAsDirty();
      return;
    }
    if (this.forgotPassForm.get("new_password")?.valid) {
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
  // onKeyDown(event: KeyboardEvent, index: number) {
  //   if (event.ctrlKey && event.key === 'v') {
  //     return;
  //   }
  //   if (!((event.key >= '0' && event.key <= '9') || event.key === 'Backspace' || event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
  //     event.preventDefault();
  //   }
  //   if (event.key === 'Backspace' && this.otpBox[index] === '') {
  //     if (index > 0) {
  //       const prevInput = document.querySelectorAll('.otp_input_fields')[index - 1] as HTMLInputElement;
  //       if (prevInput) {
  //         prevInput.focus();
  //       }
  //     }
  //   }
  // }
  // onInput(event: Event, index: number) {
  //   const input = event.target as HTMLInputElement;
  //   const value = input.value.replace(/[^0-9]/g, '');
  //   if (value.length > 1) {
  //     input.value = value.charAt(0);
  //   } else {
  //     input.value = value;
  //   }
  //   this.otpBox[index] = input.value;
  //   if (input.value.length === 1 && index < this.otpBox.length - 1) {
  //     const nextInput = document.querySelectorAll('.otp_input_fields')[index + 1] as HTMLInputElement;
  //     if (nextInput) {
  //       nextInput.focus();
  //     }
  //   }
  // }
  ngAfterViewChecked() {
    this.cdr.detectChanges();
  }
  // onPaste(event: ClipboardEvent, index: number) {
  //   event.preventDefault();
  //   const pasteData = event.clipboardData?.getData('text') || '';
  //   const numericData = pasteData.replace(/[^0-9]/g, '');
  //   const otpInputs = document.querySelectorAll('.otp_input_fields') as NodeListOf<HTMLInputElement>;
  //   let pasteIndex = index;
  //   for (let i = 0; i < numericData.length && pasteIndex < otpInputs.length; i++, pasteIndex++) {
  //     const input = otpInputs[pasteIndex];
  //     input.value = numericData[i];
  //     this.otpBox[pasteIndex] = numericData[i];
  //   }
  //   const nextInputIndex = Math.min(index + numericData.length, otpInputs.length - 1);
  //   otpInputs[nextInputIndex].focus();
  // }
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
    const nextInput = this.otpInputs.toArray()[index + 1];
    if (nextInput) {
      nextInput.nativeElement.focus();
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
  return new (__ngFactoryType__ || _LoginComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(ToasterService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(EncryptionService));
};
_LoginComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], viewQuery: function LoginComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.otpInputs = _t);
  }
}, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 10, vars: 3, consts: [["otpInput", ""], [1, "loginFormWrapper"], [1, "loginForm"], ["matTooltip", "Back to login", "matTooltipPosition", "above", 1, "goBack"], ["routerLink", "/login", 1, "title"], ["src", "../../../assets/icons/logo.svg", 1, "formLogo"], [1, "formWrapper"], ["matTooltip", "Back to login", "matTooltipPosition", "above", 1, "goBack", 3, "click"], [1, "font42-500", "m-0"], [1, "body"], [3, "formGroup"], [1, "formWrapper", 3, "formGroup"], [1, "form-group", "my-3"], [1, "control-label1"], [1, "text-danger"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "Enter your registered email", "formControlName", "email", 1, "input-control"], [1, "error-msg", "mt-2"], ["matInput", "", "placeholder", "Enter password", "formControlName", "password", 1, "input-control", 3, "type"], ["matSuffix", "", 3, "click"], [1, "mt-3", "remember-me"], ["mat-flat-button", "", "color", "primary", "type", "submit", 1, "loginBtn", "my-2", 3, "click"], [1, "mb-0", "do-not-have", "body-medium", "mt-4"], ["routerLink", "/register", 1, "body-medium"], ["color", "primary", 1, "mb-0", 3, "change"], [1, "mb-0"], ["routerLink", "/forgot-password"], [1, "otp-container"], [1, "error-msg"], ["type", "submit", 1, "submit-button", "my-2", 3, "click", "disabled"], [1, "mb-0", "mt-3", "subtitle-medium", "text-center"], [1, "resend_it", 3, "click"], ["matInput", "", "type", "number", "maxlength", "1", 1, "otp_input_fields", 3, "keydown", "input", "paste", "formControlName"], [1, "subText1"], [1, "subText2"], [1, "form-group", "row"], [1, "mt-3", "dont-have-an-account"], [1, "col-12", "col-sm-12", "col-md-12", "col-lg-12"], [1, "form-group"], ["matInput", "", "type", "email", "placeholder", "Enter your registered email", "formControlName", "email", "autocomplete", "off"], ["matSuffix", "", 2, "cursor", "pointer"], ["matSuffix", "", 2, "cursor", "pointer", 3, "click"], [1, "mb-0", "dont-have-an-account", "body", "text-center"], [1, "body", "back-to-login", 3, "click"], [1, "col-12", "col-sm-12", "col-md-12", "col-lg-12", "my-2"], ["matInput", "", "type", "password", "placeholder", "Enter new password", "formControlName", "new_password", "autocomplete", "off", 3, "type"], ["matInput", "", "type", "password", "placeholder", "Re-Enter new password", "formControlName", "c_new_assword", "autocomplete", "off", 3, "type"], [1, "back-to-login"], ["routerLink", "/login"], [1, "Resend_it", 3, "click"]], template: function LoginComponent_Template(rf, ctx) {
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
}, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatError, MatSuffix, MatButton, MatIcon, RouterLink, MatTooltip, MatCheckbox], styles: ['\n\n.loginFormWrapper[_ngcontent-%COMP%] {\n  height: 100%;\n  padding: 24px;\n  background: url("./media/background.gif") no-repeat center center fixed;\n  background-size: cover;\n}\n@media screen and (max-width: 768px) {\n  .loginFormWrapper[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .loginFormWrapper[_ngcontent-%COMP%] {\n  }\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.9);\n  width: 100%;\n  max-width: 500px;\n  height: 100%;\n  border-radius: 12px;\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .formWrapper[_ngcontent-%COMP%] {\n  max-width: 430px;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-evenly;\n  height: 100%;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .formWrapper[_ngcontent-%COMP%]   .dont-have-an-account[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  text-align: left;\n  color: #592DE8;\n  text-decoration: none;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .formWrapper[_ngcontent-%COMP%]   .dont-have-an-account[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 400;\n  text-align: center;\n  color: #554864;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .formWrapper[_ngcontent-%COMP%]   .dont-have-an-account[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  text-align: left;\n  color: #592DE8 !important;\n  text-decoration: none;\n  cursor: pointer;\n}\n@media screen and (max-width: 768px) {\n  .loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%] {\n    margin-left: 0;\n    padding: 20px;\n    max-width: unset;\n    border-radius: 20px;\n  }\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 400;\n  display: flex;\n  align-items: center;\n  margin: 0;\n  margin-bottom: 12px;\n}\n@media screen and (max-width: 768px) {\n  .loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    flex-direction: column;\n    font-weight: 600;\n  }\n}\n@media screen and (max-width: 576px) {\n  .loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]   .formLogo[_ngcontent-%COMP%] {\n  margin-left: 4px;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .subText[_ngcontent-%COMP%] {\n  font-size: 55px;\n  font-weight: 500;\n  margin: 0;\n  margin-bottom: 12px;\n}\n@media screen and (max-width: 768px) {\n  .loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .subText[_ngcontent-%COMP%] {\n    font-size: 4rem;\n  }\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .control-label[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 500;\n  margin-bottom: 12px;\n  display: inline-block;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .form-field[_ngcontent-%COMP%]   .mdc-text-field[_ngcontent-%COMP%] {\n  border-radius: 10px !important;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .loginBtn[_ngcontent-%COMP%] {\n  width: 100%;\n  border-radius: 10px;\n  font-size: 1.6rem;\n  background: #442BC6;\n  padding: 24px;\n  box-shadow: 0px 4px 19px 0px #442BC6;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .error-msg[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .remember-me[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #554864;\n}\n.loginFormWrapper[_ngcontent-%COMP%]   .loginForm[_ngcontent-%COMP%]   .remember-me[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #592DE8;\n  text-decoration: none;\n}\nmat-form-field.form-field[_ngcontent-%COMP%] {\n  --mat-form-field-container-height: 40px;\n  --mat-form-field-container-vertical-padding: 8px;\n}\n.subText1[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 500;\n  margin: 0;\n  margin-bottom: 12px;\n}\n@media screen and (max-width: 768px) {\n  .subText1[_ngcontent-%COMP%] {\n    font-size: 2.8rem;\n  }\n}\n.subText2[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #554864;\n}\n.otp-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 10px;\n}\n.otp_input_fields[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 2.2rem;\n}\n.goBack[_ngcontent-%COMP%] {\n  top: 20px;\n  left: 20px;\n  border-radius: 4px;\n  cursor: pointer;\n  color: #673ab7;\n  transition: all ease 0.4s;\n}\n.goBack[_ngcontent-%COMP%]:hover {\n  color: #fff;\n  background: #673ab7;\n}\n.control-label1[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2B2532;\n}\n.do-not-have[_ngcontent-%COMP%] {\n  margin-top: auto;\n  text-align: center;\n}\n.do-not-have[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #4121B3;\n  text-decoration: none;\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .do-not-have[_ngcontent-%COMP%] {\n    bottom: unset;\n    margin-top: 10px;\n  }\n}\n.back-to-login[_ngcontent-%COMP%] {\n  text-align: center;\n  margin: 12px 0px;\n}\n.resend_it[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  text-align: left;\n  color: #592DE8 !important;\n  text-decoration: none;\n  cursor: pointer;\n}\n.formLogo[_ngcontent-%COMP%]:hover {\n  cursor: pointer;\n}'] });
var LoginComponent = _LoginComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src\\app\\auth\\login\\login.component.ts", lineNumber: 25 });
})();
export {
  LoginComponent
};
