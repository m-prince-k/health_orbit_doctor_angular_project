import {
  AuthService
} from "./chunk-GAUSGWVC.js";
import {
  DoctorService
} from "./chunk-JO6DYWRP.js";
import {
  ToastrService
} from "./chunk-UA3TCM6P.js";
import {
  ConversationService,
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  InitialsPipe,
  MatDialog,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
  MatFormField,
  MatIcon,
  MatInput,
  MatLabel,
  MatOption,
  MatSelect,
  MatSuffix,
  MatTooltip,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  SharedModule,
  TranslationService,
  Validators,
  mustMatch,
  ɵNgNoValidate
} from "./chunk-QXCWWFIZ.js";
import "./chunk-J2BVG4PY.js";
import {
  EncryptionService
} from "./chunk-XR75TZKI.js";
import {
  NgClass
} from "./chunk-QGOMQCPU.js";
import {
  firstValueFrom,
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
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
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-IAZ5COUM.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-KBUIKKCC.js";

// src/app/doctor-conversation/dr-settings/dr.settings.component.ts
var _c0 = ["changeConfirmationModal"];
var _c1 = ["confirmationPassword"];
function DrSettingsComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function DrSettingsComponent_For_8_Template_button_click_0_listener() {
      const $index_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.enableActive($index_r2));
    });
    \u0275\u0275elementStart(1, "div", 12)(2, "p", 13);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 14);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "img", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const $index_r2 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.activeIndex === $index_r2 ? "active" : "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r4.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r4.description);
  }
}
function DrSettingsComponent_Conditional_11_Conditional_7_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 54);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    const \u0275$index_65_r7 = ctx.$index;
    const \u0275$count_65_r8 = ctx.$count;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", item_r6, "", \u0275$index_65_r7 === \u0275$count_65_r8 - 1 ? "" : ",", " ");
  }
}
function DrSettingsComponent_Conditional_11_Conditional_7_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53);
    \u0275\u0275repeaterCreate(1, DrSettingsComponent_Conditional_11_Conditional_7_Conditional_10_For_2_Template, 2, 2, "span", 54, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("matTooltip", ctx_r2.settingDetails.userDetails.profileSpecialization.join(","));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.settingDetails.userDetails.profileSpecialization);
  }
}
function DrSettingsComponent_Conditional_11_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 49)(2, "p", 50);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 51)(6, "p", 52);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 42);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, DrSettingsComponent_Conditional_11_Conditional_7_Conditional_10_Template, 3, 1, "p", 53);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 4, ctx_r2.settingDetails.userDetails.name));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.settingDetails.userDetails.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.settingDetails.userDetails.role, ",HealthOrbit");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.settingDetails.userDetails.profileSpecialization ? 10 : -1);
  }
}
function DrSettingsComponent_Conditional_11_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    \u0275\u0275property("value", item_r9 == null ? null : item_r9.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r9 == null ? null : item_r9.name);
  }
}
function DrSettingsComponent_Conditional_11_For_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 39);
    \u0275\u0275element(1, "img", 41);
    \u0275\u0275elementStart(2, "p", 42);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const validation_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", validation_r10.isValid ? "../../../assets/icons/tick-circle.svg" : "../../../assets/icons/validation.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(validation_r10.rule);
  }
}
function DrSettingsComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 16)(2, "mat-expansion-panel", 17)(3, "mat-expansion-panel-header")(4, "mat-panel-title");
    \u0275\u0275text(5, "Profile Info");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 18);
    \u0275\u0275template(7, DrSettingsComponent_Conditional_11_Conditional_7_Template, 11, 6, "div", 19);
    \u0275\u0275elementStart(8, "form", 20)(9, "div", 21)(10, "mat-label", 22);
    \u0275\u0275text(11, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-form-field", 23);
    \u0275\u0275element(13, "input", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 21)(15, "mat-label", 22);
    \u0275\u0275text(16, "Role");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-form-field", 23)(18, "mat-select", 25)(19, "mat-option", 26);
    \u0275\u0275text(20, "Doctor");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(21, "div", 21)(22, "mat-label", 22);
    \u0275\u0275text(23, "Specialization");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "mat-form-field", 23)(25, "mat-select", 27);
    \u0275\u0275repeaterCreate(26, DrSettingsComponent_Conditional_11_For_27_Template, 2, 2, "mat-option", 28, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "div", 21)(29, "mat-label", 22);
    \u0275\u0275text(30, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "mat-form-field", 23);
    \u0275\u0275element(32, "input", 29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "button", 30);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_11_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openConfrmationDialog());
    });
    \u0275\u0275elementStart(34, "p", 31);
    \u0275\u0275text(35, "Update");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(36, "mat-expansion-panel", 17)(37, "mat-expansion-panel-header")(38, "mat-panel-title");
    \u0275\u0275text(39, "Change Password");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 18)(41, "form", 32)(42, "div", 21)(43, "mat-label", 22);
    \u0275\u0275text(44, "Current Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "mat-form-field", 33);
    \u0275\u0275element(46, "input", 34);
    \u0275\u0275elementStart(47, "mat-icon", 35);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_11_Template_mat_icon_click_47_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.isPasswordVisible = !ctx_r2.isPasswordVisible);
    });
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(49, "div", 21)(50, "mat-label", 22);
    \u0275\u0275text(51, "New Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "mat-form-field", 33)(53, "input", 36);
    \u0275\u0275listener("input", function DrSettingsComponent_Conditional_11_Template_input_input_53_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.checkPasswordValidation($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "mat-icon", 35);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_11_Template_mat_icon_click_54_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.isNPasswordVisible = !ctx_r2.isNPasswordVisible);
    });
    \u0275\u0275text(55);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(56, "div", 37)(57, "ul", 38);
    \u0275\u0275repeaterCreate(58, DrSettingsComponent_Conditional_11_For_59_Template, 4, 2, "li", 39, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "div", 21)(61, "mat-label", 22);
    \u0275\u0275text(62, "Confirm Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "mat-form-field", 33);
    \u0275\u0275element(64, "input", 40);
    \u0275\u0275elementStart(65, "mat-icon", 35);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_11_Template_mat_icon_click_65_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.isCPasswordVisible = !ctx_r2.isCPasswordVisible);
    });
    \u0275\u0275text(66);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(67, "div", 37)(68, "ul", 38)(69, "li", 39);
    \u0275\u0275element(70, "img", 41);
    \u0275\u0275text(71);
    \u0275\u0275elementStart(72, "p", 42);
    \u0275\u0275text(73, "Matches with confirm new password");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(74, "button", 30);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_11_Template_button_click_74_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updatePassword());
    });
    \u0275\u0275elementStart(75, "p", 31);
    \u0275\u0275text(76, "Update");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(77, "mat-expansion-panel", 17)(78, "mat-expansion-panel-header")(79, "mat-panel-title");
    \u0275\u0275text(80, "Active Plan");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(81, "div", 18)(82, "div", 43)(83, "div", 44)(84, "div", 45)(85, "p", 46);
    \u0275\u0275text(86, "Essentials");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "p", 47);
    \u0275\u0275text(88, "Your Al assistant that will give you valuable time to focus on patient hyper-care");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(89, "p", 48);
    \u0275\u0275text(90, "Free");
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_16_0;
    let tmp_17_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.settingDetails.userDetails.name ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.profileForm);
    \u0275\u0275advance(18);
    \u0275\u0275repeater(ctx_r2.specializations);
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", ctx_r2.profileForm.invalid);
    \u0275\u0275advance(3);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r2.changePasswordForm);
    \u0275\u0275advance(5);
    \u0275\u0275property("type", !ctx_r2.isPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.isPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("type", !ctx_r2.isNPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.isNPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.passwordValidationRule);
    \u0275\u0275advance(6);
    \u0275\u0275property("type", !ctx_r2.isCPasswordVisible ? "password" : "text");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.isCPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("src", ((tmp_16_0 = ctx_r2.changePasswordForm.get("confirm_password")) == null ? null : tmp_16_0.invalid) ? "../../../assets/icons/validation.svg" : "../../../assets/icons/tick-circle.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_17_0 = ctx_r2.changePasswordForm.get("confirm_password")) == null ? null : tmp_17_0.hasError("mustMatch")) ? "Passwords do not match" : "Passwords match", " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r2.changePasswordForm.invalid);
    \u0275\u0275advance(3);
    \u0275\u0275property("expanded", true);
  }
}
function DrSettingsComponent_Conditional_12_For_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const template_r12 = ctx.$implicit;
    \u0275\u0275property("value", template_r12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(template_r12);
  }
}
function DrSettingsComponent_Conditional_12_For_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const language_r13 = ctx.$implicit;
    \u0275\u0275property("value", language_r13 == null ? null : language_r13.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(language_r13 == null ? null : language_r13.name);
  }
}
function DrSettingsComponent_Conditional_12_For_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const language_r14 = ctx.$implicit;
    \u0275\u0275property("value", language_r14 == null ? null : language_r14.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(language_r14 == null ? null : language_r14.name);
  }
}
function DrSettingsComponent_Conditional_12_For_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const language_r15 = ctx.$implicit;
    \u0275\u0275property("value", language_r15 == null ? null : language_r15.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(language_r15 == null ? null : language_r15.name);
  }
}
function DrSettingsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 55)(2, "mat-expansion-panel", 17)(3, "mat-expansion-panel-header")(4, "mat-panel-title");
    \u0275\u0275text(5, "Clinical Note Preferences");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 18)(7, "div", 56)(8, "mat-label", 57);
    \u0275\u0275text(9, "Do you want to set a default template?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 58)(11, "input", 59);
    \u0275\u0275listener("change", function DrSettingsComponent_Conditional_12_Template_input_change_11_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setDefaultTemplate($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "div", 60)(13, "div", 61);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 62)(15, "div", 4)(16, "div", 9)(17, "mat-label")(18, "p", 31);
    \u0275\u0275text(19, "Select template ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 5)(21, "mat-select", 63);
    \u0275\u0275listener("selectionChange", function DrSettingsComponent_Conditional_12_Template_mat_select_selectionChange_21_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateSetting("default_template", $event));
    });
    \u0275\u0275repeaterCreate(22, DrSettingsComponent_Conditional_12_For_23_Template, 2, 2, "mat-option", 28, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(24, "mat-expansion-panel", 17)(25, "mat-expansion-panel-header")(26, "mat-panel-title")(27, "div", 64)(28, "p", 65);
    \u0275\u0275text(29, "Language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "img", 66);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_12_Template_img_click_30_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onUndoClick($event));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(31, "div", 18)(32, "div", 67)(33, "form")(34, "div", 68)(35, "p", 69);
    \u0275\u0275text(36, "Choose your preferred input language(s)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "p", 70);
    \u0275\u0275text(38, "HO.AI is capable of understanding multilingual conversations between doctors and patients, even when the discussion involves mixed languages or refers to someone else's medical condition.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 62)(40, "div", 71)(41, "div", 9)(42, "mat-label")(43, "p", 31);
    \u0275\u0275text(44, "Primary input language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "p", 72);
    \u0275\u0275text(46, "Select the langauage that you primarily use for conversing with patients");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(47, "div", 5)(48, "mat-select", 63);
    \u0275\u0275listener("selectionChange", function DrSettingsComponent_Conditional_12_Template_mat_select_selectionChange_48_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateSetting("primary_language", $event));
    });
    \u0275\u0275repeaterCreate(49, DrSettingsComponent_Conditional_12_For_50_Template, 2, 2, "mat-option", 28, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(51, "div", 62)(52, "div", 71)(53, "div", 9)(54, "mat-label")(55, "p", 31);
    \u0275\u0275text(56, "Secondary input language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "p", 72);
    \u0275\u0275text(58, "Select the language that you may converse in while interacting with patients");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(59, "div", 5)(60, "mat-select", 63);
    \u0275\u0275listener("selectionChange", function DrSettingsComponent_Conditional_12_Template_mat_select_selectionChange_60_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateSetting("secondary_language", $event));
    });
    \u0275\u0275repeaterCreate(61, DrSettingsComponent_Conditional_12_For_62_Template, 2, 2, "mat-option", 28, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(63, "div", 68)(64, "p", 69);
    \u0275\u0275text(65, "Choose your preferred output language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "p", 70);
    \u0275\u0275text(67, "Select the preferred language for the output generated by AI");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div", 62)(69, "div", 71)(70, "div", 9)(71, "mat-label")(72, "p", 31);
    \u0275\u0275text(73, "Output language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "p", 72);
    \u0275\u0275text(75, "Choose your preferred language for generating clinical notes");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(76, "div", 5)(77, "mat-select", 63);
    \u0275\u0275listener("selectionChange", function DrSettingsComponent_Conditional_12_Template_mat_select_selectionChange_77_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateSetting("output_language", $event));
    });
    \u0275\u0275repeaterCreate(78, DrSettingsComponent_Conditional_12_For_79_Template, 2, 2, "mat-option", 28, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()()()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(19);
    \u0275\u0275property("value", ctx_r2.settingDetails.languageDetails.default_template);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.templates);
    \u0275\u0275advance(2);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(24);
    \u0275\u0275property("value", ctx_r2.settingDetails.languageDetails.primary_language);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.languageList);
    \u0275\u0275advance(11);
    \u0275\u0275property("value", ctx_r2.settingDetails.languageDetails.secondary_language);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.languageList);
    \u0275\u0275advance(16);
    \u0275\u0275property("value", ctx_r2.settingDetails.languageDetails.output_language);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.languageList);
  }
}
function DrSettingsComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 73)(1, "div", 74)(2, "p", 75);
    \u0275\u0275text(3, "Confirmation ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 76);
    \u0275\u0275listener("click", function DrSettingsComponent_ng_template_13_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.modalRef.close());
    });
    \u0275\u0275element(5, "img", 77);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 78)(7, "div", 21)(8, "mat-label", 22);
    \u0275\u0275text(9, "Enter HO password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-form-field", 33);
    \u0275\u0275element(11, "input", 79, 1);
    \u0275\u0275elementStart(13, "mat-icon", 35);
    \u0275\u0275listener("click", function DrSettingsComponent_ng_template_13_Template_mat_icon_click_13_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.isCPasswordVisible = !ctx_r2.isCPasswordVisible);
    });
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "p", 80);
    \u0275\u0275text(16, "To change your email address, please confirm your HealthOrbit password.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 81)(18, "div", 82)(19, "button", 83);
    \u0275\u0275listener("click", function DrSettingsComponent_ng_template_13_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.modalRef.close());
    });
    \u0275\u0275elementStart(20, "p", 31);
    \u0275\u0275text(21, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "button", 84);
    \u0275\u0275listener("click", function DrSettingsComponent_ng_template_13_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateChanges());
    });
    \u0275\u0275elementStart(23, "p", 31);
    \u0275\u0275text(24, "Update");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275property("type", !ctx_r2.isCPasswordVisible ? "password" : "text");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r2.isCPasswordVisible ? "visibility" : "visibility_off", " ");
  }
}
var DrSettingsComponent = class _DrSettingsComponent {
  constructor() {
    this.isPasswordVisible = false;
    this.isNPasswordVisible = false;
    this.isCPasswordVisible = false;
    this.specializations = [];
    this.settingDetails = {
      userDetails: {
        name: null,
        email: null,
        role: null,
        specialization: [],
        profileSpecialization: []
      },
      languageDetails: {
        default_template: "SOAP",
        primary_language: "en",
        secondary_language: "en",
        output_language: "en"
      }
    };
    this.settingOptions = [
      {
        label: "Account Details",
        description: "Info about you and your preferences."
      },
      {
        label: "Clinical Notes",
        description: "Info about you and your preferences."
      },
      {
        label: "Pricing & Plans",
        description: "Upgrade to get more out of HO subscription "
      }
    ];
    this.passwordValidationRule = [
      {
        rule: "Must contain at least 8 characters",
        isValid: false
      },
      {
        rule: "Must contain at least 1 number",
        isValid: false
      },
      {
        rule: "Must contain at least 1 special character",
        isValid: false
      },
      {
        rule: "Must contain at least 1 uppercase alpha character (A-Z) and Must contain at least 1 lowercase alpha character (a-z)",
        isValid: false
      }
    ];
    this.templates = [
      "SOAP",
      "CHAP"
    ];
    this.selectedTemplate = "SOAP";
    this.selectedPrimaryLanguage = "en";
    this.selectedSecondaryLanguage = "en";
    this.selectedOutputLanguage = "en";
    this.selectedSpecialization = [];
    this.modalService = inject(MatDialog);
    this.authService = inject(AuthService);
    this.translationService = inject(TranslationService);
    this.encryptionService = inject(EncryptionService);
    this.conversationService = inject(ConversationService);
    this.toasterService = inject(ToastrService);
    this.doctorService = inject(DoctorService);
  }
  ngOnInit() {
    this.fetchSpecialization();
    this.fetchSettingDetails();
    this.activeIndex = 0;
    this.initForm();
    this.getSupportedLanguages();
  }
  onUndoClick(event) {
    event.stopPropagation();
    console.log("Undo clicked");
    const payload = {
      default_template: "SOAP",
      primary_language: "en",
      secondary_language: "en",
      output_language: "en"
    };
    try {
      firstValueFrom(this.conversationService.updateLanguageSetting(payload)).then((data) => {
        if (data && data?.status === 200) {
          console.log(data);
          this.toasterService.success(data?.message);
          this.modalRef.close();
        }
      }).catch((error) => {
        if (error) {
          throw error;
        }
      }).finally(() => this.fetchSettingDetails());
    } catch (error) {
      this.toasterService.error(error?.error?.message);
    }
  }
  fetchSettingDetails() {
    firstValueFrom(this.conversationService.fetchSettingDetails()).then((data) => {
      if (data && data?.data) {
        console.log(data);
        this.settingDetails.userDetails.name = data?.data?.full_name;
        this.settingDetails.userDetails.email = data?.data?.email;
        this.settingDetails.userDetails.role = data?.data?.role;
        this.settingDetails.userDetails.specialization = data?.data?.specialities.map((item) => item?.specialization_id);
        this.settingDetails.userDetails.profileSpecialization = data?.data?.specialities.map((item) => item?.name);
        const languagesetting = (data?.data?.settings).reduce((obj, item) => Object.assign(obj, { [item.name]: item.value }), {});
        console.log(languagesetting);
        this.settingDetails.languageDetails.default_template = languagesetting.default_template || "SOAP";
        this.settingDetails.languageDetails.primary_language = languagesetting.primary_language || "en";
        this.settingDetails.languageDetails.secondary_language = languagesetting.secondary_language || "en";
        this.settingDetails.languageDetails.output_language = languagesetting.output_language || "en";
        this.profileForm.patchValue(this.settingDetails.userDetails);
        console.log(this.settingDetails);
      }
    }).catch((error) => {
      console.log(error);
    });
  }
  enableActive(index) {
    this.activeIndex = index;
  }
  fetchSpecialization() {
    firstValueFrom(this.doctorService.retrieveSpecialization({ search_key: "", search_column: "", page: 1, per_page: 9999 })).then((data) => {
      if (data && data?.data) {
        this.specializations = data.data;
      }
    }).catch((error) => {
      console.log(error);
    });
  }
  getSupportedLanguages() {
    firstValueFrom(this.translationService.getSupportedLangugae()).then((data) => {
      if (data && data?.data) {
        this.languageList = data.data;
      }
    });
  }
  initForm() {
    this.profileForm = new FormGroup({
      name: new FormControl("", [Validators.required]),
      role: new FormControl("", [Validators.required]),
      specialization: new FormControl("", [Validators.required]),
      email: new FormControl("", [Validators.required])
    });
    this.changePasswordForm = new FormGroup({
      current_password: new FormControl("", [Validators.required]),
      new_password: new FormControl("", [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]),
      confirm_password: new FormControl("", [Validators.required])
    }, { validators: mustMatch("new_password", "confirm_password") });
  }
  checkPasswordValidation(event) {
    let value = event.target.value;
    if (value) {
      this.passwordValidationRule.forEach((item) => {
        switch (item.rule) {
          case "Must contain at least 8 characters":
            item.isValid = value.length >= 8;
            break;
          case "Must contain at least 1 number":
            item.isValid = value.match(/[0-9]/) !== null;
            break;
          case "Must contain at least 1 special character":
            item.isValid = value.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/) !== null;
            break;
          case "Must contain at least 1 uppercase alpha character (A-Z) and Must contain at least 1 lowercase alpha character (a-z)":
            item.isValid = value.match(/[a-z]/) !== null && value.match(/[A-Z]/) !== null;
            break;
          default:
            item.isValid = false;
            break;
        }
      });
    }
  }
  openConfrmationDialog() {
    this.modalRef = this.modalService.open(this.changeConfirmationModal);
  }
  setDefaultTemplate(event) {
    const isChecked = (event?.target).checked;
    if (isChecked) {
      this.updateSetting("default_template", { value: "SOAP" });
    }
  }
  updateChanges() {
    const confirmatonPassword = this.confirmationPassword.nativeElement.value;
    if (confirmatonPassword && this.profileForm.valid) {
      console.log(this.profileForm.value.specialization);
      const payload = __spreadProps(__spreadValues({}, this.profileForm.value), { current_password: confirmatonPassword, specialization: this.profileForm.value.specialization.join(",") });
      console.log(payload);
      firstValueFrom(this.conversationService.updateDetails(payload)).then((data) => {
        if (data && data?.status === 200) {
          console.log(data);
          this.fetchSettingDetails();
          this.toasterService.success(data?.message);
          this.modalRef.close();
        }
      }).catch((error) => {
        console.log(error);
        if (error) {
          this.modalRef.close();
          this.toasterService.error(error?.error?.message);
        }
      });
    }
  }
  updatePassword() {
    if (this.changePasswordForm.valid) {
      const payload = {
        current_password: this.changePasswordForm.value.current_password,
        password: this.changePasswordForm.value.new_password,
        password_confirmation: this.changePasswordForm.value.current_password
      };
      firstValueFrom(this.conversationService.updatePasswordDetails(payload)).then((data) => {
        if (data && data?.status === 200) {
          console.log(data);
          this.toasterService.success(data?.message);
          this.modalRef.close();
        }
      }).catch((error) => {
        if (error) {
          console.log(error);
          this.toasterService.error(error?.error?.message);
        }
      });
    }
  }
  updateSetting(payloadKey, event) {
    const value = event?.value;
    if (value) {
      const payload = {
        [payloadKey]: value
      };
      try {
        firstValueFrom(this.conversationService.updateLanguageSetting(payload)).then((data) => {
          if (data && data?.status === 200) {
            console.log(data);
            this.toasterService.success(data?.message);
            this.modalRef.close();
          }
        }).catch((error) => {
          if (error) {
            throw error;
          }
        }).finally(() => this.fetchSettingDetails());
      } catch (error) {
        this.toasterService.error(error?.error?.message);
      }
    }
  }
  static {
    this.\u0275fac = function DrSettingsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DrSettingsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrSettingsComponent, selectors: [["app-dr-settings"]], viewQuery: function DrSettingsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7);
        \u0275\u0275viewQuery(_c1, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.changeConfirmationModal = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.confirmationPassword = _t.first);
      }
    }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 15, vars: 1, consts: [["changeConfirmationModal", ""], ["confirmationPassword", ""], [1, "dr-settings", "wrapper"], [1, "container-fluid"], [1, "row"], [1, "col-3"], [1, "settingoptionsWrapper"], [1, "headline-bold", "title"], [1, "settingBtn", 3, "ngClass"], [1, "col-9"], [1, "settingPanelWrapper"], [1, "settingBtn", 3, "click", "ngClass"], [1, "btnText"], [1, "body-medium", "mb-0", "btn-text"], [1, "subtitle", "mb-0", "btn-description"], ["src", "../../../assets/icons/arrow-right.svg"], [1, "profileInfoWrapper"], [3, "expanded"], [1, "expension-panel-body"], [1, "profileInfo"], [1, "profileForm", 3, "formGroup"], [1, "form-group"], [1, "body-medium", "form-label"], ["appearance", "outline", 1, "w-100", "form-field"], ["type", "text", "matInput", "", "value", "Aman Roy", "formControlName", "name", 1, "w-100"], ["value", "Doctor", "formControlName", "role"], ["value", "Doctor"], ["value", "Physical Medicine, Rehabilitation", "formControlName", "specialization", "multiple", ""], [3, "value"], ["type", "email", "matInput", "", "value", "amanroy@gmail.com", "formControlName", "email", 1, "w-100"], ["type", "button", 1, "action-btn", 3, "click", "disabled"], [1, "body-medium", "mb-0"], [1, "changePasswordForm", 3, "formGroup"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "Enter password", "formControlName", "current_password", 1, "input-control", 3, "type"], ["matSuffix", "", 3, "click"], ["matInput", "", "placeholder", "Enter password", "formControlName", "new_password", 1, "input-control", 3, "input", "type"], [1, "passwordValidationWrapper"], [1, "passwordValidationList"], [1, "passwordValidationListItem"], ["matInput", "", "placeholder", "Enter password", "formControlName", "confirm_password", 1, "input-control", 3, "type"], ["alt", "password validation", 3, "src"], [1, "subtitle", "mb-0"], [1, "activPlanWrapper"], [1, "planCard"], [1, "planInfo"], [1, "planTitle", "headline-medium", "mb-0"], [1, "plandescription", "subtitle", "mb-0"], [1, "planType", "headline-bold", "mb-0"], [1, "profileImage"], [1, "heading-medium", "mb-0"], [1, "profileDetails"], [1, "headline-bold", "mb-0"], [1, "patientSymptoms", "m-0", 3, "matTooltip"], [1, "subtitle", "m-0"], [1, "clinicalNotesWrapper"], [1, "d-flex", "gap-4", "mb-3", "justify-content-between", "align-items-center"], [1, "body-medium"], ["id", "button-1", 1, "button", "r", "m-0"], ["type", "checkbox", "checked", "", 1, "checkbox", 3, "change"], [1, "knobs"], [1, "layer"], [1, "select-group"], [3, "selectionChange", "value"], [1, "d-flex", "justify-content-between", "align-items-center"], [1, "headline-medium", "mb-0"], ["src", "../../../assets/icons/undo.svg", 3, "click"], [1, "languageWrapper"], [1, "instructionWrapper"], [1, "instructionTitle", "mb-0", "subtitle-medium"], [1, "instructionDescription", "subtitle"], [1, "row", "align-items-center"], [1, "controlDescription"], [1, "changeConfirmationModal"], [1, "modalHeader", "d-flex", "justify-content-between", "align-items-center"], [1, "headline-medium"], [1, "btn", 3, "click"], ["src", "../../../assets/icons/close.svg"], [1, "modalBody"], ["matInput", "", "placeholder", "Enter password", 1, "input-control", 3, "type"], [1, "subtitle", "changeInstruction"], [1, "modalFooter"], [1, "ctaWrapper"], [1, "cancelBtn", "btn", 3, "click"], [1, "updateBtn", "btn", 3, "click"]], template: function DrSettingsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "div", 4)(3, "div", 5)(4, "div", 6)(5, "h1", 7);
        \u0275\u0275text(6, "Settings & Help");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(7, DrSettingsComponent_For_8_Template, 7, 3, "button", 8, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 9)(10, "div", 10);
        \u0275\u0275template(11, DrSettingsComponent_Conditional_11_Template, 91, 16, "ng-container")(12, DrSettingsComponent_Conditional_12_Template, 80, 6, "ng-container");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275template(13, DrSettingsComponent_ng_template_13_Template, 25, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275repeater(ctx.settingOptions);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.activeIndex === 0 ? 11 : ctx.activeIndex === 1 ? 12 : -1);
      }
    }, dependencies: [SharedModule, NgClass, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, NgForm, MatInput, MatFormField, MatLabel, MatSuffix, MatIcon, MatSelect, MatOption, MatTooltip, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, InitialsPipe], styles: ['\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%], \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-settings[_ngcontent-%COMP%] {\n  height: 100%;\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n.dr-settings[_ngcontent-%COMP%]   .settingoptionsWrapper[_ngcontent-%COMP%] {\n  margin-top: 18px;\n  position: sticky;\n  top: 0;\n  z-index: 999;\n}\n.dr-settings[_ngcontent-%COMP%]   .settingoptionsWrapper[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #A5666C;\n  margin-top: 18px;\n}\n.dr-settings[_ngcontent-%COMP%]   .settingoptionsWrapper[_ngcontent-%COMP%]   .settingBtn[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 1px solid #EAE7EE;\n  background: transparent;\n  border-radius: 12px;\n  padding: 12px;\n  text-align: left;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 6px;\n}\n.dr-settings[_ngcontent-%COMP%]   .settingoptionsWrapper[_ngcontent-%COMP%]   .settingBtn.active[_ngcontent-%COMP%] {\n  background-color: #ECE4FC;\n  border: 1px solid #9973F0;\n}\n.dr-settings[_ngcontent-%COMP%]   .settingoptionsWrapper[_ngcontent-%COMP%]   .settingBtn.active[_ngcontent-%COMP%]   .btn-text[_ngcontent-%COMP%] {\n  color: #592DE8;\n}\n.dr-settings[_ngcontent-%COMP%]   .settingoptionsWrapper[_ngcontent-%COMP%]   .settingBtn.active[_ngcontent-%COMP%]   .btn-description[_ngcontent-%COMP%] {\n  color: #554864;\n}\n.dr-settings[_ngcontent-%COMP%]   .settingPanelWrapper[_ngcontent-%COMP%] {\n  max-width: 720px;\n  margin: 0 auto;\n  padding-top: 43px;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n  box-shadow: none;\n  border: 1px solid #E3DFE7;\n  border-radius: 12px;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #E3DFE7;\n  border-bottom-right-radius: 0px;\n  border-bottom-left-radius: 0px;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%] {\n  color: #A5666C;\n  font-family: "Poppins", sans-serif;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%] {\n  padding: 24px 0;\n  font-family: "Poppins", sans-serif;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileInfo[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: flex-start;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileImage[_ngcontent-%COMP%] {\n  width: 75px;\n  height: 75px;\n  background:\n    linear-gradient(\n      135.63deg,\n      #271465 28.7%,\n      #BCA1F4 119.11%);\n  border: 2px solid var(--Neutral-50, #FCFCFD);\n  box-shadow: 0px 25px 40px -10px rgba(0, 0, 0, 0.1607843137);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileDetails[_ngcontent-%COMP%] {\n  padding-top: 2px;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileForm[_ngcontent-%COMP%], \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .changePasswordForm[_ngcontent-%COMP%] {\n  margin-top: 32px;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileForm[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%], \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .changePasswordForm[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileForm[_ngcontent-%COMP%]   .form-label[_ngcontent-%COMP%], \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .changePasswordForm[_ngcontent-%COMP%]   .form-label[_ngcontent-%COMP%] {\n  margin-bottom: 4px;\n  display: block;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileForm[_ngcontent-%COMP%]   .form-field[_ngcontent-%COMP%], \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .changePasswordForm[_ngcontent-%COMP%]   .form-field[_ngcontent-%COMP%] {\n  font-family: "Poppins", sans-serif;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .activPlanWrapper[_ngcontent-%COMP%]   .planCard[_ngcontent-%COMP%] {\n  padding: 24px;\n  display: flex;\n  align-items: center;\n  background-color: #ECE4FC;\n  border: 1px solid #9973F0;\n  border-radius: 12px;\n  justify-content: space-between;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .languageWrapper[_ngcontent-%COMP%]   .instructionWrapper[_ngcontent-%COMP%]   .instructionTitle[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .languageWrapper[_ngcontent-%COMP%]   .instructionWrapper[_ngcontent-%COMP%]   .instructionDescription[_ngcontent-%COMP%] {\n  color: #827198;\n}\n.dr-settings[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%] {\n  background-color: #4121B3;\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 12px;\n  height: 44px;\n}\n.dr-settings[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #E3DFE7;\n}\n.dr-settings[_ngcontent-%COMP%]   .passwordValidationWrapper[_ngcontent-%COMP%] {\n  padding: 12px 0;\n}\n.dr-settings[_ngcontent-%COMP%]   .passwordValidationWrapper[_ngcontent-%COMP%]   .passwordValidationList[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n}\n.dr-settings[_ngcontent-%COMP%]   .passwordValidationWrapper[_ngcontent-%COMP%]   .passwordValidationListItem[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin-bottom: 4px;\n}\n.clinicalNotesWrapper[_ngcontent-%COMP%]   .select-group[_ngcontent-%COMP%] {\n  margin: 10px 0;\n}\n.clinicalNotesWrapper[_ngcontent-%COMP%]   .select-group[_ngcontent-%COMP%]   mat-select[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 600;\n  font-family: "popins", sans-serif;\n}\n.clinicalNotesWrapper[_ngcontent-%COMP%]   .select-group[_ngcontent-%COMP%]   .controlDescription[_ngcontent-%COMP%] {\n  color: #827198;\n}\n.changeConfirmationModal[_ngcontent-%COMP%] {\n  max-width: 480px;\n  margin: 0 auto;\n  background-color: #fff;\n  border-radius: 12px;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalHeader[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalBody[_ngcontent-%COMP%] {\n  padding: 24px;\n  border-top: 1px solid #E3DFE7;\n  border-bottom: 1px solid #E3DFE7;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalBody[_ngcontent-%COMP%]   .form-label[_ngcontent-%COMP%] {\n  margin-bottom: 6px;\n  display: block;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalBody[_ngcontent-%COMP%]   .changeInstruction[_ngcontent-%COMP%] {\n  color: #554864;\n  margin-top: 6px;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%] {\n  padding: 10px 24px;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .cancelBtn[_ngcontent-%COMP%] {\n  color: #4121B3;\n  padding: 8px 20px;\n  margin-right: 20px;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .updateBtn[_ngcontent-%COMP%] {\n  background-color: #4121B3;\n  color: #fff;\n  padding: 8px 20px;\n}\n/*# sourceMappingURL=dr.settings.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrSettingsComponent, { className: "DrSettingsComponent", filePath: "src\\app\\doctor-conversation\\dr-settings\\dr.settings.component.ts", lineNumber: 24 });
})();
export {
  DrSettingsComponent
};
//# sourceMappingURL=chunk-2SGVNYHA.js.map
