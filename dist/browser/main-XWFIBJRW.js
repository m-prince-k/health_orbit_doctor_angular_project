import {
  provideToastr
} from "./chunk-63A535P5.js";
import {
  roleGuard
} from "./chunk-QUCTA4YJ.js";
import {
  CookieComponent,
  PendoService
} from "./chunk-BDZT5QS7.js";
import {
  HeaderComponent
} from "./chunk-W6KELX2K.js";
import "./chunk-G3IF7JRF.js";
import "./chunk-HHEVPOTA.js";
import {
  CommonService
} from "./chunk-DI32CTKY.js";
import {
  DateAdapter,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  MAT_DATE_LOCALE,
  MatAutocomplete,
  MatAutocompleteTrigger,
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
  MatDialog,
  MatFormField,
  MatHint,
  MatIcon,
  MatInput,
  MatLabel,
  MatOption,
  MatRadioButton,
  MatRadioGroup,
  MatSuffix,
  MatTooltip,
  NativeDateAdapter,
  NgControlStatus,
  NgControlStatusGroup,
  SharedModule,
  ToasterService,
  provideNativeDateAdapter,
  ɵNgNoValidate
} from "./chunk-B2CTN77N.js";
import "./chunk-U2OHEHOU.js";
import {
  AuthService,
  EncryptionService
} from "./chunk-FIL5LHZH.js";
import {
  DomRendererFactory2,
  Router,
  RouterOutlet,
  bootstrapApplication,
  environment,
  provideHttpClient,
  provideRouter,
  withInterceptors,
  withRouterConfig
} from "./chunk-RGVM6YLI.js";
import {
  DOCUMENT
} from "./chunk-IM4TJEU5.js";
import {
  ANIMATION_MODULE_TYPE,
  ChangeDetectionScheduler,
  ChangeDetectorRef,
  Injectable,
  InjectionToken,
  NgZone,
  Renderer2,
  RendererFactory2,
  RuntimeError,
  catchError,
  finalize,
  inject,
  makeEnvironmentProviders,
  performanceMarkFeature,
  setClassMetadata,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵinvalidFactory,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵviewQuery
} from "./chunk-5IRMTUZH.js";
import "./chunk-CIDBZ36H.js";

// src/app/shared/guards/auth.guard.ts
var authGuard = (route, state) => {
  const router = inject(Router);
  const encryptionService = inject(EncryptionService);
  const loggedInUser = encryptionService.getDecryptedData("token");
  if (loggedInUser) {
    return true;
  }
  router.navigateByUrl("/login");
  return false;
};

