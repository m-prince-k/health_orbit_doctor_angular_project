import {
  InitialsPipe
} from "./chunk-AH3SGFVH.js";
import {
  ConversationService
} from "./chunk-RTGDCVZP.js";
import {
  DoctorService
} from "./chunk-3MBIAXQN.js";
import {
  mustMatch
} from "./chunk-KAOTVO76.js";
import {
  Role
} from "./chunk-GS46VU7W.js";
import {
  PatientService
} from "./chunk-IQFQ6GZJ.js";
import {
  TranslationService
} from "./chunk-7BCVM662.js";
import "./chunk-2GICYEBV.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  MatCheckbox,
  MatDialog,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
  MatFormField,
  MatIcon,
  MatInput,
  MatLabel,
  MatMenu,
  MatMenuItem,
  MatMenuTrigger,
  MatOption,
  MatSelect,
  MatSuffix,
  MatTooltip,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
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
  NgClass,
  NgForOf
} from "./chunk-6I2U4332.js";
import {
  Component,
  Subject,
  ViewChild,
  firstValueFrom,
  inject,
  setClassMetadata,
  takeUntil,
  ɵsetClassDebugInfo,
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
  ɵɵreference,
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
} from "./chunk-BHQEO4K2.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-CIDBZ36H.js";

// src/app/doctor-conversation/dr-settings/dr.settings.component.ts
var _c0 = ["changeConfirmationModal"];
var _c1 = ["confirmationPassword"];
function DrSettingsComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 14);
    \u0275\u0275listener("click", function DrSettingsComponent_For_9_Template_button_click_0_listener() {
      const $index_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.enableActive($index_r2));
    });
    \u0275\u0275elementStart(1, "div", 15)(2, "p", 16);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 17);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "img", 18);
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
function DrSettingsComponent_Conditional_11_Conditional_1_Conditional_13_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    \u0275\u0275property("value", item_r6.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r6 == null ? null : item_r6.name);
  }
}
function DrSettingsComponent_Conditional_11_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrSettingsComponent_Conditional_11_Conditional_1_Conditional_13_For_1_Template, 2, 2, "mat-option", 30, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r2.audioAIModal);
  }
}
function DrSettingsComponent_Conditional_11_Conditional_1_Conditional_19_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    \u0275\u0275property("value", item_r7.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r7 == null ? null : item_r7.name);
  }
}
function DrSettingsComponent_Conditional_11_Conditional_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrSettingsComponent_Conditional_11_Conditional_1_Conditional_19_For_1_Template, 2, 2, "mat-option", 30, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r2.chatCompletionAIModal);
  }
}
function DrSettingsComponent_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 19)(2, "mat-expansion-panel", 20)(3, "mat-expansion-panel-header")(4, "mat-panel-title");
    \u0275\u0275text(5, "AI Model's Information");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 21)(7, "form", 22)(8, "div", 23)(9, "mat-label", 24);
    \u0275\u0275text(10, "Audio AI Model");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-form-field", 25)(12, "mat-select", 26);
    \u0275\u0275template(13, DrSettingsComponent_Conditional_11_Conditional_1_Conditional_13_Template, 2, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 23)(15, "mat-label", 24);
    \u0275\u0275text(16, "Chat Completion AI Model");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-form-field", 25)(18, "mat-select", 27);
    \u0275\u0275template(19, DrSettingsComponent_Conditional_11_Conditional_1_Conditional_19_Template, 2, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "button", 28);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_11_Conditional_1_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateAIModal());
    });
    \u0275\u0275elementStart(21, "p", 29);
    \u0275\u0275text(22, "Update");
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r2.modalForm);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r2.audioAIModal.length ? 13 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r2.chatCompletionAIModal.length ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.modalForm.invalid);
  }
}
function DrSettingsComponent_Conditional_11_Conditional_2_mat_option_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    \u0275\u0275property("value", item_r9.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r9.name, " ");
  }
}
function DrSettingsComponent_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 19)(2, "mat-expansion-panel", 20)(3, "mat-expansion-panel-header")(4, "mat-panel-title");
    \u0275\u0275text(5, "App Settings");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 21)(7, "form", 22)(8, "div", 23)(9, "mat-label", 24);
    \u0275\u0275text(10, "Maintenance Mode");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-form-field", 25)(12, "mat-select", 31);
    \u0275\u0275template(13, DrSettingsComponent_Conditional_11_Conditional_2_mat_option_13_Template, 2, 2, "mat-option", 32);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 23)(15, "mat-label", 24);
    \u0275\u0275text(16, "Maintenance Mode Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-form-field", 33);
    \u0275\u0275element(18, "textarea", 34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 23)(20, "mat-label", 24);
    \u0275\u0275text(21, "Android Version");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "mat-form-field", 33)(23, "textarea", 35);
    \u0275\u0275text(24, "   ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "mat-checkbox", 36);
    \u0275\u0275text(26, "Force Update");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 23)(28, "mat-label", 24);
    \u0275\u0275text(29, "IOS Version");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "mat-form-field", 33);
    \u0275\u0275element(31, "textarea", 37);
    \u0275\u0275elementStart(32, "mat-checkbox", 38);
    \u0275\u0275text(33, "Force Update");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "div", 23)(35, "mat-label", 24);
    \u0275\u0275text(36, "Update Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "mat-form-field", 33)(38, "textarea", 39);
    \u0275\u0275text(39, " ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "button", 28);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_11_Conditional_2_Template_button_click_40_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.appSettingUpdate());
    });
    \u0275\u0275elementStart(41, "p", 29);
    \u0275\u0275text(42, "Submit");
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r2.appSetting);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r2.maintainanceMode);
    \u0275\u0275advance(27);
    \u0275\u0275property("disabled", ctx_r2.appSetting.invalid);
  }
}
function DrSettingsComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275template(1, DrSettingsComponent_Conditional_11_Conditional_1_Template, 23, 5, "ng-container")(2, DrSettingsComponent_Conditional_11_Conditional_2_Template, 43, 4, "ng-container");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.activeIndex === 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.activeIndex === 1 ? 2 : -1);
  }
}
function DrSettingsComponent_Conditional_12_Conditional_1_Conditional_7_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 70);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    const \u0275$index_199_r12 = ctx.$index;
    const \u0275$count_199_r13 = ctx.$count;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", item_r11, "", \u0275$index_199_r12 === \u0275$count_199_r13 - 1 ? "" : ",", " ");
  }
}
function DrSettingsComponent_Conditional_12_Conditional_1_Conditional_7_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275repeaterCreate(1, DrSettingsComponent_Conditional_12_Conditional_1_Conditional_7_Conditional_10_For_2_Template, 2, 2, "span", 70, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("matTooltip", ctx_r2.settingDetails.userDetails.profileSpecialization.join(","));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.settingDetails.userDetails.profileSpecialization);
  }
}
function DrSettingsComponent_Conditional_12_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 65)(2, "p", 66);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 67)(6, "p", 68);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 58);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, DrSettingsComponent_Conditional_12_Conditional_1_Conditional_7_Conditional_10_Template, 3, 1, "p", 69);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 4, ctx_r2.settingDetails.userDetails.name));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.settingDetails.userDetails.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.settingDetails.userDetails.role, ", HealthOrbit ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.settingDetails.userDetails.profileSpecialization ? 10 : -1);
  }
}
function DrSettingsComponent_Conditional_12_Conditional_1_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r14 = ctx.$implicit;
    \u0275\u0275property("value", item_r14 == null ? null : item_r14.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r14 == null ? null : item_r14.name);
  }
}
function DrSettingsComponent_Conditional_12_Conditional_1_For_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 55);
    \u0275\u0275element(1, "img", 57);
    \u0275\u0275elementStart(2, "p", 58);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const validation_r15 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", validation_r15.isValid ? "../../../assets/icons/tick-circle.svg" : "../../../assets/icons/validation.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(validation_r15.rule);
  }
}
function DrSettingsComponent_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 19)(2, "mat-expansion-panel", 20)(3, "mat-expansion-panel-header")(4, "mat-panel-title");
    \u0275\u0275text(5, "Profile Info");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 21);
    \u0275\u0275template(7, DrSettingsComponent_Conditional_12_Conditional_1_Conditional_7_Template, 11, 6, "div", 40);
    \u0275\u0275elementStart(8, "form", 22)(9, "div", 23)(10, "mat-label", 24);
    \u0275\u0275text(11, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-form-field", 25);
    \u0275\u0275element(13, "input", 41);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 23)(15, "mat-label", 24);
    \u0275\u0275text(16, "Role");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-form-field", 25)(18, "mat-select", 42)(19, "mat-option", 43);
    \u0275\u0275text(20, "Doctor");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(21, "div", 23)(22, "mat-label", 24);
    \u0275\u0275text(23, "Specialization");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "mat-form-field", 25)(25, "mat-select", 44);
    \u0275\u0275repeaterCreate(26, DrSettingsComponent_Conditional_12_Conditional_1_For_27_Template, 2, 2, "mat-option", 30, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "div", 23)(29, "mat-label", 24);
    \u0275\u0275text(30, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "mat-form-field", 25);
    \u0275\u0275element(32, "input", 45);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 23)(34, "mat-label", 24);
    \u0275\u0275text(35, "Country");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "mat-form-field", 25);
    \u0275\u0275element(37, "input", 46);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 23)(39, "mat-label", 24);
    \u0275\u0275text(40, "Organization Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "mat-form-field", 25);
    \u0275\u0275element(42, "input", 47);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "button", 28);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_12_Conditional_1_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openConfrmationDialog());
    });
    \u0275\u0275elementStart(44, "p", 29);
    \u0275\u0275text(45, "Update");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(46, "mat-expansion-panel", 20)(47, "mat-expansion-panel-header")(48, "mat-panel-title");
    \u0275\u0275text(49, "Change Password");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 21)(51, "form", 48)(52, "div", 23)(53, "mat-label", 24);
    \u0275\u0275text(54, "Current Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "mat-form-field", 49);
    \u0275\u0275element(56, "input", 50);
    \u0275\u0275elementStart(57, "mat-icon", 51);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_12_Conditional_1_Template_mat_icon_click_57_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.isPasswordVisible = !ctx_r2.isPasswordVisible);
    });
    \u0275\u0275text(58);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(59, "div", 23)(60, "mat-label", 24);
    \u0275\u0275text(61, "New Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "mat-form-field", 49)(63, "input", 52);
    \u0275\u0275listener("input", function DrSettingsComponent_Conditional_12_Conditional_1_Template_input_input_63_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.checkPasswordValidation($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "mat-icon", 51);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_12_Conditional_1_Template_mat_icon_click_64_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.isNPasswordVisible = !ctx_r2.isNPasswordVisible);
    });
    \u0275\u0275text(65);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(66, "div", 53)(67, "ul", 54);
    \u0275\u0275repeaterCreate(68, DrSettingsComponent_Conditional_12_Conditional_1_For_69_Template, 4, 2, "li", 55, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(70, "div", 23)(71, "mat-label", 24);
    \u0275\u0275text(72, "Confirm Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "mat-form-field", 49);
    \u0275\u0275element(74, "input", 56);
    \u0275\u0275elementStart(75, "mat-icon", 51);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_12_Conditional_1_Template_mat_icon_click_75_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.isCPasswordVisible = !ctx_r2.isCPasswordVisible);
    });
    \u0275\u0275text(76);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(77, "div", 53)(78, "ul", 54)(79, "li", 55);
    \u0275\u0275element(80, "img", 57);
    \u0275\u0275text(81);
    \u0275\u0275elementStart(82, "p", 58);
    \u0275\u0275text(83, "Matches with confirm new password");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(84, "button", 28);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_12_Conditional_1_Template_button_click_84_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updatePassword());
    });
    \u0275\u0275elementStart(85, "p", 29);
    \u0275\u0275text(86, "Update");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(87, "mat-expansion-panel", 20)(88, "mat-expansion-panel-header")(89, "mat-panel-title");
    \u0275\u0275text(90, "Active Plan");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(91, "div", 21)(92, "div", 59)(93, "div", 60)(94, "div", 61)(95, "p", 62);
    \u0275\u0275text(96, "Essentials");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(97, "p", 63);
    \u0275\u0275text(98, "Your Al assistant that will give you valuable time to focus on patient hyper-care");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(99, "p", 64);
    \u0275\u0275text(100, "Free");
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_19_0;
    let tmp_20_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.settingDetails.userDetails.name ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.profileForm);
    \u0275\u0275advance(18);
    \u0275\u0275repeater(ctx_r2.specializations);
    \u0275\u0275advance(11);
    \u0275\u0275property("value", ctx_r2.countryName);
    \u0275\u0275advance(5);
    \u0275\u0275property("value", ctx_r2.organisationName);
    \u0275\u0275advance();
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
    \u0275\u0275property("src", ((tmp_19_0 = ctx_r2.changePasswordForm.get("confirm_password")) == null ? null : tmp_19_0.invalid) ? "../../../assets/icons/validation.svg" : "../../../assets/icons/tick-circle.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_20_0 = ctx_r2.changePasswordForm.get("confirm_password")) == null ? null : tmp_20_0.hasError("mustMatch")) ? "Passwords do not match" : "Passwords match", " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r2.changePasswordForm.invalid);
    \u0275\u0275advance(3);
    \u0275\u0275property("expanded", true);
  }
}
function DrSettingsComponent_Conditional_12_Conditional_2_For_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const template_r17 = ctx.$implicit;
    \u0275\u0275property("value", template_r17);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(template_r17);
  }
}
function DrSettingsComponent_Conditional_12_Conditional_2_For_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const language_r18 = ctx.$implicit;
    \u0275\u0275property("value", language_r18 == null ? null : language_r18.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(language_r18 == null ? null : language_r18.name);
  }
}
function DrSettingsComponent_Conditional_12_Conditional_2_For_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const language_r19 = ctx.$implicit;
    \u0275\u0275property("value", language_r19 == null ? null : language_r19.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(language_r19 == null ? null : language_r19.name);
  }
}
function DrSettingsComponent_Conditional_12_Conditional_2_For_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const language_r20 = ctx.$implicit;
    \u0275\u0275property("value", language_r20 == null ? null : language_r20.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(language_r20 == null ? null : language_r20.name);
  }
}
function DrSettingsComponent_Conditional_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 71)(2, "mat-expansion-panel", 20)(3, "mat-expansion-panel-header")(4, "mat-panel-title");
    \u0275\u0275text(5, "Clinical Note Preferences");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 21)(7, "div", 72)(8, "mat-label", 73);
    \u0275\u0275text(9, "Do you want to set a default template?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 74)(11, "input", 75);
    \u0275\u0275listener("change", function DrSettingsComponent_Conditional_12_Conditional_2_Template_input_change_11_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setDefaultTemplate($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "div", 76)(13, "div", 77);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 78)(15, "div", 79)(16, "div", 80)(17, "mat-label")(18, "p", 29);
    \u0275\u0275text(19, "Select template ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 81)(21, "mat-select", 82);
    \u0275\u0275listener("valueChange", function DrSettingsComponent_Conditional_12_Conditional_2_Template_mat_select_valueChange_21_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateSetting("default_template", $event));
    });
    \u0275\u0275repeaterCreate(22, DrSettingsComponent_Conditional_12_Conditional_2_For_23_Template, 2, 2, "mat-option", 30, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(24, "mat-expansion-panel", 20)(25, "mat-expansion-panel-header")(26, "mat-panel-title")(27, "div", 83)(28, "p", 84);
    \u0275\u0275text(29, "Language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "img", 85);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_12_Conditional_2_Template_img_click_30_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onUndoClick($event));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(31, "div", 21)(32, "div", 86)(33, "form", 87)(34, "div", 88)(35, "p", 89);
    \u0275\u0275text(36, "Choose your preferred input language(s)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "p", 90);
    \u0275\u0275text(38, "HO.AI is capable of understanding multilingual conversations between doctors and patients, even when the discussion involves mixed languages or refers to someone else's medical condition.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 78)(40, "div", 91)(41, "div", 92)(42, "mat-label")(43, "p", 29);
    \u0275\u0275text(44, "Primary input language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "p", 93);
    \u0275\u0275text(46, "Select the langauage that you primarily use for conversing with patients");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(47, "div", 94)(48, "mat-select", 95);
    \u0275\u0275listener("valueChange", function DrSettingsComponent_Conditional_12_Conditional_2_Template_mat_select_valueChange_48_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateSetting("primary_language", $event));
    });
    \u0275\u0275repeaterCreate(49, DrSettingsComponent_Conditional_12_Conditional_2_For_50_Template, 2, 2, "mat-option", 30, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(51, "div", 78)(52, "div", 91)(53, "div", 92)(54, "mat-label")(55, "p", 29);
    \u0275\u0275text(56, "Secondary input language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "p", 93);
    \u0275\u0275text(58, "Select the language that you may converse in while interacting with patients");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(59, "div", 94)(60, "mat-select", 96);
    \u0275\u0275listener("valueChange", function DrSettingsComponent_Conditional_12_Conditional_2_Template_mat_select_valueChange_60_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateSetting("secondary_language", $event));
    });
    \u0275\u0275repeaterCreate(61, DrSettingsComponent_Conditional_12_Conditional_2_For_62_Template, 2, 2, "mat-option", 30, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(63, "div", 88)(64, "p", 89);
    \u0275\u0275text(65, "Choose your preferred output language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "p", 90);
    \u0275\u0275text(67, "Select the preferred language for the output generated by AI");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div", 78)(69, "div", 91)(70, "div", 92)(71, "mat-label")(72, "p", 29);
    \u0275\u0275text(73, "Output language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "p", 93);
    \u0275\u0275text(75, "Choose your preferred language for generating clinical notes");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(76, "div", 94)(77, "mat-select", 97);
    \u0275\u0275listener("valueChange", function DrSettingsComponent_Conditional_12_Conditional_2_Template_mat_select_valueChange_77_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateSetting("output_language", $event));
    });
    \u0275\u0275repeaterCreate(78, DrSettingsComponent_Conditional_12_Conditional_2_For_79_Template, 2, 2, "mat-option", 30, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()()()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(19);
    \u0275\u0275property("value", ctx_r2.settingDetails.languageDetails.default_template)("disabled", !ctx_r2.isDefaultChecked);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.templates);
    \u0275\u0275advance(2);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(9);
    \u0275\u0275property("formGroup", ctx_r2.langugageForm);
    \u0275\u0275advance(16);
    \u0275\u0275repeater(ctx_r2.languageList);
    \u0275\u0275advance(12);
    \u0275\u0275repeater(ctx_r2.languageList);
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx_r2.languageList);
  }
}
function DrSettingsComponent_Conditional_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 71)(2, "h1");
    \u0275\u0275text(3, "This Features Will coming soon");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
}
function DrSettingsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275template(1, DrSettingsComponent_Conditional_12_Conditional_1_Template, 101, 18, "ng-container")(2, DrSettingsComponent_Conditional_12_Conditional_2_Template, 80, 5, "ng-container")(3, DrSettingsComponent_Conditional_12_Conditional_3_Template, 4, 0, "ng-container");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.activeIndex === 0 ? 1 : ctx_r2.activeIndex === 1 ? 2 : ctx_r2.activeIndex === 2 ? 3 : -1);
  }
}
function DrSettingsComponent_Conditional_13_Conditional_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 98);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", ctx_r2.profileImageUrl, \u0275\u0275sanitizeUrl);
  }
}
function DrSettingsComponent_Conditional_13_Conditional_1_For_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 55);
    \u0275\u0275element(1, "img", 57);
    \u0275\u0275elementStart(2, "p", 58);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const validation_r23 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", validation_r23.isValid ? "../../../assets/icons/tick-circle.svg" : "../../../assets/icons/validation.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(validation_r23.rule);
  }
}
function DrSettingsComponent_Conditional_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 19)(2, "mat-expansion-panel", 20)(3, "mat-expansion-panel-header")(4, "mat-panel-title");
    \u0275\u0275text(5, "Organisation Info");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 21)(7, "div", 40)(8, "div", 65);
    \u0275\u0275template(9, DrSettingsComponent_Conditional_13_Conditional_1_Conditional_9_Template, 1, 1, "img", 98);
    \u0275\u0275elementStart(10, "input", 99, 1);
    \u0275\u0275listener("change", function DrSettingsComponent_Conditional_13_Conditional_1_Template_input_change_10_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.uploadProfile($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 100);
    \u0275\u0275element(13, "img", 101);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-menu", null, 2)(16, "button", 102);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_13_Conditional_1_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r21);
      const fileUpload_r22 = \u0275\u0275reference(11);
      return \u0275\u0275resetView(fileUpload_r22.click());
    });
    \u0275\u0275elementStart(17, "p", 103);
    \u0275\u0275text(18, "Change Profile Picture");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "button", 102);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_13_Conditional_1_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.profileImageUrl = "";
      return \u0275\u0275resetView(ctx_r2.orgProfile = null);
    });
    \u0275\u0275elementStart(20, "p", 103);
    \u0275\u0275text(21, "Remove");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(22, "form", 22)(23, "div", 23)(24, "mat-label", 24);
    \u0275\u0275text(25, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "mat-form-field", 25);
    \u0275\u0275element(27, "input", 104);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 23)(29, "mat-label", 24);
    \u0275\u0275text(30, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "mat-form-field", 25);
    \u0275\u0275element(32, "input", 105);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 23)(34, "mat-label", 24);
    \u0275\u0275text(35, "Country");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "mat-form-field", 25);
    \u0275\u0275element(37, "input", 106);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 23)(39, "mat-label", 24);
    \u0275\u0275text(40, "Organization Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "mat-form-field", 25);
    \u0275\u0275element(42, "input", 106);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 23)(44, "mat-label", 24);
    \u0275\u0275text(45, "Phone number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "mat-form-field", 25);
    \u0275\u0275element(47, "input", 107);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "div", 23)(49, "mat-label", 24);
    \u0275\u0275text(50, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "mat-form-field", 25);
    \u0275\u0275element(52, "textarea", 108);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "button", 28);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_13_Conditional_1_Template_button_click_53_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openConfrmationDialog());
    });
    \u0275\u0275elementStart(54, "p", 29);
    \u0275\u0275text(55, "Update");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(56, "mat-expansion-panel", 20)(57, "mat-expansion-panel-header")(58, "mat-panel-title");
    \u0275\u0275text(59, "Change Password");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "div", 21)(61, "form", 48)(62, "div", 23)(63, "mat-label", 24);
    \u0275\u0275text(64, "Current Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "mat-form-field", 49);
    \u0275\u0275element(66, "input", 50);
    \u0275\u0275elementStart(67, "mat-icon", 51);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_13_Conditional_1_Template_mat_icon_click_67_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.isPasswordVisible = !ctx_r2.isPasswordVisible);
    });
    \u0275\u0275text(68);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(69, "div", 23)(70, "mat-label", 24);
    \u0275\u0275text(71, "New Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "mat-form-field", 49)(73, "input", 52);
    \u0275\u0275listener("input", function DrSettingsComponent_Conditional_13_Conditional_1_Template_input_input_73_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.checkPasswordValidation($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "mat-icon", 51);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_13_Conditional_1_Template_mat_icon_click_74_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.isNPasswordVisible = !ctx_r2.isNPasswordVisible);
    });
    \u0275\u0275text(75);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(76, "div", 53)(77, "ul", 54);
    \u0275\u0275repeaterCreate(78, DrSettingsComponent_Conditional_13_Conditional_1_For_79_Template, 4, 2, "li", 55, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(80, "div", 23)(81, "mat-label", 24);
    \u0275\u0275text(82, "Confirm Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "mat-form-field", 49);
    \u0275\u0275element(84, "input", 56);
    \u0275\u0275elementStart(85, "mat-icon", 51);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_13_Conditional_1_Template_mat_icon_click_85_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.isCPasswordVisible = !ctx_r2.isCPasswordVisible);
    });
    \u0275\u0275text(86);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(87, "div", 53)(88, "ul", 54)(89, "li", 55);
    \u0275\u0275element(90, "img", 57);
    \u0275\u0275text(91);
    \u0275\u0275elementStart(92, "p", 58);
    \u0275\u0275text(93, "Matches with confirm new password");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(94, "button", 28);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_13_Conditional_1_Template_button_click_94_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updatePassword());
    });
    \u0275\u0275elementStart(95, "p", 29);
    \u0275\u0275text(96, "Update");
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_21_0;
    let tmp_22_0;
    const profileOption_r24 = \u0275\u0275reference(15);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r2.profileImageUrl ? 9 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("matMenuTriggerFor", profileOption_r24);
    \u0275\u0275advance(10);
    \u0275\u0275property("formGroup", ctx_r2.organisationForm);
    \u0275\u0275advance(15);
    \u0275\u0275property("value", ctx_r2.countryName);
    \u0275\u0275advance(5);
    \u0275\u0275property("value", ctx_r2.organisationName);
    \u0275\u0275advance(11);
    \u0275\u0275property("disabled", ctx_r2.organisationForm.invalid);
    \u0275\u0275advance(3);
    \u0275\u0275property("expanded", false);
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
    \u0275\u0275property("src", ((tmp_21_0 = ctx_r2.changePasswordForm.get("confirm_password")) == null ? null : tmp_21_0.invalid) ? "../../../assets/icons/validation.svg" : "../../../assets/icons/tick-circle.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_22_0 = ctx_r2.changePasswordForm.get("confirm_password")) == null ? null : tmp_22_0.hasError("mustMatch")) ? "Passwords do not match" : "Passwords match", " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r2.changePasswordForm.invalid);
  }
}
function DrSettingsComponent_Conditional_13_Conditional_2_For_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const template_r26 = ctx.$implicit;
    \u0275\u0275property("value", template_r26);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(template_r26);
  }
}
function DrSettingsComponent_Conditional_13_Conditional_2_For_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const language_r27 = ctx.$implicit;
    \u0275\u0275property("value", language_r27 == null ? null : language_r27.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(language_r27 == null ? null : language_r27.name);
  }
}
function DrSettingsComponent_Conditional_13_Conditional_2_For_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const language_r28 = ctx.$implicit;
    \u0275\u0275property("value", language_r28 == null ? null : language_r28.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(language_r28 == null ? null : language_r28.name);
  }
}
function DrSettingsComponent_Conditional_13_Conditional_2_For_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const language_r29 = ctx.$implicit;
    \u0275\u0275property("value", language_r29 == null ? null : language_r29.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(language_r29 == null ? null : language_r29.name);
  }
}
function DrSettingsComponent_Conditional_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 71)(2, "mat-expansion-panel", 20)(3, "mat-expansion-panel-header")(4, "mat-panel-title");
    \u0275\u0275text(5, "Clinical Note Preferences");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 21)(7, "div", 72)(8, "mat-label", 73);
    \u0275\u0275text(9, "Do you want to set a default template?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 74)(11, "input", 75);
    \u0275\u0275listener("change", function DrSettingsComponent_Conditional_13_Conditional_2_Template_input_change_11_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setDefaultTemplate($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "div", 76)(13, "div", 77);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 78)(15, "div", 79)(16, "div", 80)(17, "mat-label")(18, "p", 29);
    \u0275\u0275text(19, "Select template ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 81)(21, "mat-select", 82);
    \u0275\u0275listener("valueChange", function DrSettingsComponent_Conditional_13_Conditional_2_Template_mat_select_valueChange_21_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateSetting("default_template", $event));
    });
    \u0275\u0275repeaterCreate(22, DrSettingsComponent_Conditional_13_Conditional_2_For_23_Template, 2, 2, "mat-option", 30, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(24, "mat-expansion-panel", 20)(25, "mat-expansion-panel-header")(26, "mat-panel-title")(27, "div", 83)(28, "p", 84);
    \u0275\u0275text(29, "Language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "img", 85);
    \u0275\u0275listener("click", function DrSettingsComponent_Conditional_13_Conditional_2_Template_img_click_30_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onUndoClick($event));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(31, "div", 21)(32, "div", 86)(33, "form", 87)(34, "div", 88)(35, "p", 89);
    \u0275\u0275text(36, "Choose your preferred input language(s)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "p", 90);
    \u0275\u0275text(38, "HO.AI is capable of understanding multilingual conversations between doctors and patients, even when the discussion involves mixed languages or refers to someone else's medical condition.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 78)(40, "div", 91)(41, "div", 92)(42, "mat-label")(43, "p", 29);
    \u0275\u0275text(44, "Primary input language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "p", 93);
    \u0275\u0275text(46, "Select the langauage that you primarily use for conversing with patients");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(47, "div", 94)(48, "mat-select", 95);
    \u0275\u0275listener("valueChange", function DrSettingsComponent_Conditional_13_Conditional_2_Template_mat_select_valueChange_48_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateSetting("primary_language", $event));
    });
    \u0275\u0275repeaterCreate(49, DrSettingsComponent_Conditional_13_Conditional_2_For_50_Template, 2, 2, "mat-option", 30, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(51, "div", 78)(52, "div", 91)(53, "div", 92)(54, "mat-label")(55, "p", 29);
    \u0275\u0275text(56, "Secondary input language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "p", 93);
    \u0275\u0275text(58, "Select the language that you may converse in while interacting with patients");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(59, "div", 94)(60, "mat-select", 96);
    \u0275\u0275listener("valueChange", function DrSettingsComponent_Conditional_13_Conditional_2_Template_mat_select_valueChange_60_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateSetting("secondary_language", $event));
    });
    \u0275\u0275repeaterCreate(61, DrSettingsComponent_Conditional_13_Conditional_2_For_62_Template, 2, 2, "mat-option", 30, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(63, "div", 88)(64, "p", 89);
    \u0275\u0275text(65, "Choose your preferred output language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "p", 90);
    \u0275\u0275text(67, "Select the preferred language for the output generated by AI");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div", 78)(69, "div", 91)(70, "div", 92)(71, "mat-label")(72, "p", 29);
    \u0275\u0275text(73, "Output language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "p", 93);
    \u0275\u0275text(75, "Choose your preferred language for generating clinical notes");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(76, "div", 94)(77, "mat-select", 97);
    \u0275\u0275listener("valueChange", function DrSettingsComponent_Conditional_13_Conditional_2_Template_mat_select_valueChange_77_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateSetting("output_language", $event));
    });
    \u0275\u0275repeaterCreate(78, DrSettingsComponent_Conditional_13_Conditional_2_For_79_Template, 2, 2, "mat-option", 30, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()()()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(19);
    \u0275\u0275property("value", ctx_r2.settingDetails.languageDetails.default_template)("disabled", !ctx_r2.isDefaultChecked);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.templates);
    \u0275\u0275advance(2);
    \u0275\u0275property("expanded", true);
    \u0275\u0275advance(9);
    \u0275\u0275property("formGroup", ctx_r2.langugageForm);
    \u0275\u0275advance(16);
    \u0275\u0275repeater(ctx_r2.languageList);
    \u0275\u0275advance(12);
    \u0275\u0275repeater(ctx_r2.languageList);
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx_r2.languageList);
  }
}
function DrSettingsComponent_Conditional_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 71)(2, "h1");
    \u0275\u0275text(3, "This Features Will coming soon");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
}
function DrSettingsComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275template(1, DrSettingsComponent_Conditional_13_Conditional_1_Template, 97, 18, "ng-container")(2, DrSettingsComponent_Conditional_13_Conditional_2_Template, 80, 5, "ng-container")(3, DrSettingsComponent_Conditional_13_Conditional_3_Template, 4, 0, "ng-container");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.activeIndex === 0 ? 1 : ctx_r2.activeIndex === 1 ? 2 : ctx_r2.activeIndex === 2 ? 3 : -1);
  }
}
function DrSettingsComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 109)(1, "div", 110)(2, "p", 111);
    \u0275\u0275text(3, "Confirmation ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 112);
    \u0275\u0275listener("click", function DrSettingsComponent_ng_template_14_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.modalRef.close());
    });
    \u0275\u0275element(5, "img", 113);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 114)(7, "div", 23)(8, "mat-label", 24);
    \u0275\u0275text(9, "Enter HealthOrbit password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-form-field", 49);
    \u0275\u0275element(11, "input", 115, 3);
    \u0275\u0275elementStart(13, "mat-icon", 51);
    \u0275\u0275listener("click", function DrSettingsComponent_ng_template_14_Template_mat_icon_click_13_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.isCPasswordVisible = !ctx_r2.isCPasswordVisible);
    });
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "p", 116);
    \u0275\u0275text(16, "To update your details, please confirm your HealthOrbit password.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 117)(18, "div", 118)(19, "button", 119);
    \u0275\u0275listener("click", function DrSettingsComponent_ng_template_14_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.modalRef.close());
    });
    \u0275\u0275elementStart(20, "p", 29);
    \u0275\u0275text(21, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "button", 120);
    \u0275\u0275listener("click", function DrSettingsComponent_ng_template_14_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateChanges());
    });
    \u0275\u0275elementStart(23, "p", 29);
    \u0275\u0275text(24, "Update");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const confirmationPassword_r31 = \u0275\u0275reference(12);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275property("type", !ctx_r2.isCPasswordVisible ? "password" : "text");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r2.isCPasswordVisible ? "visibility" : "visibility_off", " ");
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", !confirmationPassword_r31.value);
  }
}
var _DrSettingsComponent = class _DrSettingsComponent {
  constructor() {
    this.$destroy = new Subject();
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
        description: "Information about you and your preferences."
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
    this.selectedTemplate = "SOAP";
    this.selectedPrimaryLanguage = "en";
    this.selectedSecondaryLanguage = "en";
    this.selectedOutputLanguage = "en";
    this.selectedSpecialization = [];
    this.pagination = { search_key: "", search_column: "", page: 1, per_page: 999 };
    this.templates = [
      "SOAP",
      "CHAP"
    ];
    this.isDefaultChecked = false;
    this.avialableAIModals = [
      {
        name: "Healthorbit AI",
        id: "Healthorbit AI"
      },
      {
        name: "Lama AI",
        id: "Lama AI"
      },
      {
        name: "SONET AI",
        id: "sonet ai"
      }
    ];
    this.audioAIModal = [];
    this.chatCompletionAIModal = [];
    this.maintainanceMode = [
      { name: "True", value: "1" },
      { name: "False", value: "0" }
    ];
    this.roles = Role;
    this.modalService = inject(MatDialog);
    this.authService = inject(AuthService);
    this.translationService = inject(TranslationService);
    this.encryptionService = inject(EncryptionService);
    this.conversationService = inject(ConversationService);
    this.toasterService = inject(ToasterService);
    this.doctorService = inject(DoctorService);
    this.patientService = inject(PatientService);
    this.filteredOptimiseModal = [];
    this.countryName = "";
    this.organisationName = "";
  }
  ngOnInit() {
    this.activeIndex = 0;
    this.initForm();
    if (this.authService.loginRole === Role.ROLE_D || this.authService.loginRole === Role.ROLE_N) {
      this.profileForm.get("organisationName")?.disable();
      this.profileForm.get("country")?.disable();
      this.profileForm.get("email")?.disable();
    }
    if (this.authService.loginRole === "Admin") {
      this.fetchAIModal();
      this.fetchSavedModal();
      this.fetchAdminSetting();
      this.settingOptions = [{
        label: "AI Modal's Details",
        description: "Configure AI modal's according to your preference"
      }, {
        label: "App Settings",
        description: "Configure app settings"
      }];
    } else {
      this.fetchSpecialization();
      this.fetchSettingDetails();
      this.getSupportedLanguages();
    }
  }
  fetchSavedModal() {
    this.doctorService.fetchSavedModal().subscribe({
      next: (response) => {
        if (response && response?.status === 200) {
          this.toasterService.showToaster({
            title: "Success",
            message: response?.message
          }, "success-light");
          const audioModalValue = response?.data?.filter((modal) => modal.model_category === 1)[0]?.name;
          const chatCompletionValue = response?.data?.filter((modal) => modal.model_category === 2)[0]?.name;
          const optimiseSummaryModal = response?.data?.filter((modal) => modal.model_category === 3)[0]?.name;
          this.modalForm.get("audioModal")?.setValue(audioModalValue);
          this.modalForm.get("chatCompletionModal")?.setValue(chatCompletionValue);
          this.modalForm.get("optimizeAiModal")?.setValue(optimiseSummaryModal);
        }
      },
      error: (error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error?.error?.message || error.error
        }, "error-light");
      }
    });
  }
  fetchAIModal() {
    this.doctorService.fetchAIModal().subscribe({
      next: (response) => {
        if (response && response?.status === 200) {
          this.toasterService.showToaster({
            title: "Success",
            message: response?.message
          }, "success-light");
          this.audioAIModal = response?.data?.filter((data) => data?.model_category_id === 1);
          this.chatCompletionAIModal = response?.data?.filter((data) => data?.model_category_id === 2);
          this.filteredOptimiseModal = response?.data?.filter((item) => item.model_category_id === 3);
        }
      },
      error: (error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error?.error?.message || error.error
        }, "error-light");
      }
    });
  }
  fetchTemplateList() {
    const payload = __spreadProps(__spreadValues({}, this.pagination), { type: 1 });
    this.patientService.getPromptData(payload).subscribe({
      next: (response) => {
        if (response && response?.status === 200) {
          this.toasterService.showToaster({
            title: "Success",
            message: response?.message
          }, "success-light");
          this.templates = response?.data.map((templates) => templates?.key);
        }
      },
      error: (error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error?.error?.message || error.error
        }, "error-light");
      }
    });
  }
  onUndoClick(event) {
    event.stopPropagation();
    const payload = {
      default_template: "SOAP",
      primary_language: "en",
      secondary_language: "en",
      output_language: "en"
    };
    try {
      firstValueFrom(this.conversationService.updateLanguageSetting(payload)).then((data) => {
        if (data && data?.status === 200) {
          this.modalRef.close();
        }
      }).catch((error) => {
        if (error) {
          throw error;
        }
      }).finally(() => {
        this.fetchSettingDetails();
      });
    } catch (error) {
      this.toasterService.showToaster({
        title: "Error",
        message: error?.error?.message || error.error
      }, "error-light");
    }
  }
  updateAIModal() {
    const audioModalData = this.audioAIModal.filter((modal) => modal.name === this.modalForm.value.audioModal);
    const chatCompletionModalData = this.chatCompletionAIModal.filter((modal) => modal.name === this.modalForm.value.chatCompletionModal);
    const payload = [...audioModalData, ...chatCompletionModalData];
    this.doctorService.storeModal(payload).subscribe({
      next: (response) => {
        if (response && response?.status === 200) {
          this.toasterService.showToaster({
            title: "Success",
            message: response?.message
          }, "success-light");
        }
      },
      error: (error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error?.error?.message || error.error
        }, "error-light");
      }
    });
  }
  fetchSettingDetails() {
    firstValueFrom(this.conversationService.fetchSettingDetails()).then((data) => {
      if (data && data?.data) {
        this.authService.userData$.update((prevValue) => prevValue = __spreadValues({}, data?.data));
        const encryptedUserData = this.encryptionService.encrypt(data?.data);
        localStorage.setItem("userData", encryptedUserData);
        this.settingDetails.userDetails.name = data?.data?.full_name;
        this.settingDetails.userDetails.email = data?.data?.email;
        this.countryName = data?.data?.country;
        this.organisationName = data?.data?.organization?.name ? data?.data?.organization?.name : "Individual";
        this.settingDetails.userDetails.role = data?.data?.role;
        this.settingDetails.userDetails.specialization = data?.data?.specialities.map((item) => item?.specialization_id);
        this.settingDetails.userDetails.profileSpecialization = data?.data?.specialities.map((item) => item?.name);
        this.profileForm.patchValue(this.settingDetails.userDetails);
        const languagesetting = (data?.data?.settings).reduce((obj, item) => Object.assign(obj, { [item.name]: item.value }), {});
        this.settingDetails.languageDetails.default_template = languagesetting.default_template || "SOAP";
        const encryptedDefaultTemplate = this.encryptionService.encrypt(this.settingDetails.languageDetails.default_template);
        localStorage.setItem("defaultTemplate", encryptedDefaultTemplate);
        this.settingDetails.languageDetails.primary_language = languagesetting.primary_language || "en";
        this.settingDetails.languageDetails.secondary_language = languagesetting.secondary_language || "en";
        this.settingDetails.languageDetails.output_language = languagesetting.output_language || "en";
        this.langugageForm.patchValue(this.settingDetails.languageDetails);
      }
    }).catch((error) => {
      this.toasterService.showToaster({
        title: "Error",
        message: error?.error?.message || error.error
      }, "error-light");
    });
  }
  enableActive(index) {
    this.activeIndex = index;
    if (this.activeIndex === 1) {
      this.isDefaultChecked = false;
      this.fetchTemplateList();
    }
  }
  fetchSpecialization() {
    firstValueFrom(this.doctorService.retrieveSpecialization({ search_key: "", search_column: "", page: 1, per_page: 9999 })).then((data) => {
      if (data && data?.data) {
        this.specializations = data.data.sort((a, b) => {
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
        ;
      }
    }).catch((error) => {
      this.toasterService.showToaster({
        title: "Error",
        message: error?.error?.message || error.error
      }, "error-light");
    });
  }
  getSupportedLanguages() {
    firstValueFrom(this.translationService.getSupportedLangugae()).then((data) => {
      if (data && data?.data) {
        this.languageList = data.data;
      }
    }).catch((error) => {
      this.toasterService.showToaster({
        title: "Error",
        message: error?.error?.message || error.error
      }, "error-light");
    });
  }
  initForm() {
    this.profileForm = new FormGroup({
      name: new FormControl("", [Validators.required]),
      role: new FormControl("", [Validators.required]),
      specialization: new FormControl("", [Validators.required]),
      email: new FormControl("", [Validators.required]),
      organisationName: new FormControl(""),
      country: new FormControl("")
    });
    this.organisationForm = new FormGroup({
      name: new FormControl("", [Validators.required]),
      email: new FormControl("", [Validators.required]),
      address: new FormControl("", [Validators.required]),
      number: new FormControl("")
    });
    this.changePasswordForm = new FormGroup({
      current_password: new FormControl("", [Validators.required]),
      new_password: new FormControl("", [Validators.required, Validators.pattern(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/)]),
      confirm_password: new FormControl("", [Validators.required])
    }, { validators: mustMatch("new_password", "confirm_password") });
    this.langugageForm = new FormGroup({
      default_template: new FormControl("SOAP", [Validators.required]),
      primary_language: new FormControl("en", [Validators.required]),
      secondary_language: new FormControl("en", [Validators.required]),
      output_language: new FormControl("en", [Validators.required])
    });
    this.modalForm = new FormGroup({
      audioModal: new FormControl("", [Validators.required]),
      chatCompletionModal: new FormControl("", [Validators.required])
    });
    this.appSetting = new FormGroup({
      maintainance_mode: new FormControl("", [Validators.required]),
      maintainance_mode_text: new FormControl("", [Validators.required]),
      force_update_android: new FormControl("0"),
      force_update_ios: new FormControl("0"),
      android_version: new FormControl("", [Validators.required]),
      ios_version: new FormControl("", [Validators.required]),
      description: new FormControl("", [Validators.required])
    });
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
    this.isDefaultChecked = (event?.target).checked;
  }
  updateChanges() {
    const confirmatonPassword = this.confirmationPassword.nativeElement.value;
    if (confirmatonPassword && this.profileForm.valid && this.authService.loginRole === Role.ROLE_D) {
      const payload = __spreadProps(__spreadValues({}, this.profileForm.value), { current_password: confirmatonPassword, specialization: this.profileForm.value.specialization.join(",") });
      this.updateDetails(payload);
    } else if (confirmatonPassword && this.organisationForm.valid && this.authService.loginRole === Role.ROLE_O) {
      const formData = new FormData();
      formData.append("name", this.organisationForm.value.name);
      formData.append("address", this.organisationForm.value.address);
      formData.append("profile_file", this.orgProfile);
      formData.append("email", this.organisationForm.value.email);
      formData.append("current_password", confirmatonPassword);
      this.updateDetails(formData);
    }
  }
  updateDetails(payload) {
    firstValueFrom(this.conversationService.updateDetails(payload)).then((data) => {
      if (data && data?.status === 200) {
        this.fetchSettingDetails();
        this.toasterService.showToaster({
          title: "Success",
          message: data?.message
        }, "success-light");
        this.modalRef.close();
      }
    }).catch((error) => {
      if (error) {
        this.modalRef.close();
        this.toasterService.showToaster({
          title: "Error",
          message: error?.error?.message || error.error
        }, "error-light");
      }
    });
  }
  updatePassword() {
    if (this.changePasswordForm.valid) {
      const payload = {
        current_password: this.changePasswordForm.value.current_password,
        password: this.changePasswordForm.value.new_password,
        password_confirmation: this.changePasswordForm.value.confirm_password
      };
      firstValueFrom(this.conversationService.updatePasswordDetails(payload)).then((data) => {
        if (data?.status === 200) {
          this.toasterService.showToaster({
            title: "Success",
            message: data?.message || "Password updated successfully."
          }, "success-light");
        } else {
          this.toasterService.showToaster({
            title: "Error",
            message: data?.message || "An unexpected error occurred."
          }, "error-light");
        }
      }).catch((error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error?.error?.message || error.error || "Failed to update password. Please try again."
        }, "error-light");
      });
    } else {
      this.toasterService.showToaster({
        title: "Error",
        message: "Please fill out all required fields correctly."
      }, "error-light");
    }
  }
  updateSetting(payloadKey, event) {
    const value = event;
    if (value) {
      const payload = {
        [payloadKey]: value
      };
      try {
        firstValueFrom(this.conversationService.updateLanguageSetting(payload)).then((data) => {
          if (data && data?.status === 200) {
            this.toasterService.showToaster({
              title: "Success",
              message: data?.message
            }, "success-light");
            this.modalRef.close();
          }
        }).catch((error) => {
          if (error) {
            this.toasterService.showToaster({
              title: "Error",
              message: error?.error?.message || error.error
            }, "error-light");
            throw error;
          }
        }).finally(() => this.fetchSettingDetails());
      } catch (error) {
        this.toasterService.showToaster({
          title: "Error",
          message: error?.error?.message || error.error
        }, "error-light");
      }
    }
  }
  fetchAdminSetting() {
    this.conversationService.appSettingFetch().pipe(takeUntil(this.$destroy)).subscribe((res) => {
      if (res && res.status === 200) {
        this.toasterService.showToaster({ title: "Success", message: res?.message }, "success-light");
        this.appSetting.patchValue({
          maintainance_mode: res?.data.maintainance_mode,
          maintainance_mode_text: res?.data.maintainance_mode_text,
          force_update_android: res?.data.force_update_android === "1",
          force_update_ios: res?.data.force_update_ios === "1",
          android_version: res?.data.android_version,
          ios_version: res?.data.ios_version,
          description: res?.data.description
        });
      } else {
        this.toasterService.showToaster({ title: "Error", message: "Failed to Fetching App Setting details!" }, "error-light");
      }
    });
  }
  appSettingUpdate() {
    const payload = __spreadProps(__spreadValues({}, this.appSetting.value), {
      normal_update_android: "0",
      normal_update_ios: "0",
      force_update_android: this.appSetting.value.force_update_android ? "1" : "0",
      force_update_ios: this.appSetting.value.force_update_ios ? "1" : "0",
      maintainance_mode: this.appSetting.value.maintainance_mode
    });
    this.conversationService.appSettingUpdate(payload).pipe(takeUntil(this.$destroy)).subscribe({
      next: (res) => {
        if (res) {
          this.fetchAdminSetting();
          this.toasterService.showToaster({ title: "Success!", message: "App settings updated successfully" }, "success-light");
        }
      },
      error: (error) => {
        this.toasterService.showToaster({ title: "Error", message: error?.error?.message || error.error }, "error-light");
      }
    });
  }
  uploadProfile(event) {
    const file = event.target.files[0];
    if (file) {
      const validTypes = ["image/jpeg", "image/png"];
      if (!validTypes.includes(file.type)) {
        this.toasterService.showToaster({
          title: "Error",
          message: "Invalid file type. Only JPG and PNG are allowed."
        }, "error-light");
        this.profileImageUrl = null;
        return;
      }
      this.orgProfile = file;
      const reader = new FileReader();
      reader.onload = (e) => {
        this.profileImageUrl = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }
};
_DrSettingsComponent.\u0275fac = function DrSettingsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DrSettingsComponent)();
};
_DrSettingsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrSettingsComponent, selectors: [["app-dr-settings"]], viewQuery: function DrSettingsComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 7);
    \u0275\u0275viewQuery(_c1, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.changeConfirmationModal = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.confirmationPassword = _t.first);
  }
}, decls: 16, vars: 1, consts: [["changeConfirmationModal", ""], ["fileUpload", ""], ["profileOption", "matMenu"], ["confirmationPassword", ""], [1, "dr-settings", "wrapper"], [1, "container-fluid"], [1, "settingPage", "row"], [1, "col-auto", "col-sm-auto", "col-md-3", "col-lg-3", "col-xl-3"], [1, "settingoptionsWrapper"], [1, "headline-bold", "title"], [1, "settingButtons"], [1, "settingBtn", 3, "ngClass"], [1, "col-12", "col-sm-12", "col-md-9", "col-lg-9", "col-xl-9"], [1, "settingPanelWrapper"], [1, "settingBtn", 3, "click", "ngClass"], [1, "btnText"], [1, "body-medium", "mb-0", "btn-text"], [1, "subtitle", "mb-0", "btn-description"], ["src", "../../../assets/icons/arrow-right.svg", 1, "arrow"], [1, "profileInfoWrapper"], [3, "expanded"], [1, "expension-panel-body"], [1, "profileForm", 3, "formGroup"], [1, "form-group"], [1, "body-medium", "form-label"], ["appearance", "outline", 1, "w-100", "form-field"], ["value", "Healthorbit AI", "formControlName", "audioModal"], ["value", "Healthorbit AI", "formControlName", "chatCompletionModal"], ["type", "button", 1, "action-btn", 3, "click", "disabled"], [1, "body-medium", "mb-0"], [3, "value"], ["formControlName", "maintainance_mode", "placeholder", "Select your maintenance mode here...."], [3, "value", 4, "ngFor", "ngForOf"], ["appearance", "outline", 1, "w-100"], ["matInput", "", "placeholder", "Enter maintenance mode description ...", "formControlName", "maintainance_mode_text", 1, "formControl", "custom-scroll"], ["matInput", "", "placeholder", "Enter android version....", "formControlName", "android_version", 1, "formControl", "custom-scroll"], ["formControlName", "force_update_android", 1, "example-margin"], ["matInput", "", "placeholder", "Enter IOS version....", "formControlName", "ios_version", 1, "formControl", "custom-scroll"], ["formControlName", "force_update_ios", 1, "example-margin"], ["matInput", "", "placeholder", "Enter Updated description....", "formControlName", "description", 1, "formControl", "custom-scroll"], [1, "profileInfo"], ["type", "text", "matInput", "", "value", "Aman Roy", "formControlName", "name", 1, "w-100"], ["value", "Doctor", "formControlName", "role"], ["value", "Doctor"], ["value", "Physical Medicine, Rehabilitation", "formControlName", "specialization", "multiple", ""], ["type", "email", "matInput", "", "formControlName", "email", "readonly", "", 1, "w-100"], ["type", "country", "formControlName", "country", "matInput", "", "readonly", "", 1, "w-100", 3, "value"], ["type", "country", "formControlName", "organisationName", "matInput", "", "readonly", "", 1, "w-100", 3, "value"], [1, "changePasswordForm", 3, "formGroup"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "Enter password", "formControlName", "current_password", 1, "input-control", 3, "type"], ["matSuffix", "", 3, "click"], ["matInput", "", "placeholder", "Enter password", "formControlName", "new_password", 1, "input-control", 3, "input", "type"], [1, "passwordValidationWrapper"], [1, "passwordValidationList"], [1, "passwordValidationListItem"], ["matInput", "", "placeholder", "Enter password", "formControlName", "confirm_password", 1, "input-control", 3, "type"], ["alt", "password validation", 3, "src"], [1, "subtitle", "mb-0"], [1, "activPlanWrapper"], [1, "planCard"], [1, "planInfo"], [1, "planTitle", "headline-medium", "mb-0"], [1, "plandescription", "subtitle", "mb-0"], [1, "planType", "headline-bold", "mb-0"], [1, "profileImage"], [1, "heading-medium", "mb-0"], [1, "profileDetails"], [1, "headline-bold", "mb-0"], [1, "patientSymptoms", "m-0", 3, "matTooltip"], [1, "subtitle", "m-0"], [1, "clinicalNotesWrapper"], [1, "d-flex", "gap-4", "mb-3", "justify-content-between", "align-items-center"], [1, "body-medium"], ["id", "button-1", 1, "button", "r", "m-0"], ["type", "checkbox", 1, "checkbox", 3, "change"], [1, "knobs"], [1, "layer"], [1, "select-group"], [1, "row"], [1, "col-7"], [1, "col-5"], [3, "valueChange", "value", "disabled"], [1, "d-flex", "justify-content-between", "align-items-center"], [1, "headline-medium", "mb-0"], ["src", "../../../assets/icons/undo.svg", 3, "click"], [1, "languageWrapper"], [3, "formGroup"], [1, "instructionWrapper"], [1, "instructionTitle", "mb-0", "subtitle-medium"], [1, "instructionDescription", "subtitle"], [1, "row", "align-items-center"], [1, "col-9"], [1, "controlDescription"], [1, "col-3"], ["formControlName", "primary_language", 3, "valueChange"], ["formControlName", "secondary_language", 3, "valueChange"], ["formControlName", "output_language", 3, "valueChange"], ["alt", "profileImage", 1, "preview", 3, "src"], ["type", "file", 1, "uploadProfile", 3, "change"], [1, "editProfile", "btn", 3, "matMenuTriggerFor"], ["src", "assets/icons/editprofile.svg", "alt", "changeProfile"], ["mat-menu-item", "", 3, "click"], [1, "subtitle"], ["type", "text", "matInput", "", "value", "Aman Roy", "formControlName", "name", "placeholder", "John Doe", 1, "w-100"], ["type", "email", "matInput", "", "formControlName", "email", "placeholder", "johndoe@gmail.com", "readonly", "", 1, "w-100"], ["type", "country", "matInput", "", "readonly", "", 1, "w-100", 3, "value"], ["type", "number", "matInput", "", "formControlName", "number", "placeholder", "johndoe@gmail.com", 1, "w-100"], ["matInput", "", "formControlName", "address", "placeholder", "121, New street, Maimi,USA", 1, "w-100"], [1, "changeConfirmationModal"], [1, "modalHeader", "d-flex", "justify-content-between", "align-items-center"], [1, "headline-medium"], [1, "btn", 3, "click"], ["src", "../../../assets/icons/close.svg"], [1, "modalBody"], ["matInput", "", "placeholder", "Enter password", 1, "input-control", 3, "type"], [1, "subtitle", "changeInstruction"], [1, "modalFooter"], [1, "ctaWrapper"], [1, "cancelBtn", "btn", 3, "click"], [1, "updateBtn", "btn", 3, "click", "disabled"]], template: function DrSettingsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div", 6)(3, "div", 7)(4, "div", 8)(5, "h1", 9);
    \u0275\u0275text(6, "Settings & Help");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 10);
    \u0275\u0275repeaterCreate(8, DrSettingsComponent_For_9_Template, 7, 3, "button", 11, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 12);
    \u0275\u0275template(11, DrSettingsComponent_Conditional_11_Template, 3, 2, "div", 13)(12, DrSettingsComponent_Conditional_12_Template, 4, 1, "div", 13)(13, DrSettingsComponent_Conditional_13_Template, 4, 1, "div", 13);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(14, DrSettingsComponent_ng_template_14_Template, 25, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx.settingOptions);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.authService.loginRole === ctx.roles.ROLE_A ? 11 : ctx.authService.loginRole === ctx.roles.ROLE_D || ctx.authService.loginRole === ctx.roles.ROLE_N ? 12 : ctx.authService.loginRole === ctx.roles.ROLE_O ? 13 : -1);
  }
}, dependencies: [SharedModule, NgClass, NgForOf, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatSuffix, MatIcon, MatSelect, MatOption, MatTooltip, MatMenu, MatMenuItem, MatMenuTrigger, MatCheckbox, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, InitialsPipe], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%], \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%], \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-settings[_ngcontent-%COMP%] {\n  height: 100%;\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n.dr-settings[_ngcontent-%COMP%]   .settingoptionsWrapper[_ngcontent-%COMP%] {\n  margin-top: 18px;\n  position: sticky;\n  top: 0;\n  z-index: 999;\n}\n.dr-settings[_ngcontent-%COMP%]   .settingoptionsWrapper[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #A5666C;\n  margin-top: 18px;\n}\n.dr-settings[_ngcontent-%COMP%]   .settingoptionsWrapper[_ngcontent-%COMP%]   .settingBtn[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 1px solid #EAE7EE;\n  background: transparent;\n  border-radius: 12px;\n  padding: 12px;\n  text-align: left;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 6px;\n}\n.dr-settings[_ngcontent-%COMP%]   .settingoptionsWrapper[_ngcontent-%COMP%]   .settingBtn.active[_ngcontent-%COMP%] {\n  background-color: #ECE4FC;\n  border: 1px solid #9973F0;\n}\n.dr-settings[_ngcontent-%COMP%]   .settingoptionsWrapper[_ngcontent-%COMP%]   .settingBtn.active[_ngcontent-%COMP%]   .btn-text[_ngcontent-%COMP%] {\n  color: #592DE8;\n}\n.dr-settings[_ngcontent-%COMP%]   .settingoptionsWrapper[_ngcontent-%COMP%]   .settingBtn.active[_ngcontent-%COMP%]   .btn-description[_ngcontent-%COMP%] {\n  color: #554864;\n}\n.dr-settings[_ngcontent-%COMP%]   .settingPanelWrapper[_ngcontent-%COMP%] {\n  max-width: 720px;\n  margin: 0 auto;\n  padding-top: 43px;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n  box-shadow: none;\n  border: 1px solid #E3DFE7;\n  border-radius: 12px;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #E3DFE7;\n  border-bottom-right-radius: 0px;\n  border-bottom-left-radius: 0px;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%] {\n  color: #A5666C;\n  font-family: "Poppins", sans-serif;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%] {\n  padding: 24px 0;\n  font-family: "Poppins", sans-serif;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileInfo[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: flex-start;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileImage[_ngcontent-%COMP%] {\n  min-width: 75px;\n  height: 75px;\n  background:\n    linear-gradient(\n      135.63deg,\n      #271465 28.7%,\n      #BCA1F4 119.11%);\n  border: 2px solid var(--Neutral-50, #FCFCFD);\n  box-shadow: 0px 25px 40px -10px rgba(0, 0, 0, 0.1607843137);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  position: relative;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileImage[_ngcontent-%COMP%]:is(.editProfile), \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileImage[_ngcontent-%COMP%]:has(.preview) {\n  background: #fff !important;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileImage[_ngcontent-%COMP%]   .preview[_ngcontent-%COMP%] {\n  object-fit: contain !important;\n  height: 100%;\n  border-radius: 50%;\n  width: 100%;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileImage[_ngcontent-%COMP%]   .uploadProfile[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  opacity: 0;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileImage[_ngcontent-%COMP%]:hover   .editProfile[_ngcontent-%COMP%] {\n  display: block;\n  filter: blur(0.5);\n  background-color: rgba(0, 0, 0, 0.4);\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileImage[_ngcontent-%COMP%]   .editProfile[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  display: none;\n  position: absolute;\n  inset: 0;\n  z-index: 999;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileDetails[_ngcontent-%COMP%] {\n  padding-top: 2px;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileForm[_ngcontent-%COMP%], \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .changePasswordForm[_ngcontent-%COMP%] {\n  margin-top: 32px;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileForm[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%], \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .changePasswordForm[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileForm[_ngcontent-%COMP%]   .form-label[_ngcontent-%COMP%], \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .changePasswordForm[_ngcontent-%COMP%]   .form-label[_ngcontent-%COMP%] {\n  margin-bottom: 4px;\n  display: block;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .profileForm[_ngcontent-%COMP%]   .form-field[_ngcontent-%COMP%], \n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .changePasswordForm[_ngcontent-%COMP%]   .form-field[_ngcontent-%COMP%] {\n  font-family: "Poppins", sans-serif;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .activPlanWrapper[_ngcontent-%COMP%]   .planCard[_ngcontent-%COMP%] {\n  padding: 24px;\n  display: flex;\n  align-items: center;\n  background-color: #ECE4FC;\n  border: 1px solid #9973F0;\n  border-radius: 12px;\n  justify-content: space-between;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .languageWrapper[_ngcontent-%COMP%]   .instructionWrapper[_ngcontent-%COMP%]   .instructionTitle[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.dr-settings[_ngcontent-%COMP%]   mat-expansion-panel[_ngcontent-%COMP%]   .expension-panel-body[_ngcontent-%COMP%]   .languageWrapper[_ngcontent-%COMP%]   .instructionWrapper[_ngcontent-%COMP%]   .instructionDescription[_ngcontent-%COMP%] {\n  color: #827198;\n}\n.dr-settings[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%] {\n  background-color: #4121B3;\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 12px;\n  height: 44px;\n}\n.dr-settings[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #E3DFE7;\n}\n.dr-settings[_ngcontent-%COMP%]   .passwordValidationWrapper[_ngcontent-%COMP%] {\n  padding: 12px 0;\n}\n.dr-settings[_ngcontent-%COMP%]   .passwordValidationWrapper[_ngcontent-%COMP%]   .passwordValidationList[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n}\n.dr-settings[_ngcontent-%COMP%]   .passwordValidationWrapper[_ngcontent-%COMP%]   .passwordValidationListItem[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin-bottom: 4px;\n}\n.clinicalNotesWrapper[_ngcontent-%COMP%]   .select-group[_ngcontent-%COMP%] {\n  margin: 10px 0;\n}\n.clinicalNotesWrapper[_ngcontent-%COMP%]   .select-group[_ngcontent-%COMP%]   mat-select[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 600;\n  font-family: "popins", sans-serif;\n}\n.clinicalNotesWrapper[_ngcontent-%COMP%]   .select-group[_ngcontent-%COMP%]   .controlDescription[_ngcontent-%COMP%] {\n  color: #827198;\n}\n.changeConfirmationModal[_ngcontent-%COMP%] {\n  max-width: 480px;\n  margin: 0 auto;\n  background-color: #fff;\n  border-radius: 12px;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalHeader[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalBody[_ngcontent-%COMP%] {\n  padding: 24px;\n  border-top: 1px solid #E3DFE7;\n  border-bottom: 1px solid #E3DFE7;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalBody[_ngcontent-%COMP%]   .form-label[_ngcontent-%COMP%] {\n  margin-bottom: 6px;\n  display: block;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalBody[_ngcontent-%COMP%]   .changeInstruction[_ngcontent-%COMP%] {\n  color: #554864;\n  margin-top: 6px;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%] {\n  padding: 10px 24px;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .cancelBtn[_ngcontent-%COMP%] {\n  color: #4121B3;\n  padding: 8px 20px;\n  margin-right: 20px;\n}\n.changeConfirmationModal[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .updateBtn[_ngcontent-%COMP%] {\n  background-color: #4121B3;\n  color: #fff;\n  padding: 8px 20px;\n}\n@media screen and (max-width: 1024px) {\n  .settingPanelWrapper[_ngcontent-%COMP%] {\n    max-width: 500px !important;\n  }\n  .settingBtn[_ngcontent-%COMP%] {\n    width: 80% !important;\n  }\n}\n@media screen and (max-width: 768px) {\n  .arrow[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .settingPage[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .settingBtn[_ngcontent-%COMP%] {\n    max-width: 30% !important;\n  }\n  .settingButtons[_ngcontent-%COMP%] {\n    display: flex;\n    justify-content: start;\n    gap: 10px;\n    padding-top: 11px;\n  }\n  .btn-description[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .settingPanelWrapper[_ngcontent-%COMP%] {\n    padding-top: 15px !important;\n  }\n}'] });
var DrSettingsComponent = _DrSettingsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DrSettingsComponent, [{
    type: Component,
    args: [{ selector: "app-dr-settings", imports: [SharedModule, InitialsPipe], template: `<div class="dr-settings wrapper">\r
    <div class="container-fluid">\r
        <div class=" settingPage row">\r
            <div class="col-auto col-sm-auto col-md-3 col-lg-3 col-xl-3">\r
                <div class="settingoptionsWrapper">\r
                    <h1 class="headline-bold title">Settings & Help</h1>\r
                    <div class="settingButtons">\r
                        @for (item of settingOptions; track $index) {\r
                        <button class="settingBtn" (click)="enableActive($index)"\r
                            [ngClass]="activeIndex === $index ? 'active':''">\r
                            <div class="btnText">\r
                                <p class="body-medium mb-0 btn-text">{{item.label}}</p>\r
                                <p class="subtitle mb-0 btn-description">{{item.description}}</p>\r
                            </div>\r
                            <img class="arrow" src="../../../assets/icons/arrow-right.svg" />\r
                        </button>\r
                        }\r
                    </div>\r
\r
                </div>\r
            </div>\r
            <div class="col-12 col-sm-12 col-md-9 col-lg-9 col-xl-9">\r
\r
                @if(authService.loginRole === roles.ROLE_A){\r
                <div class="settingPanelWrapper">\r
                    @if(activeIndex === 0){\r
                    <ng-container>\r
                        <div class="profileInfoWrapper">\r
                            <mat-expansion-panel [expanded]="true">\r
                                <mat-expansion-panel-header>\r
                                    <mat-panel-title>AI Model's Information</mat-panel-title>\r
                                </mat-expansion-panel-header>\r
                                <div class="expension-panel-body">\r
\r
                                    <form class="profileForm" [formGroup]="modalForm">\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Audio AI Model</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <mat-select value="Healthorbit AI" formControlName="audioModal">\r
                                                    @if(audioAIModal.length){\r
                                                    @for (item of audioAIModal; track $index) {\r
                                                    <mat-option [value]="item.name">{{item?.name}}</mat-option>\r
                                                    }\r
                                                    }\r
                                                </mat-select>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Chat Completion AI\r
                                                Model</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <mat-select value="Healthorbit AI"\r
                                                    formControlName="chatCompletionModal">\r
                                                    @if(chatCompletionAIModal.length){\r
                                                    @for (item of chatCompletionAIModal; track $index) {\r
                                                    <mat-option [value]="item.name">{{item?.name}}</mat-option>\r
                                                    }\r
                                                    }\r
                                                </mat-select>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <button type="button" class="action-btn" (click)="updateAIModal()"\r
                                            [disabled]="modalForm.invalid">\r
                                            <p class="body-medium mb-0">Update</p>\r
                                        </button>\r
                                    </form>\r
                                </div>\r
                            </mat-expansion-panel>\r
                        </div>\r
                    </ng-container>\r
                    }\r
                    @if(activeIndex === 1){\r
                    <ng-container>\r
                        <div class="profileInfoWrapper">\r
                            <mat-expansion-panel [expanded]="true">\r
                                <mat-expansion-panel-header>\r
                                    <mat-panel-title>App Settings</mat-panel-title>\r
                                </mat-expansion-panel-header>\r
                                <div class="expension-panel-body">\r
\r
                                    <form class="profileForm" [formGroup]="appSetting">\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Maintenance Mode</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <mat-select formControlName="maintainance_mode"\r
                                                    placeholder="Select your maintenance mode here....">\r
                                                    <mat-option *ngFor="let item of maintainanceMode"\r
                                                        [value]="item.value">\r
                                                        {{ item.name }}\r
                                                    </mat-option>\r
                                                </mat-select>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Maintenance Mode\r
                                                Description</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100">\r
                                                <textarea matInput class="formControl  custom-scroll"\r
                                                    placeholder="Enter maintenance mode description ..."\r
                                                    formControlName="maintainance_mode_text"></textarea>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Android Version</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100">\r
                                                <textarea matInput class="formControl  custom-scroll"\r
                                                    placeholder="Enter android version...."\r
                                                    formControlName="android_version">   </textarea>\r
                                                <mat-checkbox class="example-margin"\r
                                                    formControlName="force_update_android">Force\r
                                                    Update</mat-checkbox>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">IOS Version</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100">\r
                                                <textarea matInput class="formControl  custom-scroll"\r
                                                    placeholder="Enter IOS version...."\r
                                                    formControlName="ios_version"></textarea>\r
                                                <mat-checkbox class="example-margin"\r
                                                    formControlName="force_update_ios">Force\r
                                                    Update</mat-checkbox>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Update Description</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100">\r
                                                <textarea matInput class="formControl  custom-scroll"\r
                                                    placeholder="Enter Updated description...."\r
                                                    formControlName="description"> </textarea>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <button type="button" class="action-btn" [disabled]="appSetting.invalid"\r
                                            (click)="appSettingUpdate()">\r
                                            <p class="body-medium mb-0">Submit</p>\r
                                        </button>\r
                                    </form>\r
                                </div>\r
                            </mat-expansion-panel>\r
                        </div>\r
                    </ng-container>\r
                    }\r
                </div>\r
                }@else if (authService.loginRole === roles.ROLE_D || authService.loginRole === roles.ROLE_N) {\r
                <div class="settingPanelWrapper">\r
                    @if(activeIndex === 0){\r
                    <ng-container>\r
                        <div class="profileInfoWrapper">\r
                            <mat-expansion-panel [expanded]="true">\r
                                <mat-expansion-panel-header>\r
                                    <mat-panel-title>Profile Info</mat-panel-title>\r
                                </mat-expansion-panel-header>\r
                                <div class="expension-panel-body">\r
                                    @if(settingDetails.userDetails.name){\r
                                    <div class="profileInfo">\r
                                        <div class="profileImage">\r
                                            <p class="heading-medium mb-0">{{settingDetails.userDetails.name! |\r
                                                initials}}</p>\r
                                        </div>\r
                                        <div class="profileDetails">\r
                                            <p class="headline-bold mb-0">{{settingDetails.userDetails.name}}</p>\r
                                            <p class="subtitle mb-0">{{settingDetails.userDetails.role}}, HealthOrbit\r
                                            </p>\r
                                            @if(settingDetails.userDetails.profileSpecialization){\r
                                            <p class="patientSymptoms m-0"\r
                                                [matTooltip]="settingDetails.userDetails.profileSpecialization.join(',')">\r
                                                @for (item of settingDetails.userDetails.profileSpecialization; track\r
                                                $index;let last = $last) {\r
                                                <span class="subtitle m-0">{{item}}{{last?'':','}} </span>\r
                                                }\r
                                            </p>\r
                                            }\r
                                        </div>\r
                                    </div>\r
                                    }\r
\r
                                    <form class="profileForm" [formGroup]="profileForm">\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Name</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <input type="text" matInput class="w-100" value="Aman Roy"\r
                                                    formControlName="name">\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Role</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <mat-select value="Doctor" formControlName="role">\r
                                                    <mat-option value="Doctor">Doctor</mat-option>\r
                                                </mat-select>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Specialization</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <mat-select value="Physical Medicine, Rehabilitation"\r
                                                    formControlName="specialization" multiple>\r
                                                    @for (item of specializations; track $index) {\r
                                                    <mat-option [value]="item?.id">{{item?.name}}</mat-option>\r
                                                    }\r
                                                </mat-select>\r
                                            </mat-form-field>\r
                                        </div>\r
\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Email</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <input type="email" matInput class="w-100" formControlName="email"\r
                                                    readonly>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Country</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <input type="country" [value]="countryName" formControlName="country" matInput class="w-100"\r
                                                    readonly>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Organization Name</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <input type="country" [value]="organisationName" formControlName="organisationName" matInput class="w-100"\r
                                                    readonly>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <button type="button" class="action-btn" (click)="openConfrmationDialog()"\r
                                            [disabled]="profileForm.invalid">\r
                                            <p class="body-medium mb-0">Update</p>\r
                                        </button>\r
                                    </form>\r
                                </div>\r
                            </mat-expansion-panel>\r
                            <mat-expansion-panel [expanded]="true">\r
                                <mat-expansion-panel-header>\r
                                    <mat-panel-title>Change Password</mat-panel-title>\r
                                </mat-expansion-panel-header>\r
                                <div class="expension-panel-body">\r
                                    <form class="changePasswordForm" [formGroup]="changePasswordForm">\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Current Password</mat-label>\r
                                            <mat-form-field appearance="outline" class="form-field">\r
                                                <input matInput placeholder="Enter password"\r
                                                    [type]="!isPasswordVisible ? 'password' : 'text'"\r
                                                    class="input-control" formControlName="current_password">\r
                                                <mat-icon matSuffix\r
                                                    (click)="isPasswordVisible = !isPasswordVisible">{{isPasswordVisible?\r
                                                    'visibility':'visibility_off'}} </mat-icon>\r
                                            </mat-form-field>\r
                                        </div>\r
\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">New Password</mat-label>\r
                                            <mat-form-field appearance="outline" class="form-field">\r
                                                <input matInput placeholder="Enter password"\r
                                                    [type]="!isNPasswordVisible ? 'password' : 'text'"\r
                                                    class="input-control" formControlName="new_password"\r
                                                    (input)="checkPasswordValidation($event)">\r
                                                <mat-icon matSuffix\r
                                                    (click)="isNPasswordVisible = !isNPasswordVisible">{{isNPasswordVisible?\r
                                                    'visibility':'visibility_off'}} </mat-icon>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="passwordValidationWrapper">\r
                                            <ul class="passwordValidationList">\r
                                                @for (validation of passwordValidationRule; track $index) {\r
                                                <li class="passwordValidationListItem">\r
                                                    <img [src]="validation.isValid ? '../../../assets/icons/tick-circle.svg' :'../../../assets/icons/validation.svg'"\r
                                                        alt="password validation" />\r
                                                    <p class="subtitle mb-0">{{validation.rule}}</p>\r
                                                </li>\r
                                                }\r
                                            </ul>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Confirm Password</mat-label>\r
                                            <mat-form-field appearance="outline" class="form-field">\r
                                                <input matInput placeholder="Enter password"\r
                                                    [type]="!isCPasswordVisible ? 'password' : 'text'"\r
                                                    class="input-control" formControlName="confirm_password">\r
                                                <mat-icon matSuffix\r
                                                    (click)="isCPasswordVisible = !isCPasswordVisible">{{isCPasswordVisible?\r
                                                    'visibility':'visibility_off'}} </mat-icon>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="passwordValidationWrapper">\r
                                            <ul class="passwordValidationList">\r
                                                <li class="passwordValidationListItem">\r
                                                    <img [src]="changePasswordForm.get('confirm_password')?.invalid ? '../../../assets/icons/validation.svg' : '../../../assets/icons/tick-circle.svg'"\r
                                                        alt="password validation" />\r
                                                    {{changePasswordForm.get('confirm_password')?.hasError('mustMatch')\r
                                                    ? 'Passwords do not match' : 'Passwords match'}}\r
                                                    <p class="subtitle mb-0">Matches with confirm new password</p>\r
                                                </li>\r
                                            </ul>\r
                                        </div>\r
                                        <button type="button" class="action-btn" [disabled]="changePasswordForm.invalid"\r
                                            (click)="updatePassword()">\r
                                            <p class="body-medium mb-0">Update</p>\r
                                        </button>\r
                                    </form>\r
                                </div>\r
                            </mat-expansion-panel>\r
                            <mat-expansion-panel [expanded]="true">\r
                                <mat-expansion-panel-header>\r
                                    <mat-panel-title>Active Plan</mat-panel-title>\r
                                </mat-expansion-panel-header>\r
                                <div class="expension-panel-body">\r
                                    <div class="activPlanWrapper">\r
                                        <div class="planCard">\r
                                            <div class="planInfo">\r
                                                <p class="planTitle headline-medium mb-0">Essentials</p>\r
                                                <p class="plandescription subtitle mb-0">Your Al assistant that will\r
                                                    give you valuable time to focus on patient hyper-care</p>\r
                                            </div>\r
                                            <p class="planType headline-bold mb-0">Free</p>\r
                                        </div>\r
                                    </div>\r
                                </div>\r
                            </mat-expansion-panel>\r
                        </div>\r
                    </ng-container>\r
                    }@else if(activeIndex === 1){\r
                    <ng-container>\r
                        <div class="clinicalNotesWrapper">\r
                            <mat-expansion-panel [expanded]="true">\r
                                <mat-expansion-panel-header>\r
                                    <mat-panel-title>Clinical Note Preferences</mat-panel-title>\r
                                </mat-expansion-panel-header>\r
                                <div class="expension-panel-body">\r
                                    <div class="d-flex gap-4 mb-3 justify-content-between align-items-center">\r
                                        <mat-label class="body-medium">Do you want to set a default\r
                                            template?</mat-label>\r
                                        <div class="button r m-0" id="button-1">\r
                                            <input type="checkbox" class="checkbox"\r
                                                (change)="setDefaultTemplate($event)" />\r
                                            <div class="knobs"></div>\r
                                            <div class="layer"></div>\r
                                        </div>\r
                                    </div>\r
                                    <div class="select-group">\r
                                        <div class="row">\r
                                            <div class="col-7">\r
                                                <mat-label>\r
                                                    <p class="body-medium mb-0">Select template </p>\r
                                                </mat-label>\r
                                            </div>\r
                                            <div class="col-5">\r
                                                <mat-select [value]="settingDetails.languageDetails.default_template"\r
                                                    (valueChange)="updateSetting('default_template',$event)"\r
                                                    [disabled]="!isDefaultChecked">\r
                                                    @for (template of templates; track $index) {\r
                                                    <mat-option [value]="template">{{template}}</mat-option>\r
                                                    }\r
                                                </mat-select>\r
                                            </div>\r
                                        </div>\r
                                    </div>\r
                                </div>\r
                            </mat-expansion-panel>\r
\r
                            <mat-expansion-panel [expanded]="true">\r
                                <mat-expansion-panel-header>\r
                                    <mat-panel-title>\r
                                        <div class="d-flex justify-content-between align-items-center">\r
                                            <p class="headline-medium mb-0">Language</p>\r
                                            <img src="../../../assets/icons/undo.svg" (click)="onUndoClick($event)" />\r
                                        </div>\r
                                    </mat-panel-title>\r
                                </mat-expansion-panel-header>\r
                                <div class="expension-panel-body">\r
                                    <div class="languageWrapper">\r
                                        <form [formGroup]="langugageForm">\r
                                            <div class="instructionWrapper">\r
                                                <p class="instructionTitle mb-0 subtitle-medium">Choose your preferred\r
                                                    input language(s)</p>\r
                                                <p class="instructionDescription subtitle ">HO.AI is capable of\r
                                                    understanding multilingual conversations between doctors and\r
                                                    patients, even when the discussion involves mixed languages or\r
                                                    refers to someone else's medical condition.</p>\r
                                            </div>\r
\r
                                            <div class="select-group">\r
                                                <div class="row align-items-center">\r
                                                    <div class="col-9">\r
                                                        <mat-label>\r
                                                            <p class="body-medium mb-0">Primary input language</p>\r
                                                            <p class="controlDescription">Select the langauage that you\r
                                                                primarily use for conversing with patients</p>\r
                                                        </mat-label>\r
                                                    </div>\r
                                                    <div class="col-3">\r
                                                        <mat-select\r
                                                            (valueChange)="updateSetting('primary_language', $event)"\r
                                                            formControlName="primary_language">\r
                                                            @for (language of languageList; track $index) {\r
                                                            <mat-option\r
                                                                [value]="language?.code">{{language?.name}}</mat-option>\r
                                                            }\r
                                                        </mat-select>\r
                                                    </div>\r
                                                </div>\r
                                            </div>\r
                                            <div class="select-group">\r
                                                <div class="row align-items-center">\r
                                                    <div class="col-9">\r
                                                        <mat-label>\r
                                                            <p class="body-medium mb-0">Secondary input language</p>\r
                                                            <p class="controlDescription">Select the language that you\r
                                                                may converse in while interacting with patients</p>\r
                                                        </mat-label>\r
                                                    </div>\r
                                                    <div class="col-3">\r
                                                        <mat-select\r
                                                            (valueChange)="updateSetting('secondary_language', $event)"\r
                                                            formControlName="secondary_language">\r
                                                            @for (language of languageList; track $index) {\r
                                                            <mat-option\r
                                                                [value]="language?.code">{{language?.name}}</mat-option>\r
                                                            }\r
                                                        </mat-select>\r
                                                    </div>\r
                                                </div>\r
                                            </div>\r
\r
\r
                                            <div class="instructionWrapper">\r
                                                <p class="instructionTitle mb-0 subtitle-medium">Choose your preferred\r
                                                    output language</p>\r
                                                <p class="instructionDescription subtitle ">Select the preferred\r
                                                    language for the output generated by AI</p>\r
                                            </div>\r
\r
                                            <div class="select-group">\r
                                                <div class="row align-items-center">\r
                                                    <div class="col-9">\r
                                                        <mat-label>\r
                                                            <p class="body-medium mb-0">Output language</p>\r
                                                            <p class="controlDescription">Choose your preferred language\r
                                                                for generating clinical notes</p>\r
                                                        </mat-label>\r
                                                    </div>\r
                                                    <div class="col-3">\r
                                                        <mat-select\r
                                                            (valueChange)="updateSetting('output_language', $event)"\r
                                                            formControlName="output_language">\r
                                                            @for (language of languageList; track $index) {\r
                                                            <mat-option\r
                                                                [value]="language?.code">{{language?.name}}</mat-option>\r
                                                            }\r
                                                        </mat-select>\r
                                                    </div>\r
                                                </div>\r
                                            </div>\r
\r
                                        </form>\r
                                    </div>\r
                                </div>\r
                            </mat-expansion-panel>\r
                        </div>\r
                    </ng-container>\r
                    }\r
                    @else if(activeIndex === 2){\r
                    <ng-container>\r
                        <div class="clinicalNotesWrapper">\r
                            <h1>This Features Will coming soon</h1>\r
                        </div>\r
                    </ng-container>\r
                    }\r
                </div>\r
                }@else if (authService.loginRole === roles.ROLE_O){\r
                <div class="settingPanelWrapper">\r
                    @if(activeIndex === 0){\r
                    <ng-container>\r
                        <div class="profileInfoWrapper">\r
                            <mat-expansion-panel [expanded]="true">\r
                                <mat-expansion-panel-header>\r
                                    <mat-panel-title>Organisation Info</mat-panel-title>\r
                                </mat-expansion-panel-header>\r
                                <div class="expension-panel-body">\r
                                    <div class="profileInfo">\r
                                        <div class="profileImage">\r
                                            @if(profileImageUrl){\r
                                            <img [src]="profileImageUrl" alt="profileImage" class="preview">\r
                                            }\r
                                            <input type="file" class="uploadProfile" (change)="uploadProfile($event)"\r
                                                #fileUpload />\r
                                            <button class="editProfile btn" [matMenuTriggerFor]="profileOption">\r
                                                <img src="assets/icons/editprofile.svg" alt="changeProfile" />\r
                                            </button>\r
                                            <mat-menu #profileOption="matMenu">\r
                                                <button mat-menu-item (click)="fileUpload.click()">\r
                                                    <p class="subtitle">Change Profile Picture</p>\r
                                                </button>\r
                                                <button mat-menu-item\r
                                                    (click)="profileImageUrl = ''; this.orgProfile = null;">\r
                                                    <p class="subtitle">Remove</p>\r
                                                </button>\r
                                            </mat-menu>\r
                                        </div>\r
                                    </div>\r
                                    <form class="profileForm" [formGroup]="organisationForm">\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Name</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <input type="text" matInput class="w-100" value="Aman Roy"\r
                                                    formControlName="name" placeholder="John Doe">\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Email</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <input type="email" matInput class="w-100" formControlName="email"\r
                                                    placeholder="johndoe@gmail.com" readonly>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Country</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <input type="country" [value]="countryName" matInput class="w-100"\r
                                                    readonly>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Organization Name</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <input type="country" [value]="organisationName" matInput class="w-100"\r
                                                    readonly>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Phone number</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <input type="number" matInput class="w-100" formControlName="number"\r
                                                    placeholder="johndoe@gmail.com">\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Address</mat-label>\r
                                            <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                <!-- <input type="email" matInput class="w-100"\r
                                                        formControlName="email"> -->\r
                                                <textarea matInput class="w-100" formControlName="address"\r
                                                    placeholder="121, New street, Maimi,USA"></textarea>\r
                                            </mat-form-field>\r
                                        </div>\r
\r
                                        <button type="button" class="action-btn" (click)="openConfrmationDialog()"\r
                                            [disabled]="organisationForm.invalid">\r
                                            <p class="body-medium mb-0">Update</p>\r
                                        </button>\r
                                    </form>\r
                                </div>\r
                            </mat-expansion-panel>\r
                            <mat-expansion-panel [expanded]="false">\r
                                <mat-expansion-panel-header>\r
                                    <mat-panel-title>Change Password</mat-panel-title>\r
                                </mat-expansion-panel-header>\r
                                <div class="expension-panel-body">\r
                                    <form class="changePasswordForm" [formGroup]="changePasswordForm">\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Current Password</mat-label>\r
                                            <mat-form-field appearance="outline" class="form-field">\r
                                                <input matInput placeholder="Enter password"\r
                                                    [type]="!isPasswordVisible ? 'password' : 'text'"\r
                                                    class="input-control" formControlName="current_password">\r
                                                <mat-icon matSuffix\r
                                                    (click)="isPasswordVisible = !isPasswordVisible">{{isPasswordVisible?\r
                                                    'visibility':'visibility_off'}} </mat-icon>\r
                                            </mat-form-field>\r
                                        </div>\r
\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">New Password</mat-label>\r
                                            <mat-form-field appearance="outline" class="form-field">\r
                                                <input matInput placeholder="Enter password"\r
                                                    [type]="!isNPasswordVisible ? 'password' : 'text'"\r
                                                    class="input-control" formControlName="new_password"\r
                                                    (input)="checkPasswordValidation($event)">\r
                                                <mat-icon matSuffix\r
                                                    (click)="isNPasswordVisible = !isNPasswordVisible">{{isNPasswordVisible?\r
                                                    'visibility':'visibility_off'}} </mat-icon>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="passwordValidationWrapper">\r
                                            <ul class="passwordValidationList">\r
                                                @for (validation of passwordValidationRule; track $index) {\r
                                                <li class="passwordValidationListItem">\r
                                                    <img [src]="validation.isValid ? '../../../assets/icons/tick-circle.svg' :'../../../assets/icons/validation.svg'"\r
                                                        alt="password validation" />\r
                                                    <p class="subtitle mb-0">{{validation.rule}}</p>\r
                                                </li>\r
                                                }\r
                                            </ul>\r
                                        </div>\r
                                        <div class="form-group">\r
                                            <mat-label class="body-medium form-label">Confirm Password</mat-label>\r
                                            <mat-form-field appearance="outline" class="form-field">\r
                                                <input matInput placeholder="Enter password"\r
                                                    [type]="!isCPasswordVisible ? 'password' : 'text'"\r
                                                    class="input-control" formControlName="confirm_password">\r
                                                <mat-icon matSuffix\r
                                                    (click)="isCPasswordVisible = !isCPasswordVisible">{{isCPasswordVisible?\r
                                                    'visibility':'visibility_off'}} </mat-icon>\r
                                            </mat-form-field>\r
                                        </div>\r
                                        <div class="passwordValidationWrapper">\r
                                            <ul class="passwordValidationList">\r
                                                <li class="passwordValidationListItem">\r
                                                    <img [src]="changePasswordForm.get('confirm_password')?.invalid ? '../../../assets/icons/validation.svg' : '../../../assets/icons/tick-circle.svg'"\r
                                                        alt="password validation" />\r
                                                    {{changePasswordForm.get('confirm_password')?.hasError('mustMatch')\r
                                                    ? 'Passwords do not match' : 'Passwords match'}}\r
                                                    <p class="subtitle mb-0">Matches with confirm new password</p>\r
                                                </li>\r
                                            </ul>\r
                                        </div>\r
                                        <button type="button" class="action-btn" [disabled]="changePasswordForm.invalid"\r
                                            (click)="updatePassword()">\r
                                            <p class="body-medium mb-0">Update</p>\r
                                        </button>\r
                                    </form>\r
                                </div>\r
                            </mat-expansion-panel>\r
                        </div>\r
                    </ng-container>\r
                    }@else if(activeIndex === 1){\r
                    <ng-container>\r
                        <div class="clinicalNotesWrapper">\r
                            <mat-expansion-panel [expanded]="true">\r
                                <mat-expansion-panel-header>\r
                                    <mat-panel-title>Clinical Note Preferences</mat-panel-title>\r
                                </mat-expansion-panel-header>\r
                                <div class="expension-panel-body">\r
                                    <div class="d-flex gap-4 mb-3 justify-content-between align-items-center">\r
                                        <mat-label class="body-medium">Do you want to set a default\r
                                            template?</mat-label>\r
                                        <div class="button r m-0" id="button-1">\r
                                            <input type="checkbox" class="checkbox"\r
                                                (change)="setDefaultTemplate($event)" />\r
                                            <div class="knobs"></div>\r
                                            <div class="layer"></div>\r
                                        </div>\r
                                    </div>\r
                                    <div class="select-group">\r
                                        <div class="row">\r
                                            <div class="col-7">\r
                                                <mat-label>\r
                                                    <p class="body-medium mb-0">Select template </p>\r
                                                </mat-label>\r
                                            </div>\r
                                            <div class="col-5">\r
                                                <mat-select [value]="settingDetails.languageDetails.default_template"\r
                                                    (valueChange)="updateSetting('default_template',$event)"\r
                                                    [disabled]="!isDefaultChecked">\r
                                                    @for (template of templates; track $index) {\r
                                                    <mat-option [value]="template">{{template}}</mat-option>\r
                                                    }\r
                                                </mat-select>\r
                                            </div>\r
                                        </div>\r
                                    </div>\r
                                </div>\r
                            </mat-expansion-panel>\r
\r
                            <mat-expansion-panel [expanded]="true">\r
                                <mat-expansion-panel-header>\r
                                    <mat-panel-title>\r
                                        <div class="d-flex justify-content-between align-items-center">\r
                                            <p class="headline-medium mb-0">Language</p>\r
                                            <img src="../../../assets/icons/undo.svg" (click)="onUndoClick($event)" />\r
                                        </div>\r
                                    </mat-panel-title>\r
                                </mat-expansion-panel-header>\r
                                <div class="expension-panel-body">\r
                                    <div class="languageWrapper">\r
                                        <form [formGroup]="langugageForm">\r
                                            <div class="instructionWrapper">\r
                                                <p class="instructionTitle mb-0 subtitle-medium">Choose your preferred\r
                                                    input language(s)</p>\r
                                                <p class="instructionDescription subtitle ">HO.AI is capable of\r
                                                    understanding multilingual conversations between doctors and\r
                                                    patients, even when the discussion involves mixed languages or\r
                                                    refers to someone else's medical condition.</p>\r
                                            </div>\r
\r
                                            <div class="select-group">\r
                                                <div class="row align-items-center">\r
                                                    <div class="col-9">\r
                                                        <mat-label>\r
                                                            <p class="body-medium mb-0">Primary input language</p>\r
                                                            <p class="controlDescription">Select the langauage that you\r
                                                                primarily use for conversing with patients</p>\r
                                                        </mat-label>\r
                                                    </div>\r
                                                    <div class="col-3">\r
                                                        <mat-select\r
                                                            (valueChange)="updateSetting('primary_language', $event)"\r
                                                            formControlName="primary_language">\r
                                                            @for (language of languageList; track $index) {\r
                                                            <mat-option\r
                                                                [value]="language?.code">{{language?.name}}</mat-option>\r
                                                            }\r
                                                        </mat-select>\r
                                                    </div>\r
                                                </div>\r
                                            </div>\r
                                            <div class="select-group">\r
                                                <div class="row align-items-center">\r
                                                    <div class="col-9">\r
                                                        <mat-label>\r
                                                            <p class="body-medium mb-0">Secondary input language</p>\r
                                                            <p class="controlDescription">Select the language that you\r
                                                                may converse in while interacting with patients</p>\r
                                                        </mat-label>\r
                                                    </div>\r
                                                    <div class="col-3">\r
                                                        <mat-select\r
                                                            (valueChange)="updateSetting('secondary_language', $event)"\r
                                                            formControlName="secondary_language">\r
                                                            @for (language of languageList; track $index) {\r
                                                            <mat-option\r
                                                                [value]="language?.code">{{language?.name}}</mat-option>\r
                                                            }\r
                                                        </mat-select>\r
                                                    </div>\r
                                                </div>\r
                                            </div>\r
\r
\r
                                            <div class="instructionWrapper">\r
                                                <p class="instructionTitle mb-0 subtitle-medium">Choose your preferred\r
                                                    output language</p>\r
                                                <p class="instructionDescription subtitle ">Select the preferred\r
                                                    language for the output generated by AI</p>\r
                                            </div>\r
\r
                                            <div class="select-group">\r
                                                <div class="row align-items-center">\r
                                                    <div class="col-9">\r
                                                        <mat-label>\r
                                                            <p class="body-medium mb-0">Output language</p>\r
                                                            <p class="controlDescription">Choose your preferred language\r
                                                                for generating clinical notes</p>\r
                                                        </mat-label>\r
                                                    </div>\r
                                                    <div class="col-3">\r
                                                        <mat-select\r
                                                            (valueChange)="updateSetting('output_language', $event)"\r
                                                            formControlName="output_language">\r
                                                            @for (language of languageList; track $index) {\r
                                                            <mat-option\r
                                                                [value]="language?.code">{{language?.name}}</mat-option>\r
                                                            }\r
                                                        </mat-select>\r
                                                    </div>\r
                                                </div>\r
                                            </div>\r
\r
                                        </form>\r
                                    </div>\r
                                </div>\r
                            </mat-expansion-panel>\r
                        </div>\r
                    </ng-container>\r
                    }\r
                    @else if(activeIndex === 2){\r
                    <ng-container>\r
                        <div class="clinicalNotesWrapper">\r
                            <h1>This Features Will coming soon</h1>\r
                        </div>\r
                    </ng-container>\r
                    }\r
                </div>\r
                }\r
            </div>\r
        </div>\r
    </div>\r
</div>\r
\r
\r
\r
<ng-template #changeConfirmationModal>\r
    <div class="changeConfirmationModal">\r
        <div class="modalHeader d-flex justify-content-between align-items-center">\r
            <p class="headline-medium">Confirmation </p>\r
            <button class="btn" (click)="modalRef.close()"><img src="../../../assets/icons/close.svg" /></button>\r
        </div>\r
        <div class="modalBody">\r
            <div class="form-group">\r
                <mat-label class="body-medium form-label">Enter HealthOrbit password</mat-label>\r
                <mat-form-field appearance="outline" class="form-field">\r
                    <input matInput placeholder="Enter password" [type]="!isCPasswordVisible ? 'password' : 'text'"\r
                        class="input-control" #confirmationPassword>\r
                    <mat-icon matSuffix (click)="isCPasswordVisible = !isCPasswordVisible">{{isCPasswordVisible?\r
                        'visibility':'visibility_off'}} </mat-icon>\r
                </mat-form-field>\r
            </div>\r
            <p class="subtitle changeInstruction">To update your details, please confirm your HealthOrbit\r
                password.</p>\r
        </div>\r
        <div class="modalFooter">\r
            <div class="ctaWrapper">\r
                <button class="cancelBtn btn" (click)="modalRef.close()">\r
                    <p class="body-medium mb-0">Cancel</p>\r
                </button>\r
                <button class="updateBtn btn" (click)="updateChanges()" [disabled]="!confirmationPassword.value">\r
                    <p class="body-medium mb-0">Update</p>\r
                </button>\r
            </div>\r
        </div>\r
    </div>\r
</ng-template>`, styles: ['/* src/app/doctor-conversation/dr-settings/dr.settings.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.dr-settings mat-expansion-panel mat-expansion-panel-header mat-panel-title,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium,\n.dr-settings mat-expansion-panel mat-expansion-panel-header mat-panel-title {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-700,\n.font42-500 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-700,\n.font35-500 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-700,\n.font29-500 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-700,\n.font24-500 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-bold,\n.headline-medium,\n.dr-settings mat-expansion-panel mat-expansion-panel-header mat-panel-title {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium,\n.dr-settings mat-expansion-panel mat-expansion-panel-header mat-panel-title {\n  font-weight: 500;\n}\n.body,\n.body-bold,\n.body-medium {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.dr-settings {\n  height: 100%;\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n.dr-settings .settingoptionsWrapper {\n  margin-top: 18px;\n  position: sticky;\n  top: 0;\n  z-index: 999;\n}\n.dr-settings .settingoptionsWrapper .title {\n  color: #A5666C;\n  margin-top: 18px;\n}\n.dr-settings .settingoptionsWrapper .settingBtn {\n  width: 100%;\n  border: 1px solid #EAE7EE;\n  background: transparent;\n  border-radius: 12px;\n  padding: 12px;\n  text-align: left;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 6px;\n}\n.dr-settings .settingoptionsWrapper .settingBtn.active {\n  background-color: #ECE4FC;\n  border: 1px solid #9973F0;\n}\n.dr-settings .settingoptionsWrapper .settingBtn.active .btn-text {\n  color: #592DE8;\n}\n.dr-settings .settingoptionsWrapper .settingBtn.active .btn-description {\n  color: #554864;\n}\n.dr-settings .settingPanelWrapper {\n  max-width: 720px;\n  margin: 0 auto;\n  padding-top: 43px;\n}\n.dr-settings mat-expansion-panel {\n  margin-bottom: 12px;\n  box-shadow: none;\n  border: 1px solid #E3DFE7;\n  border-radius: 12px;\n}\n.dr-settings mat-expansion-panel mat-expansion-panel-header {\n  border-bottom: 1px solid #E3DFE7;\n  border-bottom-right-radius: 0px;\n  border-bottom-left-radius: 0px;\n}\n.dr-settings mat-expansion-panel mat-expansion-panel-header mat-panel-title {\n  color: #A5666C;\n  font-family: "Poppins", sans-serif;\n}\n.dr-settings mat-expansion-panel mat-expansion-panel-header mat-panel-title div {\n  width: 100%;\n}\n.dr-settings mat-expansion-panel .expension-panel-body {\n  padding: 24px 0;\n  font-family: "Poppins", sans-serif;\n}\n.dr-settings mat-expansion-panel .expension-panel-body .profileInfo {\n  display: flex;\n  gap: 10px;\n  align-items: flex-start;\n}\n.dr-settings mat-expansion-panel .expension-panel-body .profileImage {\n  min-width: 75px;\n  height: 75px;\n  background:\n    linear-gradient(\n      135.63deg,\n      #271465 28.7%,\n      #BCA1F4 119.11%);\n  border: 2px solid var(--Neutral-50, #FCFCFD);\n  box-shadow: 0px 25px 40px -10px rgba(0, 0, 0, 0.1607843137);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  position: relative;\n}\n.dr-settings mat-expansion-panel .expension-panel-body .profileImage:is(.editProfile),\n.dr-settings mat-expansion-panel .expension-panel-body .profileImage:has(.preview) {\n  background: #fff !important;\n}\n.dr-settings mat-expansion-panel .expension-panel-body .profileImage .preview {\n  object-fit: contain !important;\n  height: 100%;\n  border-radius: 50%;\n  width: 100%;\n}\n.dr-settings mat-expansion-panel .expension-panel-body .profileImage .uploadProfile {\n  position: absolute;\n  inset: 0;\n  opacity: 0;\n}\n.dr-settings mat-expansion-panel .expension-panel-body .profileImage:hover .editProfile {\n  display: block;\n  filter: blur(0.5);\n  background-color: rgba(0, 0, 0, 0.4);\n}\n.dr-settings mat-expansion-panel .expension-panel-body .profileImage .editProfile {\n  width: 100%;\n  height: 100%;\n  border-radius: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  display: none;\n  position: absolute;\n  inset: 0;\n  z-index: 999;\n}\n.dr-settings mat-expansion-panel .expension-panel-body .profileDetails {\n  padding-top: 2px;\n}\n.dr-settings mat-expansion-panel .expension-panel-body .profileForm,\n.dr-settings mat-expansion-panel .expension-panel-body .changePasswordForm {\n  margin-top: 32px;\n}\n.dr-settings mat-expansion-panel .expension-panel-body .profileForm .form-group,\n.dr-settings mat-expansion-panel .expension-panel-body .changePasswordForm .form-group {\n  margin-bottom: 12px;\n}\n.dr-settings mat-expansion-panel .expension-panel-body .profileForm .form-label,\n.dr-settings mat-expansion-panel .expension-panel-body .changePasswordForm .form-label {\n  margin-bottom: 4px;\n  display: block;\n}\n.dr-settings mat-expansion-panel .expension-panel-body .profileForm .form-field,\n.dr-settings mat-expansion-panel .expension-panel-body .changePasswordForm .form-field {\n  font-family: "Poppins", sans-serif;\n}\n.dr-settings mat-expansion-panel .expension-panel-body .activPlanWrapper .planCard {\n  padding: 24px;\n  display: flex;\n  align-items: center;\n  background-color: #ECE4FC;\n  border: 1px solid #9973F0;\n  border-radius: 12px;\n  justify-content: space-between;\n}\n.dr-settings mat-expansion-panel .expension-panel-body .languageWrapper .instructionWrapper .instructionTitle {\n  color: #A5666C;\n}\n.dr-settings mat-expansion-panel .expension-panel-body .languageWrapper .instructionWrapper .instructionDescription {\n  color: #827198;\n}\n.dr-settings .action-btn {\n  background-color: #4121B3;\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 12px;\n  height: 44px;\n}\n.dr-settings .action-btn:disabled {\n  background-color: #E3DFE7;\n}\n.dr-settings .passwordValidationWrapper {\n  padding: 12px 0;\n}\n.dr-settings .passwordValidationWrapper .passwordValidationList {\n  list-style: none;\n  padding: 0;\n}\n.dr-settings .passwordValidationWrapper .passwordValidationListItem {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin-bottom: 4px;\n}\n.clinicalNotesWrapper .select-group {\n  margin: 10px 0;\n}\n.clinicalNotesWrapper .select-group mat-select {\n  font-size: 1.4rem;\n  font-weight: 600;\n  font-family: "popins", sans-serif;\n}\n.clinicalNotesWrapper .select-group .controlDescription {\n  color: #827198;\n}\n.changeConfirmationModal {\n  max-width: 480px;\n  margin: 0 auto;\n  background-color: #fff;\n  border-radius: 12px;\n}\n.changeConfirmationModal .modalHeader {\n  padding: 10px 12px;\n}\n.changeConfirmationModal .modalBody {\n  padding: 24px;\n  border-top: 1px solid #E3DFE7;\n  border-bottom: 1px solid #E3DFE7;\n}\n.changeConfirmationModal .modalBody .form-label {\n  margin-bottom: 6px;\n  display: block;\n}\n.changeConfirmationModal .modalBody .changeInstruction {\n  color: #554864;\n  margin-top: 6px;\n}\n.changeConfirmationModal .modalFooter {\n  padding: 10px 24px;\n}\n.changeConfirmationModal .modalFooter .ctaWrapper {\n  text-align: right;\n}\n.changeConfirmationModal .modalFooter .ctaWrapper .cancelBtn {\n  color: #4121B3;\n  padding: 8px 20px;\n  margin-right: 20px;\n}\n.changeConfirmationModal .modalFooter .ctaWrapper .updateBtn {\n  background-color: #4121B3;\n  color: #fff;\n  padding: 8px 20px;\n}\n@media screen and (max-width: 1024px) {\n  .settingPanelWrapper {\n    max-width: 500px !important;\n  }\n  .settingBtn {\n    width: 80% !important;\n  }\n}\n@media screen and (max-width: 768px) {\n  .arrow {\n    display: none;\n  }\n  .settingPage {\n    flex-direction: column;\n  }\n  .settingBtn {\n    max-width: 30% !important;\n  }\n  .settingButtons {\n    display: flex;\n    justify-content: start;\n    gap: 10px;\n    padding-top: 11px;\n  }\n  .btn-description {\n    display: none;\n  }\n  .settingPanelWrapper {\n    padding-top: 15px !important;\n  }\n}\n'] }]
  }], null, { changeConfirmationModal: [{
    type: ViewChild,
    args: ["changeConfirmationModal", { static: true }]
  }], confirmationPassword: [{
    type: ViewChild,
    args: ["confirmationPassword"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrSettingsComponent, { className: "DrSettingsComponent", filePath: "src/app/doctor-conversation/dr-settings/dr.settings.component.ts", lineNumber: 25 });
})();
export {
  DrSettingsComponent
};
