import {
  roleGuard
} from "./chunk-EYZSY7P3.js";
import {
  HeaderComponent
} from "./chunk-2AUQZPCD.js";
import {
  AuthService
} from "./chunk-GAUSGWVC.js";
import "./chunk-X55ZLKDK.js";
import {
  provideToastr
} from "./chunk-UA3TCM6P.js";
import {
  CommonService,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  LoaderComponent,
  MatAutocomplete,
  MatAutocompleteTrigger,
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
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
  NgControlStatus,
  NgControlStatusGroup,
  SharedModule,
  provideNativeDateAdapter,
  ɵNgNoValidate
} from "./chunk-QXCWWFIZ.js";
import "./chunk-J2BVG4PY.js";
import {
  DomRendererFactory2,
  EncryptionService,
  HttpClientModule,
  Router,
  RouterOutlet,
  bootstrapApplication,
  provideHttpClient,
  provideRouter,
  withInterceptors,
  withRouterConfig
} from "./chunk-XR75TZKI.js";
import {
  DOCUMENT
} from "./chunk-QGOMQCPU.js";
import {
  ANIMATION_MODULE_TYPE,
  ChangeDetectionScheduler,
  Injectable,
  InjectionToken,
  NgZone,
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
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinvalidFactory,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-IAZ5COUM.js";
import "./chunk-KBUIKKCC.js";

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
var AdminProfileComponent = class _AdminProfileComponent {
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
  static {
    this.\u0275fac = function AdminProfileComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AdminProfileComponent)(\u0275\u0275directiveInject(EncryptionService), \u0275\u0275directiveInject(FormBuilder));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminProfileComponent, selectors: [["app-admin-profile"]], standalone: true, features: [\u0275\u0275ProvidersFeature([provideNativeDateAdapter()]), \u0275\u0275StandaloneFeature], decls: 104, vars: 8, consts: [["dobPicker", ""], ["auto", "matAutocomplete"], [1, "homeLayout"], [1, "header"], [1, "container-fluid", "profile", "mt-3", "d-flex", "gap-4"], [1, "profile-detail", "box-sadow-ui"], [1, "profile-image"], ["for", "uploader"], ["type", "file", "multiple", "", "hidden", "", "id", "uploader", "accept", "image/jpeg, image/png, image/jpg", 3, "change"], ["alt", "profile", 3, "src"], [1, "profile-name", "text-center"], [1, "mb-0", "mt-2"], [1, "mt-2"], [1, "box-sadow-ui"], [1, "d-flex", "justify-content-between", "edit-profile"], ["matTooltip", "Edit", "matTooltipPosition", "above"], [3, "formGroup"], [1, "d-flex", "align-items-center", "flex-wrap", "justify-content-around"], [1, "form-group", "my-2", "d-flex", "flex-column"], [1, "control-label"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "", "formControlName", "full_name", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "address", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "city", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "state", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "country", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "zipcode", 1, "input-control"], ["appearance", "outline", 1, "form-field", "date-picker"], ["matInput", "", "formControlName", "birth_date", 1, "custom-input-height", 3, "matDatepicker"], ["matIconSuffix", "", 3, "for"], ["formControlName", "gender", 1, "d-flex"], ["color", "primary", "value", "male"], ["color", "primary", "value", "female"], ["color", "primary", "value", "other"], [1, "box-sadow-ui", 2, "width", "40%"], ["matTooltip", "Edit"], ["matInput", "", "placeholder", "", "formControlName", "email", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "phone_number", 1, "input-control"], ["type", "text", "placeholder", "", "matInput", "", "formControlName", "language", 3, "matAutocomplete"], ["autoActiveFirstOption", ""], [3, "value"]], template: function AdminProfileComponent_Template(rf, ctx) {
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
    }, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatHint, MatSuffix, MatIcon, MatRadioGroup, MatRadioButton, MatOption, MatTooltip, MatAutocomplete, MatAutocompleteTrigger, MatDatepicker, MatDatepickerInput, MatDatepickerToggle, HeaderComponent], styles: ["\n\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%] {\n  width: 40%;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%] {\n  width: 8.75rem;\n  height: 8.75rem;\n  margin: auto;\n  position: relative;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0px;\n  right: 0px;\n  cursor: pointer;\n  background: transparent;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  width: 100%;\n  border: 2px solid #fff;\n  height: 100%;\n  display: flex;\n  transition: all ease 1s;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: #ffc2c2;\n  display: none;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.2509803922);\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  display: block;\n}\n.box-sadow-ui[_ngcontent-%COMP%] {\n  background: #fff;\n  transition: 0.5s;\n  border: 0;\n  border-radius: 0.55rem;\n  width: 100%;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.34);\n  padding: 16px;\n  height: fit-content;\n}\n.box-sadow-ui[_ngcontent-%COMP%]:hover   .edit-profile[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  display: block;\n}\nmat-form-field.form-field[_ngcontent-%COMP%] {\n  --mat-form-field-container-height: 40px;\n  --mat-form-field-container-vertical-padding: 8px;\n  max-width: 200px !important;\n}\n  mat-form-field .mat-mdc-text-field-wrapper {\n  height: 40px !important;\n}\n  mat-form-field .mat-mdc-text-field-wrapper .mat-mdc-button-base {\n  --mdc-icon-button-state-layer-size: 40px !important;\n  padding: 0px !important;\n}\n.edit-profile[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  display: none;\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=admin-profile.component.css.map */"], changeDetection: 0 });
  }
};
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
var OrgProfileComponent = class _OrgProfileComponent {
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
  static {
    this.\u0275fac = function OrgProfileComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OrgProfileComponent)(\u0275\u0275directiveInject(EncryptionService), \u0275\u0275directiveInject(FormBuilder));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OrgProfileComponent, selectors: [["app-org-profile"]], standalone: true, features: [\u0275\u0275ProvidersFeature([provideNativeDateAdapter()]), \u0275\u0275StandaloneFeature], decls: 104, vars: 8, consts: [["dobPicker", ""], ["auto", "matAutocomplete"], [1, "homeLayout"], [1, "header"], [1, "container-fluid", "profile", "mt-3", "d-flex", "gap-4"], [1, "profile-detail", "box-sadow-ui"], [1, "profile-image"], ["for", "uploader"], ["type", "file", "multiple", "", "hidden", "", "id", "uploader", "accept", "image/jpeg, image/png, image/jpg", 3, "change"], ["alt", "profile", 3, "src"], [1, "profile-name", "text-center"], [1, "mb-0", "mt-2"], [1, "mt-2"], [1, "box-sadow-ui"], [1, "d-flex", "justify-content-between", "edit-profile"], ["matTooltip", "Edit", "matTooltipPosition", "above"], [3, "formGroup"], [1, "d-flex", "align-items-center", "flex-wrap", "justify-content-around"], [1, "form-group", "my-2", "d-flex", "flex-column"], [1, "control-label"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "", "formControlName", "full_name", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "address", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "city", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "state", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "country", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "zipcode", 1, "input-control"], ["appearance", "outline", 1, "form-field", "date-picker"], ["matInput", "", "formControlName", "birth_date", 1, "custom-input-height", 3, "matDatepicker"], ["matIconSuffix", "", 3, "for"], ["formControlName", "gender", 1, "d-flex"], ["color", "primary", "value", "male"], ["color", "primary", "value", "female"], ["color", "primary", "value", "other"], [1, "box-sadow-ui", 2, "width", "40%"], ["matTooltip", "Edit"], ["matInput", "", "placeholder", "", "formControlName", "email", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "phone_number", 1, "input-control"], ["type", "text", "placeholder", "", "matInput", "", "formControlName", "language", 3, "matAutocomplete"], ["autoActiveFirstOption", ""], [3, "value"]], template: function OrgProfileComponent_Template(rf, ctx) {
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
    }, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatHint, MatSuffix, MatIcon, MatRadioGroup, MatRadioButton, MatOption, MatTooltip, MatAutocomplete, MatAutocompleteTrigger, MatDatepicker, MatDatepickerInput, MatDatepickerToggle, HeaderComponent], styles: ["\n\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%] {\n  width: 40%;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%] {\n  width: 8.75rem;\n  height: 8.75rem;\n  margin: auto;\n  position: relative;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0px;\n  right: 0px;\n  cursor: pointer;\n  background: transparent;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  width: 100%;\n  border: 2px solid #fff;\n  height: 100%;\n  display: flex;\n  transition: all ease 1s;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: #ffc2c2;\n  display: none;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.2509803922);\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  display: block;\n}\n.box-sadow-ui[_ngcontent-%COMP%] {\n  background: #fff;\n  transition: 0.5s;\n  border: 0;\n  border-radius: 0.55rem;\n  width: 100%;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.34);\n  padding: 16px;\n  height: fit-content;\n}\n.box-sadow-ui[_ngcontent-%COMP%]:hover   .edit-profile[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  display: block;\n}\nmat-form-field.form-field[_ngcontent-%COMP%] {\n  --mat-form-field-container-height: 40px;\n  --mat-form-field-container-vertical-padding: 8px;\n  max-width: 200px !important;\n}\n  mat-form-field .mat-mdc-text-field-wrapper {\n  height: 40px !important;\n}\n  mat-form-field .mat-mdc-text-field-wrapper .mat-mdc-button-base {\n  --mdc-icon-button-state-layer-size: 40px !important;\n  padding: 0px !important;\n}\n.edit-profile[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  display: none;\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=org-profile.component.css.map */"], changeDetection: 0 });
  }
};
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
var DoctorProfileComponent = class _DoctorProfileComponent {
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
  static {
    this.\u0275fac = function DoctorProfileComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DoctorProfileComponent)(\u0275\u0275directiveInject(EncryptionService), \u0275\u0275directiveInject(FormBuilder));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorProfileComponent, selectors: [["app-doctor-profile"]], standalone: true, features: [\u0275\u0275ProvidersFeature([provideNativeDateAdapter()]), \u0275\u0275StandaloneFeature], decls: 104, vars: 8, consts: [["dobPicker", ""], ["auto", "matAutocomplete"], [1, "homeLayout"], [1, "header"], [1, "container-fluid", "profile", "mt-3", "d-flex", "gap-4"], [1, "profile-detail", "box-sadow-ui"], [1, "profile-image"], ["for", "uploader"], ["type", "file", "multiple", "", "hidden", "", "id", "uploader", "accept", "image/jpeg, image/png, image/jpg", 3, "change"], ["alt", "profile", 3, "src"], [1, "profile-name", "text-center"], [1, "mb-0", "mt-2"], [1, "mt-2"], [1, "box-sadow-ui"], [1, "d-flex", "justify-content-between", "edit-profile"], ["matTooltip", "Edit", "matTooltipPosition", "above"], [3, "formGroup"], [1, "d-flex", "align-items-center", "flex-wrap", "justify-content-around"], [1, "form-group", "my-2", "d-flex", "flex-column"], [1, "control-label"], ["appearance", "outline", 1, "form-field"], ["matInput", "", "placeholder", "", "formControlName", "full_name", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "address", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "city", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "state", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "country", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "zipcode", 1, "input-control"], ["appearance", "outline", 1, "form-field", "date-picker"], ["matInput", "", "formControlName", "birth_date", 1, "custom-input-height", 3, "matDatepicker"], ["matIconSuffix", "", 3, "for"], ["formControlName", "gender", 1, "d-flex"], ["color", "primary", "value", "male"], ["color", "primary", "value", "female"], ["color", "primary", "value", "other"], [1, "box-sadow-ui", 2, "width", "40%"], ["matTooltip", "Edit"], ["matInput", "", "placeholder", "", "formControlName", "email", 1, "input-control"], ["matInput", "", "placeholder", "", "formControlName", "phone_number", 1, "input-control"], ["type", "text", "placeholder", "", "matInput", "", "formControlName", "language", 3, "matAutocomplete"], ["autoActiveFirstOption", ""], [3, "value"]], template: function DoctorProfileComponent_Template(rf, ctx) {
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
    }, dependencies: [SharedModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatFormField, MatLabel, MatHint, MatSuffix, MatIcon, MatRadioGroup, MatRadioButton, MatOption, MatTooltip, MatAutocomplete, MatAutocompleteTrigger, MatDatepicker, MatDatepickerInput, MatDatepickerToggle, HeaderComponent], styles: ["\n\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%] {\n  width: 40%;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%] {\n  width: 8.75rem;\n  height: 8.75rem;\n  margin: auto;\n  position: relative;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0px;\n  right: 0px;\n  cursor: pointer;\n  background: transparent;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  width: 100%;\n  border: 2px solid #fff;\n  height: 100%;\n  display: flex;\n  transition: all ease 1s;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: #ffc2c2;\n  display: none;\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.2509803922);\n}\n.profile[_ngcontent-%COMP%]   .profile-detail[_ngcontent-%COMP%]   .profile-image[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  display: block;\n}\n.box-sadow-ui[_ngcontent-%COMP%] {\n  background: #fff;\n  transition: 0.5s;\n  border: 0;\n  border-radius: 0.55rem;\n  width: 100%;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.34);\n  padding: 16px;\n  height: fit-content;\n}\n.box-sadow-ui[_ngcontent-%COMP%]:hover   .edit-profile[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  display: block;\n}\nmat-form-field.form-field[_ngcontent-%COMP%] {\n  --mat-form-field-container-height: 40px;\n  --mat-form-field-container-vertical-padding: 8px;\n  max-width: 200px !important;\n}\n  mat-form-field .mat-mdc-text-field-wrapper {\n  height: 40px !important;\n}\n  mat-form-field .mat-mdc-text-field-wrapper .mat-mdc-button-base {\n  --mdc-icon-button-state-layer-size: 40px !important;\n  padding: 0px !important;\n}\n.edit-profile[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  display: none;\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=doctor-profile.component.css.map */"], changeDetection: 0 });
  }
};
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
    loadComponent: () => import("./chunk-5UJ5RBZ6.js").then((m) => m.LoginComponent),
    title: "login"
  },
  {
    path: "forgot-password",
    loadComponent: () => import("./chunk-5UJ5RBZ6.js").then((m) => m.LoginComponent),
    title: "Reset Password"
  },
  {
    path: "register",
    redirectTo: "register-doctor",
    title: "Register"
  },
  {
    path: "register-doctor",
    loadComponent: () => import("./chunk-5ZS3OIPH.js").then((m) => m.SignupComponent),
    title: "Doctor registration"
  },
  {
    path: "register-organization",
    loadComponent: () => import("./chunk-5ZS3OIPH.js").then((m) => m.SignupComponent),
    title: "Organization registration"
  },
  {
    path: "home",
    loadChildren: () => import("./chunk-XQCQ3QPA.js").then((m) => m.routes),
    title: "home",
    canActivate: [authGuard]
  },
  {
    path: "doctor",
    loadChildren: () => import("./chunk-7KXFC6Z2.js").then((m) => m.DoctorRoutes),
    title: "doctor",
    canActivate: [roleGuard, authGuard]
  },
  {
    path: "profile",
    loadChildren: () => import("./chunk-XQCQ3QPA.js").then((m) => [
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
var AsyncAnimationRendererFactory = class _AsyncAnimationRendererFactory {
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
    const loadFn = () => this.moduleImpl ?? import("./chunk-SDLYPO36.js").then((m) => m);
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
  static {
    this.\u0275fac = function AsyncAnimationRendererFactory_Factory(__ngFactoryType__) {
      \u0275\u0275invalidFactory();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _AsyncAnimationRendererFactory,
      factory: _AsyncAnimationRendererFactory.\u0275fac
    });
  }
};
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
  const hideLoaderUrl = ["get-language", "optimize-transcript", "generate-codes", "fetch-patient-session", "get-prompt-data", "process-highlight"];
  if (hideLoaderUrl.some((url) => req.url.includes(url))) {
    loaderService.hideLoader();
  } else {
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
    console.log(error, "error");
    if (error.status === 401) {
      authService.logoutUser();
      authService.clearLocalStorage();
      router.navigate(["/login"]);
    }
    return throwError(() => error);
  }));
};

// src/app/app.config.ts
var appConfig = {
  providers: [provideRouter(routes, withRouterConfig({
    onSameUrlNavigation: "reload"
  })), provideAnimationsAsync("animations"), provideHttpClient(withInterceptors([sharedInterceptor, AuthTokenInterceptor, ErrorInterceptor])), provideToastr({
    timeOut: 2e3
  }), provideNativeDateAdapter()]
};

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  constructor() {
    this.title = "HealtOrbit-UAE";
  }
  static {
    this.\u0275fac = function AppComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AppComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 3, vars: 0, consts: [[1, "container-fluid", "h-100"]], template: function AppComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "router-outlet")(2, "app-loader");
        \u0275\u0275elementEnd();
      }
    }, dependencies: [RouterOutlet, HttpClientModule, SharedModule, LoaderComponent] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src\\app\\app.component.ts", lineNumber: 13 });
})();

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
/*! Bundled license information:

@angular/platform-browser/fesm2022/animations/async.mjs:
  (**
   * @license Angular v18.2.5
   * (c) 2010-2024 Google LLC. https://angular.io/
   * License: MIT
   *)
*/
//# sourceMappingURL=main.js.map