// src/app/shared/components/profile/admin-profile/admin-profile.component.ts
function AdminProfileComponent_For_103_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const language_r2 = ctx.$implicit;
    \u0275\u0275property("value", language_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(language_r2);
  }
}
var _AdminProfileComponent = class _AdminProfileComponent {
  constructor(encryptionService, fb) {
    this.encryptionService = encryptionService;
    this.fb = fb;
    this.profileUrls = "";
    this.userLanguage = ["English", "Hindi"];
    this.userData = this.encryptionService.getDecryptedData("userData");
  }
  ngOnInit() {
    this.inicialiseForm();
    this.pattchForm();
  }
  onSelectFile(event) {
    const file = event?.target?.files;
    if (file && file[0]) {
      const filesAmount = file?.length;
      for (let i = 0; i < filesAmount; i++) {
        const reader = new FileReader();
        reader.onload = (event2) => {
          this.profileUrls = event2?.target?.result;
        };
        reader.readAsDataURL(event.target.files[i]);
      }
    }
  }
  inicialiseForm() {
    this.BasicInformation = this.fb.group({
      full_name: [""],
      gender: [""],
      birth_date: [""],
      address: [""],
      city: [""],
      state: [""],
      country: [""],
      zipcode: [""]
    });
    this.AccountData = this.fb.group({
      email: [""],
      phone_number: [""],
      language: [""]
    });
  }
  pattchForm() {
    this.BasicInformation.patchValue({
      full_name: this.userData?.full_name,
      gender: this.userData?.gender,
      birth_date: this.userData?.date_of_birth,
      address: this.userData?.address,
      city: this.userData?.city,
      state: this.userData?.state,
      country: this.userData?.country,
      zipcode: this.userData?.zipcode
    });
    this.AccountData.patchValue({
      email: this.userData?.email,
      phone_number: this.userData?.phone_number,
      language: this.userData?.language
    });
  }
};
_AdminProfileComponent.\u0275fac = function AdminProfileComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdminProfileComponent)(\u0275\u0275directiveInject(EncryptionService), \u0275\u0275directiveInject(FormBuilder));
};
_AdminProfileComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminProfileComponent, selectors: [["app-admin-profile"]], standalone: true, features: [\u0275\u0275ProvidersFeature([provideNativeDateAdapter()]), \u0275\u0275StandaloneFeature], decls: 104, vars: 8, consts: [["dobPicker", ""], ["auto", "matAutocomplete"], [1, "homeLayout"], [1, "header"], [1, "container-fluid", "profile", "mt-3", "d-flex", "gap-4"], [1, "profile-detail", "box-sadow-ui"], [1, "profile-image"], ["for", "uploader"], ["type", "file", "multiple", "", "hidden", "", "id", "uploader", "accept", "image/jpeg, image/png, image/jpg", 3, "change"], ["alt", "profile", 3, "src"], [1, "profile-name", "text-center"], [1, "mb-0", "mt-2"], [1, "mt-2"], [1, "box-sadow-ui"], [1, "d-flex", "justify-content-between", "edit-profile"], ["matTooltip", "Edit", "matTooltipPosition", "above"], [3, "formGroup"], [1, "d-flex", "align-items-center", "flex-wrap", "justify-content-around"], [1, "form-group", "my-2", "d-flex", "flex-column"], [1, "control-label"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "", "formControlName", "full_name", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "address", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "city", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "state", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "country", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "zipcode", 1, "input-control"], ["appearance", "outline", 1, "form-field", "date-picker"], ["matInput", "", "formControlName", "birth_date", 1, "custom-input-height", 3, "matDatepicker"], ["matIconSuffix", "", 3, "for"], ["formControlName", "gender", 1, "d-flex"], ["color", "primary", "value", "male"], ["color", "primary", "value", "female"], ["color", "primary", "value", "other"], [1, "box-sadow-ui", 2, "width", "40%"], ["matTooltip", "Edit"], ["matInput", "", "placeholder", "", "formControlName", "email", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "phone_number", 1, "input-control"], ["type", "text", "placeholder", "", "matInput", "", "formControlName", "language", 3, "matAutocomplete"], ["autoActiveFirstOption", ""], [3, "value"]], template: function AdminProfileComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
    \u0275\u0275element(2, "app-header");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 4)(4, "div", 5)(5, "div", 6)(6, "label", 7)(7, "mat-icon");
    \u0275\u0275text(8, "border_color");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "input", 8);
    \u0275\u0275listener("change", function AdminProfileComponent_Template_input_change_9_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onSelectFile($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "img", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 10)(12, "h4", 11)(13, "strong");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "h6", 12)(16, "strong");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(18, "div", 13)(19, "div", 14)(20, "h4");
    \u0275\u0275text(21, "Basic Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "mat-icon", 15);
    \u0275\u0275text(23, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "form", 16)(25, "div", 17)(26, "div", 18)(27, "mat-label", 19);
    \u0275\u0275text(28, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "mat-form-field", 20);
    \u0275\u0275element(30, "input", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 18)(32, "mat-label", 19);
    \u0275\u0275text(33, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "mat-form-field", 20);
    \u0275\u0275element(35, "input", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 18)(37, "mat-label", 19);
    \u0275\u0275text(38, "City");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "mat-form-field", 20);
    \u0275\u0275element(40, "input", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 18)(42, "mat-label", 19);
    \u0275\u0275text(43, "State");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "mat-form-field", 20);
    \u0275\u0275element(45, "input", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 18)(47, "mat-label", 19);
    \u0275\u0275text(48, "Country");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "mat-form-field", 20);
    \u0275\u0275element(50, "input", 25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div", 18)(52, "mat-label", 19);
    \u0275\u0275text(53, "Zipcode");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "mat-form-field", 20);
    \u0275\u0275element(55, "input", 26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div", 18)(57, "mat-label", 19);
    \u0275\u0275text(58, "Date of Birth");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "mat-form-field", 27);
    \u0275\u0275element(60, "input", 28);
    \u0275\u0275elementStart(61, "mat-hint");
    \u0275\u0275text(62, "MM/DD/YYYY");
    \u0275\u0275elementEnd();
    \u0275\u0275element(63, "mat-datepicker-toggle", 29)(64, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(66, "div", 18)(67, "mat-label", 19);
    \u0275\u0275text(68, "Gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "div")(70, "mat-radio-group", 30)(71, "mat-radio-button", 31);
    \u0275\u0275text(72, "Male");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "mat-radio-button", 32);
    \u0275\u0275text(74, "Female");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "mat-radio-button", 33);
    \u0275\u0275text(76, "Other");
    \u0275\u0275elementEnd()()()()()()();
    \u0275\u0275elementStart(77, "div", 34)(78, "div", 14)(79, "h4");
    \u0275\u0275text(80, "Account Data");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "mat-icon", 35);
    \u0275\u0275text(82, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(83, "form", 16)(84, "div", 17)(85, "div", 18)(86, "mat-label", 19);
    \u0275\u0275text(87, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "mat-form-field", 20);
    \u0275\u0275element(89, "input", 36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(90, "div", 18)(91, "mat-label", 19);
    \u0275\u0275text(92, "Phone number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "mat-form-field", 20);
    \u0275\u0275element(94, "input", 37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(95, "div", 18)(96, "mat-label", 19);
    \u0275\u0275text(97, "Language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "mat-form-field", 20);
    \u0275\u0275element(99, "input", 38);
    \u0275\u0275elementStart(100, "mat-autocomplete", 39, 1);
    \u0275\u0275repeaterCreate(102, AdminProfileComponent_For_103_Template, 2, 2, "mat-option", 40, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()()()()()()();
  }
  if (rf & 2) {
    const dobPicker_r3 = \u0275\u0275reference(65);
    const auto_r4 = \u0275\u0275reference(101);
    \u0275\u0275advance(10);
    \u0275\u0275property("src", ctx.profileUrls ? ctx.profileUrls : (ctx.userData == null ? null : ctx.userData.profile_file) ? ctx.userData == null ? null : ctx.userData.profile_file : "assets/image/profile/profile.jpg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx.userData == null ? null : ctx.userData.full_name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.userData == null ? null : ctx.userData.email);
    \u0275\u0275advance(7);
    \u0275\u0275property("formGroup", ctx.BasicInformation);
    \u0275\u0275advance(36);
    \u0275\u0275property("matDatepicker", dobPicker_r3);
    \u0275\u0275advance(3);
    \u0275\u0275property("for", dobPicker_r3);
    \u0275\u0275advance(20);
    \u0275\u0275property("formGroup", ctx.AccountData);
    \u0275\u0275advance(16);
    \u0275\u0275property("matAutocomplete", auto_r4);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx.userLanguage);
  }
}, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatHint, MatSuffix, MatIcon, MatRadioGroup, MatRadioButton, MatOption, MatTooltip, MatAutocomplete, MatAutocompleteTrigger, MatDatepicker, MatDatepickerInput, MatDatepickerToggle, HeaderComponent], styles: ["\n\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%] {\n  width: 40%;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%] {\n  width: 8.75rem;\n  height: 8.75rem;\n  margin: auto;\n  position: relative;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0px;\n  right: 0px;\n  cursor: pointer;\n  background: transparent;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  width: 100%;\n  border: 2px solid #fff;\n  height: 100%;\n  display: flex;\n  transition: all ease 1s;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: #ffc2c2;\n  display: none;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.2509803922);\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  display: block;\n}\n.box-sadow-ui[_ngcontent-%COMP%] {\n  background: #fff;\n  transition: 0.5s;\n  border: 0;\n  border-radius: 0.55rem;\n  width: 100%;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.34);\n  padding: 16px;\n  height: fit-content;\n}\n.box-sadow-ui[_ngcontent-%COMP%]:hover   .edit-profile[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  display: block;\n}\nmat-form-field.form-field[_ngcontent-%COMP%] {\n  --mat-form-field-container-height: 40px;\n  --mat-form-field-container-vertical-padding: 8px;\n  max-width: 200px !important;\n}\n  mat-form-field .mat-mdc-text-field-wrapper {\n  height: 40px !important;\n}\n  mat-form-field .mat-mdc-text-field-wrapper .mat-mdc-button-base {\n  --mdc-icon-button-state-layer-size: 40px !important;\n  padding: 0px !important;\n}\n.edit-profile[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  display: none;\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  cursor: pointer;\n}"], changeDetection: 0 });
var AdminProfileComponent = _AdminProfileComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminProfileComponent, { className: "AdminProfileComponent", filePath: "src\\app\\shared\\components\\profile\\admin-profile\\admin-profile.component.ts", lineNumber: 17 });
})();

