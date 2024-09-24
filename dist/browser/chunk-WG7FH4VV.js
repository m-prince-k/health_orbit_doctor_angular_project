import {
  DrConsultationComponent
} from "./chunk-EDKZ5IZ6.js";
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
  MatFormField,
  MatLabel,
  MatMenu,
  MatMenuItem,
  MatMenuTrigger,
  MatOption,
  MatSelect,
  NgControlStatus,
  NgControlStatusGroup,
  SearchDropdownComponent,
  SharedModule,
  Validators,
  conversationOptions,
  ɵNgNoValidate
} from "./chunk-QXCWWFIZ.js";
import "./chunk-J2BVG4PY.js";
import {
  EncryptionService,
  Router
} from "./chunk-XR75TZKI.js";
import {
  DatePipe,
  NgClass,
  TitleCasePipe
} from "./chunk-QGOMQCPU.js";
import {
  ChangeDetectorRef,
  Subject,
  inject,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpropertyInterpolate1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-IAZ5COUM.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-KBUIKKCC.js";

// src/app/doctor-conversation/dr-home/dr-home.component.ts
function DrHomeComponent_Conditional_3_For_1_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_3_For_1_Conditional_57_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const patient_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startNewSession(patient_r2));
    });
    \u0275\u0275text(1, "Start New Sessioin");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_3_For_1_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_3_For_1_Conditional_58_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const patient_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startNewConsulation(patient_r2));
    });
    \u0275\u0275text(1, "Start New Consultation");
    \u0275\u0275elementEnd();
  }
}
function DrHomeComponent_Conditional_3_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8)(3, "div", 9)(4, "div", 10)(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 11)(9, "p", 12);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 13)(12, "span", 14);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275text(14, " | ");
    \u0275\u0275elementStart(15, "span", 15);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18, " , ");
    \u0275\u0275elementStart(19, "span", 16);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(21, "div", 17);
    \u0275\u0275element(22, "img", 18);
    \u0275\u0275elementStart(23, "mat-menu", 19, 0)(25, "button", 20);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_3_For_1_Template_button_click_25_listener() {
      const patient_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.showConsulatation(patient_r2));
    });
    \u0275\u0275elementStart(26, "span");
    \u0275\u0275text(27, "Show Consultation History");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(28, "div", 21)(29, "div", 22)(30, "div", 23);
    \u0275\u0275text(31, "Blood");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 24);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 25)(35, "div", 23);
    \u0275\u0275text(36, "Height");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 24);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 26)(40, "div", 23);
    \u0275\u0275text(41, "Weight");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div", 24);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(44, "div", 27)(45, "div", 28)(46, "div", 23);
    \u0275\u0275text(47, "Last Visit:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "div", 24);
    \u0275\u0275text(49);
    \u0275\u0275pipe(50, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div", 29)(52, "div", 23);
    \u0275\u0275text(53, "Patient Type:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "div", 24);
    \u0275\u0275text(55);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(56, "div", 30);
    \u0275\u0275template(57, DrHomeComponent_Conditional_3_For_1_Conditional_57_Template, 2, 0, "button", 31)(58, DrHomeComponent_Conditional_3_For_1_Conditional_58_Template, 2, 0, "button", 32);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const patient_r2 = ctx.$implicit;
    const \u0275$index_8_r6 = ctx.$index;
    const showDetailMenu_r7 = \u0275\u0275reference(24);
    \u0275\u0275advance(4);
    \u0275\u0275propertyInterpolate1("ngClass", "profile-circule-", \u0275$index_8_r6, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 14, patient_r2 == null ? null : patient_r2.name));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate((patient_r2 == null ? null : patient_r2.name) ? patient_r2 == null ? null : patient_r2.name : "Patient name");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("ID: ", (patient_r2 == null ? null : patient_r2.patient_id) ? patient_r2 == null ? null : patient_r2.patient_id : "Patient Id", "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 16, (patient_r2 == null ? null : patient_r2.gender) ? patient_r2 == null ? null : patient_r2.gender : "gender"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", (patient_r2 == null ? null : patient_r2.age) ? patient_r2 == null ? null : patient_r2.age : "0", " Years");
    \u0275\u0275advance(2);
    \u0275\u0275property("matMenuTriggerFor", showDetailMenu_r7);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate((patient_r2 == null ? null : patient_r2.blood) ? patient_r2 == null ? null : patient_r2.blood : "--");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", (patient_r2 == null ? null : patient_r2.height) ? patient_r2 == null ? null : patient_r2.height : "-- ", "cm");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", (patient_r2 == null ? null : patient_r2.weight) ? patient_r2 == null ? null : patient_r2.weight : "-- ", "kg");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", (patient_r2 == null ? null : patient_r2.lastvisit) ? \u0275\u0275pipeBind2(50, 18, patient_r2 == null ? null : patient_r2.lastvisit, "dd/MM/yyyy") : "---", " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate((patient_r2 == null ? null : patient_r2.patient_type) ? patient_r2 == null ? null : patient_r2.patient_type : "---");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((patient_r2 == null ? null : patient_r2.is_today) ? 57 : !(patient_r2 == null ? null : patient_r2.is_today) ? 58 : -1);
  }
}
function DrHomeComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrHomeComponent_Conditional_3_For_1_Template, 59, 21, "div", 6, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.patientListData);
  }
}
function DrHomeComponent_Conditional_4_Template(rf, ctx) {
}
function DrHomeComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "img", 35);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_6_Template_img_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.searchPatient());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "img", 36);
    \u0275\u0275elementStart(3, "form", 37);
    \u0275\u0275element(4, "input", 38);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx_r2.searchForm);
  }
}
function DrHomeComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 39)(2, "form", 37)(3, "div", 40)(4, "mat-form-field", 41)(5, "mat-label");
    \u0275\u0275text(6, "Patient Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-select", 42)(8, "mat-option", 43);
    \u0275\u0275text(9, "In-Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-option", 43);
    \u0275\u0275text(11, "Out-Patient");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "div", 40);
    \u0275\u0275element(13, "app-search-dropdown", 44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 45)(15, "button", 46);
    \u0275\u0275text(16, "Clear All");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 47);
    \u0275\u0275listener("click", function DrHomeComponent_Conditional_7_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.submitConsultationPatient());
    });
    \u0275\u0275element(18, "img", 48);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r2.consultationForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 2);
    \u0275\u0275advance(3);
    \u0275\u0275property("formgroup", ctx_r2.consultationForm)("formcontrolname", "symptoms");
    \u0275\u0275advance(5);
    \u0275\u0275property("src", ctx_r2.consultationForm.valid ? "../../../../assets/icons/dr-home/patient-session/go-active.svg" : "../../../../assets/icons/dr-home/patient-session/go.svg", \u0275\u0275sanitizeUrl);
  }
}
var DrHomeComponent = class _DrHomeComponent {
  constructor(modalService, router, conversationService, encryptionService, toasterService) {
    this.modalService = modalService;
    this.router = router;
    this.conversationService = conversationService;
    this.encryptionService = encryptionService;
    this.toasterService = toasterService;
    this.patientListData = [];
    this.backupPatientData = [];
    this.chnageDetc = inject(ChangeDetectorRef);
    this.isShowForm = false;
    this.destroy$ = new Subject();
  }
  onClick(event) {
    console.log(event.target);
    const target = event.target;
    if (target.closest(".new-consultationBtn") || target.closest(".consultationFormWrapper") || target.closest(".cdk-overlay-container"))
      return;
    this.isShowForm = false;
  }
  ngOnInit() {
    this.newConsultationForm();
    this.conversationService.isTranslate.set(true);
    this.searchForm = new FormGroup({
      search: new FormControl("")
    });
    this.getPatientList("");
    this.conversationService.startNewSession$.update((prevValue) => prevValue = "0");
  }
  newConsultationForm() {
    this.consultationForm = new FormGroup({
      patient_type: new FormControl("", [Validators.required]),
      symptoms: new FormControl("", [Validators.required])
    });
  }
  showConsulatation(data) {
    const dialogRef = this.modalService.open(DrConsultationComponent, {
      width: "80vw",
      height: "80vh",
      disableClose: true,
      data: { modalType: "dr-home", id: data?.id, last_consultation_id: data?.last_consultation_id }
    });
    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res) => {
      const patientId = data?.patient_id ? data?.patient_id : this.encryptionService.getDecryptedData("patientId");
      if (res) {
        this.router.navigateByUrl(`/doctor/new-conversation/${patientId}`);
      }
    });
  }
  startNewSession(patient) {
    const patientId = patient?.patient_id ? patient?.patient_id : this.encryptionService.getDecryptedData("patientId");
    this.conversationService.startNewSession$.update((prevValue) => prevValue = "1");
    const encryptSession = this.encryptionService.encrypt(conversationOptions.Follow_Up_Conversation);
    localStorage.setItem("session_type", encryptSession);
    this.router.navigate([`/doctor/new-conversation/${patientId}`]);
  }
  startNewConsulation(patient) {
    const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
    localStorage.setItem("session_type", encryptSession);
    this.isShowForm = true;
    console.log(this.consultationForm);
    console.log(patient, "aaaa");
    this.consultationPayload = {
      patient_id: patient?.patient_id,
      name: patient?.name,
      gender: patient?.gender,
      age: patient?.age,
      location: "",
      doctor_id: +localStorage.getItem("doctorId"),
      time_slot: "",
      height: patient?.height,
      weight: patient?.weight,
      symptoms: "",
      patient_type: "",
      blood: patient?.bloodGroup,
      avatar: null,
      current_medication: null,
      policy_enrolled: false,
      assign_to: null,
      session_type: 1,
      disableValidation: 0
    };
  }
  hasAnyValue() {
    return Object.values(this.consultationForm.controls).some((control) => control.value);
  }
  clearAll() {
    this.consultationForm.reset();
  }
  getPatientList(search_key) {
    const payload = {
      search_key
    };
    this.conversationService.getAllPatient(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: (res) => {
        if (res?.data) {
          this.patientListData = res.data;
          this.backupPatientData = this.patientListData;
          this.consultationId = res?.data?.last_consultation_id;
          if (!this.patientListData.length) {
            this.router.navigate([`/doctor/new-conversation`]);
            this.toasterService.error("You do not have any patient yet!");
          }
          this.chnageDetc.detectChanges();
        }
      },
      error: (err) => {
        this.patientListData = err?.error?.data;
        if (!this.patientListData.length) {
          this.router.navigate([`/doctor/new-conversation`]);
          this.patientListData = this.backupPatientData;
          this.toasterService.error("You do not have any patient yet!");
        }
      }
    });
  }
  searchPatient() {
    const value = this.searchForm.get("search")?.value?.trim();
    if (value) {
      this.getPatientList(value);
    } else {
      this.getPatientList("");
    }
  }
  submitConsultationPatient() {
    if (this.consultationForm.valid && this.consultationForm) {
      console.log(this.consultationForm);
      const payload = __spreadProps(__spreadValues({}, this.consultationPayload), { symptoms: (this.consultationForm.get("symptoms")?.value).join(""), patient_type: this.consultationForm.get("patient_type")?.value });
      this.conversationService.addPatient(payload).pipe(takeUntil(this.destroy$)).subscribe({
        next: (response) => {
          if (response && response?.status === 200) {
            localStorage.removeItem("last_consultation_id");
            const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
            localStorage.setItem("last_consultation_id", last_consultation_id);
            console.log(response, "response");
            const patientId = this.consultationPayload?.patient_id ? this.consultationPayload?.patient_id : this.encryptionService.getDecryptedData("patientId");
            const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
            localStorage.setItem("session_type", encryptSession);
            this.conversationService.selectedLangugae.set("en");
            this.router.navigate([`/doctor/new-conversation/${patientId}`]);
          }
        },
        error: (error) => {
          this.toasterService.error(error?.error?.message);
        },
        complete: () => {
          this.consultationForm.reset();
        }
      });
    }
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  static {
    this.\u0275fac = function DrHomeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DrHomeComponent)(\u0275\u0275directiveInject(MatDialog), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ConversationService), \u0275\u0275directiveInject(EncryptionService), \u0275\u0275directiveInject(ToastrService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrHomeComponent, selectors: [["dr-home"]], hostBindings: function DrHomeComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function DrHomeComponent_click_HostBindingHandler($event) {
          return ctx.onClick($event);
        }, false, \u0275\u0275resolveDocument);
      }
    }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 8, vars: 2, consts: [["showDetailMenu", "matMenu"], [1, "home-patient-listing"], [1, "patient-listing", "custom-scroll", "container-fluid"], [1, "row"], [1, "search-term"], [1, "input-field"], [1, "col-12", "col-sm-12", "col-md-6", "col-lg-6", "col-xl-3", "mb-3"], [1, "list-item", "my-2", "my-sm-2", "my-md-2", "my-lg-2", "my-xl-0"], [1, "header"], [1, "profile"], [1, "pic", 3, "ngClass"], [1, "detail"], [1, "name"], [1, "id-gender-age"], [1, "id"], [1, "gender"], [1, "age"], [1, "more"], ["src", "assets/icons/sidebar/more.svg", "alt", "more", 3, "matMenuTriggerFor"], ["yPosition", "below", "xPosition", "before"], ["mat-menu-item", "", 3, "click"], [1, "blood-height-weight"], [1, "blood"], [1, "title"], [1, "value"], [1, "height"], [1, "weight"], [1, "visit-type"], [1, "visit"], [1, "type"], [1, "start-new-consultation"], ["type", "button"], ["type", "button", 1, "new-consultationBtn"], ["type", "button", 3, "click"], ["type", "button", 1, "new-consultationBtn", 3, "click"], ["src", "../../../assets/icons/dr-home/patient-session/go-active.svg", "alt", "go", 1, "go", 3, "click"], ["src", "../../../assets/icons/dr-home/patient-session/artificial-intelligence.svg", "alt", "ai", 1, "ai"], [3, "formGroup"], ["type", "search", "formControlName", "search", "placeholder", "Search for anything (eg : list of patients I consulted last week, list of female patients)", 1, "body"], [1, "consultationFormWrapper"], [1, "form-group"], ["color", "primary", 1, "custom-form-field", "w-100", "p-0"], ["placeholder", "e.g In-patient *", "formControlName", "patient_type", 1, "selectSymptomes"], [3, "value"], [3, "formgroup", "formcontrolname"], [1, "ctaWrapper"], [1, "clearAll", "body", "btn"], [1, "btn", 3, "click"], [3, "src"]], template: function DrHomeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3);
        \u0275\u0275template(3, DrHomeComponent_Conditional_3_Template, 2, 0)(4, DrHomeComponent_Conditional_4_Template, 0, 0);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 4);
        \u0275\u0275template(6, DrHomeComponent_Conditional_6_Template, 5, 1, "div", 5)(7, DrHomeComponent_Conditional_7_Template, 19, 6, "ng-container");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.patientListData && ctx.patientListData.length ? 3 : 4);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(!ctx.isShowForm ? 6 : 7);
      }
    }, dependencies: [SharedModule, NgClass, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatFormField, MatLabel, MatSelect, MatOption, MatMenu, MatMenuItem, MatMenuTrigger, TitleCasePipe, DatePipe, InitialsPipe, SearchDropdownComponent], styles: ["\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%] {\n  flex-wrap: wrap;\n  gap: 18px;\n  height: 80vh;\n  overflow-y: auto;\n  overflow-x: hidden;\n  align-content: flex-start;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%] {\n  background-color: #FCFCFD;\n  border: 1px solid #EAE7EE;\n  border-radius: 12px;\n  padding: 19px 24px;\n  width: 100%;\n  transition: all ease 0.5s;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]:hover {\n  box-shadow: 0px 4px 25px 0px rgba(0, 0, 0, 0.2509803922);\n  border-color: #9973F0;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .detail[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  margin: 0px;\n  color: #000000;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .detail[_ngcontent-%COMP%]   .id-gender-age[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .more[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-top: 4px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%] {\n  width: 116.67px;\n  height: 61px;\n  border-radius: 12px;\n  padding: 6px 10px;\n  background-color: #F7F4FE;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #554864;\n  text-align: left;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .blood[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .weight[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .blood-height-weight[_ngcontent-%COMP%]   .height[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #000000;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%] {\n  display: flex;\n  margin: 12px 0px;\n  gap: 20px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #554864;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .visit[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .visit-type[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .start-new-consultation[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #592DE8;\n  background-color: transparent;\n  border: none;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .no-record-found[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%] {\n  position: fixed;\n  width: 850px;\n  left: 50%;\n  transform: translateX(-50%);\n  bottom: 24px;\n  z-index: 99;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%] {\n  width: 100%;\n  position: relative;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .go[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0px;\n  right: 0px;\n  padding: 4px;\n  cursor: pointer;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   .ai[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 14px;\n  left: 14px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .input-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  height: 40px;\n  padding: 24px 24px 24px 40px;\n  border: 2px solid #827198;\n  border-radius: 8px;\n  width: 100%;\n  outline: none;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .consultationFormWrapper[_ngcontent-%COMP%] {\n  border: 2px solid #827198;\n  border-radius: 8px;\n  padding: 8px;\n  background-color: #fff;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .consultationFormWrapper[_ngcontent-%COMP%]   form[_ngcontent-%COMP%] {\n  background-color: #FCFCFD;\n  padding: 12px;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .consultationFormWrapper[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  justify-content: flex-end;\n}\n.home-patient-listing[_ngcontent-%COMP%]   .search-term[_ngcontent-%COMP%]   .consultationFormWrapper[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .clearAll[_ngcontent-%COMP%] {\n  color: #4121B3;\n  padding: 10px 24px;\n}\n.profile-circule[_ngcontent-%COMP%], \n.profile-circule-11[_ngcontent-%COMP%], \n.profile-circule-10[_ngcontent-%COMP%], \n.profile-circule-9[_ngcontent-%COMP%], \n.profile-circule-8[_ngcontent-%COMP%], \n.profile-circule-7[_ngcontent-%COMP%], \n.profile-circule-6[_ngcontent-%COMP%], \n.profile-circule-5[_ngcontent-%COMP%], \n.profile-circule-4[_ngcontent-%COMP%], \n.profile-circule-3[_ngcontent-%COMP%], \n.profile-circule-2[_ngcontent-%COMP%], \n.profile-circule-1[_ngcontent-%COMP%], \n.profile-circule-0[_ngcontent-%COMP%], \n.home-patient-listing[_ngcontent-%COMP%]   .patient-listing[_ngcontent-%COMP%]   .list-item[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: center;\n}\n.profile-circule-0[_ngcontent-%COMP%] {\n  color: #FCFCFD;\n  background:\n    linear-gradient(\n      142.13deg,\n      #D7A6E3 14.78%,\n      #A494F2 33.06%,\n      #592DE8 90.34%);\n}\n.profile-circule-1[_ngcontent-%COMP%] {\n  color: #44272A;\n  background:\n    linear-gradient(\n      142.13deg,\n      #B8858A 14.37%,\n      #FAE18C 84.25%);\n}\n.profile-circule-2[_ngcontent-%COMP%] {\n  color: #FCFCFD;\n  background:\n    linear-gradient(\n      142.13deg,\n      #D7A6E3 14.78%,\n      #A494F2 33.06%,\n      #592DE8 90.34%);\n}\n.profile-circule-3[_ngcontent-%COMP%] {\n  color: #FCFCFD;\n  background:\n    linear-gradient(\n      142.13deg,\n      #A494F2 14.37%,\n      #C5969A 95.62%);\n}\n.profile-circule-4[_ngcontent-%COMP%] {\n  color: #FCFCFD;\n  background:\n    linear-gradient(\n      142.13deg,\n      #D7A6E3 14.78%,\n      #A494F2 33.06%,\n      #592DE8 90.34%);\n}\n.profile-circule-5[_ngcontent-%COMP%] {\n  color: #FCFCFD;\n  background:\n    linear-gradient(\n      142.13deg,\n      #A494F2 14.37%,\n      #C5969A 95.62%);\n}\n.profile-circule-6[_ngcontent-%COMP%] {\n  color: #FCFCFD;\n  background:\n    linear-gradient(\n      142.13deg,\n      #D7A6E3 14.78%,\n      #A494F2 33.06%,\n      #592DE8 90.34%);\n}\n.profile-circule-7[_ngcontent-%COMP%] {\n  color: #44272A;\n  background:\n    linear-gradient(\n      142.13deg,\n      #B8858A 14.37%,\n      #FAE18C 84.25%);\n}\n.profile-circule-8[_ngcontent-%COMP%] {\n  color: #FCFCFD;\n  background:\n    linear-gradient(\n      142.13deg,\n      #A494F2 14.37%,\n      #C5969A 95.62%);\n}\n.profile-circule-9[_ngcontent-%COMP%] {\n  color: #FCFCFD;\n  background:\n    linear-gradient(\n      142.13deg,\n      #D7A6E3 14.78%,\n      #A494F2 33.06%,\n      #592DE8 90.34%);\n}\n.profile-circule-10[_ngcontent-%COMP%] {\n  color: #FCFCFD;\n  background:\n    linear-gradient(\n      142.13deg,\n      #B8858A 14.37%,\n      #FAE18C 84.25%);\n}\n.profile-circule-11[_ngcontent-%COMP%] {\n  color: #FCFCFD;\n  background:\n    linear-gradient(\n      142.13deg,\n      #D7A6E3 14.78%,\n      #A494F2 33.06%,\n      #592DE8 90.34%);\n}\n/*# sourceMappingURL=dr-home.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrHomeComponent, { className: "DrHomeComponent", filePath: "src\\app\\doctor-conversation\\dr-home\\dr-home.component.ts", lineNumber: 24 });
})();
export {
  DrHomeComponent
};
//# sourceMappingURL=chunk-WG7FH4VV.js.map