// src/app/shared/components/profile/org-profile/org-profile.component.ts
function OrgProfileComponent_For_103_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const language_r2 = ctx.$implicit;
    \u0275\u0275property("value", language_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(language_r2);
  }
}
var _OrgProfileComponent = class _OrgProfileComponent {
  constructor(encryptionService, fb) {
    this.encryptionService = encryptionService;
    this.fb = fb;
    this.profileUrls = "";
    this.userLanguage = ["English", "Hindi"];
    this.userData = this.encryptionService.getDecryptedData("userData");
  }
  ngOnInit() {
    this.inicialiseForm();
    this.pattchForm();
  }
  onSelectFile(event) {
    const file = event?.target?.files;
    if (file && file[0]) {
      const filesAmount = file?.length;
      for (let i = 0; i < filesAmount; i++) {
        const reader = new FileReader();
        reader.onload = (event2) => {
          this.profileUrls = event2?.target?.result;
        };
        reader.readAsDataURL(event.target.files[i]);
      }
    }
  }
  inicialiseForm() {
    this.BasicInformation = this.fb.group({
      full_name: [""],
      gender: [""],
      birth_date: [""],
      address: [""],
      city: [""],
      state: [""],
      country: [""],
      zipcode: [""]
    });
    this.AccountData = this.fb.group({
      email: [""],
      phone_number: [""],
      language: [""]
    });
  }
  pattchForm() {
    this.BasicInformation.patchValue({
      full_name: this.userData?.full_name,
      gender: this.userData?.gender,
      birth_date: this.userData?.date_of_birth,
      address: this.userData?.address,
      city: this.userData?.city,
      state: this.userData?.state,
      country: this.userData?.country,
      zipcode: this.userData?.zipcode
    });
    this.AccountData.patchValue({
      email: this.userData?.email,
      phone_number: this.userData?.phone_number,
      language: this.userData?.language
    });
  }
};
_OrgProfileComponent.\u0275fac = function OrgProfileComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _OrgProfileComponent)(\u0275\u0275directiveInject(EncryptionService), \u0275\u0275directiveInject(FormBuilder));
};
_OrgProfileComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OrgProfileComponent, selectors: [["app-org-profile"]], standalone: true, features: [\u0275\u0275ProvidersFeature([provideNativeDateAdapter()]), \u0275\u0275StandaloneFeature], decls: 104, vars: 8, consts: [["dobPicker", ""], ["auto", "matAutocomplete"], [1, "homeLayout"], [1, "header"], [1, "container-fluid", "profile", "mt-3", "d-flex", "gap-4"], [1, "profile-detail", "box-sadow-ui"], [1, "profile-image"], ["for", "uploader"], ["type", "file", "multiple", "", "hidden", "", "id", "uploader", "accept", "image/jpeg, image/png, image/jpg", 3, "change"], ["alt", "profile", 3, "src"], [1, "profile-name", "text-center"], [1, "mb-0", "mt-2"], [1, "mt-2"], [1, "box-sadow-ui"], [1, "d-flex", "justify-content-between", "edit-profile"], ["matTooltip", "Edit", "matTooltipPosition", "above"], [3, "formGroup"], [1, "d-flex", "align-items-center", "flex-wrap", "justify-content-around"], [1, "form-group", "my-2", "d-flex", "flex-column"], [1, "control-label"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "", "formControlName", "full_name", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "address", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "city", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "state", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "country", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "zipcode", 1, "input-control"], ["appearance", "outline", 1, "form-field", "date-picker"], ["matInput", "", "formControlName", "birth_date", 1, "custom-input-height", 3, "matDatepicker"], ["matIconSuffix", "", 3, "for"], ["formControlName", "gender", 1, "d-flex"], ["color", "primary", "value", "male"], ["color", "primary", "value", "female"], ["color", "primary", "value", "other"], [1, "box-sadow-ui", 2, "width", "40%"], ["matTooltip", "Edit"], ["matInput", "", "placeholder", "", "formControlName", "email", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "phone_number", 1, "input-control"], ["type", "text", "placeholder", "", "matInput", "", "formControlName", "language", 3, "matAutocomplete"], ["autoActiveFirstOption", ""], [3, "value"]], template: function OrgProfileComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
    \u0275\u0275element(2, "app-header");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 4)(4, "div", 5)(5, "div", 6)(6, "label", 7)(7, "mat-icon");
    \u0275\u0275text(8, "border_color");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "input", 8);
    \u0275\u0275listener("change", function OrgProfileComponent_Template_input_change_9_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onSelectFile($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "img", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 10)(12, "h4", 11)(13, "strong");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "h6", 12)(16, "strong");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(18, "div", 13)(19, "div", 14)(20, "h4");
    \u0275\u0275text(21, "Basic Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "mat-icon", 15);
    \u0275\u0275text(23, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "form", 16)(25, "div", 17)(26, "div", 18)(27, "mat-label", 19);
    \u0275\u0275text(28, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "mat-form-field", 20);
    \u0275\u0275element(30, "input", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 18)(32, "mat-label", 19);
    \u0275\u0275text(33, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "mat-form-field", 20);
    \u0275\u0275element(35, "input", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 18)(37, "mat-label", 19);
    \u0275\u0275text(38, "City");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "mat-form-field", 20);
    \u0275\u0275element(40, "input", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 18)(42, "mat-label", 19);
    \u0275\u0275text(43, "State");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "mat-form-field", 20);
    \u0275\u0275element(45, "input", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 18)(47, "mat-label", 19);
    \u0275\u0275text(48, "Country");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "mat-form-field", 20);
    \u0275\u0275element(50, "input", 25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div", 18)(52, "mat-label", 19);
    \u0275\u0275text(53, "Zipcode");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "mat-form-field", 20);
    \u0275\u0275element(55, "input", 26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div", 18)(57, "mat-label", 19);
    \u0275\u0275text(58, "Date of Birth");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "mat-form-field", 27);
    \u0275\u0275element(60, "input", 28);
    \u0275\u0275elementStart(61, "mat-hint");
    \u0275\u0275text(62, "MM/DD/YYYY");
    \u0275\u0275elementEnd();
    \u0275\u0275element(63, "mat-datepicker-toggle", 29)(64, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(66, "div", 18)(67, "mat-label", 19);
    \u0275\u0275text(68, "Gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "div")(70, "mat-radio-group", 30)(71, "mat-radio-button", 31);
    \u0275\u0275text(72, "Male");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "mat-radio-button", 32);
    \u0275\u0275text(74, "Female");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "mat-radio-button", 33);
    \u0275\u0275text(76, "Other");
    \u0275\u0275elementEnd()()()()()()();
    \u0275\u0275elementStart(77, "div", 34)(78, "div", 14)(79, "h4");
    \u0275\u0275text(80, "Account Data");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "mat-icon", 35);
    \u0275\u0275text(82, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(83, "form", 16)(84, "div", 17)(85, "div", 18)(86, "mat-label", 19);
    \u0275\u0275text(87, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "mat-form-field", 20);
    \u0275\u0275element(89, "input", 36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(90, "div", 18)(91, "mat-label", 19);
    \u0275\u0275text(92, "Phone number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "mat-form-field", 20);
    \u0275\u0275element(94, "input", 37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(95, "div", 18)(96, "mat-label", 19);
    \u0275\u0275text(97, "Language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "mat-form-field", 20);
    \u0275\u0275element(99, "input", 38);
    \u0275\u0275elementStart(100, "mat-autocomplete", 39, 1);
    \u0275\u0275repeaterCreate(102, OrgProfileComponent_For_103_Template, 2, 2, "mat-option", 40, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()()()()()()();
  }
  if (rf & 2) {
    const dobPicker_r3 = \u0275\u0275reference(65);
    const auto_r4 = \u0275\u0275reference(101);
    \u0275\u0275advance(10);
    \u0275\u0275property("src", ctx.profileUrls ? ctx.profileUrls : (ctx.userData == null ? null : ctx.userData.profile_file) ? ctx.userData == null ? null : ctx.userData.profile_file : "assets/image/profile/profile.jpg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx.userData == null ? null : ctx.userData.full_name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.userData == null ? null : ctx.userData.email);
    \u0275\u0275advance(7);
    \u0275\u0275property("formGroup", ctx.BasicInformation);
    \u0275\u0275advance(36);
    \u0275\u0275property("matDatepicker", dobPicker_r3);
    \u0275\u0275advance(3);
    \u0275\u0275property("for", dobPicker_r3);
    \u0275\u0275advance(20);
    \u0275\u0275property("formGroup", ctx.AccountData);
    \u0275\u0275advance(16);
    \u0275\u0275property("matAutocomplete", auto_r4);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx.userLanguage);
  }
}, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatHint, MatSuffix, MatIcon, MatRadioGroup, MatRadioButton, MatOption, MatTooltip, MatAutocomplete, MatAutocompleteTrigger, MatDatepicker, MatDatepickerInput, MatDatepickerToggle, HeaderComponent], styles: ["\n\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%] {\n  width: 40%;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%] {\n  width: 8.75rem;\n  height: 8.75rem;\n  margin: auto;\n  position: relative;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0px;\n  right: 0px;\n  cursor: pointer;\n  background: transparent;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  width: 100%;\n  border: 2px solid #fff;\n  height: 100%;\n  display: flex;\n  transition: all ease 1s;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: #ffc2c2;\n  display: none;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.2509803922);\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  display: block;\n}\n.box-sadow-ui[_ngcontent-%COMP%] {\n  background: #fff;\n  transition: 0.5s;\n  border: 0;\n  border-radius: 0.55rem;\n  width: 100%;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.34);\n  padding: 16px;\n  height: fit-content;\n}\n.box-sadow-ui[_ngcontent-%COMP%]:hover   .edit-profile[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  display: block;\n}\nmat-form-field.form-field[_ngcontent-%COMP%] {\n  --mat-form-field-container-height: 40px;\n  --mat-form-field-container-vertical-padding: 8px;\n  max-width: 200px !important;\n}\n  mat-form-field .mat-mdc-text-field-wrapper {\n  height: 40px !important;\n}\n  mat-form-field .mat-mdc-text-field-wrapper .mat-mdc-button-base {\n  --mdc-icon-button-state-layer-size: 40px !important;\n  padding: 0px !important;\n}\n.edit-profile[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  display: none;\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  cursor: pointer;\n}"], changeDetection: 0 });
var OrgProfileComponent = _OrgProfileComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OrgProfileComponent, { className: "OrgProfileComponent", filePath: "src\\app\\shared\\components\\profile\\org-profile\\org-profile.component.ts", lineNumber: 17 });
})();

// src/app/shared/components/profile/doctor-profile/doctor-profile.component.ts
function DoctorProfileComponent_For_103_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const language_r2 = ctx.$implicit;
    \u0275\u0275property("value", language_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(language_r2);
  }
}
var _DoctorProfileComponent = class _DoctorProfileComponent {
  constructor(encryptionService, fb) {
    this.encryptionService = encryptionService;
    this.fb = fb;
    this.profileUrls = "";
    this.userLanguage = ["English", "Hindi"];
    this.userData = this.encryptionService.getDecryptedData("userData");
  }
  ngOnInit() {
    this.inicialiseForm();
    this.pattchForm();
  }
  onSelectFile(event) {
    const file = event?.target?.files;
    if (file && file[0]) {
      const filesAmount = file?.length;
      for (let i = 0; i < filesAmount; i++) {
        const reader = new FileReader();
        reader.onload = (event2) => {
          this.profileUrls = event2?.target?.result;
        };
        reader.readAsDataURL(event.target.files[i]);
      }
    }
  }
  inicialiseForm() {
    this.BasicInformation = this.fb.group({
      full_name: [""],
      gender: [""],
      birth_date: [""],
      address: [""],
      city: [""],
      state: [""],
      country: [""],
      zipcode: [""]
    });
    this.AccountData = this.fb.group({
      email: [""],
      phone_number: [""],
      language: [""]
    });
  }
  pattchForm() {
    this.BasicInformation.patchValue({
      full_name: this.userData?.full_name,
      gender: this.userData?.gender,
      birth_date: this.userData?.date_of_birth,
      address: this.userData?.address,
      city: this.userData?.city,
      state: this.userData?.state,
      country: this.userData?.country,
      zipcode: this.userData?.zipcode
    });
    this.AccountData.patchValue({
      email: this.userData?.email,
      phone_number: this.userData?.phone_number,
      language: this.userData?.language
    });
  }
};
_DoctorProfileComponent.\u0275fac = function DoctorProfileComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DoctorProfileComponent)(\u0275\u0275directiveInject(EncryptionService), \u0275\u0275directiveInject(FormBuilder));
};
_DoctorProfileComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorProfileComponent, selectors: [["app-doctor-profile"]], standalone: true, features: [\u0275\u0275ProvidersFeature([provideNativeDateAdapter()]), \u0275\u0275StandaloneFeature], decls: 104, vars: 8, consts: [["dobPicker", ""], ["auto", "matAutocomplete"], [1, "homeLayout"], [1, "header"], [1, "container-fluid", "profile", "mt-3", "d-flex", "gap-4"], [1, "profile-detail", "box-sadow-ui"], [1, "profile-image"], ["for", "uploader"], ["type", "file", "multiple", "", "hidden", "", "id", "uploader", "accept", "image/jpeg, image/png, image/jpg", 3, "change"], ["alt", "profile", 3, "src"], [1, "profile-name", "text-center"], [1, "mb-0", "mt-2"], [1, "mt-2"], [1, "box-sadow-ui"], [1, "d-flex", "justify-content-between", "edit-profile"], ["matTooltip", "Edit", "matTooltipPosition", "above"], [3, "formGroup"], [1, "d-flex", "align-items-center", "flex-wrap", "justify-content-around"], [1, "form-group", "my-2", "d-flex", "flex-column"], [1, "control-label"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "", "formControlName", "full_name", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "address", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "city", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "state", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "country", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "zipcode", 1, "input-control"], ["appearance", "outline", 1, "form-field", "date-picker"], ["matInput", "", "formControlName", "birth_date", 1, "custom-input-height", 3, "matDatepicker"], ["matIconSuffix", "", 3, "for"], ["formControlName", "gender", 1, "d-flex"], ["color", "primary", "value", "male"], ["color", "primary", "value", "female"], ["color", "primary", "value", "other"], [1, "box-sadow-ui", 2, "width", "40%"], ["matTooltip", "Edit"], ["matInput", "", "placeholder", "", "formControlName", "email", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "phone_number", 1, "input-control"], ["type", "text", "placeholder", "", "matInput", "", "formControlName", "language", 3, "matAutocomplete"], ["autoActiveFirstOption", ""], [3, "value"]], template: function DoctorProfileComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
    \u0275\u0275element(2, "app-header");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 4)(4, "div", 5)(5, "div", 6)(6, "label", 7)(7, "mat-icon");
    \u0275\u0275text(8, "border_color");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "input", 8);
    \u0275\u0275listener("change", function DoctorProfileComponent_Template_input_change_9_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onSelectFile($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "img", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 10)(12, "h4", 11)(13, "strong");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "h6", 12)(16, "strong");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(18, "div", 13)(19, "div", 14)(20, "h4");
    \u0275\u0275text(21, "Basic Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "mat-icon", 15);
    \u0275\u0275text(23, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "form", 16)(25, "div", 17)(26, "div", 18)(27, "mat-label", 19);
    \u0275\u0275text(28, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "mat-form-field", 20);
    \u0275\u0275element(30, "input", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 18)(32, "mat-label", 19);
    \u0275\u0275text(33, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "mat-form-field", 20);
    \u0275\u0275element(35, "input", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 18)(37, "mat-label", 19);
    \u0275\u0275text(38, "City");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "mat-form-field", 20);
    \u0275\u0275element(40, "input", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 18)(42, "mat-label", 19);
    \u0275\u0275text(43, "State");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "mat-form-field", 20);
    \u0275\u0275element(45, "input", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 18)(47, "mat-label", 19);
    \u0275\u0275text(48, "Country");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "mat-form-field", 20);
    \u0275\u0275element(50, "input", 25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div", 18)(52, "mat-label", 19);
    \u0275\u0275text(53, "Zipcode");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "mat-form-field", 20);
    \u0275\u0275element(55, "input", 26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div", 18)(57, "mat-label", 19);
    \u0275\u0275text(58, "Date of Birth");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "mat-form-field", 27);
    \u0275\u0275element(60, "input", 28);
    \u0275\u0275elementStart(61, "mat-hint");
    \u0275\u0275text(62, "MM/DD/YYYY");
    \u0275\u0275elementEnd();
    \u0275\u0275element(63, "mat-datepicker-toggle", 29)(64, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(66, "div", 18)(67, "mat-label", 19);
    \u0275\u0275text(68, "Gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "div")(70, "mat-radio-group", 30)(71, "mat-radio-button", 31);
    \u0275\u0275text(72, "Male");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "mat-radio-button", 32);
    \u0275\u0275text(74, "Female");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "mat-radio-button", 33);
    \u0275\u0275text(76, "Other");
    \u0275\u0275elementEnd()()()()()()();
    \u0275\u0275elementStart(77, "div", 34)(78, "div", 14)(79, "h4");
    \u0275\u0275text(80, "Account Data");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "mat-icon", 35);
    \u0275\u0275text(82, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(83, "form", 16)(84, "div", 17)(85, "div", 18)(86, "mat-label", 19);
    \u0275\u0275text(87, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "mat-form-field", 20);
    \u0275\u0275element(89, "input", 36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(90, "div", 18)(91, "mat-label", 19);
    \u0275\u0275text(92, "Phone number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "mat-form-field", 20);
    \u0275\u0275element(94, "input", 37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(95, "div", 18)(96, "mat-label", 19);
    \u0275\u0275text(97, "Language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "mat-form-field", 20);
    \u0275\u0275element(99, "input", 38);
    \u0275\u0275elementStart(100, "mat-autocomplete", 39, 1);
    \u0275\u0275repeaterCreate(102, DoctorProfileComponent_For_103_Template, 2, 2, "mat-option", 40, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()()()()()()();
  }
  if (rf & 2) {
    const dobPicker_r3 = \u0275\u0275reference(65);
    const auto_r4 = \u0275\u0275reference(101);
    \u0275\u0275advance(10);
    \u0275\u0275property("src", ctx.profileUrls ? ctx.profileUrls : (ctx.userData == null ? null : ctx.userData.profile_file) ? ctx.userData == null ? null : ctx.userData.profile_file : "assets/image/profile/profile.jpg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx.userData == null ? null : ctx.userData.full_name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.userData == null ? null : ctx.userData.email);
    \u0275\u0275advance(7);
    \u0275\u0275property("formGroup", ctx.BasicInformation);
    \u0275\u0275advance(36);
    \u0275\u0275property("matDatepicker", dobPicker_r3);
    \u0275\u0275advance(3);
    \u0275\u0275property("for", dobPicker_r3);
    \u0275\u0275advance(20);
    \u0275\u0275property("formGroup", ctx.AccountData);
    \u0275\u0275advance(16);
    \u0275\u0275property("matAutocomplete", auto_r4);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx.userLanguage);
  }
}, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatHint, MatSuffix, MatIcon, MatRadioGroup, MatRadioButton, MatOption, MatTooltip, MatAutocomplete, MatAutocompleteTrigger, MatDatepicker, MatDatepickerInput, MatDatepickerToggle, HeaderComponent], styles: ["\n\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%] {\n  width: 40%;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%] {\n  width: 8.75rem;\n  height: 8.75rem;\n  margin: auto;\n  position: relative;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0px;\n  right: 0px;\n  cursor: pointer;\n  background: transparent;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  width: 100%;\n  border: 2px solid #fff;\n  height: 100%;\n  display: flex;\n  transition: all ease 1s;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: #ffc2c2;\n  display: none;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.2509803922);\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  display: block;\n}\n.box-sadow-ui[_ngcontent-%COMP%] {\n  background: #fff;\n  transition: 0.5s;\n  border: 0;\n  border-radius: 0.55rem;\n  width: 100%;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.34);\n  padding: 16px;\n  height: fit-content;\n}\n.box-sadow-ui[_ngcontent-%COMP%]:hover   .edit-profile[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  display: block;\n}\nmat-form-field.form-field[_ngcontent-%COMP%] {\n  --mat-form-field-container-height: 40px;\n  --mat-form-field-container-vertical-padding: 8px;\n  max-width: 200px !important;\n}\n  mat-form-field .mat-mdc-text-field-wrapper {\n  height: 40px !important;\n}\n  mat-form-field .mat-mdc-text-field-wrapper .mat-mdc-button-base {\n  --mdc-icon-button-state-layer-size: 40px !important;\n  padding: 0px !important;\n}\n.edit-profile[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  display: none;\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  cursor: pointer;\n}"], changeDetection: 0 });
var DoctorProfileComponent = _DoctorProfileComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorProfileComponent, { className: "DoctorProfileComponent", filePath: "src\\app\\shared\\components\\profile\\doctor-profile\\doctor-profile.component.ts", lineNumber: 17 });
})();

// src/app/app.routes.ts
var routes = [
  {
    path: "",
    redirectTo: "/login",
    pathMatch: "full"
  },
  {
    path: "login",
    loadComponent: () => import("./chunk-GOQ4EEED.js").then((m) => m.LoginComponent),
    title: "login"
  },
  {
    path: "forgot-password",
    loadComponent: () => import("./chunk-GOQ4EEED.js").then((m) => m.LoginComponent),
    title: "Reset Password"
  },
  {
    path: "register",
    redirectTo: "register-doctor",
    title: "Register"
  },
  {
    path: "register-doctor",
    loadComponent: () => import("./chunk-WQ3HNVLI.js").then((m) => m.SignupComponent),
    title: "Doctor registration"
  },
  {
    path: "register-organization",
    loadComponent: () => import("./chunk-WQ3HNVLI.js").then((m) => m.SignupComponent),
    title: "Organization registration"
  },
  {
    path: "home",
    loadChildren: () => import("./chunk-BIQEZQ3Z.js").then((m) => m.routes),
    title: "home",
    canActivate: [authGuard]
  },
  {
    path: "doctor",
    loadChildren: () => import("./chunk-74PCREVO.js").then((m) => m.DoctorRoutes),
    title: "doctor",
    canActivate: [roleGuard, authGuard]
  },
  {
    path: "profile",
    loadChildren: () => import("./chunk-BIQEZQ3Z.js").then((m) => [
      {
        path: "",
        redirectTo: "admin",
        pathMatch: "full"
      },
      {
        path: "admin",
        component: AdminProfileComponent,
        title: "Admin"
      },
      {
        path: "organization",
        component: OrgProfileComponent,
        title: "organization"
      },
      {
        path: "doctor",
        component: DoctorProfileComponent,
        title: "Doctor"
      }
    ]),
    title: "Profile",
    canActivate: [authGuard]
  }
];

// node_modules/@angular/platform-browser/fesm2022/animations/async.mjs
var ANIMATION_PREFIX = "@";
var _AsyncAnimationRendererFactory = class _AsyncAnimationRendererFactory {
  /**
   *
   * @param moduleImpl allows to provide a mock implmentation (or will load the animation module)
   */
  constructor(doc, delegate, zone, animationType, moduleImpl) {
    this.doc = doc;
    this.delegate = delegate;
    this.zone = zone;
    this.animationType = animationType;
    this.moduleImpl = moduleImpl;
    this._rendererFactoryPromise = null;
    this.scheduler = inject(ChangeDetectionScheduler, {
      optional: true
    });
    this.loadingSchedulerFn = inject(\u0275ASYNC_ANIMATION_LOADING_SCHEDULER_FN, {
      optional: true
    });
  }
  /** @nodoc */
  ngOnDestroy() {
    this._engine?.flush();
  }
  /**
   * @internal
   */
  loadImpl() {
    const loadFn = () => this.moduleImpl ?? import("./chunk-4D5H2HBD.js").then((m) => m);
    let moduleImplPromise;
    if (this.loadingSchedulerFn) {
      moduleImplPromise = this.loadingSchedulerFn(loadFn);
    } else {
      moduleImplPromise = loadFn();
    }
    return moduleImplPromise.catch((e) => {
      throw new RuntimeError(5300, (typeof ngDevMode === "undefined" || ngDevMode) && "Async loading for animations package was enabled, but loading failed. Angular falls back to using regular rendering. No animations will be displayed and their styles won't be applied.");
    }).then(({
      \u0275createEngine,
      \u0275AnimationRendererFactory
    }) => {
      this._engine = \u0275createEngine(this.animationType, this.doc);
      const rendererFactory = new \u0275AnimationRendererFactory(this.delegate, this._engine, this.zone);
      this.delegate = rendererFactory;
      return rendererFactory;
    });
  }
  /**
   * This method is delegating the renderer creation to the factories.
   * It uses default factory while the animation factory isn't loaded
   * and will rely on the animation factory once it is loaded.
   *
   * Calling this method will trigger as side effect the loading of the animation module
   * if the renderered component uses animations.
   */
  createRenderer(hostElement, rendererType) {
    const renderer = this.delegate.createRenderer(hostElement, rendererType);
    if (renderer.\u0275type === 0) {
      return renderer;
    }
    if (typeof renderer.throwOnSyntheticProps === "boolean") {
      renderer.throwOnSyntheticProps = false;
    }
    const dynamicRenderer = new DynamicDelegationRenderer(renderer);
    if (rendererType?.data?.["animation"] && !this._rendererFactoryPromise) {
      this._rendererFactoryPromise = this.loadImpl();
    }
    this._rendererFactoryPromise?.then((animationRendererFactory) => {
      const animationRenderer = animationRendererFactory.createRenderer(hostElement, rendererType);
      dynamicRenderer.use(animationRenderer);
      this.scheduler?.notify(
        10
        /* NotificationSource.AsyncAnimationsLoaded */
      );
    }).catch((e) => {
      dynamicRenderer.use(renderer);
    });
    return dynamicRenderer;
  }
  begin() {
    this.delegate.begin?.();
  }
  end() {
    this.delegate.end?.();
  }
  whenRenderingDone() {
    return this.delegate.whenRenderingDone?.() ?? Promise.resolve();
  }
};
_AsyncAnimationRendererFactory.\u0275fac = function AsyncAnimationRendererFactory_Factory(__ngFactoryType__) {
  \u0275\u0275invalidFactory();
};
_AsyncAnimationRendererFactory.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
  token: _AsyncAnimationRendererFactory,
  factory: _AsyncAnimationRendererFactory.\u0275fac
});
var AsyncAnimationRendererFactory = _AsyncAnimationRendererFactory;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AsyncAnimationRendererFactory, [{
    type: Injectable
  }], () => [{
    type: Document
  }, {
    type: RendererFactory2
  }, {
    type: NgZone
  }, {
    type: void 0
  }, {
    type: Promise
  }], null);
})();
var DynamicDelegationRenderer = class {
  constructor(delegate) {
    this.delegate = delegate;
    this.replay = [];
    this.\u0275type = 1;
  }
  use(impl) {
    this.delegate = impl;
    if (this.replay !== null) {
      for (const fn of this.replay) {
        fn(impl);
      }
      this.replay = null;
    }
  }
  get data() {
    return this.delegate.data;
  }
  destroy() {
    this.replay = null;
    this.delegate.destroy();
  }
  createElement(name, namespace) {
    return this.delegate.createElement(name, namespace);
  }
  createComment(value) {
    return this.delegate.createComment(value);
  }
  createText(value) {
    return this.delegate.createText(value);
  }
  get destroyNode() {
    return this.delegate.destroyNode;
  }
  appendChild(parent, newChild) {
    this.delegate.appendChild(parent, newChild);
  }
  insertBefore(parent, newChild, refChild, isMove) {
    this.delegate.insertBefore(parent, newChild, refChild, isMove);
  }
  removeChild(parent, oldChild, isHostElement) {
    this.delegate.removeChild(parent, oldChild, isHostElement);
  }
  selectRootElement(selectorOrNode, preserveContent) {
    return this.delegate.selectRootElement(selectorOrNode, preserveContent);
  }
  parentNode(node) {
    return this.delegate.parentNode(node);
  }
  nextSibling(node) {
    return this.delegate.nextSibling(node);
  }
  setAttribute(el, name, value, namespace) {
    this.delegate.setAttribute(el, name, value, namespace);
  }
  removeAttribute(el, name, namespace) {
    this.delegate.removeAttribute(el, name, namespace);
  }
  addClass(el, name) {
    this.delegate.addClass(el, name);
  }
  removeClass(el, name) {
    this.delegate.removeClass(el, name);
  }
  setStyle(el, style, value, flags) {
    this.delegate.setStyle(el, style, value, flags);
  }
  removeStyle(el, style, flags) {
    this.delegate.removeStyle(el, style, flags);
  }
  setProperty(el, name, value) {
    if (this.shouldReplay(name)) {
      this.replay.push((renderer) => renderer.setProperty(el, name, value));
    }
    this.delegate.setProperty(el, name, value);
  }
  setValue(node, value) {
    this.delegate.setValue(node, value);
  }
  listen(target, eventName, callback) {
    if (this.shouldReplay(eventName)) {
      this.replay.push((renderer) => renderer.listen(target, eventName, callback));
    }
    return this.delegate.listen(target, eventName, callback);
  }
  shouldReplay(propOrEventName) {
    return this.replay !== null && propOrEventName.startsWith(ANIMATION_PREFIX);
  }
};
var \u0275ASYNC_ANIMATION_LOADING_SCHEDULER_FN = new InjectionToken(ngDevMode ? "async_animation_loading_scheduler_fn" : "");
function provideAnimationsAsync(type = "animations") {
  performanceMarkFeature("NgAsyncAnimations");
  return makeEnvironmentProviders([{
    provide: RendererFactory2,
    useFactory: (doc, renderer, zone) => {
      return new AsyncAnimationRendererFactory(doc, renderer, zone, type);
    },
    deps: [DOCUMENT, DomRendererFactory2, NgZone]
  }, {
    provide: ANIMATION_MODULE_TYPE,
    useValue: type === "noop" ? "NoopAnimations" : "BrowserAnimations"
  }]);
}

// src/app/shared/interpector/shared.interceptor.ts
var sharedInterceptor = (req, next) => {
  const loaderService = inject(CommonService);
  const hideLoaderUrl = ["get-language", "optimize-transcript", "generate-codes", "fetch-patient-session", "get-prompt-data", "fetch-patient", "generate-transcript", "generate-summary", "process-highlight", "threads", "continue-chat"];
  if (!hideLoaderUrl.some((url) => req.url.includes(url))) {
    loaderService.showLoader();
  }
  return next(req).pipe(finalize(() => loaderService.hideLoader()));
};
var AuthTokenInterceptor = (req, next) => {
  const authToken = inject(AuthService).getAuthToken;
  if (authToken) {
    let cloneReq;
    if (req.url !== "https://translation.googleapis.com/language/translate/v2") {
      cloneReq = req.clone({
        headers: req.headers.append("Authorization", `Bearer ${authToken}`)
      });
      return next(cloneReq);
    }
    return next(req);
  } else {
    return next(req);
  }
};
var ErrorInterceptor = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  return next(req).pipe(catchError((error) => {
    if (error.status === 401) {
      authService.logoutUser();
      authService.clearLocalStorage();
      router.navigate(["/login"]);
    }
    return throwError(() => error);
  }));
};

// src/app/shared/util/customdateFormat.ts
var _CustomDateAdapter = class _CustomDateAdapter extends NativeDateAdapter {
  constructor(matDateLocale) {
    super(matDateLocale);
  }
  format(date, displayFormat) {
    const year = date.getFullYear();
    const month = ("00" + (date.getMonth() + 1)).slice(-2);
    const day = ("00" + date.getDate()).slice(-2);
    return `${year}/${month}/${day}`;
    switch (this.locale) {
      case "en-US":
        return `${month}/${day}/${year}`;
      case "en-GB":
        return `${day}/${month}/${year}`;
      case "jp-JP":
      default:
        return `${year}/${month}/${day}`;
    }
  }
};
_CustomDateAdapter.\u0275fac = function CustomDateAdapter_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CustomDateAdapter)(\u0275\u0275inject(MAT_DATE_LOCALE, 8));
};
_CustomDateAdapter.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CustomDateAdapter, factory: _CustomDateAdapter.\u0275fac });
var CustomDateAdapter = _CustomDateAdapter;

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideRouter(routes, withRouterConfig({
      onSameUrlNavigation: "reload"
    })),
    provideAnimationsAsync("animations"),
    provideHttpClient(withInterceptors([sharedInterceptor, AuthTokenInterceptor, ErrorInterceptor])),
    provideToastr({
      timeOut: 2e3
    }),
    provideNativeDateAdapter(),
    {
      provide: DateAdapter,
      useClass: CustomDateAdapter
    }
  ]
};

// src/app/shared/loader/loader.component.ts
function LoaderComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275element(1, "div", 1);
    \u0275\u0275elementEnd();
  }
}
var _LoaderComponent = class _LoaderComponent {
  constructor(cdr) {
    this.cdr = cdr;
    this.isShowLoader = false;
    this.loaderService = inject(CommonService);
  }
  ngOnInit() {
    this.loaderService.isLoading.subscribe({
      next: (response) => {
        this.isShowLoader = response;
        this.cdr.detectChanges();
      }
    });
  }
};
_LoaderComponent.\u0275fac = function LoaderComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LoaderComponent)(\u0275\u0275directiveInject(ChangeDetectorRef));
};
_LoaderComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoaderComponent, selectors: [["app-loader"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 1, vars: 1, consts: [[1, "loaderWrapper"], [1, "loader"]], template: function LoaderComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, LoaderComponent_Conditional_0_Template, 2, 0, "div", 0);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.isShowLoader ? 0 : -1);
  }
}, styles: ["\n\n.loaderWrapper[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  background-color: rgba(0, 0, 0, 0.7);\n  z-index: 2000;\n}\n.loaderWrapper[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 60px;\n  --c: linear-gradient(#766DF4 0 0);\n  --m:\n    radial-gradient(\n      farthest-side,#766DF4 92%,#0000);\n  background:\n    var(--m) center/12px 12px,\n    var(--c) left 50% top -20px/8px 16px,\n    var(--c) left 50% bottom -20px/8px 16px,\n    var(--c) top 50% left -20px/16px 8px,\n    var(--c) top 50% right -20px/16px 8px;\n  background-repeat: no-repeat;\n  animation: _ngcontent-%COMP%_db8-1 1.5s infinite, _ngcontent-%COMP%_db8-2 1.5s infinite;\n}\n@keyframes _ngcontent-%COMP%_db8-1 {\n  30%, 70% {\n    background-position:\n      center,\n      left 50% top calc(50% - 8px),\n      left 50% bottom calc(50% - 8px),\n      top 50% left calc(50% - 8px),\n      top 50% right calc(50% - 8px);\n  }\n}\n@keyframes _ngcontent-%COMP%_db8-2 {\n  0%, 40% {\n    transform: rotate(0);\n  }\n  60%, 100% {\n    transform: rotate(90deg);\n  }\n}\n.loaderWrapper[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #fff;\n  margin-top: 12px;\n}"] });
var LoaderComponent = _LoaderComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoaderComponent, { className: "LoaderComponent", filePath: "src\\app\\shared\\loader\\loader.component.ts", lineNumber: 11 });
})();

// src/app/shared/components/toaster/toaster.component.ts
function ToasterComponent_Case_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.toasterService.toasterConfig().title);
  }
}
function ToasterComponent_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 0);
    \u0275\u0275element(2, "img", 1);
    \u0275\u0275elementStart(3, "div", 2);
    \u0275\u0275template(4, ToasterComponent_Case_0_Conditional_4_Template, 2, 1, "p", 3);
    \u0275\u0275elementStart(5, "p", 4);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 5);
    \u0275\u0275element(8, "img", 6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("show", ctx_r0.toasterService.isShowToast());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.toasterService.toasterConfig().title ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.toasterService.toasterConfig().message);
  }
}
function ToasterComponent_Case_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.toasterService.toasterConfig().title);
  }
}
function ToasterComponent_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 7);
    \u0275\u0275element(2, "img", 8);
    \u0275\u0275elementStart(3, "div", 2);
    \u0275\u0275template(4, ToasterComponent_Case_1_Conditional_4_Template, 2, 1, "p", 3);
    \u0275\u0275elementStart(5, "p", 4);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 5);
    \u0275\u0275element(8, "img", 6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("show", ctx_r0.toasterService.isShowToast());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.toasterService.toasterConfig().title ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.toasterService.toasterConfig().message);
  }
}
function ToasterComponent_Case_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.toasterService.toasterConfig().title);
  }
}
function ToasterComponent_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 7);
    \u0275\u0275element(2, "img", 9);
    \u0275\u0275elementStart(3, "div", 2);
    \u0275\u0275template(4, ToasterComponent_Case_2_Conditional_4_Template, 2, 1, "p", 3);
    \u0275\u0275elementStart(5, "p", 4);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 5);
    \u0275\u0275element(8, "img", 6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("show", ctx_r0.toasterService.isShowToast());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.toasterService.toasterConfig().title ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.toasterService.toasterConfig().message);
  }
}
function ToasterComponent_Case_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.toasterService.toasterConfig().title);
  }
}
function ToasterComponent_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 10);
    \u0275\u0275element(2, "img", 11);
    \u0275\u0275elementStart(3, "div", 2);
    \u0275\u0275template(4, ToasterComponent_Case_3_Conditional_4_Template, 2, 1, "p", 3);
    \u0275\u0275elementStart(5, "p", 4);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 5);
    \u0275\u0275element(8, "img", 6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("show", ctx_r0.toasterService.isShowToast());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.toasterService.toasterConfig().title ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.toasterService.toasterConfig().message);
  }
}
var _ToasterComponent = class _ToasterComponent {
  constructor() {
    this.toasterService = inject(ToasterService);
  }
};
_ToasterComponent.\u0275fac = function ToasterComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ToasterComponent)();
};
_ToasterComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ToasterComponent, selectors: [["app-toaster"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 4, vars: 1, consts: [[1, "toasterWrapper", "success-light"], ["src", "assets/icons/tick-circle.svg", "alt", "toasterIcon", 1, "toastIcon"], [1, "contentWrapper"], [1, "mb-0", "body-medium", "toastTitle"], [1, "mb-0", "body", "toastMsg"], [1, "closeBtn", "btn"], ["src", "assets/icons/close.svg", "alt", "closeIcon"], [1, "toasterWrapper", "error-light"], ["src", "assets/icons/toastError.svg", "alt", "toasterIcon", 1, "toastIcon"], ["src", "assets/icons/close-circle.svg", "alt", "toasterIcon", 1, "toastIcon"], [1, "toasterWrapper", "info-light"], ["src", "assets/icons/infoToast.svg", "alt", "toasterIcon", 1, "toastIcon"]], template: function ToasterComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ToasterComponent_Case_0_Template, 9, 4, "ng-container")(1, ToasterComponent_Case_1_Template, 9, 4, "ng-container")(2, ToasterComponent_Case_2_Template, 9, 4, "ng-container")(3, ToasterComponent_Case_3_Template, 9, 4, "ng-container");
  }
  if (rf & 2) {
    let tmp_0_0;
    \u0275\u0275conditional((tmp_0_0 = ctx.toasterService.toasterType()) === "success-light" ? 0 : tmp_0_0 === "error-light" ? 1 : tmp_0_0 === "error-dark" ? 2 : tmp_0_0 === "info-light" ? 3 : -1);
  }
}, styles: ["\n\n.toasterWrapper[_ngcontent-%COMP%] {\n  position: fixed;\n  max-width: 400px;\n  width: 100%;\n  right: -100%;\n  top: 24px;\n  padding: 12px;\n  border-radius: 8px;\n  z-index: 3000;\n  display: flex;\n  align-items: center;\n  transition: all 1s ease-in-out;\n}\n.toasterWrapper.show[_ngcontent-%COMP%] {\n  right: 24px;\n}\n.toasterWrapper[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.toasterWrapper[_ngcontent-%COMP%]   .toastIcon[_ngcontent-%COMP%] {\n  margin-right: 12px;\n}\n.toasterWrapper[_ngcontent-%COMP%]   .toastIcon[_ngcontent-%COMP%], \n.toasterWrapper[_ngcontent-%COMP%]   .closeBtn[_ngcontent-%COMP%] {\n  align-self: flex-start;\n}\n.toasterWrapper.success-light[_ngcontent-%COMP%] {\n  background-color: #E0F8C4;\n}\n.toasterWrapper.success-light[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .toastTitle[_ngcontent-%COMP%] {\n  color: #497823;\n}\n.toasterWrapper.success-light[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .toastMsg[_ngcontent-%COMP%] {\n  color: #2B2532;\n}\n.toasterWrapper.error-light[_ngcontent-%COMP%] {\n  background-color: #FAE4E4;\n}\n.toasterWrapper.error-light[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .toastTitle[_ngcontent-%COMP%] {\n  color: #B0261B;\n}\n.toasterWrapper.error-light[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .toastMsg[_ngcontent-%COMP%] {\n  color: #2B2532;\n}\n.toasterWrapper.info-light[_ngcontent-%COMP%] {\n  background-color: #FDF5DA;\n}\n.toasterWrapper.info-light[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .toastTitle[_ngcontent-%COMP%] {\n  color: #70591B;\n}\n.toasterWrapper.info-light[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .toastMsg[_ngcontent-%COMP%] {\n  color: #2B2532;\n}"] });
var ToasterComponent = _ToasterComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ToasterComponent, { className: "ToasterComponent", filePath: "src\\app\\shared\\components\\toaster\\toaster.component.ts", lineNumber: 11 });
})();

// src/app/app.component.ts
var _c0 = ["modalResponsive"];
var _c1 = ["mobileAppModal"];
function AppComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-cookie", 16);
    \u0275\u0275listener("closeCookiesModal", function AppComponent_Conditional_3_Template_app_cookie_closeCookiesModal_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeCookies($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
}
var _AppComponent = class _AppComponent {
  constructor() {
    this.title = "HealtOrbit-UAE";
    this.pendoService = inject(PendoService);
    this.commonService = inject(CommonService);
    this.toasterService = inject(ToasterService);
    this.domRendere = inject(Renderer2);
    this.isShowCookies = false;
    this.appVersion = environment.appVersion;
    this.modalService = inject(MatDialog);
  }
  closeHighlightBox(event) {
    const target = event;
    const highlightBox = document.querySelector(".highlightboxWrapper");
    const outputContainer = document.querySelector(".output-container");
    if (highlightBox && highlightBox.classList.contains("show") && !target.closest(".highlightboxWrapper") && !target.classList.contains("error-highlight")) {
      highlightBox.classList.remove("show");
      outputContainer.classList.replace("overflow-hidden", "overflow-auto");
    }
  }
  ngOnInit() {
    this.pendoService.initializePendo();
    this.showCookies();
    this.commonService.logoutOnIdle();
  }
  showCookies() {
    const consentCookies = document.cookie;
    if (!consentCookies) {
      setTimeout(() => this.isShowCookies = true, 1e3);
    }
  }
  closeCookies(event) {
    this.isShowCookies = event;
  }
  hideModal() {
    const appModal = this.mobileAppModal.nativeElement;
    this.domRendere.setStyle(appModal, "display", "none");
  }
};
_AppComponent.\u0275fac = function AppComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppComponent)();
};
_AppComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], viewQuery: function AppComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 7);
    \u0275\u0275viewQuery(_c1, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.modalResponsive = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.mobileAppModal = _t.first);
  }
}, hostVars: 1, hostBindings: function AppComponent_HostBindings(rf, ctx) {
  if (rf & 2) {
    \u0275\u0275attribute("app-version", ctx.appVersion);
  }
}, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 22, vars: 1, consts: [["mobileAppModal", ""], [1, "container-fluid", "h-100"], [1, "createSummaryModalOverlay"], [1, "createSummaryModal"], [1, "close-btn", "d-flex", "justify-content-end"], ["src", "assets/icons/dr-home/patient-session/close.svg", "alt", "close", 3, "click"], [1, "header"], [1, "headline-bold"], [1, "body"], [1, "store", "d-flex", "justify-content-center", "align-items-center", "gap-3", "p-3"], [1, "app-store"], ["href", "https://apps.apple.com/us/app/healthorbit-ai/id6738200985"], ["src", "../assets/app-store.png", "alt", "app store"], [1, "play-store"], ["href", "https://play.google.com/store/apps/details?id=com.healthorbit.ai"], ["src", "../assets/playstore.png", "alt", "play store"], [3, "closeCookiesModal"]], template: function AppComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "router-outlet")(2, "app-loader");
    \u0275\u0275template(3, AppComponent_Conditional_3_Template, 2, 0, "ng-container");
    \u0275\u0275element(4, "app-toaster");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 2, 0)(7, "div", 3)(8, "div", 4)(9, "img", 5);
    \u0275\u0275listener("click", function AppComponent_Template_img_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.hideModal());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 6)(11, "h1", 7);
    \u0275\u0275text(12, "Get the best experience with our Health Orbit app.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 8);
    \u0275\u0275text(14, "Download our app now for seamless access and exclusive features!");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 9)(16, "div", 10)(17, "a", 11);
    \u0275\u0275element(18, "img", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 13)(20, "a", 14);
    \u0275\u0275element(21, "img", 15);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.isShowCookies ? 3 : -1);
  }
}, dependencies: [RouterOutlet, SharedModule, LoaderComponent, CookieComponent, ToasterComponent], styles: ["\n\n.createSummaryModalOverlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  background-color: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  display: none;\n}\n@media screen and (max-width: 576px) {\n  .createSummaryModalOverlay[_ngcontent-%COMP%] {\n    display: flex;\n  }\n}\n.createSummaryModalOverlay.hide[_ngcontent-%COMP%] {\n  display: none;\n}\n.createSummaryModalOverlay[_ngcontent-%COMP%]   .createSummaryModal[_ngcontent-%COMP%] {\n  position: fixed;\n  z-index: 1001;\n  background-color: #fff;\n  padding: 24px;\n  right: 24px;\n  left: 24px;\n  border-radius: 16px;\n  text-align: center;\n}"] });
var AppComponent = _AppComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src\\app\\app.component.ts", lineNumber: 20 });
})();

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch((err) => console.log(err));
/*! Bundled license information:

@angular/platform-browser/fesm2022/animations/async.mjs:
  (**
   * @license Angular v18.2.5
   * (c) 2010-2024 Google LLC. https://angular.io/
   * License: MIT
   *)
*/
