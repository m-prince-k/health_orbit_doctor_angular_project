import {
  DrConsultationComponent,
  PatientFormComponent,
  PatientFormService,
  SummaryComponent,
  conversationOptions
} from "./chunk-R24MDOZA.js";
import {
  TemplateService
} from "./chunk-JBUV3PI7.js";
import {
  AskAiService
} from "./chunk-DDUK6U62.js";
import {
  InitialsPipe
} from "./chunk-AH3SGFVH.js";
import {
  ConversationService
} from "./chunk-RTGDCVZP.js";
import {
  RecodingService
} from "./chunk-H7LU2QOA.js";
import "./chunk-KAOTVO76.js";
import {
  DateService
} from "./chunk-AZXVNF2Q.js";
import {
  PatientService
} from "./chunk-IQFQ6GZJ.js";
import {
  CommonService
} from "./chunk-7BCVM662.js";
import {
  ConfirmComponent
} from "./chunk-2GICYEBV.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MAT_DIALOG_DATA,
  MatButtonModule,
  MatCheckbox,
  MatDialog,
  MatDialogClose,
  MatDialogModule,
  MatFormField,
  MatHint,
  MatInput,
  MatInputModule,
  MatLabel,
  MatMenu,
  MatMenuItem,
  MatMenuTrigger,
  MatOption,
  MatProgressBar,
  MatProgressSpinner,
  MatSelect,
  MatSlideToggle,
  MatSlideToggleModule,
  MatTooltip,
  NgControlStatus,
  NgModel,
  SharedModule,
  ToasterService
} from "./chunk-6KKJVXVL.js";
import "./chunk-V7IHUSW6.js";
import {
  AuthService,
  EncryptionService
} from "./chunk-HMEL6CAM.js";
import {
  ActivatedRoute,
  CommonModule,
  DatePipe,
  DomSanitizer,
  NgClass,
  NgIf,
  NgStyle,
  Router,
  TitleCasePipe,
  environment
} from "./chunk-6I2U4332.js";
import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Inject,
  Injectable,
  Input,
  NgZone,
  Output,
  Subject,
  ViewChild,
  ViewChildren,
  effect,
  inject,
  setClassMetadata,
  signal,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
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
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction3,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-BHQEO4K2.js";
import {
  __commonJS,
  __export,
  __spreadProps,
  __spreadValues,
  __toESM
} from "./chunk-CIDBZ36H.js";

// node_modules/validate.io-array/lib/index.js
var require_lib = __commonJS({
  "node_modules/validate.io-array/lib/index.js"(exports, module) {
    "use strict";
    function isArray(value2) {
      return Object.prototype.toString.call(value2) === "[object Array]";
    }
    module.exports = Array.isArray || isArray;
  }
});

// node_modules/validate.io-function/lib/index.js
var require_lib2 = __commonJS({
  "node_modules/validate.io-function/lib/index.js"(exports, module) {
    "use strict";
    function isFunction(value2) {
      return typeof value2 === "function";
    }
    module.exports = isFunction;
  }
});

// node_modules/compute-dot/lib/index.js
var require_lib3 = __commonJS({
  "node_modules/compute-dot/lib/index.js"(exports, module) {
    "use strict";
    var isArray = require_lib();
    var isFunction = require_lib2();
    function dot(x, y, clbk) {
      if (!isArray(x)) {
        throw new TypeError("dot()::invalid input argument. First argument must be an array. Value: `" + x + "`.");
      }
      if (!isArray(y)) {
        throw new TypeError("dot()::invalid input argument. Second argument must be an array. Value: `" + y + "`.");
      }
      if (arguments.length > 2) {
        if (!isFunction(clbk)) {
          throw new TypeError("dot()::invalid input argument. Accessor must be a function. Value: `" + clbk + "`.");
        }
      }
      var len = x.length, sum = 0, i;
      if (len !== y.length) {
        throw new Error("dot()::invalid input argument. Arrays must be of equal length.");
      }
      if (!len) {
        return null;
      }
      if (clbk) {
        for (i = 0; i < len; i++) {
          sum += clbk(x[i], i, 0) * clbk(y[i], i, 1);
        }
      } else {
        for (i = 0; i < len; i++) {
          sum += x[i] * y[i];
        }
      }
      return sum;
    }
    module.exports = dot;
  }
});

// node_modules/compute-l2norm/lib/index.js
var require_lib4 = __commonJS({
  "node_modules/compute-l2norm/lib/index.js"(exports, module) {
    "use strict";
    var isArray = require_lib();
    var isFunction = require_lib2();
    function l2norm(arr, clbk) {
      if (!isArray(arr)) {
        throw new TypeError("l2norm()::invalid input argument. Must provide an array.  Value: `" + arr + "`.");
      }
      if (arguments.length > 1) {
        if (!isFunction(clbk)) {
          throw new TypeError("l2norm()::invalid input argument. Accessor must be a function. Value: `" + clbk + "`.");
        }
      }
      var len = arr.length, t = 0, s = 1, r, val, abs, i;
      if (!len) {
        return null;
      }
      if (clbk) {
        for (i = 0; i < len; i++) {
          val = clbk(arr[i], i);
          abs = val < 0 ? -val : val;
          if (abs > 0) {
            if (abs > t) {
              r = t / val;
              s = 1 + s * r * r;
              t = abs;
            } else {
              r = val / t;
              s = s + r * r;
            }
          }
        }
      } else {
        for (i = 0; i < len; i++) {
          val = arr[i];
          abs = val < 0 ? -val : val;
          if (abs > 0) {
            if (abs > t) {
              r = t / val;
              s = 1 + s * r * r;
              t = abs;
            } else {
              r = val / t;
              s = s + r * r;
            }
          }
        }
      }
      return t * Math.sqrt(s);
    }
    module.exports = l2norm;
  }
});

// node_modules/compute-cosine-similarity/lib/index.js
var require_lib5 = __commonJS({
  "node_modules/compute-cosine-similarity/lib/index.js"(exports, module) {
    "use strict";
    var dot = require_lib3();
    var l2norm = require_lib4();
    var isArray = require_lib();
    var isFunction = require_lib2();
    function partial(fn, j) {
      return function accessor(d, i) {
        return fn(d, i, j);
      };
    }
    function similarity2(x, y, clbk) {
      var a, b, c;
      if (!isArray(x)) {
        throw new TypeError("cosine-similarity()::invalid input argument. First argument must be an array. Value: `" + x + "`.");
      }
      if (!isArray(y)) {
        throw new TypeError("cosine-similarity()::invalid input argument. Second argument must be an array. Value: `" + y + "`.");
      }
      if (arguments.length > 2) {
        if (!isFunction(clbk)) {
          throw new TypeError("cosine-similarity()::invalid input argument. Accessor must be a function. Value: `" + clbk + "`.");
        }
      }
      if (x.length !== y.length) {
        throw new Error("cosine-similarity()::invalid input argument. Input arrays must have the same length.");
      }
      if (!x.length) {
        return null;
      }
      if (clbk) {
        a = dot(x, y, clbk);
        b = l2norm(x, partial(clbk, 0));
        c = l2norm(y, partial(clbk, 1));
      } else {
        a = dot(x, y);
        b = l2norm(x);
        c = l2norm(y);
      }
      return a / (b * c);
    }
    module.exports = similarity2;
  }
});

// src/app/doctor-conversation/dr-patient-profile/dr.patient.profile.component.ts
function DrPatientProfileComponent_Conditional_1_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "titlecase");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx_r1.patientData.gender));
  }
}
function DrPatientProfileComponent_Conditional_1_ng_container_11_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, ",");
    \u0275\u0275elementEnd();
  }
}
function DrPatientProfileComponent_Conditional_1_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, DrPatientProfileComponent_Conditional_1_ng_container_11_span_1_Template, 2, 0, "span", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.patientData.gender);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.patientData.age, " Years ");
  }
}
function DrPatientProfileComponent_Conditional_1_ng_container_12_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, ",");
    \u0275\u0275elementEnd();
  }
}
function DrPatientProfileComponent_Conditional_1_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, DrPatientProfileComponent_Conditional_1_ng_container_12_span_1_Template, 2, 0, "span", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.patientData.gender || ctx_r1.patientData.age);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.patientData.state, " ");
  }
}
function DrPatientProfileComponent_Conditional_1_p_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("ID: ", ctx_r1.patientData.patient_id, "");
  }
}
function DrPatientProfileComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 10)(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 20)(6, "p", 21);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 22)(9, "p", 23);
    \u0275\u0275template(10, DrPatientProfileComponent_Conditional_1_ng_container_10_Template, 3, 3, "ng-container", 24)(11, DrPatientProfileComponent_Conditional_1_ng_container_11_Template, 3, 2, "ng-container", 24)(12, DrPatientProfileComponent_Conditional_1_ng_container_12_Template, 3, 2, "ng-container", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, DrPatientProfileComponent_Conditional_1_p_13_Template, 2, 1, "p", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 26)(15, "div", 27)(16, "div", 28)(17, "span");
    \u0275\u0275text(18, "Blood");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 29)(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 27)(23, "div", 28)(24, "span");
    \u0275\u0275text(25, "Height");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 29)(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 27)(30, "div", 28)(31, "span");
    \u0275\u0275text(32, "Weight");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 29)(34, "span");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(36, "button", 30);
    \u0275\u0275listener("click", function DrPatientProfileComponent_Conditional_1_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showEditForm());
    });
    \u0275\u0275element(37, "img", 31);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 10, (ctx_r1.patientData == null ? null : ctx_r1.patientData.name) ? ctx_r1.patientData == null ? null : ctx_r1.patientData.name : "N A"));
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", (ctx_r1.patientData == null ? null : ctx_r1.patientData.name) && (ctx_r1.patientData == null ? null : ctx_r1.patientData.name));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r1.patientData == null ? null : ctx_r1.patientData.name) ? ctx_r1.patientData == null ? null : ctx_r1.patientData.name : "Patient Name");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.patientData == null ? null : ctx_r1.patientData.gender);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.patientData == null ? null : ctx_r1.patientData.age);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.patientData == null ? null : ctx_r1.patientData.state);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.patientData == null ? null : ctx_r1.patientData.patient_id);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate((ctx_r1.patientData == null ? null : ctx_r1.patientData.blood) ? ctx_r1.patientData == null ? null : ctx_r1.patientData.blood : "--");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", (ctx_r1.patientData == null ? null : ctx_r1.patientData.height) ? ctx_r1.patientData == null ? null : ctx_r1.patientData.height : "-- ", "cm");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", (ctx_r1.patientData == null ? null : ctx_r1.patientData.weight) ? ctx_r1.patientData == null ? null : ctx_r1.patientData.weight : "-- ", "kg");
  }
}
function DrPatientProfileComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275listener("click", function DrPatientProfileComponent_Conditional_6_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showConsultationModel("show_all", "show_all"));
    });
    \u0275\u0275text(1, "Show all");
    \u0275\u0275elementEnd();
  }
}
function DrPatientProfileComponent_Conditional_8_For_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 38);
  }
}
function DrPatientProfileComponent_Conditional_8_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275listener("click", function DrPatientProfileComponent_Conditional_8_For_1_Template_div_click_0_listener() {
      const ctx_r4 = \u0275\u0275restoreView(_r4);
      const consultation_r6 = ctx_r4.$implicit;
      const \u0275$index_108_r7 = ctx_r4.$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.getConsultation(consultation_r6, \u0275$index_108_r7, "consultationCard"));
    });
    \u0275\u0275elementStart(1, "div", 36)(2, "span", 37);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, DrPatientProfileComponent_Conditional_8_For_1_Conditional_4_Template, 1, 0, "span", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 39);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const consultation_r6 = ctx.$implicit;
    const \u0275$index_108_r7 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", consultation_r6.id === ctx_r1.activeConsultation ? "co-active" : "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((consultation_r6 == null ? null : consultation_r6.created_at) || "");
    \u0275\u0275advance();
    \u0275\u0275conditional(\u0275$index_108_r7 === 0 ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(consultation_r6 == null ? null : consultation_r6.title);
  }
}
function DrPatientProfileComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrPatientProfileComponent_Conditional_8_For_1_Template, 7, 4, "div", 34, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r1.consultationData);
  }
}
function DrPatientProfileComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 36)(2, "span", 37);
    \u0275\u0275text(3, "Date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 39);
    \u0275\u0275text(5, "Consultation");
    \u0275\u0275elementEnd()();
  }
}
function DrPatientProfileComponent_Conditional_20_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const spaciality_r8 = ctx.$implicit;
    const \u0275$index_151_r9 = ctx.$index;
    const \u0275$count_151_r10 = ctx.$count;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", (spaciality_r8 == null ? null : spaciality_r8.name) ? spaciality_r8 == null ? null : spaciality_r8.name : "---", "", \u0275$index_151_r9 === \u0275$count_151_r10 - 1 ? "" : ",", " ");
  }
}
function DrPatientProfileComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrPatientProfileComponent_Conditional_20_For_1_Template, 2, 2, "span", null, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r1.doctorData == null ? null : ctx_r1.doctorData.spaciality);
  }
}
function DrPatientProfileComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "---");
    \u0275\u0275elementEnd();
  }
}
function DrPatientProfileComponent_Conditional_28_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r11);
  }
}
function DrPatientProfileComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1, "Symptoms ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 41);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_28_For_4_Template, 2, 1, "span", 42, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.medicalHistory == null ? null : ctx_r1.medicalHistory.Symptoms);
  }
}
function DrPatientProfileComponent_Conditional_29_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "img", 44);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r12 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r12 == null ? null : item_r12.name);
  }
}
function DrPatientProfileComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1, "Current Medication");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 43);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_29_For_4_Template, 4, 1, "span", 18, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.doctorData == null ? null : ctx_r1.doctorData.current_medication);
  }
}
function DrPatientProfileComponent_Conditional_30_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r13);
  }
}
function DrPatientProfileComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1, "Chronic Conditions ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 41);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_30_For_4_Template, 2, 1, "span", 45, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.medicalHistory == null ? null : ctx_r1.medicalHistory["Chronic Conditions"]);
  }
}
function DrPatientProfileComponent_Conditional_31_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r14 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r14);
  }
}
function DrPatientProfileComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1, "Medications ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 41);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_31_For_4_Template, 2, 1, "span", 42, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.medicalHistory == null ? null : ctx_r1.medicalHistory.Medications);
  }
}
function DrPatientProfileComponent_Conditional_32_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r15 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r15);
  }
}
function DrPatientProfileComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1, "Surgeries ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 41);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_32_For_4_Template, 2, 1, "span", 46, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.medicalHistory == null ? null : ctx_r1.medicalHistory.Surgeries);
  }
}
function DrPatientProfileComponent_Conditional_33_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r16 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r16);
  }
}
function DrPatientProfileComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1, "Hospitalizations ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 41);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_33_For_4_Template, 2, 1, "span", 47, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.medicalHistory == null ? null : ctx_r1.medicalHistory.Hospitalizations);
  }
}
function DrPatientProfileComponent_Conditional_34_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r17 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r17);
  }
}
function DrPatientProfileComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1, "Family History ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 41);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_34_For_4_Template, 2, 1, "span", 48, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.medicalHistory == null ? null : ctx_r1.medicalHistory["Family History"]);
  }
}
function DrPatientProfileComponent_Conditional_35_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 49);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r18 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r18);
  }
}
function DrPatientProfileComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1, "Allergies");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 41);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_35_For_4_Template, 2, 1, "span", 49, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.medicalHistory == null ? null : ctx_r1.medicalHistory.Allergies);
  }
}
var _DrPatientProfileComponent = class _DrPatientProfileComponent {
  constructor() {
    this.policyEnrolledData = {
      pic: "assets/image/profile/drprofile.jpg",
      name: "One Medical - Primary healthcare",
      type: "Cedars Sinai",
      validity: "06 Aug, 2024",
      price: "$10.4"
    };
    this.conversationService = inject(ConversationService);
    this.encryptionService = inject(EncryptionService);
    this.modalService = inject(MatDialog);
    this.commonService = inject(CommonService);
    this.dateService = inject(DateService);
    this.askAIService = inject(AskAiService);
    this.recordingService = inject(RecodingService);
    this.router = inject(Router);
    this.destroy$ = new Subject();
    this.dateOptions = {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric"
    };
    this.consultationData = [];
    this.symptomsArray = [];
    this.showDetail = new EventEmitter();
    this.showEditPatientForm = new EventEmitter(false);
  }
  ngOnChanges(changes) {
    this.activeConsultation = this.consultationData[0]?.id;
    if (this.medicalHistory) {
      this.medicalHistory = this.medicalHistory;
    }
    this.consultationData = this.consultationData.map((consultation) => {
      return __spreadProps(__spreadValues({}, consultation), {
        created_at: this.dateService.formatToShortMonthDateYear(consultation?.created_at)
      });
    });
  }
  ngOnInit() {
    this.activeConsultation = +this.encryptionService.getDecryptedData("last_consultation_id");
  }
  getConsultation(data, index, modalType) {
    const showConsultationData = () => {
      const last_consultation_id = this.encryptionService.encrypt(data?.id);
      localStorage.setItem("last_consultation_id", last_consultation_id);
      this.activeConsultation = data.id;
      this.askAIService.patientDetails$.update((pravValue) => pravValue = {
        id: data?.id,
        name: this.patientData?.name,
        age: this.patientData?.age,
        gender: this.patientData?.gender,
        activeConsultation: data?.title,
        activeConsultationId: null,
        activeRecording: null,
        activeRecordingId: null
      });
      this.conversationService.getAllConsultationDetail(data.id).pipe(takeUntil(this.destroy$)).subscribe((res) => {
        if (res && res.status === 200) {
          this.showDetail.emit(res?.data);
          const encryptedSessionModalId = this.encryptionService.encrypt(res?.data?.sessions[0]?.id);
          localStorage.setItem("last_session_modal_id", encryptedSessionModalId);
        }
      });
    };
    if (this.recordingService.audioBlob$()) {
      this.modalService.open(ConfirmComponent, {
        width: "550px",
        disableClose: true,
        data: {
          title: "Leave This Page?",
          message: "You\u2019re in a consultation. Leaving now will erase your work. Continue?",
          primaryBtnText: "Stay Here",
          secondaryBtnText: "Leave Anyway"
        }
      }).afterClosed().subscribe({
        next: (isLeave) => {
          if (isLeave) {
            showConsultationData();
          } else {
            return;
          }
        }
      });
    } else {
      showConsultationData();
    }
  }
  showConsultationModel(data, modalType) {
    if (this.recordingService.audioBlob$()) {
      this.modalService.open(ConfirmComponent, {
        width: "550px",
        disableClose: true,
        data: {
          title: "Leave This Page?",
          message: "You\u2019re in a consultation. Leaving now will erase your work. Continue?",
          primaryBtnText: "Stay Here",
          secondaryBtnText: "Leave Anyway"
        }
      }).afterClosed().subscribe({
        next: (isLeave) => {
          if (isLeave) {
            const dialogRef = this.modalService.open(DrConsultationComponent, {
              width: "80vw",
              height: "80vh",
              disableClose: true,
              data: { modalType, data }
            });
            dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res) => {
              if (res) {
                this.activeConsultation = res?.data?.id;
                this.showDetail.emit(res?.data);
              }
            });
          } else {
            return;
          }
        }
      });
    } else {
      const dialogRef = this.modalService.open(DrConsultationComponent, {
        width: "80vw",
        height: "80vh",
        disableClose: true,
        data: { modalType, data }
      });
      dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res) => {
        if (res) {
          this.activeConsultation = res?.data?.id;
          this.showDetail.emit(res?.data);
        }
      });
    }
  }
  showEditForm() {
    this.showEditPatientForm.emit(true);
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
};
_DrPatientProfileComponent.\u0275fac = function DrPatientProfileComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DrPatientProfileComponent)();
};
_DrPatientProfileComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrPatientProfileComponent, selectors: [["dr-patient-profile"]], inputs: { medicalHistory: "medicalHistory", patientData: "patientData", consultationData: "consultationData", doctorData: "doctorData", symptomsArray: "symptomsArray" }, outputs: { showDetail: "showDetail", showEditPatientForm: "showEditPatientForm" }, features: [\u0275\u0275NgOnChangesFeature], decls: 36, vars: 17, consts: [[1, "dr-patient-profile"], [1, "patient-profile"], [1, "consultation"], [1, "heading"], [1, "co-title"], [1, "co-title1"], [1, "consultation-list"], [1, "co-list", "co-active"], [1, "doctor-profile", "custom-scroll"], [1, "profile-pic"], [1, "pic"], [1, "body-medium"], [1, "profile"], [1, "dr-name"], [1, "dr-spaciality"], [1, "patient-history", "custom-scroll"], [1, "patient-type"], [1, "patient-type-list", "type-list-data"], [1, "type-list", "chip-style"], [1, "font24-500"], [1, "name", 3, "matTooltip"], [1, "patientName"], [1, "p-id"], [1, "gender"], [4, "ngIf"], ["class", "ids", 4, "ngIf"], [1, "meta-data"], [1, "meta"], [1, "meta-name"], [1, "meta-value"], ["id", "editPatientDetails", 1, "btn", "editCtaButton", 3, "click"], ["src", "../../../assets/icons/edit.svg", "alt", "editIcon"], [1, "ids"], [1, "co-title1", 3, "click"], [1, "co-list", 3, "ngClass"], [1, "co-list", 3, "click", "ngClass"], [1, "co-date"], [1, "date"], [1, "status-icon"], [1, "co-name"], [1, "medication-type"], [1, "symptoms-type-list", "type-list-data"], [1, "medications-list", "chip-style"], [1, "medication-type-list", "type-list-data"], ["src", "assets/icons/dr-home/info-circle.svg", "alt", "info", 1, "ms-2"], [1, "chronic-list", "chip-style"], [1, "surgeries-list", "chip-style"], [1, "hospitalizations-list", "chip-style"], [1, "family-list", "chip-style"], [1, "allergies-list", "chip-style"]], template: function DrPatientProfileComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275template(1, DrPatientProfileComponent_Conditional_1_Template, 38, 12, "div", 1);
    \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "div", 4);
    \u0275\u0275text(5, "Consultation(s)");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, DrPatientProfileComponent_Conditional_6_Template, 2, 0, "div", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 6);
    \u0275\u0275template(8, DrPatientProfileComponent_Conditional_8_Template, 2, 0)(9, DrPatientProfileComponent_Conditional_9_Template, 6, 0, "div", 7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 8)(11, "div", 9)(12, "div", 10)(13, "span", 11);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 12)(17, "p", 13);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 14);
    \u0275\u0275template(20, DrPatientProfileComponent_Conditional_20_Template, 2, 0)(21, DrPatientProfileComponent_Conditional_21_Template, 2, 0, "span");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 15)(23, "p", 16);
    \u0275\u0275text(24, "Patient type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 17)(26, "span", 18);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(28, DrPatientProfileComponent_Conditional_28_Template, 5, 0)(29, DrPatientProfileComponent_Conditional_29_Template, 5, 0)(30, DrPatientProfileComponent_Conditional_30_Template, 5, 0)(31, DrPatientProfileComponent_Conditional_31_Template, 5, 0)(32, DrPatientProfileComponent_Conditional_32_Template, 5, 0)(33, DrPatientProfileComponent_Conditional_33_Template, 5, 0)(34, DrPatientProfileComponent_Conditional_34_Template, 5, 0)(35, DrPatientProfileComponent_Conditional_35_Template, 5, 0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.patientData ? 1 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional((ctx.consultationData == null ? null : ctx.consultationData.length) > 3 ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.consultationData.length ? 8 : 9);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 15, (ctx.doctorData == null ? null : ctx.doctorData.name) ? ctx.doctorData == null ? null : ctx.doctorData.name : "N A"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate((ctx.doctorData == null ? null : ctx.doctorData.name) ? ctx.doctorData == null ? null : ctx.doctorData.name : "Doctor Name");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((ctx.doctorData == null ? null : ctx.doctorData.spaciality == null ? null : ctx.doctorData.spaciality.length) ? 20 : 21);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate((ctx.doctorData == null ? null : ctx.doctorData.patient_type) !== "Not Defined" ? ctx.doctorData == null ? null : ctx.doctorData.patient_type : "---");
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx.medicalHistory == null ? null : ctx.medicalHistory.Symptoms == null ? null : ctx.medicalHistory.Symptoms.length) ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx.doctorData == null ? null : ctx.doctorData.current_medication == null ? null : ctx.doctorData.current_medication.length) ? 29 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx.medicalHistory == null ? null : ctx.medicalHistory["Chronic Conditions"] == null ? null : ctx.medicalHistory["Chronic Conditions"].length) ? 30 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx.medicalHistory == null ? null : ctx.medicalHistory.Medications == null ? null : ctx.medicalHistory.Medications.length) ? 31 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx.medicalHistory == null ? null : ctx.medicalHistory.Surgeries == null ? null : ctx.medicalHistory.Surgeries.length) ? 32 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx.medicalHistory == null ? null : ctx.medicalHistory.Hospitalizations == null ? null : ctx.medicalHistory.Hospitalizations.length) ? 33 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx.medicalHistory == null ? null : ctx.medicalHistory["Family History"] == null ? null : ctx.medicalHistory["Family History"].length) ? 34 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx.medicalHistory == null ? null : ctx.medicalHistory.Allergies == null ? null : ctx.medicalHistory.Allergies.length) ? 35 : -1);
  }
}, dependencies: [SharedModule, NgClass, NgIf, MatTooltip, TitleCasePipe, InitialsPipe], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n  position: relative;\n  text-align: center;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%] {\n  width: fit-content;\n  top: -38px;\n  position: absolute;\n  left: 50%;\n  transform: translateX(-50%);\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 75px;\n  height: 75px;\n  display: block;\n  border-radius: 50%;\n  border: 2px solid #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  background: linear-gradient(#271465, #BCA1F4);\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .editCtaButton[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 24px;\n  right: 24px;\n  z-index: 999;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%]   .patientName[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 16px;\n  font-size: 1.8rem;\n  font-weight: 500;\n  color: #000000;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .p-id[_ngcontent-%COMP%] {\n  color: #554864;\n  font-size: 1.2rem;\n  font-weight: 400;\n  text-align: center;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .p-id[_ngcontent-%COMP%]   .gender[_ngcontent-%COMP%] {\n  margin: 0px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .p-id[_ngcontent-%COMP%]   .ids[_ngcontent-%COMP%] {\n  margin: 0px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n  justify-content: center;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%] {\n  padding: 10px;\n  width: 110px;\n  border-radius: 12px;\n  background-color: #fff;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%]   .meta-name[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  letter-spacing: 0.5px;\n  line-height: 18px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%]   .meta-value[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%] {\n  margin-top: 20px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .co-title[_ngcontent-%COMP%] {\n  color: #A5666C;\n  font-size: 1.2rem;\n  font-weight: 700;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .co-title1[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #592DE8;\n  cursor: pointer;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .co-info[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  overflow-x: auto;\n  padding-bottom: 6px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #F2F0F4;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #888;\n  border-radius: 12px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #555;\n  cursor: pointer;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 12px;\n  height: 6px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%] {\n  cursor: pointer;\n  border: 1px solid #EAE7EE;\n  padding: 12px 10px;\n  border-radius: 12px;\n  min-width: 180px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-date[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-date[_ngcontent-%COMP%]   .date[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  letter-spacing: 0.5px;\n  line-height: 18px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-date[_ngcontent-%COMP%]   .status-icon[_ngcontent-%COMP%] {\n  background-color: #95E848;\n  width: 8px;\n  height: 8px;\n  display: block;\n  border-radius: 50%;\n  border: 1px solid #fff;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-name[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 24px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-value[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #554864;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-active[_ngcontent-%COMP%] {\n  background-color: #4121B3;\n  color: #fff !important;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-active[_ngcontent-%COMP%]   .co-value[_ngcontent-%COMP%] {\n  color: #fff !important;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%] {\n  margin-top: 14px;\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-history[_ngcontent-%COMP%] {\n  overflow-y: auto;\n  max-height: 33rem;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-history[_ngcontent-%COMP%]   .medications-list[_ngcontent-%COMP%], \n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-history[_ngcontent-%COMP%]   .hospitalizations-list[_ngcontent-%COMP%], \n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-history[_ngcontent-%COMP%]   .allergies-list[_ngcontent-%COMP%] {\n  background-color: #ECE4FC;\n  border: 1px solid #BCA1F4;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-history[_ngcontent-%COMP%]   .chronic-list[_ngcontent-%COMP%], \n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-history[_ngcontent-%COMP%]   .surgeries-list[_ngcontent-%COMP%], \n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-history[_ngcontent-%COMP%]   .family-list[_ngcontent-%COMP%] {\n  background-color: #E0F8C4;\n  border: 1px solid #95E848;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 20px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  border: 1px solid #fff;\n  background:\n    linear-gradient(\n      #D7A6E3,\n      #A494F2,\n      #592DE8);\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .dr-name[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-size: 1.4rem;\n  font-weight: 500;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .dr-spaciality[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 24px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-type[_ngcontent-%COMP%], \n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .medication-type[_ngcontent-%COMP%], \n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .symptoms-type[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  margin-bottom: 12px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #DDB035;\n  background-color: #FCECB2;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .symptoms-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #F5C6C5;\n  background-color: #FAE4E4;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .medication-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #A1D1F9;\n  background-color: #E9F4FE;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%] {\n  margin-top: 20px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .en-title[_ngcontent-%COMP%] {\n  color: #A5666C;\n  font-size: 1.2rem;\n  font-weight: 700;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  border: 1px solid #fff;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .detail-data[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  display: flex;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .detail-data[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  margin-right: 8px;\n  white-space: nowrap;\n  font-size: 1.4rem;\n  font-weight: 500;\n  max-width: 220px;\n  color: #000000;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .detail-data[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #4B26D2;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .detail-data[_ngcontent-%COMP%]   .validity[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .price[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 700;\n  line-height: 27px;\n  text-align: right;\n}\n.chip-style[_ngcontent-%COMP%] {\n  border: 1px solid;\n  border-radius: 64px;\n  padding: 8px 18px;\n  font-size: 1.2rem;\n}\n.chip-style[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.type-list-data[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 8px;\n}'] });
var DrPatientProfileComponent = _DrPatientProfileComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DrPatientProfileComponent, [{
    type: Component,
    args: [{ selector: "dr-patient-profile", imports: [SharedModule, InitialsPipe], template: `<div class="dr-patient-profile">\r
    @if(patientData){\r
    <div class="patient-profile">\r
        <div class="pic">\r
            <span class="font24-500">{{(patientData?.name?patientData?.name:'N A') | initials}}</span>\r
        </div>\r
        <div class="name" [matTooltip]="patientData?.name && patientData?.name">\r
            <p class="patientName">{{patientData?.name?patientData?.name:'Patient Name'}}</p>\r
        </div>\r
        <div class="p-id">\r
            <p class="gender">\r
                <ng-container *ngIf="patientData?.gender">{{ patientData.gender | titlecase }}</ng-container>\r
                <ng-container *ngIf="patientData?.age">\r
                    <span *ngIf="patientData.gender">,</span> {{ patientData.age }} Years\r
                </ng-container>\r
                <ng-container *ngIf="patientData?.state">\r
                    <span *ngIf="patientData.gender || patientData.age">,</span> {{ patientData.state }}\r
                </ng-container>\r
            </p>\r
            <p class="ids" *ngIf="patientData?.patient_id">ID: {{ patientData.patient_id }}</p>\r
        </div>\r
\r
        <div class="meta-data">\r
            <div class="meta">\r
                <div class="meta-name"><span>Blood</span></div>\r
                <div class="meta-value"><span>{{patientData?.blood?patientData?.blood:'--'}}</span></div>\r
            </div>\r
            <div class="meta">\r
                <div class="meta-name"><span>Height</span></div>\r
                <div class="meta-value"><span>{{patientData?.height?patientData?.height:'-- '}}cm</span></div>\r
            </div>\r
            <div class="meta">\r
                <div class="meta-name"><span>Weight</span></div>\r
                <div class="meta-value"><span>{{patientData?.weight?patientData?.weight:'-- '}}kg</span></div>\r
            </div>\r
\r
        </div>\r
        <button class="btn editCtaButton" id="editPatientDetails" (click)="showEditForm()">\r
            <img src="../../../assets/icons/edit.svg" alt="editIcon" />\r
        </button>\r
    </div>\r
    }\r
\r
    <div class="consultation">\r
        <div class="heading">\r
            <div class="co-title">Consultation(s)</div>\r
            @if (consultationData?.length>3) {\r
            <div class="co-title1" (click)="showConsultationModel('show_all', 'show_all')">Show all</div>\r
            }\r
        </div>\r
        <div class="consultation-list">\r
            @if (consultationData.length) {\r
            @for (consultation of consultationData; track consultation; let i = $index;) {\r
            <div class="co-list" [ngClass]="consultation.id===activeConsultation?'co-active':''"\r
                (click)="getConsultation(consultation, i, 'consultationCard')">\r
                <div class="co-date">\r
                    <span class="date">{{consultation?.created_at || ''}}</span>\r
                    @if (i===0) {\r
                    <span class="status-icon"></span>\r
                    }\r
                </div>\r
                <div class="co-name">{{consultation?.title}}</div>\r
            </div>\r
            }\r
            }@else {\r
            <div class="co-list co-active">\r
                <div class="co-date">\r
                    <span class="date">Date</span>\r
                </div>\r
                <div class="co-name">Consultation</div>\r
            </div>\r
            }\r
\r
        </div>\r
    </div>\r
\r
    <div class="doctor-profile custom-scroll">\r
        <div class="profile-pic">\r
            <div class="pic">\r
                <span class="body-medium">{{(doctorData?.name?doctorData?.name:'N A') | initials}}</span>\r
            </div>\r
            <div class="profile">\r
                <p class="dr-name">{{doctorData?.name?doctorData?.name:'Doctor Name'}}</p>\r
                <p class="dr-spaciality">\r
                    @if (doctorData?.spaciality?.length) {\r
                    @for (spaciality of doctorData?.spaciality; track $index;let last = $last) {\r
                    <span>{{spaciality?.name?spaciality?.name:'---'}}{{last?'':','}} </span>\r
                    }\r
                    }@else {\r
                    <span>---</span>\r
                    }\r
                </p>\r
            </div>\r
        </div>\r
        <div class="patient-history custom-scroll">\r
            <p class="patient-type">Patient type</p>\r
            <div class="patient-type-list type-list-data">\r
                <span class="type-list chip-style">{{doctorData?.patient_type !== 'Not Defined' ?\r
                    doctorData?.patient_type:'---'}}</span>\r
            </div>\r
            @if (medicalHistory?.Symptoms?.length) {\r
            <p class="medication-type">Symptoms </p>\r
            <div class="symptoms-type-list type-list-data">\r
                @for (item of medicalHistory?.Symptoms; track $index) {\r
                <span class="medications-list chip-style">{{item}}</span>\r
                }\r
            </div>\r
            }\r
            @if (doctorData?.current_medication?.length) {\r
            <p class="medication-type">Current Medication</p>\r
            <div class="medication-type-list type-list-data">\r
                @for (item of doctorData?.current_medication; track $index) {\r
                <span class="type-list chip-style"><span>{{item?.name}}</span>\r
                    <img class="ms-2" src="assets/icons/dr-home/info-circle.svg" alt="info">\r
                </span>\r
                }\r
            </div>\r
\r
            }\r
            @if (medicalHistory?.['Chronic Conditions']?.length) {\r
            <p class="medication-type">Chronic Conditions </p>\r
            <div class="symptoms-type-list type-list-data">\r
                @for (item of medicalHistory?.['Chronic Conditions']; track $index) {\r
                <span class="chronic-list chip-style">{{item}}</span>\r
                }\r
            </div>\r
            }\r
            @if (medicalHistory?.Medications?.length) {\r
            <p class="medication-type">Medications </p>\r
            <div class="symptoms-type-list type-list-data">\r
                @for (item of medicalHistory?.Medications; track $index) {\r
                <span class="medications-list chip-style">{{item}}</span>\r
                }\r
            </div>\r
            }\r
            @if (medicalHistory?.Surgeries?.length) {\r
            <p class="medication-type">Surgeries </p>\r
            <div class="symptoms-type-list type-list-data">\r
                @for (item of medicalHistory?.Surgeries; track $index) {\r
                <span class="surgeries-list chip-style">{{item}}</span>\r
                }\r
            </div>\r
            }\r
            @if (medicalHistory?.Hospitalizations?.length) {\r
            <p class="medication-type">Hospitalizations </p>\r
            <div class="symptoms-type-list type-list-data">\r
                @for (item of medicalHistory?.Hospitalizations; track $index) {\r
                <span class="hospitalizations-list chip-style">{{item}}</span>\r
                }\r
            </div>\r
            }\r
\r
            @if (medicalHistory?.['Family History']?.length) {\r
            <p class="medication-type">Family History </p>\r
            <div class="symptoms-type-list type-list-data">\r
                @for (item of medicalHistory?.['Family History']; track $index) {\r
                <span class="family-list chip-style">{{item}}</span>\r
                }\r
            </div>\r
            }\r
            @if (medicalHistory?.Allergies?.length) {\r
            <p class="medication-type">Allergies</p>\r
            <div class="symptoms-type-list type-list-data">\r
                @for (item of medicalHistory?.Allergies; track $index) {\r
                <span class="allergies-list chip-style">{{item}}</span>\r
                }\r
            </div>\r
            }\r
        </div>\r
    </div>\r
    <!-- @if(policyEnrolledData){\r
    <div class="policy-enrolled">\r
        <div class="heading">\r
            <div class="en-title">Policy Enrolled</div>\r
        </div>\r
        <div class="policy-enrolled-data">\r
            <div class="pic"><img [src]="policyEnrolledData?.pic" [alt]="policyEnrolledData?.name"></div>\r
            <div class="detail-data">\r
                <div class="name"><span>{{policyEnrolledData?.name}}</span></div>\r
                <div class="type">{{policyEnrolledData?.type}}</div>\r
                <div class="validity">Validity: {{policyEnrolledData?.validity}}</div>\r
            </div>\r
            <div class="price">{{policyEnrolledData?.price}}</div>\r
        </div>\r
    </div>\r
    } -->\r
</div>`, styles: ['/* src/app/doctor-conversation/dr-patient-profile/dr.patient.profile.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.dr-patient-profile .patient-profile {\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n  position: relative;\n  text-align: center;\n}\n.dr-patient-profile .patient-profile .pic {\n  width: fit-content;\n  top: -38px;\n  position: absolute;\n  left: 50%;\n  transform: translateX(-50%);\n}\n.dr-patient-profile .patient-profile .pic span {\n  width: 75px;\n  height: 75px;\n  display: block;\n  border-radius: 50%;\n  border: 2px solid #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  background: linear-gradient(#271465, #BCA1F4);\n}\n.dr-patient-profile .patient-profile .editCtaButton {\n  position: absolute;\n  top: 24px;\n  right: 24px;\n  z-index: 999;\n}\n.dr-patient-profile .patient-profile .name {\n  overflow: hidden;\n}\n.dr-patient-profile .patient-profile .name .patientName {\n  text-align: center;\n  margin-top: 16px;\n  font-size: 1.8rem;\n  font-weight: 500;\n  color: #000000;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\n.dr-patient-profile .patient-profile .p-id {\n  color: #554864;\n  font-size: 1.2rem;\n  font-weight: 400;\n  text-align: center;\n}\n.dr-patient-profile .patient-profile .p-id .gender {\n  margin: 0px;\n}\n.dr-patient-profile .patient-profile .p-id .ids {\n  margin: 0px;\n}\n.dr-patient-profile .patient-profile .meta-data {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n  justify-content: center;\n}\n.dr-patient-profile .patient-profile .meta-data .meta {\n  padding: 10px;\n  width: 110px;\n  border-radius: 12px;\n  background-color: #fff;\n}\n.dr-patient-profile .patient-profile .meta-data .meta .meta-name {\n  font-size: 1.2rem;\n  font-weight: 500;\n  letter-spacing: 0.5px;\n  line-height: 18px;\n}\n.dr-patient-profile .patient-profile .meta-data .meta .meta-value {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n}\n.dr-patient-profile .consultation {\n  margin-top: 20px;\n}\n.dr-patient-profile .consultation .heading {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.dr-patient-profile .consultation .heading .co-title {\n  color: #A5666C;\n  font-size: 1.2rem;\n  font-weight: 700;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile .consultation .heading .co-title1 {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #592DE8;\n  cursor: pointer;\n}\n.dr-patient-profile .consultation .heading .co-info {\n  cursor: pointer;\n}\n.dr-patient-profile .consultation .consultation-list {\n  display: flex;\n  gap: 8px;\n  overflow-x: auto;\n  padding-bottom: 6px;\n}\n.dr-patient-profile .consultation .consultation-list::-webkit-scrollbar-track {\n  background: #F2F0F4;\n}\n.dr-patient-profile .consultation .consultation-list::-webkit-scrollbar-thumb {\n  background: #888;\n  border-radius: 12px;\n}\n.dr-patient-profile .consultation .consultation-list::-webkit-scrollbar-thumb:hover {\n  background: #555;\n  cursor: pointer;\n}\n.dr-patient-profile .consultation .consultation-list::-webkit-scrollbar {\n  width: 12px;\n  height: 6px;\n}\n.dr-patient-profile .consultation .consultation-list .co-list {\n  cursor: pointer;\n  border: 1px solid #EAE7EE;\n  padding: 12px 10px;\n  border-radius: 12px;\n  min-width: 180px;\n}\n.dr-patient-profile .consultation .consultation-list .co-list .co-date {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n}\n.dr-patient-profile .consultation .consultation-list .co-list .co-date .date {\n  font-size: 1.2rem;\n  font-weight: 400;\n  letter-spacing: 0.5px;\n  line-height: 18px;\n}\n.dr-patient-profile .consultation .consultation-list .co-list .co-date .status-icon {\n  background-color: #95E848;\n  width: 8px;\n  height: 8px;\n  display: block;\n  border-radius: 50%;\n  border: 1px solid #fff;\n}\n.dr-patient-profile .consultation .consultation-list .co-list .co-name {\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 24px;\n}\n.dr-patient-profile .consultation .consultation-list .co-list .co-value {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #554864;\n}\n.dr-patient-profile .consultation .consultation-list .co-active {\n  background-color: #4121B3;\n  color: #fff !important;\n}\n.dr-patient-profile .consultation .consultation-list .co-active .co-value {\n  color: #fff !important;\n}\n.dr-patient-profile .doctor-profile {\n  margin-top: 14px;\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n}\n.dr-patient-profile .doctor-profile .patient-history {\n  overflow-y: auto;\n  max-height: 33rem;\n}\n.dr-patient-profile .doctor-profile .patient-history .medications-list,\n.dr-patient-profile .doctor-profile .patient-history .hospitalizations-list,\n.dr-patient-profile .doctor-profile .patient-history .allergies-list {\n  background-color: #ECE4FC;\n  border: 1px solid #BCA1F4;\n}\n.dr-patient-profile .doctor-profile .patient-history .chronic-list,\n.dr-patient-profile .doctor-profile .patient-history .surgeries-list,\n.dr-patient-profile .doctor-profile .patient-history .family-list {\n  background-color: #E0F8C4;\n  border: 1px solid #95E848;\n}\n.dr-patient-profile .doctor-profile .profile-pic {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 20px;\n}\n.dr-patient-profile .doctor-profile .profile-pic .pic span {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  border: 1px solid #fff;\n  background:\n    linear-gradient(\n      #D7A6E3,\n      #A494F2,\n      #592DE8);\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n}\n.dr-patient-profile .doctor-profile .profile-pic .profile .dr-name {\n  margin: 0px;\n  font-size: 1.4rem;\n  font-weight: 500;\n}\n.dr-patient-profile .doctor-profile .profile-pic .profile .dr-spaciality {\n  margin: 0px;\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 24px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile .doctor-profile .patient-type,\n.dr-patient-profile .doctor-profile .medication-type,\n.dr-patient-profile .doctor-profile .symptoms-type {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  margin-bottom: 12px;\n}\n.dr-patient-profile .doctor-profile .patient-type-list .type-list {\n  border-color: #DDB035;\n  background-color: #FCECB2;\n}\n.dr-patient-profile .doctor-profile .symptoms-type-list .type-list {\n  border-color: #F5C6C5;\n  background-color: #FAE4E4;\n}\n.dr-patient-profile .doctor-profile .medication-type-list .type-list {\n  border-color: #A1D1F9;\n  background-color: #E9F4FE;\n}\n.dr-patient-profile .policy-enrolled {\n  margin-top: 20px;\n}\n.dr-patient-profile .policy-enrolled .heading {\n  margin-bottom: 12px;\n}\n.dr-patient-profile .policy-enrolled .heading .en-title {\n  color: #A5666C;\n  font-size: 1.2rem;\n  font-weight: 700;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile .policy-enrolled .policy-enrolled-data {\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.dr-patient-profile .policy-enrolled .policy-enrolled-data .pic img {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  border: 1px solid #fff;\n}\n.dr-patient-profile .policy-enrolled .policy-enrolled-data .detail-data .name {\n  display: flex;\n}\n.dr-patient-profile .policy-enrolled .policy-enrolled-data .detail-data .name span {\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  margin-right: 8px;\n  white-space: nowrap;\n  font-size: 1.4rem;\n  font-weight: 500;\n  max-width: 220px;\n  color: #000000;\n}\n.dr-patient-profile .policy-enrolled .policy-enrolled-data .detail-data .type {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #4B26D2;\n}\n.dr-patient-profile .policy-enrolled .policy-enrolled-data .detail-data .validity {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile .policy-enrolled .policy-enrolled-data .price {\n  font-size: 1.8rem;\n  font-weight: 700;\n  line-height: 27px;\n  text-align: right;\n}\n.chip-style {\n  border: 1px solid;\n  border-radius: 64px;\n  padding: 8px 18px;\n  font-size: 1.2rem;\n}\n.chip-style span {\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.type-list-data {\n  margin-bottom: 18px;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 8px;\n}\n'] }]
  }], null, { medicalHistory: [{
    type: Input
  }], patientData: [{
    type: Input
  }], consultationData: [{
    type: Input
  }], doctorData: [{
    type: Input
  }], symptomsArray: [{
    type: Input
  }], showDetail: [{
    type: Output
  }], showEditPatientForm: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrPatientProfileComponent, { className: "DrPatientProfileComponent", filePath: "src/app/doctor-conversation/dr-patient-profile/dr.patient.profile.component.ts", lineNumber: 23 });
})();

// src/app/doctor-conversation/dr-patient-session/dr.patient.session.component.ts
var _c0 = ["PatientConsentModel"];
var _c1 = ["audioControl"];
var _c2 = ["recordingConsent"];
function DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ((ctx_r1.uploadedFile == null ? null : ctx_r1.uploadedFile.size) / (1024 * 1024)).toFixed(2), "mb");
  }
}
function DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", (ctx_r1.uploadedSize / (1024 * 1024)).toFixed(2), " of ", ((ctx_r1.uploadedFile == null ? null : ctx_r1.uploadedFile.size) / (1024 * 1024)).toFixed(2), "mb");
  }
}
function DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 23);
    \u0275\u0275listener("click", function DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_13_Template_img_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goTonext());
    });
    \u0275\u0275elementEnd();
  }
}
function DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 21);
  }
}
function DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "a", 24);
    \u0275\u0275element(2, "img", 25);
    \u0275\u0275text(3, "Download Audio ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.downloadBackupURL, \u0275\u0275sanitizeUrl);
  }
}
function DrPatientSessionComponent_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10)(2, "div", 11)(3, "div", 12)(4, "span", 13);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_6_Template, 2, 1, "span", 14)(7, DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_7_Template, 2, 2, "span", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 15);
    \u0275\u0275element(9, "mat-progress-bar", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 17)(11, "img", 18);
    \u0275\u0275listener("click", function DrPatientSessionComponent_Conditional_0_Conditional_7_Template_img_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteFile());
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "button", 19);
    \u0275\u0275template(13, DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_13_Template, 1, 0, "img", 20)(14, DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_14_Template, 1, 0, "img", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(15, DrPatientSessionComponent_Conditional_0_Conditional_7_Conditional_15_Template, 4, 1, "div", 22);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("matTooltip", ctx_r1.uploadedFile == null ? null : ctx_r1.uploadedFile.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.uploadedFile == null ? null : ctx_r1.uploadedFile.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.uploadProgress == 100 ? 6 : 7);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.uploadProgress);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.uploadProgress == 100 ? 13 : 14);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.downloadBackupURL ? 15 : -1);
  }
}
function DrPatientSessionComponent_Conditional_0_Conditional_8_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "a", 24);
    \u0275\u0275element(2, "img", 25);
    \u0275\u0275text(3, "Download Audio ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.downloadBackupURL, \u0275\u0275sanitizeUrl);
  }
}
function DrPatientSessionComponent_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "img", 27);
    \u0275\u0275listener("click", function DrPatientSessionComponent_Conditional_0_Conditional_8_Template_img_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.startRecording());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "div", 28);
    \u0275\u0275listener("click", function DrPatientSessionComponent_Conditional_0_Conditional_8_Template_div_click_2_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showConsenModal());
    });
    \u0275\u0275elementStart(3, "input", 29, 1);
    \u0275\u0275listener("change", function DrPatientSessionComponent_Conditional_0_Conditional_8_Template_input_change_3_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onFileSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "label");
    \u0275\u0275element(6, "img", 30);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "Upload File");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(9, DrPatientSessionComponent_Conditional_0_Conditional_8_Conditional_9_Template, 4, 1, "div", 22);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r1.downloadBackupURL ? 9 : -1);
  }
}
function DrPatientSessionComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 5);
    \u0275\u0275element(2, "img", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 7);
    \u0275\u0275text(4, "Hello Doctor, you\u2019re all set to start a new session");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 8);
    \u0275\u0275text(6, "You can record the conversation or upload a pre-recorded session.");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, DrPatientSessionComponent_Conditional_0_Conditional_7_Template, 16, 6)(8, DrPatientSessionComponent_Conditional_0_Conditional_8_Template, 10, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r1.uploadedFile ? 7 : 8);
  }
}
function DrPatientSessionComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5);
    \u0275\u0275element(2, "img", 31)(3, "img", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 33)(5, "div", 34);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 35);
    \u0275\u0275text(8, "Recording session");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 36)(10, "div", 37)(11, "img", 38);
    \u0275\u0275listener("click", function DrPatientSessionComponent_Conditional_1_Template_img_click_11_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.recordingService.isPaused ? ctx_r1.resumeRec() : ctx_r1.pauseRec());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 39)(13, "img", 40);
    \u0275\u0275listener("click", function DrPatientSessionComponent_Conditional_1_Template_img_click_13_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.stopRec());
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.recordingService.displayTime || "00:00");
    \u0275\u0275advance(5);
    \u0275\u0275property("src", ctx_r1.recordingService.isPaused ? "assets/icons/dr-home/patient-session/play.svg" : "assets/icons/dr-home/patient-session/pause.svg", \u0275\u0275sanitizeUrl);
  }
}
function DrPatientSessionComponent_ng_template_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 53)(1, "mat-label", 58);
    \u0275\u0275text(2, "Do you have patient consent for recording the session ?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 49)(4, "input", 59, 2);
    \u0275\u0275listener("change", function DrPatientSessionComponent_ng_template_2_Conditional_14_Template_input_change_4_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.consentPatient($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "div", 51)(7, "div", 52);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", !ctx_r1.isConversationSelected ? "disabled" : null);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", !ctx_r1.isConversationSelected);
  }
}
function DrPatientSessionComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41)(1, "div", 42)(2, "div", 43);
    \u0275\u0275text(3, "Session Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 44)(5, "img", 45);
    \u0275\u0275listener("click", function DrPatientSessionComponent_ng_template_2_Template_img_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMode(false));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "div", 46)(7, "div", 47)(8, "mat-label", 48);
    \u0275\u0275text(9, "Does the patient participate in the conversation ?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 49)(11, "input", 50);
    \u0275\u0275listener("change", function DrPatientSessionComponent_ng_template_2_Template_input_change_11_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectConversation($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "div", 51)(13, "div", 52);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, DrPatientSessionComponent_ng_template_2_Conditional_14_Template, 8, 2, "div", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 54)(16, "button", 55);
    \u0275\u0275listener("click", function DrPatientSessionComponent_ng_template_2_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMode(false));
    });
    \u0275\u0275elementStart(17, "p", 56);
    \u0275\u0275text(18, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "button", 57);
    \u0275\u0275listener("click", function DrPatientSessionComponent_ng_template_2_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.Start());
    });
    \u0275\u0275elementStart(20, "p", 56);
    \u0275\u0275text(21, "Start");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(14);
    \u0275\u0275conditional(ctx_r1.isRecording ? 14 : -1);
  }
}
var _DrPatientSessionComponent = class _DrPatientSessionComponent {
  constructor(modalService, toasterService) {
    this.modalService = modalService;
    this.toasterService = toasterService;
    this.startRecord = true;
    this.recordingService = inject(RecodingService);
    this.changeDetection = inject(ChangeDetectorRef);
    this.isConversationSelected = false;
    this.uploadProgress = 0;
    this.uploadedSize = 0;
    this.is_consent_checked = false;
    this.isRecording = false;
    this.conversationService = inject(ConversationService);
    this.isTranscriptGenerated = new EventEmitter(false);
    this.isFileUploadedAndRecorded = new EventEmitter(false);
    this.isPatientInConversation = false;
    this.destroy$ = new Subject();
    this.supportedFileExtensions = [
      "mp3",
      // MP3
      "aac",
      // AAC
      "m4a",
      // AAC, ALAC
      "ogg",
      // Ogg Vorbis
      "wav",
      // WAV
      "flac",
      // FLAC
      "opus",
      // Opus
      "aiff",
      // AIFF
      "aif",
      // AIFF (alternative extension)
      "mpeg",
      "x-m4a"
    ];
    effect(() => {
      const recordedAudio = this.recordingService.audioBlob$();
      if (recordedAudio) {
        this.processRecordedORUploadAudio(recordedAudio);
      }
    });
  }
  ngOnChanges(changes) {
    this.downloadBackupURL = this.downloadBackupURL;
    if (this.downloadBackupURL) {
      this.uploadedFile = this.downloadBackupURL;
      this.processRecordedORUploadAudio(this.uploadedFile);
      this.downloadBackupURL = URL.createObjectURL(this.downloadBackupURL);
    }
  }
  ngOnInit() {
  }
  startRecording() {
    this.isRecording = true;
    if (this.isRecording) {
      this.dialogRef = this.modalService.open(this.PatientConsentModel, {
        width: "550px",
        disableClose: true
      });
      this.dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res) => {
        if (res) {
          this.startRecord = false;
          this.recordingService.startRecording();
        }
      });
    }
  }
  selectConversation(event) {
    if (event?.target?.checked) {
      this.isConversationSelected = true;
      this.conversationService.selectConversation$.set(2);
    } else {
      if (this.recordingConsent.nativeElement.checked) {
        this.recordingConsent.nativeElement.checked = false;
      }
      this.isConversationSelected = false;
      this.conversationService.selectConversation$.set(1);
    }
  }
  consentPatient(event) {
    this.isPatientInConversation = event?.target?.checked;
  }
  closeMode(value2) {
    if (value2) {
      if (this.isConversationSelected && !this.isPatientInConversation && this.isRecording) {
        this.toasterService.showToaster({
          title: "Error",
          message: "Patient consent is required"
        }, "error-light");
      } else {
        this.dialogRef.close(value2);
      }
    } else {
      this.dialogRef.close(value2);
      this.isConversationSelected = false;
      this.isPatientInConversation = false;
    }
  }
  consentChecked(event) {
    this.is_consent_checked = event.checked;
  }
  Start() {
    if (this.isRecording) {
      this.closeMode(true);
    } else {
      this.closeMode(true);
    }
  }
  pauseRec() {
    this.recordingService.isPaused = true;
    this.recordingService.pauseRecording();
  }
  resumeRec() {
    this.recordingService.isPaused = false;
    this.recordingService.resumeRecording();
  }
  stopRec() {
    this.startRecord = true;
    this.recordingService.stopRecording();
  }
  processRecordedORUploadAudio(file) {
    const fileReader = new FileReader();
    this.uploadedFile = file;
    fileReader.readAsDataURL(file);
    fileReader.onload = (event) => {
      this.uploadProgress = Math.round(100 * event.loaded / event.total);
      this.uploadedSize = event.loaded;
    };
    this.isFileUploadedAndRecorded.emit(true);
  }
  onFileSelected(event) {
    this.uploadedFile = null;
    this.uploadProgress = 0;
    this.uploadedSize = 0;
    const file = event.target.files[0];
    const fileExtension = file.type.split("/")[1];
    if (this.supportedFileExtensions.indexOf(fileExtension) === -1) {
      this.toasterService.showToaster({
        title: "Error",
        message: "Unsupported file format"
      }, "error-light");
      return;
    } else {
      const maxSizeInBytes = 25 * 1024 * 1024;
      if (file.size <= 0) {
        this.toasterService.showToaster({
          title: "Error",
          message: "File must be greater than 0 mb"
        }, "error-light");
      } else {
        this.recordingService.audioBlob$.update((prevValue) => prevValue = file);
        this.processRecordedORUploadAudio(file);
      }
    }
  }
  deleteFile() {
    this.uploadedFile = null;
    this.uploadProgress = 0;
    this.recordingService.audioBlob$.set(void 0);
    this.downloadBackupURL = null;
  }
  goTonext() {
    if (this.uploadedFile) {
      this.isTranscriptGenerated.emit(this.uploadedFile);
    }
  }
  showConsenModal() {
    this.conversationService.selectConversation$.set(1);
    this.isRecording = false;
    const initUploadControl = () => {
      if (this.audioControl.nativeElement) {
        const targetElement = this.audioControl.nativeElement;
        targetElement.addEventListener("click", (event) => event.stopPropagation());
        targetElement.click();
      }
    };
    if (this.conversationService.socketModalUsed$() === 7) {
      initUploadControl();
    } else {
      this.dialogRef = this.modalService.open(this.PatientConsentModel, {
        width: "550px",
        disableClose: true
      });
      this.dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res) => {
        if (res) {
          initUploadControl();
        }
      });
    }
  }
  updateInputChange(event) {
    if (event.value) {
      this.conversationService.inputLanguage$.update((prevValue) => prevValue = event.value);
    }
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
};
_DrPatientSessionComponent.\u0275fac = function DrPatientSessionComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DrPatientSessionComponent)(\u0275\u0275directiveInject(MatDialog), \u0275\u0275directiveInject(ToasterService));
};
_DrPatientSessionComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrPatientSessionComponent, selectors: [["dr-patient-session"]], viewQuery: function DrPatientSessionComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 7);
    \u0275\u0275viewQuery(_c1, 5);
    \u0275\u0275viewQuery(_c2, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.PatientConsentModel = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.audioControl = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.recordingConsent = _t.first);
  }
}, inputs: { downloadBackupURL: "downloadBackupURL", progressComponent: "progressComponent" }, outputs: { isTranscriptGenerated: "isTranscriptGenerated", isFileUploadedAndRecorded: "isFileUploadedAndRecorded" }, features: [\u0275\u0275NgOnChangesFeature], decls: 4, vars: 2, consts: [["PatientConsentModel", ""], ["audioControl", ""], ["recordingConsent", ""], [1, "record-page"], [1, "record-started-page"], [1, "frame"], ["src", "assets/icons/dr-home/patient-session/frame-view.png", "alt", "frame"], [1, "dr-tile"], [1, "dr-description", "mb-3"], [1, "dr-file-uploaded"], [1, "file-data"], [1, "file"], [1, "name-size"], [1, "name", 3, "matTooltip"], [1, "size"], [1, "progress"], ["mode", "determinate", 3, "value"], [1, "delete"], ["src", "assets/icons/dr-home/patient-session/trash.svg", "alt", "trash", 3, "click"], [1, "upload", "btn"], ["src", "assets/icons/dr-home/patient-session/Vector.svg", "alt", "Vector"], ["src", "assets/icons/dr-home/patient-session/Vector1.svg", "alt", "Vector1"], [1, "downaloadAbleLink"], ["src", "assets/icons/dr-home/patient-session/Vector.svg", "alt", "Vector", 3, "click"], ["download", "", 3, "href"], ["src", "../../../assets/icons/Audio-download.svg"], [1, "dr-record-btn"], ["src", "assets/icons/dr-home/patient-session/Frame.svg", "alt", "Frame", 3, "click"], [1, "dr-file", 3, "click"], ["type", "file", "id", "recorded_file", 3, "change"], ["src", "assets/icons/dr-home/patient-session/paperclip.svg", "alt", "paperclip"], ["src", "assets/icons/dr-home/patient-session/audio_wave.png", "alt", "audio_wave"], ["src", "assets/icons/dr-home/patient-session/wave.png", "alt", "wave"], [1, "timing-status"], [1, "timing"], [1, "status"], [1, "action-btn"], [1, "pause"], ["alt", "pause", 3, "click", "src"], [1, "stop"], ["src", "assets/icons/dr-home/patient-session/stop.svg", "alt", "stop", 3, "click"], [1, "patient-consent"], [1, "heading"], [1, "title"], [1, "close-btn"], ["src", "assets/icons/dr-home/patient-session/close.svg", "alt", "close", 3, "click"], [1, "model-body", "text-start"], [1, "patient-session", "d-flex", "gap-2", "mb-3", "justify-content-between", "flex-wrap"], [1, "body"], ["id", "button-1", 1, "button", "r", "m-0"], ["type", "checkbox", 1, "checkbox", 3, "change"], [1, "knobs"], [1, "layer"], [1, "d-flex", "gap-4", "justify-content-between", "flex-wrap", 3, "ngClass"], [1, "model-footer"], ["type", "button", 1, "cancel", 3, "click"], [1, "body", "m-0"], ["type", "button", 1, "start", 3, "click"], [1, "body", "text-left"], ["type", "checkbox", 1, "checkbox", 3, "change", "disabled"]], template: function DrPatientSessionComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrPatientSessionComponent_Conditional_0_Template, 9, 1, "div", 3)(1, DrPatientSessionComponent_Conditional_1_Template, 14, 2, "div", 4)(2, DrPatientSessionComponent_ng_template_2_Template, 22, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.startRecord ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx.startRecord ? 1 : -1);
  }
}, dependencies: [SharedModule, NgClass, MatLabel, MatTooltip, MatProgressBar, MatSlideToggleModule], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.record-page[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  height: 100%;\n  text-align: center;\n}\n.record-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-width: 250px;\n  max-height: 250px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-tile[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n  margin-bottom: 10px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-description[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  margin-bottom: 10px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-record-btn[_ngcontent-%COMP%] {\n  margin: 20px 0px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-record-btn[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 84px;\n  height: 84px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file[_ngcontent-%COMP%] {\n  border: 1px solid #EAE7EE;\n  background-color: #FCFCFD;\n  border-radius: 64px;\n  padding: 8px 18px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  margin-right: 8px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  display: none;\n}\n.record-page[_ngcontent-%COMP%]   .downaloadAbleLink[_ngcontent-%COMP%] {\n  border: 1px solid #EAE7EE;\n  background-color: #FCFCFD;\n  border-radius: 64px;\n  padding: 8px 18px;\n  margin-top: 12px;\n}\n.record-page[_ngcontent-%COMP%]   .downaloadAbleLink[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  margin-right: 8px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .downaloadAbleLink[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  text-decoration: none;\n  color: #000;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n@media screen and (max-width: 576px) {\n  .record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    width: 100%;\n  }\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%] {\n  padding: 12px 18px;\n  background-color: #FCFCFD;\n  border: 1px solid #EAE7EE;\n  border-radius: 64px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n@media screen and (max-width: 576px) {\n  .record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n@media screen and (max-width: 576px) {\n  .record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .name-size[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  margin-bottom: 8px;\n}\n@media screen and (max-width: 576px) {\n  .record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .name-size[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .name-size[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #554864;\n}\n@media screen and (max-width: 576px) {\n  .record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .name-size[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n    text-overflow: ellipsis;\n    display: block;\n    overflow: hidden;\n    width: 152px;\n  }\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .name-size[_ngcontent-%COMP%]   .size[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #827198;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .progress[_ngcontent-%COMP%] {\n  height: 100%;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .progress[_ngcontent-%COMP%]   mat-progress-bar[_ngcontent-%COMP%] {\n  border-radius: 6px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .upload[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.patient-consent[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px;\n}\n.patient-consent[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n}\n.patient-consent[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 24px;\n  border-top: 1px solid #E3DFE7;\n  border-bottom: 1px solid #E3DFE7;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%]   .danger-img[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%]   .consent[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-footer[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  justify-content: flex-end;\n  padding: 12px 18px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-footer[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  background: transparent;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121B3;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-footer[_ngcontent-%COMP%]   .start[_ngcontent-%COMP%] {\n  background: #4121B3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n}\n.record-started-page[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  height: 100%;\n  text-align: center;\n}\n.record-started-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%] {\n  position: relative;\n}\n.record-started-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  object-fit: fill;\n}\n.record-started-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]:first-child {\n  position: absolute;\n  left: 50%;\n  transform: translateX(-50%);\n}\n.record-started-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%]   .wave[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 200px;\n  object-fit: fill;\n}\n.record-started-page[_ngcontent-%COMP%]   .timing-status[_ngcontent-%COMP%]   .timing[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  line-height: 28.8px;\n  color: #DF3529;\n}\n.record-started-page[_ngcontent-%COMP%]   .timing-status[_ngcontent-%COMP%]   .status[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  color: #2B2532;\n}\n.record-started-page[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  margin-top: 20px;\n}\n.record-started-page[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]   .pause[_ngcontent-%COMP%] {\n  width: 68px;\n  height: 68px;\n  cursor: pointer;\n}\n.record-started-page[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]   .stop[_ngcontent-%COMP%] {\n  width: 68px;\n  height: 68px;\n  cursor: pointer;\n}\n.disabled[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  -webkit-user-select: none;\n  user-select: none;\n  pointer-events: none;\n}\nmat-select[_ngcontent-%COMP%] {\n  color: #2B2532;\n  font-size: 1.4rem;\n  font-weight: 700;\n  line-height: 23.8px;\n  text-align: left;\n  flex: 0 0 150px;\n}'] });
var DrPatientSessionComponent = _DrPatientSessionComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DrPatientSessionComponent, [{
    type: Component,
    args: [{ selector: "dr-patient-session", imports: [SharedModule, MatSlideToggleModule], template: `@if(startRecord){\r
<div class="record-page">\r
    <div class="frame"><img src="assets/icons/dr-home/patient-session/frame-view.png" alt="frame"></div>\r
    <div class="dr-tile">Hello Doctor, you\u2019re all set to start a new session</div>\r
    <div class="dr-description mb-3">You can record the conversation or upload a pre-recorded session.</div>\r
    @if (uploadedFile) {\r
    <div class="dr-file-uploaded">\r
        <div class="file-data">\r
            <div class="file">\r
                <div class="name-size">\r
                    <span class="name" [matTooltip]="uploadedFile?.name">{{uploadedFile?.name}}</span>\r
                    @if (uploadProgress==100) {\r
                    <span class="size">{{(uploadedFile?.size / (1024 * 1024)).toFixed(2)}}mb</span>\r
                    }@else {\r
                    <span class="size">{{(uploadedSize / (1024 * 1024)).toFixed(2)}} of {{(uploadedFile?.size / (1024 *\r
                        1024)).toFixed(2)}}mb</span>\r
                    }\r
                </div>\r
                <div class="progress">\r
                    <mat-progress-bar mode="determinate" [value]="uploadProgress"></mat-progress-bar>\r
                </div>\r
            </div>\r
            <div class="delete">\r
                <img src="assets/icons/dr-home/patient-session/trash.svg" alt="trash" (click)="deleteFile()">\r
            </div>\r
        </div>\r
        <button class="upload btn">\r
            @if (uploadProgress==100) {\r
            <img src="assets/icons/dr-home/patient-session/Vector.svg" alt="Vector" (click)="goTonext()">\r
            }@else {\r
            <img src="assets/icons/dr-home/patient-session/Vector1.svg" alt="Vector1">\r
            }\r
        </button>\r
    </div>\r
    @if(downloadBackupURL){\r
    <div class="downaloadAbleLink">\r
        <a [href]="downloadBackupURL" download>\r
            <img src="../../../assets/icons/Audio-download.svg" />Download Audio\r
        </a>\r
    </div>\r
    }\r
    }@else {\r
\r
    <!-- <div class="d-flex align-items-center gap-4">\r
        <mat-label class="mr-4">Does the patient participate in the conversation ?</mat-label>\r
        <div class="button r" id="button-1">\r
          <input type="checkbox" class="checkbox" (change)="selectConversation($event)" />\r
          <div class="knobs"></div>\r
          <div class="layer"></div>\r
        </div>\r
    </div> -->\r
    <div class="dr-record-btn"><img src="assets/icons/dr-home/patient-session/Frame.svg" alt="Frame"\r
            (click)="startRecording()"></div>\r
    <div class="dr-file" (click)="showConsenModal()">\r
        <input type="file" id="recorded_file" #audioControl (change)="onFileSelected($event)">\r
        <label>\r
            <img src="assets/icons/dr-home/patient-session/paperclip.svg" alt="paperclip">\r
            <span>Upload File</span>\r
        </label>\r
    </div>\r
    @if(downloadBackupURL){\r
    <div class="downaloadAbleLink">\r
        <a [href]="downloadBackupURL" download>\r
            <img src="../../../assets/icons/Audio-download.svg" />Download Audio\r
        </a>\r
    </div>\r
    }\r
    <!--  -->\r
    }\r
</div>\r
}\r
\r
@if(!startRecord){\r
<div class="record-started-page">\r
    <div class="frame">\r
        <img src="assets/icons/dr-home/patient-session/audio_wave.png" alt="audio_wave">\r
        <img src="assets/icons/dr-home/patient-session/wave.png" alt="wave">\r
    </div>\r
    <div class="timing-status">\r
        <div class="timing">{{recordingService.displayTime || '00:00'}}</div>\r
        <div class="status">Recording session</div>\r
    </div>\r
    <div class="action-btn">\r
        <div class="pause"><img (click)="recordingService.isPaused ? resumeRec(): pauseRec()"\r
                [src]=" recordingService.isPaused ? 'assets/icons/dr-home/patient-session/play.svg':'assets/icons/dr-home/patient-session/pause.svg'"\r
                alt="pause">\r
        </div>\r
        <div class="stop"><img (click)="stopRec()" src="assets/icons/dr-home/patient-session/stop.svg" alt="stop"></div>\r
    </div>\r
</div>\r
}\r
\r
<ng-template #PatientConsentModel>\r
    <div class="patient-consent">\r
        <div class="heading">\r
            <div class="title">Session Type</div>\r
            <div class="close-btn"><img src="assets/icons/dr-home/patient-session/close.svg" alt="close"\r
                    (click)="closeMode(false)">\r
            </div>\r
        </div>\r
        <div class="model-body text-start">\r
            <div class="patient-session d-flex gap-2 mb-3 justify-content-between flex-wrap">\r
                <mat-label class="body">Does the patient participate in the conversation ?</mat-label>\r
                <div class="button r m-0" id="button-1">\r
                    <input type="checkbox" class="checkbox" (change)="selectConversation($event)" />\r
                    <div class="knobs"></div>\r
                    <div class="layer"></div>\r
                </div>\r
            </div>\r
\r
            @if(isRecording){\r
            <div class="d-flex gap-4 justify-content-between flex-wrap"\r
                [ngClass]="!isConversationSelected ?'disabled':null">\r
                <mat-label class="body text-left">Do you have patient consent for recording the session ?</mat-label>\r
                <div class="button r m-0" id="button-1">\r
                    <input type="checkbox" class="checkbox" [disabled]="!isConversationSelected"\r
                        (change)="consentPatient($event)" #recordingConsent />\r
                    <div class="knobs"></div>\r
                    <div class="layer"></div>\r
                </div>\r
            </div>\r
            }\r
            <!-- @if(conversationService.socketModalUsed$() === 7){\r
            <div class="patient-session d-flex gap-2 mb-3 mt-3 justify-content-between align-items-center">\r
                @if(isRecording){\r
                <mat-label class="body">Select language for recording</mat-label>\r
\r
                }@else{\r
                <mat-label class="body">Select language for uploading file</mat-label>\r
                }\r
                <mat-select placeholder="language" id="demo" (selectionChange)="updateInputChange($event)"\r
                    [value]="'en-US'" class="languageSelect">\r
                    <mat-option [value]="'en-US'">English (en-US)</mat-option>\r
                    <mat-option [value]="'ml-IN'">Malayalam (ml-IN)</mat-option>\r
                    <mat-option [value]="'hi-IN'">Hindi (hi-IN)</mat-option>\r
                    <mat-option [value]="'id-ID'">Indonesia (id-ID)</mat-option>\r
                </mat-select>\r
            </div>\r
            } -->\r
        </div>\r
        <div class="model-footer">\r
            <button class="cancel" type="button" (click)="closeMode(false)">\r
                <p class="body m-0">Cancel</p>\r
            </button>\r
            <button class="start" type="button" (click)="Start()">\r
                <p class="body m-0">Start</p>\r
            </button>\r
        </div>\r
    </div>\r
</ng-template>`, styles: ['/* src/app/doctor-conversation/dr-patient-session/dr.patient.session.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.record-page {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  height: 100%;\n  text-align: center;\n}\n.record-page .frame img {\n  max-width: 250px;\n  max-height: 250px;\n}\n.record-page .dr-tile {\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n  margin-bottom: 10px;\n}\n.record-page .dr-description {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  margin-bottom: 10px;\n}\n.record-page .dr-record-btn {\n  margin: 20px 0px;\n}\n.record-page .dr-record-btn img {\n  width: 84px;\n  height: 84px;\n  cursor: pointer;\n}\n.record-page .dr-file {\n  border: 1px solid #EAE7EE;\n  background-color: #FCFCFD;\n  border-radius: 64px;\n  padding: 8px 18px;\n  cursor: pointer;\n}\n.record-page .dr-file img {\n  width: 16px;\n  height: 16px;\n  margin-right: 8px;\n  cursor: pointer;\n}\n.record-page .dr-file span {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  cursor: pointer;\n}\n.record-page .dr-file input {\n  display: none;\n}\n.record-page .downaloadAbleLink {\n  border: 1px solid #EAE7EE;\n  background-color: #FCFCFD;\n  border-radius: 64px;\n  padding: 8px 18px;\n  margin-top: 12px;\n}\n.record-page .downaloadAbleLink img {\n  width: 16px;\n  height: 16px;\n  margin-right: 8px;\n  cursor: pointer;\n}\n.record-page .downaloadAbleLink a {\n  text-decoration: none;\n  color: #000;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  cursor: pointer;\n}\n.record-page .dr-file-uploaded {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n@media screen and (max-width: 576px) {\n  .record-page .dr-file-uploaded {\n    flex-wrap: wrap;\n    width: 100%;\n  }\n}\n.record-page .dr-file-uploaded .file-data {\n  padding: 12px 18px;\n  background-color: #FCFCFD;\n  border: 1px solid #EAE7EE;\n  border-radius: 64px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n@media screen and (max-width: 576px) {\n  .record-page .dr-file-uploaded .file-data {\n    width: 100%;\n  }\n}\n@media screen and (max-width: 576px) {\n  .record-page .dr-file-uploaded .file-data .file {\n    width: 100%;\n  }\n}\n.record-page .dr-file-uploaded .file-data .file .name-size {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  margin-bottom: 8px;\n}\n@media screen and (max-width: 576px) {\n  .record-page .dr-file-uploaded .file-data .file .name-size {\n    width: 100%;\n  }\n}\n.record-page .dr-file-uploaded .file-data .file .name-size .name {\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #554864;\n}\n@media screen and (max-width: 576px) {\n  .record-page .dr-file-uploaded .file-data .file .name-size .name {\n    text-overflow: ellipsis;\n    display: block;\n    overflow: hidden;\n    width: 152px;\n  }\n}\n.record-page .dr-file-uploaded .file-data .file .name-size .size {\n  font-size: 12px;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #827198;\n}\n.record-page .dr-file-uploaded .file-data .file .progress {\n  height: 100%;\n}\n.record-page .dr-file-uploaded .file-data .file .progress mat-progress-bar {\n  border-radius: 6px;\n}\n.record-page .dr-file-uploaded .file-data .delete img {\n  cursor: pointer;\n}\n.record-page .dr-file-uploaded .upload img {\n  cursor: pointer;\n}\n.patient-consent .heading {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px;\n}\n.patient-consent .heading .title {\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n}\n.patient-consent .heading .close-btn {\n  cursor: pointer;\n}\n.patient-consent .model-body {\n  text-align: center;\n  padding: 24px;\n  border-top: 1px solid #E3DFE7;\n  border-bottom: 1px solid #E3DFE7;\n}\n.patient-consent .model-body .danger-img {\n  margin-bottom: 12px;\n}\n.patient-consent .model-body .description {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n}\n.patient-consent .model-body .consent mat-checkbox {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n}\n.patient-consent .model-footer {\n  display: flex;\n  gap: 10px;\n  justify-content: flex-end;\n  padding: 12px 18px;\n}\n.patient-consent .model-footer .cancel {\n  background: transparent;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121B3;\n}\n.patient-consent .model-footer .start {\n  background: #4121B3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n}\n.record-started-page {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  height: 100%;\n  text-align: center;\n}\n.record-started-page .frame {\n  position: relative;\n}\n.record-started-page .frame img {\n  object-fit: fill;\n}\n.record-started-page .frame img:first-child {\n  position: absolute;\n  left: 50%;\n  transform: translateX(-50%);\n}\n.record-started-page .frame .wave img {\n  width: 100%;\n  height: 200px;\n  object-fit: fill;\n}\n.record-started-page .timing-status .timing {\n  font-size: 24px;\n  font-weight: 700;\n  line-height: 28.8px;\n  color: #DF3529;\n}\n.record-started-page .timing-status .status {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  color: #2B2532;\n}\n.record-started-page .action-btn {\n  display: flex;\n  gap: 14px;\n  margin-top: 20px;\n}\n.record-started-page .action-btn .pause {\n  width: 68px;\n  height: 68px;\n  cursor: pointer;\n}\n.record-started-page .action-btn .stop {\n  width: 68px;\n  height: 68px;\n  cursor: pointer;\n}\n.disabled {\n  opacity: 0.5;\n  -webkit-user-select: none;\n  user-select: none;\n  pointer-events: none;\n}\nmat-select {\n  color: #2B2532;\n  font-size: 1.4rem;\n  font-weight: 700;\n  line-height: 23.8px;\n  text-align: left;\n  flex: 0 0 150px;\n}\n'] }]
  }], () => [{ type: MatDialog }, { type: ToasterService }], { PatientConsentModel: [{
    type: ViewChild,
    args: ["PatientConsentModel", { static: true }]
  }], audioControl: [{
    type: ViewChild,
    args: ["audioControl"]
  }], recordingConsent: [{
    type: ViewChild,
    args: ["recordingConsent"]
  }], isTranscriptGenerated: [{
    type: Output
  }], isFileUploadedAndRecorded: [{
    type: Output
  }], downloadBackupURL: [{
    type: Input
  }], progressComponent: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrPatientSessionComponent, { className: "DrPatientSessionComponent", filePath: "src/app/doctor-conversation/dr-patient-session/dr.patient.session.component.ts", lineNumber: 20 });
})();

// src/app/doctor-conversation/dr-new-conversation/dr.new.conversation.component.ts
var import_compute_cosine_similarity = __toESM(require_lib5());

// src/app/shared/components/regenerate-confirmation/regenerate-confirmation.component.ts
function RegenerateConfirmationComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h1", 2);
    \u0275\u0275text(1, "Regenerate Transcript");
    \u0275\u0275elementEnd();
  }
}
function RegenerateConfirmationComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h1", 2);
    \u0275\u0275text(1, "Regenerate Optimize Transcript");
    \u0275\u0275elementEnd();
  }
}
function RegenerateConfirmationComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1, "Are you sure you want to regenerate the transcript? This action will overwrite the current transcript, optimize transcript and summary.");
    \u0275\u0275elementEnd();
  }
}
function RegenerateConfirmationComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1, "Are you sure you want to regenerate the optimize transcript ? This action will overwrite the current optimize transcript and summary.");
    \u0275\u0275elementEnd();
  }
}
var _RegenerateConfirmationComponent = class _RegenerateConfirmationComponent {
  constructor() {
    this.modalData = inject(MAT_DIALOG_DATA);
  }
};
_RegenerateConfirmationComponent.\u0275fac = function RegenerateConfirmationComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _RegenerateConfirmationComponent)();
};
_RegenerateConfirmationComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegenerateConfirmationComponent, selectors: [["app-regenerate-confirmation"]], decls: 16, vars: 3, consts: [[1, "regenrateModalWrapper"], [1, "modalHeader", "d-flex", "align-items-center", "justify-content-between"], [1, "headline-medium"], ["mat-dialog-close", "", 1, "btn"], ["src", "../../../assets/icons/close.svg"], [1, "modalBody"], [1, "body"], [1, "modalFooter", "d-flex", "align-items-center", "justify-content-end"], ["mat-dialog-close", "", 1, "cancelBtn", "btn"], [1, "body-medium", "mb-0"], [1, "confirmBtn", "btn", 3, "mat-dialog-close"]], template: function RegenerateConfirmationComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
    \u0275\u0275template(2, RegenerateConfirmationComponent_Conditional_2_Template, 2, 0, "h1", 2)(3, RegenerateConfirmationComponent_Conditional_3_Template, 2, 0, "h1", 2);
    \u0275\u0275elementStart(4, "button", 3);
    \u0275\u0275element(5, "img", 4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 5);
    \u0275\u0275template(7, RegenerateConfirmationComponent_Conditional_7_Template, 2, 0, "p", 6)(8, RegenerateConfirmationComponent_Conditional_8_Template, 2, 0, "p", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 7)(10, "button", 8)(11, "p", 9);
    \u0275\u0275text(12, "No");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "button", 10)(14, "p", 9);
    \u0275\u0275text(15, "Yes");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.modalData.type === "transcript" ? 2 : 3);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx.modalData.type === "transcript" ? 7 : 8);
    \u0275\u0275advance(6);
    \u0275\u0275property("mat-dialog-close", true);
  }
}, dependencies: [SharedModule, MatDialogClose], styles: ["\n\n.regenrateModalWrapper[_ngcontent-%COMP%]   .modalHeader[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  border-bottom: 1px solid #E3DFE7;\n  margin-bottom: 16px;\n}\n.regenrateModalWrapper[_ngcontent-%COMP%]   .modalBody[_ngcontent-%COMP%] {\n  padding: 0 16px;\n}\n.regenrateModalWrapper[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%] {\n  padding: 8px;\n  gap: 8px;\n  border-top: 1px solid #E3DFE7;\n}\n.regenrateModalWrapper[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .cancelBtn[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  color: #4121B3;\n  background-color: transparent;\n}\n.regenrateModalWrapper[_ngcontent-%COMP%]   .modalFooter[_ngcontent-%COMP%]   .confirmBtn[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  background-color: #4121B3;\n  color: #fff;\n}"] });
var RegenerateConfirmationComponent = _RegenerateConfirmationComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RegenerateConfirmationComponent, [{
    type: Component,
    args: [{ selector: "app-regenerate-confirmation", imports: [SharedModule], template: `<div class="regenrateModalWrapper">\r
    <div class="modalHeader d-flex align-items-center justify-content-between">\r
       \r
        @if(modalData.type === 'transcript'){\r
            <h1 class="headline-medium">Regenerate Transcript</h1>\r
        }@else {\r
            <h1 class="headline-medium">Regenerate Optimize Transcript</h1>\r
\r
        }\r
        <button class="btn" mat-dialog-close><img src="../../../assets/icons/close.svg"></button>\r
    </div>\r
    <div class="modalBody">\r
        @if(modalData.type === 'transcript'){\r
            <p class="body">Are you sure you want to regenerate the transcript? This action will overwrite the current transcript, optimize transcript and summary.</p>\r
        }@else {\r
            <p class="body">Are you sure you want to regenerate the optimize transcript ? This action will overwrite the current optimize transcript and summary.</p>\r
        }\r
    </div>\r
    <div class="modalFooter d-flex align-items-center justify-content-end">\r
        <button class="cancelBtn btn" mat-dialog-close>\r
            <p class="body-medium mb-0">No</p>\r
        </button>\r
        <button class="confirmBtn btn" [mat-dialog-close]="true">\r
            <p class="body-medium mb-0">Yes</p>\r
        </button>\r
    </div>\r
</div>`, styles: ["/* src/app/shared/components/regenerate-confirmation/regenerate-confirmation.component.scss */\n.regenrateModalWrapper .modalHeader {\n  padding: 8px 16px;\n  border-bottom: 1px solid #E3DFE7;\n  margin-bottom: 16px;\n}\n.regenrateModalWrapper .modalBody {\n  padding: 0 16px;\n}\n.regenrateModalWrapper .modalFooter {\n  padding: 8px;\n  gap: 8px;\n  border-top: 1px solid #E3DFE7;\n}\n.regenrateModalWrapper .modalFooter .cancelBtn {\n  padding: 8px 16px;\n  color: #4121B3;\n  background-color: transparent;\n}\n.regenrateModalWrapper .modalFooter .confirmBtn {\n  padding: 8px 16px;\n  background-color: #4121B3;\n  color: #fff;\n}\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegenerateConfirmationComponent, { className: "RegenerateConfirmationComponent", filePath: "src/app/shared/components/regenerate-confirmation/regenerate-confirmation.component.ts", lineNumber: 11 });
})();

// src/app/shared/components/progress/progress.component.ts
var _c02 = (a0, a1, a2) => ({ active: a0, completed: a1, error: a2 });
function ProgressComponent_For_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 6);
  }
}
function ProgressComponent_For_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 10);
    \u0275\u0275element(2, "path", 11);
    \u0275\u0275elementEnd()();
  }
}
function ProgressComponent_For_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 12);
    \u0275\u0275element(2, "path", 13);
    \u0275\u0275elementEnd()();
  }
}
function ProgressComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 4);
    \u0275\u0275listener("click", function ProgressComponent_For_5_Template_li_click_0_listener() {
      const step_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.emitSteps(step_r2.title));
    });
    \u0275\u0275elementStart(1, "span", 5);
    \u0275\u0275template(2, ProgressComponent_For_5_Conditional_2_Template, 1, 0, "span", 6)(3, ProgressComponent_For_5_Conditional_3_Template, 3, 0, "span", 7)(4, ProgressComponent_For_5_Conditional_4_Template, 3, 0, "span", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 9);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r2 = ctx.$implicit;
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(3, _c02, step_r2.active && !step_r2.completed && !step_r2.error, step_r2.completed && !step_r2.error, step_r2.error));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(step_r2.active ? 2 : step_r2.completed && !step_r2.error ? 3 : step_r2.error ? 4 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(step_r2.title);
  }
}
var _ProgressComponent = class _ProgressComponent {
  constructor() {
    this.manualStepControl = false;
    this.steps = [
      { title: "Audio Upload", active: false, completed: false, error: false },
      { title: "Transcript", active: false, completed: false, error: false },
      { title: "Optimize Transcript", active: false, completed: false, error: false },
      { title: "Summary", active: false, completed: false, error: false }
    ];
    this.stepEmitter = new EventEmitter();
    this.currentStep = 0;
    this.errorText = "";
  }
  ngOnChanges() {
    if (this.apiResponse && !this.manualStepControl) {
      this.updateStepStatus(this.apiResponse);
    }
  }
  ngOnInit() {
    if (this.apiResponse && !this.manualStepControl) {
      this.updateStepStatus(this.apiResponse);
    }
  }
  emitSteps(stepTitle) {
    this.stepEmitter.emit(stepTitle);
  }
  /**
   * ✅ Dynamically update step status based on API response
   */
  updateStepStatus(response) {
    this.steps.forEach((step, index) => {
      step.completed = response[step.title.replace(/\s+/g, "")] || false;
      step.error = response[`${step.title.replace(/\s+/g, "")}Error`] || false;
    });
    this.updateCurrentStep();
    this.setErrorText();
  }
  /**
   * ✅ Manually control individual step states
   */
  setStepStatus(index, status) {
    if (this.manualStepControl && this.steps[index]) {
      this.steps[index] = __spreadValues(__spreadValues({}, this.steps[index]), status);
      this.updateCurrentStep();
      this.setErrorText();
    }
  }
  resetStepStatus() {
    this.steps.forEach((step) => {
      step.active = false;
      step.completed = false;
      step.error = false;
    });
  }
  /**
   * ✅ Update current step after state change
   */
  updateCurrentStep() {
    const nextStepIndex = this.steps.findIndex((step) => !step.completed && !step.error);
    this.currentStep = nextStepIndex !== -1 ? nextStepIndex : this.steps.length;
  }
  /**
   * ✅ Set error message if any error exists
   */
  setErrorText() {
    const errorStep = this.steps.find((step) => step.error);
    this.errorText = errorStep ? `${errorStep.title} failed. Please retry.` : "";
  }
  /**
   * ✅ Check if a step is active
   */
  isActive(index) {
    return this.steps[index]?.active || index === this.currentStep && !this.steps[index]?.completed && !this.steps[index]?.error;
  }
};
_ProgressComponent.\u0275fac = function ProgressComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ProgressComponent)();
};
_ProgressComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProgressComponent, selectors: [["app-progress"]], inputs: { apiResponse: "apiResponse", manualStepControl: "manualStepControl" }, outputs: { stepEmitter: "stepEmitter" }, features: [\u0275\u0275NgOnChangesFeature], decls: 6, vars: 0, consts: [[1, "progressContainer"], ["id", "trackProgressWrapper", 1, "trackProgressWrapper"], ["id", "trackProgress", 1, "trackProgress"], [1, "trackProgressItem", 3, "ngClass"], [1, "trackProgressItem", 3, "click", "ngClass"], [1, "progressPointer"], [1, "progressActive"], [1, "progressCompleted"], [1, "progressError"], [1, "mb-0", "body-medium"], ["width", "10", "height", "10", "viewBox", "0 0 10 10", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M3.5 7.5L1.5 5.5L0.5 6.5L3.5 9.5L9.5 3.5L8.5 2.5L3.5 7.5Z", "fill", "white"], ["width", "12", "height", "12", "viewBox", "0 0 24 24", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M6.4 19L5 17.6L10.6 12L5 6.4L6.4 5L12 10.6L17.6 5L19 6.4L13.4 12L19 17.6L17.6 19L12 13.4L6.4 19Z", "fill", "#ff0000"]], template: function ProgressComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 0)(2, "div", 1)(3, "ul", 2);
    \u0275\u0275repeaterCreate(4, ProgressComponent_For_5_Template, 7, 7, "li", 3, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx.steps);
  }
}, dependencies: [SharedModule, NgClass], styles: ['\n\n.progressContainer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-start;\n  align-items: center;\n}\n.trackProgressWrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 700px;\n  position: relative;\n}\n.trackProgress[_ngcontent-%COMP%] {\n  list-style: none;\n  display: flex;\n  align-items: center;\n  font-size: 14px;\n  justify-content: flex-start;\n  margin: 14px 0;\n}\n.trackProgressItem[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  position: relative;\n  flex: 1;\n}\n.trackProgressItem[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #000;\n  margin-top: 6px;\n  font-size: 12px;\n}\n.trackProgressItem.active[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #4318ac;\n}\n.trackProgressItem.completed[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #4318ac;\n}\n.trackProgressItem.completed[_ngcontent-%COMP%]::after {\n  border-bottom: 2px solid #4318ac;\n}\n.trackProgressItem.error[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: red;\n}\n.trackProgressItem[_ngcontent-%COMP%]:first-child::before {\n  content: none;\n}\n.trackProgressItem[_ngcontent-%COMP%]:last-child::after {\n  content: none;\n}\n.progressPointer[_ngcontent-%COMP%] {\n  width: 20px !important;\n  height: 20px !important;\n  border: 2px solid #c6c6c6;\n  border-radius: 100%;\n  position: relative;\n  background-color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 3;\n}\n.progressPointer[_ngcontent-%COMP%]   .progressActive[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  background-color: #4318ac;\n  display: none;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_pulseAnimation 1.5s infinite ease-in-out;\n}\n.progressPointer[_ngcontent-%COMP%]   .progressCompleted[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n  background-color: #4318ac;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n}\n.progressPointer[_ngcontent-%COMP%]   .progressError[_ngcontent-%COMP%] {\n  display: none;\n}\n.trackProgressItem.active[_ngcontent-%COMP%]   .progressPointer[_ngcontent-%COMP%] {\n  border: 2px solid #4318ac;\n}\n.trackProgressItem.active[_ngcontent-%COMP%]   .progressPointer[_ngcontent-%COMP%]   .progressActive[_ngcontent-%COMP%] {\n  display: flex;\n}\n.trackProgressItem.completed[_ngcontent-%COMP%]   .progressPointer[_ngcontent-%COMP%] {\n  background-color: #4318ac;\n  border: 2px solid #4318ac;\n}\n.trackProgressItem.completed[_ngcontent-%COMP%]   .progressPointer[_ngcontent-%COMP%]   .progressActive[_ngcontent-%COMP%] {\n  display: none;\n}\n.trackProgressItem.completed[_ngcontent-%COMP%]   .progressPointer[_ngcontent-%COMP%]   .progressCompleted[_ngcontent-%COMP%] {\n  display: flex;\n}\n.trackProgressItem.error[_ngcontent-%COMP%]   .progressPointer[_ngcontent-%COMP%] {\n  border: 2px solid red;\n  background-color: #ffebeb;\n}\n.trackProgressItem.error[_ngcontent-%COMP%]   .progressPointer[_ngcontent-%COMP%]   .progressError[_ngcontent-%COMP%] {\n  display: flex;\n}\n.trackProgressItem.error[_ngcontent-%COMP%]   .progressPointer[_ngcontent-%COMP%]   .progressActive[_ngcontent-%COMP%], \n.trackProgressItem.error[_ngcontent-%COMP%]   .progressPointer[_ngcontent-%COMP%]   .progressCompleted[_ngcontent-%COMP%] {\n  display: none;\n}\n.trackProgressItem[_ngcontent-%COMP%]::before, \n.trackProgressItem[_ngcontent-%COMP%]::after {\n  content: "";\n  display: block;\n  position: absolute;\n  width: 100%;\n  border-bottom: 2px solid #c6c6c6;\n  top: 24%;\n  transform: translateY(-50%);\n  transition: background-color 0.3s;\n}\n.trackProgressItem[_ngcontent-%COMP%]::before {\n  left: -50%;\n  z-index: 1;\n}\n.trackProgressItem[_ngcontent-%COMP%]::after {\n  left: 50%;\n  z-index: 2;\n}\n.trackProgressItem.completed.nextstep[_ngcontent-%COMP%]::after {\n  background-color: #4318ac;\n}\n.trackProgressItem[_ngcontent-%COMP%]:last-child::before, \n.trackProgressItem[_ngcontent-%COMP%]:last-child::after {\n  display: none;\n}\n#trackProgressErrorText[_ngcontent-%COMP%] {\n  text-align: center;\n  color: red;\n  margin-top: 10px;\n}\n@keyframes _ngcontent-%COMP%_pulseAnimation {\n  0% {\n    transform: scale(1);\n    box-shadow: 0 0 0 0 rgba(67, 24, 172, 0.2);\n  }\n  50% {\n    transform: scale(1.1);\n    box-shadow: 0 0 10px 4px rgba(67, 24, 172, 0.4);\n  }\n  100% {\n    transform: scale(1);\n    box-shadow: 0 0 0 0 rgba(67, 24, 172, 0.7);\n  }\n}'] });
var ProgressComponent = _ProgressComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProgressComponent, [{
    type: Component,
    args: [{ selector: "app-progress", imports: [SharedModule], standalone: true, template: '<ng-container>\r\n    <div class="progressContainer">\r\n        <div class="trackProgressWrapper" id="trackProgressWrapper">\r\n            <ul class="trackProgress" id="trackProgress">\r\n                @for (step of steps; track $index) {\r\n                <li class="trackProgressItem" [ngClass]="{\r\n                  active: step.active && !step.completed && !step.error,\r\n                  completed: step.completed && !step.error,\r\n                  error: step.error,\r\n                }" (click)="emitSteps(step.title)">\r\n                    <span class="progressPointer">\r\n                        <!-- Active Step Indicator -->\r\n                        @if(step.active){\r\n                        <span class="progressActive"></span>\r\n\r\n                        }@else if(step.completed && !step.error){\r\n                        <span class="progressCompleted">\r\n                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none"\r\n                                xmlns="http://www.w3.org/2000/svg">\r\n                                <path d="M3.5 7.5L1.5 5.5L0.5 6.5L3.5 9.5L9.5 3.5L8.5 2.5L3.5 7.5Z" fill="white" />\r\n                            </svg>\r\n                        </span>\r\n                        }@else if(step.error){\r\n                        <span class="progressError">\r\n                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"\r\n                                xmlns="http://www.w3.org/2000/svg">\r\n                                <path\r\n                                    d="M6.4 19L5 17.6L10.6 12L5 6.4L6.4 5L12 10.6L17.6 5L19 6.4L13.4 12L19 17.6L17.6 19L12 13.4L6.4 19Z"\r\n                                    fill="#ff0000" />\r\n                            </svg>\r\n                        </span>\r\n\r\n                        }\r\n                        <!-- Completed Checkmark -->\r\n\r\n                        <!-- Error Indicator -->\r\n                    </span>\r\n                    <p class="mb-0 body-medium">{{ step.title }}</p>\r\n                </li>\r\n\r\n                }\r\n            </ul>\r\n\r\n            <!-- Error Message (Optional) -->\r\n            <!-- <p *ngIf="errorText" id="trackProgressErrorText">{{ errorText }}</p> -->\r\n        </div>\r\n    </div>\r\n</ng-container>', styles: ['/* src/app/shared/components/progress/progress.component.scss */\n.progressContainer {\n  display: flex;\n  justify-content: flex-start;\n  align-items: center;\n}\n.trackProgressWrapper {\n  width: 100%;\n  max-width: 700px;\n  position: relative;\n}\n.trackProgress {\n  list-style: none;\n  display: flex;\n  align-items: center;\n  font-size: 14px;\n  justify-content: flex-start;\n  margin: 14px 0;\n}\n.trackProgressItem {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  position: relative;\n  flex: 1;\n}\n.trackProgressItem p {\n  color: #000;\n  margin-top: 6px;\n  font-size: 12px;\n}\n.trackProgressItem.active p {\n  color: #4318ac;\n}\n.trackProgressItem.completed p {\n  color: #4318ac;\n}\n.trackProgressItem.completed::after {\n  border-bottom: 2px solid #4318ac;\n}\n.trackProgressItem.error p {\n  color: red;\n}\n.trackProgressItem:first-child::before {\n  content: none;\n}\n.trackProgressItem:last-child::after {\n  content: none;\n}\n.progressPointer {\n  width: 20px !important;\n  height: 20px !important;\n  border: 2px solid #c6c6c6;\n  border-radius: 100%;\n  position: relative;\n  background-color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 3;\n}\n.progressPointer .progressActive {\n  width: 8px;\n  height: 8px;\n  background-color: #4318ac;\n  display: none;\n  border-radius: 50%;\n  animation: pulseAnimation 1.5s infinite ease-in-out;\n}\n.progressPointer .progressCompleted {\n  width: 12px;\n  height: 12px;\n  background-color: #4318ac;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n}\n.progressPointer .progressError {\n  display: none;\n}\n.trackProgressItem.active .progressPointer {\n  border: 2px solid #4318ac;\n}\n.trackProgressItem.active .progressPointer .progressActive {\n  display: flex;\n}\n.trackProgressItem.completed .progressPointer {\n  background-color: #4318ac;\n  border: 2px solid #4318ac;\n}\n.trackProgressItem.completed .progressPointer .progressActive {\n  display: none;\n}\n.trackProgressItem.completed .progressPointer .progressCompleted {\n  display: flex;\n}\n.trackProgressItem.error .progressPointer {\n  border: 2px solid red;\n  background-color: #ffebeb;\n}\n.trackProgressItem.error .progressPointer .progressError {\n  display: flex;\n}\n.trackProgressItem.error .progressPointer .progressActive,\n.trackProgressItem.error .progressPointer .progressCompleted {\n  display: none;\n}\n.trackProgressItem::before,\n.trackProgressItem::after {\n  content: "";\n  display: block;\n  position: absolute;\n  width: 100%;\n  border-bottom: 2px solid #c6c6c6;\n  top: 24%;\n  transform: translateY(-50%);\n  transition: background-color 0.3s;\n}\n.trackProgressItem::before {\n  left: -50%;\n  z-index: 1;\n}\n.trackProgressItem::after {\n  left: 50%;\n  z-index: 2;\n}\n.trackProgressItem.completed.nextstep::after {\n  background-color: #4318ac;\n}\n.trackProgressItem:last-child::before,\n.trackProgressItem:last-child::after {\n  display: none;\n}\n#trackProgressErrorText {\n  text-align: center;\n  color: red;\n  margin-top: 10px;\n}\n@keyframes pulseAnimation {\n  0% {\n    transform: scale(1);\n    box-shadow: 0 0 0 0 rgba(67, 24, 172, 0.2);\n  }\n  50% {\n    transform: scale(1.1);\n    box-shadow: 0 0 10px 4px rgba(67, 24, 172, 0.4);\n  }\n  100% {\n    transform: scale(1);\n    box-shadow: 0 0 0 0 rgba(67, 24, 172, 0.7);\n  }\n}\n'] }]
  }], null, { apiResponse: [{
    type: Input
  }], manualStepControl: [{
    type: Input
  }], stepEmitter: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProgressComponent, { className: "ProgressComponent", filePath: "src/app/shared/components/progress/progress.component.ts", lineNumber: 12 });
})();

// src/app/shared/components/skeleton-loader/skeleton-loader.component.ts
var _c03 = (a0, a1, a2) => ({ "width": a0, "height": a1, "border-radius": a2 });
function SkeletonLoaderComponent_Case_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 1);
  }
  if (rf & 2) {
    const width_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction3(1, _c03, width_r1, ctx_r1.lineHeight, ctx_r1.borderRadius));
  }
}
function SkeletonLoaderComponent_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275repeaterCreate(1, SkeletonLoaderComponent_Case_0_For_2_Template, 1, 5, "div", 1, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.lineWidths);
  }
}
function SkeletonLoaderComponent_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 2);
    \u0275\u0275element(2, "span", 3)(3, "span", 3)(4, "span", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
}
function SkeletonLoaderComponent_Case_2_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 1);
  }
  if (rf & 2) {
    const width_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction3(1, _c03, width_r3, ctx_r1.lineHeight, ctx_r1.borderRadius));
  }
}
function SkeletonLoaderComponent_Case_2_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 1);
  }
  if (rf & 2) {
    const width_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction3(1, _c03, width_r4, ctx_r1.lineHeight, ctx_r1.borderRadius));
  }
}
function SkeletonLoaderComponent_Case_2_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 1);
  }
  if (rf & 2) {
    const width_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction3(1, _c03, width_r5, ctx_r1.lineHeight, ctx_r1.borderRadius));
  }
}
function SkeletonLoaderComponent_Case_2_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 1);
  }
  if (rf & 2) {
    const width_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction3(1, _c03, width_r6, ctx_r1.lineHeight, ctx_r1.borderRadius));
  }
}
function SkeletonLoaderComponent_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "span", 4);
    \u0275\u0275repeaterCreate(2, SkeletonLoaderComponent_Case_2_For_3_Template, 1, 5, "div", 1, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275element(4, "span", 4);
    \u0275\u0275repeaterCreate(5, SkeletonLoaderComponent_Case_2_For_6_Template, 1, 5, "div", 1, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275element(7, "span", 4);
    \u0275\u0275repeaterCreate(8, SkeletonLoaderComponent_Case_2_For_9_Template, 1, 5, "div", 1, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275element(10, "span", 4);
    \u0275\u0275repeaterCreate(11, SkeletonLoaderComponent_Case_2_For_12_Template, 1, 5, "div", 1, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.lineWidths);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.lineWidths);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.lineWidths);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.lineWidths);
  }
}
function SkeletonLoaderComponent_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 0);
  }
}
var _SkeletonLoaderComponent = class _SkeletonLoaderComponent {
  constructor() {
    this.lineHeight = "16px";
    this.borderRadius = "4px";
    this.loaderType = "line";
  }
  ngOnChanges() {
    this.lineWidths = Array.from({ length: this.lines }, () => `${80 + Math.random() * 20}%`);
  }
};
_SkeletonLoaderComponent.\u0275fac = function SkeletonLoaderComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SkeletonLoaderComponent)();
};
_SkeletonLoaderComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SkeletonLoaderComponent, selectors: [["app-skeleton-loader"]], inputs: { lines: "lines", lineHeight: "lineHeight", borderRadius: "borderRadius", loaderType: "loaderType" }, features: [\u0275\u0275NgOnChangesFeature], decls: 4, vars: 1, consts: [[1, "sessionList"], [1, "skeleton-line", 3, "ngStyle"], [1, "chips-wrapper"], [1, "chips-skeleton"], [1, "skeleton-line", "summary"]], template: function SkeletonLoaderComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SkeletonLoaderComponent_Case_0_Template, 3, 0, "ng-container")(1, SkeletonLoaderComponent_Case_1_Template, 5, 0, "ng-container")(2, SkeletonLoaderComponent_Case_2_Template, 13, 0, "ng-container")(3, SkeletonLoaderComponent_Case_3_Template, 1, 0, "div", 0);
  }
  if (rf & 2) {
    let tmp_0_0;
    \u0275\u0275conditional((tmp_0_0 = ctx.loaderType) === "line" ? 0 : tmp_0_0 === "chips" ? 1 : tmp_0_0 === "summary" ? 2 : tmp_0_0 === "sessionList" ? 3 : -1);
  }
}, dependencies: [NgStyle], styles: ["\n\n.skeleton-line[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e0e0e0 50%,\n      #f0f0f0 75%);\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.5s infinite;\n  margin: 8px 0;\n}\n.skeleton-line.summary[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  display: inline-block;\n  width: 50px;\n  height: 10px;\n}\n@keyframes _ngcontent-%COMP%_shimmer {\n  0% {\n    background-position: -200% 0;\n  }\n  100% {\n    background-position: 200% 0;\n  }\n}\n.chips-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.chips-wrapper[_ngcontent-%COMP%]   .chips-skeleton[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e0e0e0 50%,\n      #f0f0f0 75%);\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.5s infinite;\n  border-radius: 64px;\n  padding: 8px 18px;\n  display: inline-block;\n  width: 150px;\n  height: 18px;\n}\n.sessionList[_ngcontent-%COMP%] {\n  width: 255px;\n  height: 55px;\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e0e0e0 50%,\n      #f0f0f0 75%);\n  animation: _ngcontent-%COMP%_shimmer 1.5s infinite;\n}"] });
var SkeletonLoaderComponent = _SkeletonLoaderComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SkeletonLoaderComponent, [{
    type: Component,
    args: [{ selector: "app-skeleton-loader", imports: [NgStyle], template: `@switch (loaderType) {\r
    @case ('line') {\r
    <ng-container>\r
        @for (width of lineWidths; track $index) {\r
        <div class="skeleton-line" [ngStyle]="{ 'width': width, 'height': lineHeight, 'border-radius': borderRadius }">\r
        </div>\r
        }\r
    </ng-container>\r
    }\r
    @case('chips'){\r
    <ng-container>\r
        <div class="chips-wrapper">\r
            <span class="chips-skeleton"></span>\r
            <span class="chips-skeleton"></span>\r
            <span class="chips-skeleton"></span>\r
        </div>\r
    </ng-container>\r
    }\r
    @case('summary'){\r
    <ng-container>\r
        <span class="skeleton-line summary"></span>\r
        @for (width of lineWidths; track $index) {\r
        <div class="skeleton-line" [ngStyle]="{ 'width': width, 'height': lineHeight, 'border-radius': borderRadius }">\r
        </div>\r
        }\r
        <span class="skeleton-line summary"></span>\r
        @for (width of lineWidths; track $index) {\r
        <div class="skeleton-line" [ngStyle]="{ 'width': width, 'height': lineHeight, 'border-radius': borderRadius }">\r
        </div>\r
        }\r
        <span class="skeleton-line summary"></span>\r
        @for (width of lineWidths; track $index) {\r
        <div class="skeleton-line" [ngStyle]="{ 'width': width, 'height': lineHeight, 'border-radius': borderRadius }">\r
        </div>\r
        }\r
        <span class="skeleton-line summary"></span>\r
        @for (width of lineWidths; track $index) {\r
        <div class="skeleton-line" [ngStyle]="{ 'width': width, 'height': lineHeight, 'border-radius': borderRadius }">\r
        </div>\r
        }\r
    </ng-container>\r
    }\r
    @case('sessionList'){\r
        <div class="sessionList"></div>\r
    }\r
    }`, styles: ["/* src/app/shared/components/skeleton-loader/skeleton-loader.component.scss */\n.skeleton-line {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e0e0e0 50%,\n      #f0f0f0 75%);\n  background-size: 200% 100%;\n  animation: shimmer 1.5s infinite;\n  margin: 8px 0;\n}\n.skeleton-line.summary {\n  border-radius: 8px;\n  display: inline-block;\n  width: 50px;\n  height: 10px;\n}\n@keyframes shimmer {\n  0% {\n    background-position: -200% 0;\n  }\n  100% {\n    background-position: 200% 0;\n  }\n}\n.chips-wrapper {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.chips-wrapper .chips-skeleton {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e0e0e0 50%,\n      #f0f0f0 75%);\n  background-size: 200% 100%;\n  animation: shimmer 1.5s infinite;\n  border-radius: 64px;\n  padding: 8px 18px;\n  display: inline-block;\n  width: 150px;\n  height: 18px;\n}\n.sessionList {\n  width: 255px;\n  height: 55px;\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e0e0e0 50%,\n      #f0f0f0 75%);\n  animation: shimmer 1.5s infinite;\n}\n"] }]
  }], null, { lines: [{
    type: Input
  }], lineHeight: [{
    type: Input
  }], borderRadius: [{
    type: Input
  }], loaderType: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SkeletonLoaderComponent, { className: "SkeletonLoaderComponent", filePath: "src/app/shared/components/skeleton-loader/skeleton-loader.component.ts", lineNumber: 12 });
})();

// src/app/shared/components/feedback-and-rating/feedback-and-rating.component.ts
var _c04 = ["ratingStar"];
function FeedbackAndRatingComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.rating || 1, "/5 ");
  }
}
var _FeedbackAndRatingComponent = class _FeedbackAndRatingComponent {
  constructor(conversationService, data, toasterService) {
    this.conversationService = conversationService;
    this.data = data;
    this.toasterService = toasterService;
    this.closeFeedbackForm = new EventEmitter();
    this.session_id = "";
    this.rating = 0;
    this.emptyStar = "assets/icons/Stargradient.svg";
    this.filledStar = "assets/icons/StarStroke.svg";
    this.feedback = { comment: "" };
    this.feedbackData = data?.feedbackData;
  }
  ngOnChanges() {
    this.session_id = this.feedbackData;
  }
  ngOnInit() {
  }
  cancel() {
    this.closeFeedbackForm.emit(null);
  }
  rate(rating) {
    this.rating = rating;
    this.ratingStar.forEach((star) => {
      const starId = parseInt(star.nativeElement.id);
      if (starId <= rating) {
        star.nativeElement.src = this.filledStar;
      } else {
        star.nativeElement.src = this.emptyStar;
      }
    });
  }
  submitFeedback() {
    const feedbackData = {
      rating: this.rating,
      review: this.feedback.comment,
      session_id: this.session_id
    };
    this.conversationService.feedBack(feedbackData).subscribe({
      next: (response) => {
        if (response && response?.status === 200) {
          this.closeFeedbackForm.emit(feedbackData);
          this.toasterService.showToaster({
            title: "Success",
            message: response.message
          }, "success-light");
        }
      },
      error: (error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error.error || error.error.message
        }, "error-light");
      }
    });
  }
};
_FeedbackAndRatingComponent.\u0275fac = function FeedbackAndRatingComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FeedbackAndRatingComponent)(\u0275\u0275directiveInject(ConversationService), \u0275\u0275directiveInject(MAT_DIALOG_DATA), \u0275\u0275directiveInject(ToasterService));
};
_FeedbackAndRatingComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FeedbackAndRatingComponent, selectors: [["app-feedback-and-rating"]], viewQuery: function FeedbackAndRatingComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c04, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.ratingStar = _t);
  }
}, inputs: { feedbackData: "feedbackData" }, outputs: { closeFeedbackForm: "closeFeedbackForm" }, features: [\u0275\u0275NgOnChangesFeature], decls: 27, vars: 13, consts: [["ratingStar", ""], [1, "feedback-container"], [1, "body-text", "mb-0"], [1, "rating-container"], [1, "stars", "mt"], ["alt", "rating", 1, "star-icon", 3, "click", "src", "id"], [1, "rating-text", "mt-2"], [1, "comments-container", "mt"], [1, "mb-3", "mt-3"], ["id", "exampleFormControlTextarea1", "rows", "5", "placeholder", "Share your thoughts or suggestions...", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "btn", "submit-button", 3, "click", "disabled"], [1, "btn", "skip-button", 3, "click"]], template: function FeedbackAndRatingComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "p", 2);
    \u0275\u0275text(2, "Your feedback matters!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 3)(4, "p");
    \u0275\u0275text(5, "Help Us Improve! Share Your Feedback!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 4)(7, "img", 5, 0);
    \u0275\u0275listener("click", function FeedbackAndRatingComponent_Template_img_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.rate(1));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "img", 5, 0);
    \u0275\u0275listener("click", function FeedbackAndRatingComponent_Template_img_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.rate(2));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "img", 5, 0);
    \u0275\u0275listener("click", function FeedbackAndRatingComponent_Template_img_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.rate(3));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "img", 5, 0);
    \u0275\u0275listener("click", function FeedbackAndRatingComponent_Template_img_click_13_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.rate(4));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "img", 5, 0);
    \u0275\u0275listener("click", function FeedbackAndRatingComponent_Template_img_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.rate(5));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, FeedbackAndRatingComponent_Conditional_17_Template, 2, 1, "p", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 7)(19, "mat-label");
    \u0275\u0275text(20, "Additional Comments (Optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 8)(22, "textarea", 9);
    \u0275\u0275twoWayListener("ngModelChange", function FeedbackAndRatingComponent_Template_textarea_ngModelChange_22_listener($event) {
      \u0275\u0275restoreView(_r1);
      \u0275\u0275twoWayBindingSet(ctx.feedback.comment, $event) || (ctx.feedback.comment = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(23, "button", 10);
    \u0275\u0275listener("click", function FeedbackAndRatingComponent_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.submitFeedback());
    });
    \u0275\u0275text(24, "Submit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "button", 11);
    \u0275\u0275listener("click", function FeedbackAndRatingComponent_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.cancel());
    });
    \u0275\u0275text(26, "Skip");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(7);
    \u0275\u0275property("src", ctx.emptyStar, \u0275\u0275sanitizeUrl)("id", 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx.emptyStar, \u0275\u0275sanitizeUrl)("id", 2);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx.emptyStar, \u0275\u0275sanitizeUrl)("id", 3);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx.emptyStar, \u0275\u0275sanitizeUrl)("id", 4);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx.emptyStar, \u0275\u0275sanitizeUrl)("id", 5);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.rating >= 1 ? 17 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx.feedback.comment);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx.rating === 0);
  }
}, dependencies: [
  FormsModule,
  DefaultValueAccessor,
  NgControlStatus,
  NgModel,
  CommonModule,
  MatInputModule,
  MatLabel,
  MatButtonModule,
  MatDialogModule
], styles: ["\n\n.feedback-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  background: #FCFCFD;\n  border-radius: 10px;\n  overflow: auto;\n}\n.feedback-container[_ngcontent-%COMP%]   .body-text[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 600;\n  color: #2B2532;\n}\n.feedback-container[_ngcontent-%COMP%]   .modal-title[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: bold;\n  margin-bottom: 16px;\n  color: #2B2532;\n}\n.feedback-container[_ngcontent-%COMP%]   .rating-container[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #554864;\n  margin-bottom: 8px;\n}\n.feedback-container[_ngcontent-%COMP%]   .rating-container[_ngcontent-%COMP%]   .rating-text[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n.feedback-container[_ngcontent-%COMP%]   .rating-container[_ngcontent-%COMP%]   .stars[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.feedback-container[_ngcontent-%COMP%]   .rating-container[_ngcontent-%COMP%]   .stars[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  margin-right: 22px;\n  cursor: pointer;\n  transition: transform 0.3s ease-in-out;\n}\n.feedback-container[_ngcontent-%COMP%]   .rating-container[_ngcontent-%COMP%]   .stars[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]:hover {\n  transform: scale(1.1);\n}\n.feedback-container[_ngcontent-%COMP%]   .rating-container[_ngcontent-%COMP%]   .stars[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]:last-child {\n  margin-right: 0;\n}\n.feedback-container[_ngcontent-%COMP%]   .comments-container[_ngcontent-%COMP%] {\n  text-align: left;\n  margin-top: 24px;\n}\n.feedback-container[_ngcontent-%COMP%]   .comments-container[_ngcontent-%COMP%]   mat-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  display: block;\n  margin-bottom: 8px;\n  color: #827198;\n}\n.feedback-container[_ngcontent-%COMP%]   .comments-container[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.feedback-container[_ngcontent-%COMP%]   .submit-button[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px;\n  font-size: 16px;\n  font-weight: 500;\n  border-radius: 14px;\n  margin-top: 15px;\n  transition: all 0.3s ease-in-out;\n  background-color: #4121B3;\n  color: #FCFCFD;\n  border: none;\n}\n.feedback-container[_ngcontent-%COMP%]   .submit-button[_ngcontent-%COMP%]:focus {\n  outline: none;\n  box-shadow: 0 0 0 3px rgba(75, 38, 210, 0.2);\n}\n.feedback-container[_ngcontent-%COMP%]   .skip-button[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px;\n  font-size: 16px;\n  font-weight: 500;\n  border-radius: 14px;\n  margin-top: 15px;\n  transition: all 0.3s ease-in-out;\n  background-color: transparent;\n  color: #4B26D2;\n}\n.feedback-container[_ngcontent-%COMP%]   .skip-button[_ngcontent-%COMP%]:hover {\n  background-color: #F7F4FE;\n}\n.feedback-container[_ngcontent-%COMP%]   .skip-button[_ngcontent-%COMP%]:focus {\n  outline: none;\n  box-shadow: 0 0 0 3px rgba(75, 38, 210, 0.2);\n}\n.form-control[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  border: 2px solid #EAE7EE;\n  transition: border-color 0.3s ease-in-out, box-shadow 0.3s ease-in-out;\n}\n.form-control[_ngcontent-%COMP%]:focus {\n  border-color: #4B26D2 !important;\n  box-shadow: 0 0 5px rgba(75, 38, 210, 0.2) !important;\n  outline: none !important;\n}\ntextarea[_ngcontent-%COMP%] {\n  resize: none;\n  font-size: 14px;\n  min-height: 100px;\n}\n  .mdc-dialog__surface {\n  border-radius: 25px !important;\n}\n@media (max-width: 768px) {\n  .feedback-container[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n  .feedback-container[_ngcontent-%COMP%]   .body-text[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .feedback-container[_ngcontent-%COMP%]   .modal-title[_ngcontent-%COMP%] {\n    font-size: 18px;\n  }\n  .feedback-container[_ngcontent-%COMP%]   .rating-container[_ngcontent-%COMP%]   .stars[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    margin-right: 16px;\n  }\n}"] });
var FeedbackAndRatingComponent = _FeedbackAndRatingComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FeedbackAndRatingComponent, [{
    type: Component,
    args: [{ selector: "app-feedback-and-rating", standalone: true, imports: [
      FormsModule,
      CommonModule,
      FormsModule,
      MatInputModule,
      MatButtonModule,
      MatDialogModule
    ], template: `<div class="feedback-container">\r
    <p class="body-text mb-0">Your feedback matters!</p>\r
    <div class="rating-container">\r
        <p>Help Us Improve! Share Your Feedback!</p>\r
        <div class="stars mt">\r
            <!-- @for (star of stars; track $index) {\r
            <img [src]="$index < rating ? emptyStar :  filledStar" (click)="rate($index)"\r
                [ngClass]="{'selected': $index < rating}" alt="Star" class="star-icon">\r
            } -->\r
                <img [src]="emptyStar" alt="rating" class="star-icon" (click)="rate(1)" #ratingStar [id]="1"/>\r
                <img [src]="emptyStar" alt="rating" class="star-icon" (click)="rate(2)" #ratingStar [id]="2"/>\r
                <img [src]="emptyStar" alt="rating" class="star-icon" (click)="rate(3)" #ratingStar [id]="3"/>\r
                <img [src]="emptyStar" alt="rating" class="star-icon" (click)="rate(4)" #ratingStar [id]="4"/>\r
                <img [src]="emptyStar" alt="rating" class="star-icon" (click)="rate(5)" #ratingStar [id]="5"/>\r
            @if(rating >= 1){\r
                <p class="rating-text mt-2"> {{ rating || 1 }}/5 </p>\r
            }\r
        </div>\r
\r
        <div class="comments-container mt">\r
            <mat-label>Additional Comments (Optional)</mat-label>\r
            <div class="mb-3 mt-3">\r
                <textarea class="form-control" id="exampleFormControlTextarea1" rows="5"  placeholder="Share your thoughts or suggestions..." [(ngModel)]="feedback.comment"></textarea>\r
            </div>\r
        </div>\r
    </div>\r
    <button class="btn submit-button" (click)="submitFeedback()" [disabled]="rating === 0">Submit</button>\r
    <button class="btn skip-button" (click)="cancel()">Skip</button>\r
</div>`, styles: ["/* src/app/shared/components/feedback-and-rating/feedback-and-rating.component.scss */\n.feedback-container {\n  padding: 24px;\n  background: #FCFCFD;\n  border-radius: 10px;\n  overflow: auto;\n}\n.feedback-container .body-text {\n  font-size: 24px;\n  font-weight: 600;\n  color: #2B2532;\n}\n.feedback-container .modal-title {\n  font-size: 22px;\n  font-weight: bold;\n  margin-bottom: 16px;\n  color: #2B2532;\n}\n.feedback-container .rating-container p {\n  font-size: 14px;\n  color: #554864;\n  margin-bottom: 8px;\n}\n.feedback-container .rating-container .rating-text {\n  margin-left: auto;\n}\n.feedback-container .rating-container .stars {\n  display: flex;\n  align-items: center;\n}\n.feedback-container .rating-container .stars img {\n  margin-right: 22px;\n  cursor: pointer;\n  transition: transform 0.3s ease-in-out;\n}\n.feedback-container .rating-container .stars img:hover {\n  transform: scale(1.1);\n}\n.feedback-container .rating-container .stars img:last-child {\n  margin-right: 0;\n}\n.feedback-container .comments-container {\n  text-align: left;\n  margin-top: 24px;\n}\n.feedback-container .comments-container mat-label {\n  font-size: 14px;\n  font-weight: 500;\n  display: block;\n  margin-bottom: 8px;\n  color: #827198;\n}\n.feedback-container .comments-container mat-form-field {\n  width: 100%;\n}\n.feedback-container .submit-button {\n  width: 100%;\n  padding: 12px;\n  font-size: 16px;\n  font-weight: 500;\n  border-radius: 14px;\n  margin-top: 15px;\n  transition: all 0.3s ease-in-out;\n  background-color: #4121B3;\n  color: #FCFCFD;\n  border: none;\n}\n.feedback-container .submit-button:focus {\n  outline: none;\n  box-shadow: 0 0 0 3px rgba(75, 38, 210, 0.2);\n}\n.feedback-container .skip-button {\n  width: 100%;\n  padding: 12px;\n  font-size: 16px;\n  font-weight: 500;\n  border-radius: 14px;\n  margin-top: 15px;\n  transition: all 0.3s ease-in-out;\n  background-color: transparent;\n  color: #4B26D2;\n}\n.feedback-container .skip-button:hover {\n  background-color: #F7F4FE;\n}\n.feedback-container .skip-button:focus {\n  outline: none;\n  box-shadow: 0 0 0 3px rgba(75, 38, 210, 0.2);\n}\n.form-control {\n  border-radius: 12px;\n  border: 2px solid #EAE7EE;\n  transition: border-color 0.3s ease-in-out, box-shadow 0.3s ease-in-out;\n}\n.form-control:focus {\n  border-color: #4B26D2 !important;\n  box-shadow: 0 0 5px rgba(75, 38, 210, 0.2) !important;\n  outline: none !important;\n}\ntextarea {\n  resize: none;\n  font-size: 14px;\n  min-height: 100px;\n}\n::ng-deep .mdc-dialog__surface {\n  border-radius: 25px !important;\n}\n@media (max-width: 768px) {\n  .feedback-container {\n    padding: 20px;\n  }\n  .feedback-container .body-text {\n    font-size: 20px;\n  }\n  .feedback-container .modal-title {\n    font-size: 18px;\n  }\n  .feedback-container .rating-container .stars img {\n    margin-right: 16px;\n  }\n}\n"] }]
  }], () => [{ type: ConversationService }, { type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }, { type: ToasterService }], { closeFeedbackForm: [{
    type: Output
  }], feedbackData: [{
    type: Input
  }], ratingStar: [{
    type: ViewChildren,
    args: ["ratingStar"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FeedbackAndRatingComponent, { className: "FeedbackAndRatingComponent", filePath: "src/app/shared/components/feedback-and-rating/feedback-and-rating.component.ts", lineNumber: 22 });
})();

// src/app/shared/services/notification-banner.service.ts
var _NotificationBannerService = class _NotificationBannerService {
  constructor() {
    this.isShowNotification = signal(false);
    this.notificationConfig = signal(null);
  }
  showNotification(config) {
    this.isShowNotification.update((prevValue) => prevValue = true);
    this.notificationConfig.update((prevValue) => prevValue = config);
  }
  hideNotification() {
    this.isShowNotification.update((prevValue) => prevValue = false);
    this.notificationConfig.update((prevValue) => prevValue = null);
  }
};
_NotificationBannerService.\u0275fac = function NotificationBannerService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _NotificationBannerService)();
};
_NotificationBannerService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NotificationBannerService, factory: _NotificationBannerService.\u0275fac, providedIn: "root" });
var NotificationBannerService = _NotificationBannerService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotificationBannerService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/shared/components/notification-banner/notification-banner.component.ts
function NotificationBannerComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "p", 2);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 3);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_2_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_1_0 = ctx_r0.notificationService.notificationConfig()) == null ? null : tmp_1_0.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_2_0 = ctx_r0.notificationService.notificationConfig()) == null ? null : tmp_2_0.message);
  }
}
var _NotificationBannerComponent = class _NotificationBannerComponent {
  constructor() {
    this.notificationService = inject(NotificationBannerService);
  }
};
_NotificationBannerComponent.\u0275fac = function NotificationBannerComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _NotificationBannerComponent)();
};
_NotificationBannerComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NotificationBannerComponent, selectors: [["app-notification-banner"]], decls: 2, vars: 1, consts: [[1, "notificationWrapper", "static", "processing-light"], [1, "contentWrapper"], [1, "mb-0", "body-medium", "toastTitle"], [1, "mb-0", "body", "toastMsg"]], template: function NotificationBannerComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, NotificationBannerComponent_Conditional_1_Template, 6, 2, "div", 0);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.notificationService.isShowNotification() ? 1 : -1);
  }
}, styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.notificationWrapper[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 12px;\n  display: flex;\n  align-items: center;\n  margin: 8px;\n}\n.notificationWrapper[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%] {\n  margin-left: 12px;\n}\n.notificationWrapper.success-light[_ngcontent-%COMP%] {\n  background-color: #E0F8C4;\n}\n.notificationWrapper.success-light[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 2px;\n  height: 100%;\n  border-radius: 8px;\n  background-color: #497823;\n}\n.notificationWrapper.success-light[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .toastTitle[_ngcontent-%COMP%] {\n  color: #497823;\n}\n.notificationWrapper.success-light[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .toastMsg[_ngcontent-%COMP%] {\n  color: #2B2532;\n  word-break: break-word;\n}\n.notificationWrapper.error-light[_ngcontent-%COMP%] {\n  background-color: #FAE4E4;\n}\n.notificationWrapper.error-light[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 2px;\n  height: 100%;\n  border-radius: 8px;\n  background-color: #DF3529;\n}\n.notificationWrapper.error-light[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .toastTitle[_ngcontent-%COMP%] {\n  color: #B0261B;\n}\n.notificationWrapper.error-light[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .toastMsg[_ngcontent-%COMP%] {\n  color: #2B2532;\n  word-break: break-word;\n}\n.notificationWrapper.info-light[_ngcontent-%COMP%] {\n  background-color: #FDF5DA;\n}\n.notificationWrapper.info-light[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 2px;\n  height: 100%;\n  border-radius: 8px;\n  background-color: #70591B;\n}\n.notificationWrapper.info-light[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .toastTitle[_ngcontent-%COMP%] {\n  color: #70591B;\n}\n.notificationWrapper.info-light[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .toastMsg[_ngcontent-%COMP%] {\n  color: #2B2532;\n  word-break: break-word;\n}\n.notificationWrapper.processing-light[_ngcontent-%COMP%] {\n  background-color: #FDF5DA;\n}\n.notificationWrapper.processing-light[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 2px;\n  height: 100%;\n  border-radius: 8px;\n  background-color: #70591B;\n}\n.notificationWrapper.processing-light[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .toastTitle[_ngcontent-%COMP%] {\n  color: #70591B;\n}\n.notificationWrapper.processing-light[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .toastMsg[_ngcontent-%COMP%] {\n  color: #000;\n  word-break: break-word;\n}'] });
var NotificationBannerComponent = _NotificationBannerComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotificationBannerComponent, [{
    type: Component,
    args: [{ selector: "app-notification-banner", imports: [], template: '<ng-container>\r\n        @if (notificationService.isShowNotification()) {\r\n            <div class="notificationWrapper static processing-light">\r\n                <div class="contentWrapper">\r\n                    <p class="mb-0 body-medium toastTitle">{{notificationService.notificationConfig()?.title}}</p>\r\n                    <p class="mb-0 body toastMsg">{{notificationService.notificationConfig()?.message}}</p>\r\n                </div>\r\n            </div>\r\n        }\r\n</ng-container>', styles: ['/* src/app/shared/components/notification-banner/notification-banner.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.notificationWrapper {\n  position: relative;\n  padding: 12px;\n  display: flex;\n  align-items: center;\n  margin: 8px;\n}\n.notificationWrapper .contentWrapper {\n  margin-left: 12px;\n}\n.notificationWrapper.success-light {\n  background-color: #E0F8C4;\n}\n.notificationWrapper.success-light::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 2px;\n  height: 100%;\n  border-radius: 8px;\n  background-color: #497823;\n}\n.notificationWrapper.success-light .contentWrapper .toastTitle {\n  color: #497823;\n}\n.notificationWrapper.success-light .contentWrapper .toastMsg {\n  color: #2B2532;\n  word-break: break-word;\n}\n.notificationWrapper.error-light {\n  background-color: #FAE4E4;\n}\n.notificationWrapper.error-light::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 2px;\n  height: 100%;\n  border-radius: 8px;\n  background-color: #DF3529;\n}\n.notificationWrapper.error-light .contentWrapper .toastTitle {\n  color: #B0261B;\n}\n.notificationWrapper.error-light .contentWrapper .toastMsg {\n  color: #2B2532;\n  word-break: break-word;\n}\n.notificationWrapper.info-light {\n  background-color: #FDF5DA;\n}\n.notificationWrapper.info-light::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 2px;\n  height: 100%;\n  border-radius: 8px;\n  background-color: #70591B;\n}\n.notificationWrapper.info-light .contentWrapper .toastTitle {\n  color: #70591B;\n}\n.notificationWrapper.info-light .contentWrapper .toastMsg {\n  color: #2B2532;\n  word-break: break-word;\n}\n.notificationWrapper.processing-light {\n  background-color: #FDF5DA;\n}\n.notificationWrapper.processing-light::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 2px;\n  height: 100%;\n  border-radius: 8px;\n  background-color: #70591B;\n}\n.notificationWrapper.processing-light .contentWrapper .toastTitle {\n  color: #70591B;\n}\n.notificationWrapper.processing-light .contentWrapper .toastMsg {\n  color: #000;\n  word-break: break-word;\n}\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NotificationBannerComponent, { className: "NotificationBannerComponent", filePath: "src/app/shared/components/notification-banner/notification-banner.component.ts", lineNumber: 10 });
})();

// node_modules/engine.io-parser/build/esm/commons.js
var PACKET_TYPES = /* @__PURE__ */ Object.create(null);
PACKET_TYPES["open"] = "0";
PACKET_TYPES["close"] = "1";
PACKET_TYPES["ping"] = "2";
PACKET_TYPES["pong"] = "3";
PACKET_TYPES["message"] = "4";
PACKET_TYPES["upgrade"] = "5";
PACKET_TYPES["noop"] = "6";
var PACKET_TYPES_REVERSE = /* @__PURE__ */ Object.create(null);
Object.keys(PACKET_TYPES).forEach((key) => {
  PACKET_TYPES_REVERSE[PACKET_TYPES[key]] = key;
});
var ERROR_PACKET = {
  type: "error",
  data: "parser error"
};

// node_modules/engine.io-parser/build/esm/encodePacket.browser.js
var withNativeBlob = typeof Blob === "function" || typeof Blob !== "undefined" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]";
var withNativeArrayBuffer = typeof ArrayBuffer === "function";
var isView = (obj) => {
  return typeof ArrayBuffer.isView === "function" ? ArrayBuffer.isView(obj) : obj && obj.buffer instanceof ArrayBuffer;
};
var encodePacket = ({
  type,
  data
}, supportsBinary, callback) => {
  if (withNativeBlob && data instanceof Blob) {
    if (supportsBinary) {
      return callback(data);
    } else {
      return encodeBlobAsBase64(data, callback);
    }
  } else if (withNativeArrayBuffer && (data instanceof ArrayBuffer || isView(data))) {
    if (supportsBinary) {
      return callback(data);
    } else {
      return encodeBlobAsBase64(new Blob([data]), callback);
    }
  }
  return callback(PACKET_TYPES[type] + (data || ""));
};
var encodeBlobAsBase64 = (data, callback) => {
  const fileReader = new FileReader();
  fileReader.onload = function() {
    const content = fileReader.result.split(",")[1];
    callback("b" + (content || ""));
  };
  return fileReader.readAsDataURL(data);
};
function toArray(data) {
  if (data instanceof Uint8Array) {
    return data;
  } else if (data instanceof ArrayBuffer) {
    return new Uint8Array(data);
  } else {
    return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  }
}
var TEXT_ENCODER;
function encodePacketToBinary(packet, callback) {
  if (withNativeBlob && packet.data instanceof Blob) {
    return packet.data.arrayBuffer().then(toArray).then(callback);
  } else if (withNativeArrayBuffer && (packet.data instanceof ArrayBuffer || isView(packet.data))) {
    return callback(toArray(packet.data));
  }
  encodePacket(packet, false, (encoded) => {
    if (!TEXT_ENCODER) {
      TEXT_ENCODER = new TextEncoder();
    }
    callback(TEXT_ENCODER.encode(encoded));
  });
}

// node_modules/engine.io-parser/build/esm/contrib/base64-arraybuffer.js
var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);
for (let i = 0; i < chars.length; i++) {
  lookup[chars.charCodeAt(i)] = i;
}
var decode = (base64) => {
  let bufferLength = base64.length * 0.75, len = base64.length, i, p = 0, encoded1, encoded2, encoded3, encoded4;
  if (base64[base64.length - 1] === "=") {
    bufferLength--;
    if (base64[base64.length - 2] === "=") {
      bufferLength--;
    }
  }
  const arraybuffer = new ArrayBuffer(bufferLength), bytes = new Uint8Array(arraybuffer);
  for (i = 0; i < len; i += 4) {
    encoded1 = lookup[base64.charCodeAt(i)];
    encoded2 = lookup[base64.charCodeAt(i + 1)];
    encoded3 = lookup[base64.charCodeAt(i + 2)];
    encoded4 = lookup[base64.charCodeAt(i + 3)];
    bytes[p++] = encoded1 << 2 | encoded2 >> 4;
    bytes[p++] = (encoded2 & 15) << 4 | encoded3 >> 2;
    bytes[p++] = (encoded3 & 3) << 6 | encoded4 & 63;
  }
  return arraybuffer;
};

// node_modules/engine.io-parser/build/esm/decodePacket.browser.js
var withNativeArrayBuffer2 = typeof ArrayBuffer === "function";
var decodePacket = (encodedPacket, binaryType) => {
  if (typeof encodedPacket !== "string") {
    return {
      type: "message",
      data: mapBinary(encodedPacket, binaryType)
    };
  }
  const type = encodedPacket.charAt(0);
  if (type === "b") {
    return {
      type: "message",
      data: decodeBase64Packet(encodedPacket.substring(1), binaryType)
    };
  }
  const packetType = PACKET_TYPES_REVERSE[type];
  if (!packetType) {
    return ERROR_PACKET;
  }
  return encodedPacket.length > 1 ? {
    type: PACKET_TYPES_REVERSE[type],
    data: encodedPacket.substring(1)
  } : {
    type: PACKET_TYPES_REVERSE[type]
  };
};
var decodeBase64Packet = (data, binaryType) => {
  if (withNativeArrayBuffer2) {
    const decoded = decode(data);
    return mapBinary(decoded, binaryType);
  } else {
    return {
      base64: true,
      data
    };
  }
};
var mapBinary = (data, binaryType) => {
  switch (binaryType) {
    case "blob":
      if (data instanceof Blob) {
        return data;
      } else {
        return new Blob([data]);
      }
    case "arraybuffer":
    default:
      if (data instanceof ArrayBuffer) {
        return data;
      } else {
        return data.buffer;
      }
  }
};

// node_modules/engine.io-parser/build/esm/index.js
var SEPARATOR = String.fromCharCode(30);
var encodePayload = (packets, callback) => {
  const length = packets.length;
  const encodedPackets = new Array(length);
  let count = 0;
  packets.forEach((packet, i) => {
    encodePacket(packet, false, (encodedPacket) => {
      encodedPackets[i] = encodedPacket;
      if (++count === length) {
        callback(encodedPackets.join(SEPARATOR));
      }
    });
  });
};
var decodePayload = (encodedPayload, binaryType) => {
  const encodedPackets = encodedPayload.split(SEPARATOR);
  const packets = [];
  for (let i = 0; i < encodedPackets.length; i++) {
    const decodedPacket = decodePacket(encodedPackets[i], binaryType);
    packets.push(decodedPacket);
    if (decodedPacket.type === "error") {
      break;
    }
  }
  return packets;
};
function createPacketEncoderStream() {
  return new TransformStream({
    transform(packet, controller) {
      encodePacketToBinary(packet, (encodedPacket) => {
        const payloadLength = encodedPacket.length;
        let header;
        if (payloadLength < 126) {
          header = new Uint8Array(1);
          new DataView(header.buffer).setUint8(0, payloadLength);
        } else if (payloadLength < 65536) {
          header = new Uint8Array(3);
          const view = new DataView(header.buffer);
          view.setUint8(0, 126);
          view.setUint16(1, payloadLength);
        } else {
          header = new Uint8Array(9);
          const view = new DataView(header.buffer);
          view.setUint8(0, 127);
          view.setBigUint64(1, BigInt(payloadLength));
        }
        if (packet.data && typeof packet.data !== "string") {
          header[0] |= 128;
        }
        controller.enqueue(header);
        controller.enqueue(encodedPacket);
      });
    }
  });
}
var TEXT_DECODER;
function totalLength(chunks) {
  return chunks.reduce((acc, chunk) => acc + chunk.length, 0);
}
function concatChunks(chunks, size) {
  if (chunks[0].length === size) {
    return chunks.shift();
  }
  const buffer = new Uint8Array(size);
  let j = 0;
  for (let i = 0; i < size; i++) {
    buffer[i] = chunks[0][j++];
    if (j === chunks[0].length) {
      chunks.shift();
      j = 0;
    }
  }
  if (chunks.length && j < chunks[0].length) {
    chunks[0] = chunks[0].slice(j);
  }
  return buffer;
}
function createPacketDecoderStream(maxPayload, binaryType) {
  if (!TEXT_DECODER) {
    TEXT_DECODER = new TextDecoder();
  }
  const chunks = [];
  let state = 0;
  let expectedLength = -1;
  let isBinary2 = false;
  return new TransformStream({
    transform(chunk, controller) {
      chunks.push(chunk);
      while (true) {
        if (state === 0) {
          if (totalLength(chunks) < 1) {
            break;
          }
          const header = concatChunks(chunks, 1);
          isBinary2 = (header[0] & 128) === 128;
          expectedLength = header[0] & 127;
          if (expectedLength < 126) {
            state = 3;
          } else if (expectedLength === 126) {
            state = 1;
          } else {
            state = 2;
          }
        } else if (state === 1) {
          if (totalLength(chunks) < 2) {
            break;
          }
          const headerArray = concatChunks(chunks, 2);
          expectedLength = new DataView(headerArray.buffer, headerArray.byteOffset, headerArray.length).getUint16(0);
          state = 3;
        } else if (state === 2) {
          if (totalLength(chunks) < 8) {
            break;
          }
          const headerArray = concatChunks(chunks, 8);
          const view = new DataView(headerArray.buffer, headerArray.byteOffset, headerArray.length);
          const n = view.getUint32(0);
          if (n > Math.pow(2, 53 - 32) - 1) {
            controller.enqueue(ERROR_PACKET);
            break;
          }
          expectedLength = n * Math.pow(2, 32) + view.getUint32(4);
          state = 3;
        } else {
          if (totalLength(chunks) < expectedLength) {
            break;
          }
          const data = concatChunks(chunks, expectedLength);
          controller.enqueue(decodePacket(isBinary2 ? data : TEXT_DECODER.decode(data), binaryType));
          state = 0;
        }
        if (expectedLength === 0 || expectedLength > maxPayload) {
          controller.enqueue(ERROR_PACKET);
          break;
        }
      }
    }
  });
}
var protocol = 4;

// node_modules/@socket.io/component-emitter/lib/esm/index.js
function Emitter(obj) {
  if (obj) return mixin(obj);
}
function mixin(obj) {
  for (var key in Emitter.prototype) {
    obj[key] = Emitter.prototype[key];
  }
  return obj;
}
Emitter.prototype.on = Emitter.prototype.addEventListener = function(event, fn) {
  this._callbacks = this._callbacks || {};
  (this._callbacks["$" + event] = this._callbacks["$" + event] || []).push(fn);
  return this;
};
Emitter.prototype.once = function(event, fn) {
  function on2() {
    this.off(event, on2);
    fn.apply(this, arguments);
  }
  on2.fn = fn;
  this.on(event, on2);
  return this;
};
Emitter.prototype.off = Emitter.prototype.removeListener = Emitter.prototype.removeAllListeners = Emitter.prototype.removeEventListener = function(event, fn) {
  this._callbacks = this._callbacks || {};
  if (0 == arguments.length) {
    this._callbacks = {};
    return this;
  }
  var callbacks = this._callbacks["$" + event];
  if (!callbacks) return this;
  if (1 == arguments.length) {
    delete this._callbacks["$" + event];
    return this;
  }
  var cb;
  for (var i = 0; i < callbacks.length; i++) {
    cb = callbacks[i];
    if (cb === fn || cb.fn === fn) {
      callbacks.splice(i, 1);
      break;
    }
  }
  if (callbacks.length === 0) {
    delete this._callbacks["$" + event];
  }
  return this;
};
Emitter.prototype.emit = function(event) {
  this._callbacks = this._callbacks || {};
  var args = new Array(arguments.length - 1), callbacks = this._callbacks["$" + event];
  for (var i = 1; i < arguments.length; i++) {
    args[i - 1] = arguments[i];
  }
  if (callbacks) {
    callbacks = callbacks.slice(0);
    for (var i = 0, len = callbacks.length; i < len; ++i) {
      callbacks[i].apply(this, args);
    }
  }
  return this;
};
Emitter.prototype.emitReserved = Emitter.prototype.emit;
Emitter.prototype.listeners = function(event) {
  this._callbacks = this._callbacks || {};
  return this._callbacks["$" + event] || [];
};
Emitter.prototype.hasListeners = function(event) {
  return !!this.listeners(event).length;
};

// node_modules/engine.io-client/build/esm/globals.js
var nextTick = (() => {
  const isPromiseAvailable = typeof Promise === "function" && typeof Promise.resolve === "function";
  if (isPromiseAvailable) {
    return (cb) => Promise.resolve().then(cb);
  } else {
    return (cb, setTimeoutFn) => setTimeoutFn(cb, 0);
  }
})();
var globalThisShim = (() => {
  if (typeof self !== "undefined") {
    return self;
  } else if (typeof window !== "undefined") {
    return window;
  } else {
    return Function("return this")();
  }
})();
var defaultBinaryType = "arraybuffer";
function createCookieJar() {
}

// node_modules/engine.io-client/build/esm/util.js
function pick(obj, ...attr) {
  return attr.reduce((acc, k) => {
    if (obj.hasOwnProperty(k)) {
      acc[k] = obj[k];
    }
    return acc;
  }, {});
}
var NATIVE_SET_TIMEOUT = globalThisShim.setTimeout;
var NATIVE_CLEAR_TIMEOUT = globalThisShim.clearTimeout;
function installTimerFunctions(obj, opts) {
  if (opts.useNativeTimers) {
    obj.setTimeoutFn = NATIVE_SET_TIMEOUT.bind(globalThisShim);
    obj.clearTimeoutFn = NATIVE_CLEAR_TIMEOUT.bind(globalThisShim);
  } else {
    obj.setTimeoutFn = globalThisShim.setTimeout.bind(globalThisShim);
    obj.clearTimeoutFn = globalThisShim.clearTimeout.bind(globalThisShim);
  }
}
var BASE64_OVERHEAD = 1.33;
function byteLength(obj) {
  if (typeof obj === "string") {
    return utf8Length(obj);
  }
  return Math.ceil((obj.byteLength || obj.size) * BASE64_OVERHEAD);
}
function utf8Length(str) {
  let c = 0, length = 0;
  for (let i = 0, l = str.length; i < l; i++) {
    c = str.charCodeAt(i);
    if (c < 128) {
      length += 1;
    } else if (c < 2048) {
      length += 2;
    } else if (c < 55296 || c >= 57344) {
      length += 3;
    } else {
      i++;
      length += 4;
    }
  }
  return length;
}
function randomString() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}

// node_modules/engine.io-client/build/esm/contrib/parseqs.js
function encode(obj) {
  let str = "";
  for (let i in obj) {
    if (obj.hasOwnProperty(i)) {
      if (str.length) str += "&";
      str += encodeURIComponent(i) + "=" + encodeURIComponent(obj[i]);
    }
  }
  return str;
}
function decode2(qs) {
  let qry = {};
  let pairs = qs.split("&");
  for (let i = 0, l = pairs.length; i < l; i++) {
    let pair = pairs[i].split("=");
    qry[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1]);
  }
  return qry;
}

// node_modules/engine.io-client/build/esm/transport.js
var TransportError = class extends Error {
  constructor(reason, description, context) {
    super(reason);
    this.description = description;
    this.context = context;
    this.type = "TransportError";
  }
};
var Transport = class extends Emitter {
  /**
   * Transport abstract constructor.
   *
   * @param {Object} opts - options
   * @protected
   */
  constructor(opts) {
    super();
    this.writable = false;
    installTimerFunctions(this, opts);
    this.opts = opts;
    this.query = opts.query;
    this.socket = opts.socket;
    this.supportsBinary = !opts.forceBase64;
  }
  /**
   * Emits an error.
   *
   * @param {String} reason
   * @param description
   * @param context - the error context
   * @return {Transport} for chaining
   * @protected
   */
  onError(reason, description, context) {
    super.emitReserved("error", new TransportError(reason, description, context));
    return this;
  }
  /**
   * Opens the transport.
   */
  open() {
    this.readyState = "opening";
    this.doOpen();
    return this;
  }
  /**
   * Closes the transport.
   */
  close() {
    if (this.readyState === "opening" || this.readyState === "open") {
      this.doClose();
      this.onClose();
    }
    return this;
  }
  /**
   * Sends multiple packets.
   *
   * @param {Array} packets
   */
  send(packets) {
    if (this.readyState === "open") {
      this.write(packets);
    } else {
    }
  }
  /**
   * Called upon open
   *
   * @protected
   */
  onOpen() {
    this.readyState = "open";
    this.writable = true;
    super.emitReserved("open");
  }
  /**
   * Called with data.
   *
   * @param {String} data
   * @protected
   */
  onData(data) {
    const packet = decodePacket(data, this.socket.binaryType);
    this.onPacket(packet);
  }
  /**
   * Called with a decoded packet.
   *
   * @protected
   */
  onPacket(packet) {
    super.emitReserved("packet", packet);
  }
  /**
   * Called upon close.
   *
   * @protected
   */
  onClose(details) {
    this.readyState = "closed";
    super.emitReserved("close", details);
  }
  /**
   * Pauses the transport, in order not to lose packets during an upgrade.
   *
   * @param onPause
   */
  pause(onPause) {
  }
  createUri(schema, query = {}) {
    return schema + "://" + this._hostname() + this._port() + this.opts.path + this._query(query);
  }
  _hostname() {
    const hostname = this.opts.hostname;
    return hostname.indexOf(":") === -1 ? hostname : "[" + hostname + "]";
  }
  _port() {
    if (this.opts.port && (this.opts.secure && Number(this.opts.port !== 443) || !this.opts.secure && Number(this.opts.port) !== 80)) {
      return ":" + this.opts.port;
    } else {
      return "";
    }
  }
  _query(query) {
    const encodedQuery = encode(query);
    return encodedQuery.length ? "?" + encodedQuery : "";
  }
};

// node_modules/engine.io-client/build/esm/transports/polling.js
var Polling = class extends Transport {
  constructor() {
    super(...arguments);
    this._polling = false;
  }
  get name() {
    return "polling";
  }
  /**
   * Opens the socket (triggers polling). We write a PING message to determine
   * when the transport is open.
   *
   * @protected
   */
  doOpen() {
    this._poll();
  }
  /**
   * Pauses polling.
   *
   * @param {Function} onPause - callback upon buffers are flushed and transport is paused
   * @package
   */
  pause(onPause) {
    this.readyState = "pausing";
    const pause = () => {
      this.readyState = "paused";
      onPause();
    };
    if (this._polling || !this.writable) {
      let total = 0;
      if (this._polling) {
        total++;
        this.once("pollComplete", function() {
          --total || pause();
        });
      }
      if (!this.writable) {
        total++;
        this.once("drain", function() {
          --total || pause();
        });
      }
    } else {
      pause();
    }
  }
  /**
   * Starts polling cycle.
   *
   * @private
   */
  _poll() {
    this._polling = true;
    this.doPoll();
    this.emitReserved("poll");
  }
  /**
   * Overloads onData to detect payloads.
   *
   * @protected
   */
  onData(data) {
    const callback = (packet) => {
      if ("opening" === this.readyState && packet.type === "open") {
        this.onOpen();
      }
      if ("close" === packet.type) {
        this.onClose({
          description: "transport closed by the server"
        });
        return false;
      }
      this.onPacket(packet);
    };
    decodePayload(data, this.socket.binaryType).forEach(callback);
    if ("closed" !== this.readyState) {
      this._polling = false;
      this.emitReserved("pollComplete");
      if ("open" === this.readyState) {
        this._poll();
      } else {
      }
    }
  }
  /**
   * For polling, send a close packet.
   *
   * @protected
   */
  doClose() {
    const close = () => {
      this.write([{
        type: "close"
      }]);
    };
    if ("open" === this.readyState) {
      close();
    } else {
      this.once("open", close);
    }
  }
  /**
   * Writes a packets payload.
   *
   * @param {Array} packets - data packets
   * @protected
   */
  write(packets) {
    this.writable = false;
    encodePayload(packets, (data) => {
      this.doWrite(data, () => {
        this.writable = true;
        this.emitReserved("drain");
      });
    });
  }
  /**
   * Generates uri for connection.
   *
   * @private
   */
  uri() {
    const schema = this.opts.secure ? "https" : "http";
    const query = this.query || {};
    if (false !== this.opts.timestampRequests) {
      query[this.opts.timestampParam] = randomString();
    }
    if (!this.supportsBinary && !query.sid) {
      query.b64 = 1;
    }
    return this.createUri(schema, query);
  }
};

// node_modules/engine.io-client/build/esm/contrib/has-cors.js
var value = false;
try {
  value = typeof XMLHttpRequest !== "undefined" && "withCredentials" in new XMLHttpRequest();
} catch (err) {
}
var hasCORS = value;

// node_modules/engine.io-client/build/esm/transports/polling-xhr.js
function empty() {
}
var BaseXHR = class extends Polling {
  /**
   * XHR Polling constructor.
   *
   * @param {Object} opts
   * @package
   */
  constructor(opts) {
    super(opts);
    if (typeof location !== "undefined") {
      const isSSL = "https:" === location.protocol;
      let port = location.port;
      if (!port) {
        port = isSSL ? "443" : "80";
      }
      this.xd = typeof location !== "undefined" && opts.hostname !== location.hostname || port !== opts.port;
    }
  }
  /**
   * Sends data.
   *
   * @param {String} data to send.
   * @param {Function} called upon flush.
   * @private
   */
  doWrite(data, fn) {
    const req = this.request({
      method: "POST",
      data
    });
    req.on("success", fn);
    req.on("error", (xhrStatus, context) => {
      this.onError("xhr post error", xhrStatus, context);
    });
  }
  /**
   * Starts a poll cycle.
   *
   * @private
   */
  doPoll() {
    const req = this.request();
    req.on("data", this.onData.bind(this));
    req.on("error", (xhrStatus, context) => {
      this.onError("xhr poll error", xhrStatus, context);
    });
    this.pollXhr = req;
  }
};
var Request = class _Request extends Emitter {
  /**
   * Request constructor
   *
   * @param {Object} options
   * @package
   */
  constructor(createRequest, uri, opts) {
    super();
    this.createRequest = createRequest;
    installTimerFunctions(this, opts);
    this._opts = opts;
    this._method = opts.method || "GET";
    this._uri = uri;
    this._data = void 0 !== opts.data ? opts.data : null;
    this._create();
  }
  /**
   * Creates the XHR object and sends the request.
   *
   * @private
   */
  _create() {
    var _a;
    const opts = pick(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
    opts.xdomain = !!this._opts.xd;
    const xhr = this._xhr = this.createRequest(opts);
    try {
      xhr.open(this._method, this._uri, true);
      try {
        if (this._opts.extraHeaders) {
          xhr.setDisableHeaderCheck && xhr.setDisableHeaderCheck(true);
          for (let i in this._opts.extraHeaders) {
            if (this._opts.extraHeaders.hasOwnProperty(i)) {
              xhr.setRequestHeader(i, this._opts.extraHeaders[i]);
            }
          }
        }
      } catch (e) {
      }
      if ("POST" === this._method) {
        try {
          xhr.setRequestHeader("Content-type", "text/plain;charset=UTF-8");
        } catch (e) {
        }
      }
      try {
        xhr.setRequestHeader("Accept", "*/*");
      } catch (e) {
      }
      (_a = this._opts.cookieJar) === null || _a === void 0 ? void 0 : _a.addCookies(xhr);
      if ("withCredentials" in xhr) {
        xhr.withCredentials = this._opts.withCredentials;
      }
      if (this._opts.requestTimeout) {
        xhr.timeout = this._opts.requestTimeout;
      }
      xhr.onreadystatechange = () => {
        var _a2;
        if (xhr.readyState === 3) {
          (_a2 = this._opts.cookieJar) === null || _a2 === void 0 ? void 0 : _a2.parseCookies(
            // @ts-ignore
            xhr.getResponseHeader("set-cookie")
          );
        }
        if (4 !== xhr.readyState) return;
        if (200 === xhr.status || 1223 === xhr.status) {
          this._onLoad();
        } else {
          this.setTimeoutFn(() => {
            this._onError(typeof xhr.status === "number" ? xhr.status : 0);
          }, 0);
        }
      };
      xhr.send(this._data);
    } catch (e) {
      this.setTimeoutFn(() => {
        this._onError(e);
      }, 0);
      return;
    }
    if (typeof document !== "undefined") {
      this._index = _Request.requestsCount++;
      _Request.requests[this._index] = this;
    }
  }
  /**
   * Called upon error.
   *
   * @private
   */
  _onError(err) {
    this.emitReserved("error", err, this._xhr);
    this._cleanup(true);
  }
  /**
   * Cleans up house.
   *
   * @private
   */
  _cleanup(fromError) {
    if ("undefined" === typeof this._xhr || null === this._xhr) {
      return;
    }
    this._xhr.onreadystatechange = empty;
    if (fromError) {
      try {
        this._xhr.abort();
      } catch (e) {
      }
    }
    if (typeof document !== "undefined") {
      delete _Request.requests[this._index];
    }
    this._xhr = null;
  }
  /**
   * Called upon load.
   *
   * @private
   */
  _onLoad() {
    const data = this._xhr.responseText;
    if (data !== null) {
      this.emitReserved("data", data);
      this.emitReserved("success");
      this._cleanup();
    }
  }
  /**
   * Aborts the request.
   *
   * @package
   */
  abort() {
    this._cleanup();
  }
};
Request.requestsCount = 0;
Request.requests = {};
if (typeof document !== "undefined") {
  if (typeof attachEvent === "function") {
    attachEvent("onunload", unloadHandler);
  } else if (typeof addEventListener === "function") {
    const terminationEvent = "onpagehide" in globalThisShim ? "pagehide" : "unload";
    addEventListener(terminationEvent, unloadHandler, false);
  }
}
function unloadHandler() {
  for (let i in Request.requests) {
    if (Request.requests.hasOwnProperty(i)) {
      Request.requests[i].abort();
    }
  }
}
var hasXHR2 = function() {
  const xhr = newRequest({
    xdomain: false
  });
  return xhr && xhr.responseType !== null;
}();
var XHR = class extends BaseXHR {
  constructor(opts) {
    super(opts);
    const forceBase64 = opts && opts.forceBase64;
    this.supportsBinary = hasXHR2 && !forceBase64;
  }
  request(opts = {}) {
    Object.assign(opts, {
      xd: this.xd
    }, this.opts);
    return new Request(newRequest, this.uri(), opts);
  }
};
function newRequest(opts) {
  const xdomain = opts.xdomain;
  try {
    if ("undefined" !== typeof XMLHttpRequest && (!xdomain || hasCORS)) {
      return new XMLHttpRequest();
    }
  } catch (e) {
  }
  if (!xdomain) {
    try {
      return new globalThisShim[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch (e) {
    }
  }
}

// node_modules/engine.io-client/build/esm/transports/websocket.js
var isReactNative = typeof navigator !== "undefined" && typeof navigator.product === "string" && navigator.product.toLowerCase() === "reactnative";
var BaseWS = class extends Transport {
  get name() {
    return "websocket";
  }
  doOpen() {
    const uri = this.uri();
    const protocols = this.opts.protocols;
    const opts = isReactNative ? {} : pick(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
    if (this.opts.extraHeaders) {
      opts.headers = this.opts.extraHeaders;
    }
    try {
      this.ws = this.createSocket(uri, protocols, opts);
    } catch (err) {
      return this.emitReserved("error", err);
    }
    this.ws.binaryType = this.socket.binaryType;
    this.addEventListeners();
  }
  /**
   * Adds event listeners to the socket
   *
   * @private
   */
  addEventListeners() {
    this.ws.onopen = () => {
      if (this.opts.autoUnref) {
        this.ws._socket.unref();
      }
      this.onOpen();
    };
    this.ws.onclose = (closeEvent) => this.onClose({
      description: "websocket connection closed",
      context: closeEvent
    });
    this.ws.onmessage = (ev) => this.onData(ev.data);
    this.ws.onerror = (e) => this.onError("websocket error", e);
  }
  write(packets) {
    this.writable = false;
    for (let i = 0; i < packets.length; i++) {
      const packet = packets[i];
      const lastPacket = i === packets.length - 1;
      encodePacket(packet, this.supportsBinary, (data) => {
        try {
          this.doWrite(packet, data);
        } catch (e) {
        }
        if (lastPacket) {
          nextTick(() => {
            this.writable = true;
            this.emitReserved("drain");
          }, this.setTimeoutFn);
        }
      });
    }
  }
  doClose() {
    if (typeof this.ws !== "undefined") {
      this.ws.onerror = () => {
      };
      this.ws.close();
      this.ws = null;
    }
  }
  /**
   * Generates uri for connection.
   *
   * @private
   */
  uri() {
    const schema = this.opts.secure ? "wss" : "ws";
    const query = this.query || {};
    if (this.opts.timestampRequests) {
      query[this.opts.timestampParam] = randomString();
    }
    if (!this.supportsBinary) {
      query.b64 = 1;
    }
    return this.createUri(schema, query);
  }
};
var WebSocketCtor = globalThisShim.WebSocket || globalThisShim.MozWebSocket;
var WS = class extends BaseWS {
  createSocket(uri, protocols, opts) {
    return !isReactNative ? protocols ? new WebSocketCtor(uri, protocols) : new WebSocketCtor(uri) : new WebSocketCtor(uri, protocols, opts);
  }
  doWrite(_packet, data) {
    this.ws.send(data);
  }
};

// node_modules/engine.io-client/build/esm/transports/webtransport.js
var WT = class extends Transport {
  get name() {
    return "webtransport";
  }
  doOpen() {
    try {
      this._transport = new WebTransport(this.createUri("https"), this.opts.transportOptions[this.name]);
    } catch (err) {
      return this.emitReserved("error", err);
    }
    this._transport.closed.then(() => {
      this.onClose();
    }).catch((err) => {
      this.onError("webtransport error", err);
    });
    this._transport.ready.then(() => {
      this._transport.createBidirectionalStream().then((stream) => {
        const decoderStream = createPacketDecoderStream(Number.MAX_SAFE_INTEGER, this.socket.binaryType);
        const reader = stream.readable.pipeThrough(decoderStream).getReader();
        const encoderStream = createPacketEncoderStream();
        encoderStream.readable.pipeTo(stream.writable);
        this._writer = encoderStream.writable.getWriter();
        const read = () => {
          reader.read().then(({
            done,
            value: value2
          }) => {
            if (done) {
              return;
            }
            this.onPacket(value2);
            read();
          }).catch((err) => {
          });
        };
        read();
        const packet = {
          type: "open"
        };
        if (this.query.sid) {
          packet.data = `{"sid":"${this.query.sid}"}`;
        }
        this._writer.write(packet).then(() => this.onOpen());
      });
    });
  }
  write(packets) {
    this.writable = false;
    for (let i = 0; i < packets.length; i++) {
      const packet = packets[i];
      const lastPacket = i === packets.length - 1;
      this._writer.write(packet).then(() => {
        if (lastPacket) {
          nextTick(() => {
            this.writable = true;
            this.emitReserved("drain");
          }, this.setTimeoutFn);
        }
      });
    }
  }
  doClose() {
    var _a;
    (_a = this._transport) === null || _a === void 0 ? void 0 : _a.close();
  }
};

// node_modules/engine.io-client/build/esm/transports/index.js
var transports = {
  websocket: WS,
  webtransport: WT,
  polling: XHR
};

// node_modules/engine.io-client/build/esm/contrib/parseuri.js
var re = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/;
var parts = ["source", "protocol", "authority", "userInfo", "user", "password", "host", "port", "relative", "path", "directory", "file", "query", "anchor"];
function parse(str) {
  if (str.length > 8e3) {
    throw "URI too long";
  }
  const src = str, b = str.indexOf("["), e = str.indexOf("]");
  if (b != -1 && e != -1) {
    str = str.substring(0, b) + str.substring(b, e).replace(/:/g, ";") + str.substring(e, str.length);
  }
  let m = re.exec(str || ""), uri = {}, i = 14;
  while (i--) {
    uri[parts[i]] = m[i] || "";
  }
  if (b != -1 && e != -1) {
    uri.source = src;
    uri.host = uri.host.substring(1, uri.host.length - 1).replace(/;/g, ":");
    uri.authority = uri.authority.replace("[", "").replace("]", "").replace(/;/g, ":");
    uri.ipv6uri = true;
  }
  uri.pathNames = pathNames(uri, uri["path"]);
  uri.queryKey = queryKey(uri, uri["query"]);
  return uri;
}
function pathNames(obj, path) {
  const regx = /\/{2,9}/g, names = path.replace(regx, "/").split("/");
  if (path.slice(0, 1) == "/" || path.length === 0) {
    names.splice(0, 1);
  }
  if (path.slice(-1) == "/") {
    names.splice(names.length - 1, 1);
  }
  return names;
}
function queryKey(uri, query) {
  const data = {};
  query.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function($0, $1, $2) {
    if ($1) {
      data[$1] = $2;
    }
  });
  return data;
}

// node_modules/engine.io-client/build/esm/socket.js
var withEventListeners = typeof addEventListener === "function" && typeof removeEventListener === "function";
var OFFLINE_EVENT_LISTENERS = [];
if (withEventListeners) {
  addEventListener("offline", () => {
    OFFLINE_EVENT_LISTENERS.forEach((listener) => listener());
  }, false);
}
var SocketWithoutUpgrade = class _SocketWithoutUpgrade extends Emitter {
  /**
   * Socket constructor.
   *
   * @param {String|Object} uri - uri or options
   * @param {Object} opts - options
   */
  constructor(uri, opts) {
    super();
    this.binaryType = defaultBinaryType;
    this.writeBuffer = [];
    this._prevBufferLen = 0;
    this._pingInterval = -1;
    this._pingTimeout = -1;
    this._maxPayload = -1;
    this._pingTimeoutTime = Infinity;
    if (uri && "object" === typeof uri) {
      opts = uri;
      uri = null;
    }
    if (uri) {
      const parsedUri = parse(uri);
      opts.hostname = parsedUri.host;
      opts.secure = parsedUri.protocol === "https" || parsedUri.protocol === "wss";
      opts.port = parsedUri.port;
      if (parsedUri.query) opts.query = parsedUri.query;
    } else if (opts.host) {
      opts.hostname = parse(opts.host).host;
    }
    installTimerFunctions(this, opts);
    this.secure = null != opts.secure ? opts.secure : typeof location !== "undefined" && "https:" === location.protocol;
    if (opts.hostname && !opts.port) {
      opts.port = this.secure ? "443" : "80";
    }
    this.hostname = opts.hostname || (typeof location !== "undefined" ? location.hostname : "localhost");
    this.port = opts.port || (typeof location !== "undefined" && location.port ? location.port : this.secure ? "443" : "80");
    this.transports = [];
    this._transportsByName = {};
    opts.transports.forEach((t) => {
      const transportName = t.prototype.name;
      this.transports.push(transportName);
      this._transportsByName[transportName] = t;
    });
    this.opts = Object.assign({
      path: "/engine.io",
      agent: false,
      withCredentials: false,
      upgrade: true,
      timestampParam: "t",
      rememberUpgrade: false,
      addTrailingSlash: true,
      rejectUnauthorized: true,
      perMessageDeflate: {
        threshold: 1024
      },
      transportOptions: {},
      closeOnBeforeunload: false
    }, opts);
    this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : "");
    if (typeof this.opts.query === "string") {
      this.opts.query = decode2(this.opts.query);
    }
    if (withEventListeners) {
      if (this.opts.closeOnBeforeunload) {
        this._beforeunloadEventListener = () => {
          if (this.transport) {
            this.transport.removeAllListeners();
            this.transport.close();
          }
        };
        addEventListener("beforeunload", this._beforeunloadEventListener, false);
      }
      if (this.hostname !== "localhost") {
        this._offlineEventListener = () => {
          this._onClose("transport close", {
            description: "network connection lost"
          });
        };
        OFFLINE_EVENT_LISTENERS.push(this._offlineEventListener);
      }
    }
    if (this.opts.withCredentials) {
      this._cookieJar = createCookieJar();
    }
    this._open();
  }
  /**
   * Creates transport of the given type.
   *
   * @param {String} name - transport name
   * @return {Transport}
   * @private
   */
  createTransport(name) {
    const query = Object.assign({}, this.opts.query);
    query.EIO = protocol;
    query.transport = name;
    if (this.id) query.sid = this.id;
    const opts = Object.assign({}, this.opts, {
      query,
      socket: this,
      hostname: this.hostname,
      secure: this.secure,
      port: this.port
    }, this.opts.transportOptions[name]);
    return new this._transportsByName[name](opts);
  }
  /**
   * Initializes transport to use and starts probe.
   *
   * @private
   */
  _open() {
    if (this.transports.length === 0) {
      this.setTimeoutFn(() => {
        this.emitReserved("error", "No transports available");
      }, 0);
      return;
    }
    const transportName = this.opts.rememberUpgrade && _SocketWithoutUpgrade.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1 ? "websocket" : this.transports[0];
    this.readyState = "opening";
    const transport = this.createTransport(transportName);
    transport.open();
    this.setTransport(transport);
  }
  /**
   * Sets the current transport. Disables the existing one (if any).
   *
   * @private
   */
  setTransport(transport) {
    if (this.transport) {
      this.transport.removeAllListeners();
    }
    this.transport = transport;
    transport.on("drain", this._onDrain.bind(this)).on("packet", this._onPacket.bind(this)).on("error", this._onError.bind(this)).on("close", (reason) => this._onClose("transport close", reason));
  }
  /**
   * Called when connection is deemed open.
   *
   * @private
   */
  onOpen() {
    this.readyState = "open";
    _SocketWithoutUpgrade.priorWebsocketSuccess = "websocket" === this.transport.name;
    this.emitReserved("open");
    this.flush();
  }
  /**
   * Handles a packet.
   *
   * @private
   */
  _onPacket(packet) {
    if ("opening" === this.readyState || "open" === this.readyState || "closing" === this.readyState) {
      this.emitReserved("packet", packet);
      this.emitReserved("heartbeat");
      switch (packet.type) {
        case "open":
          this.onHandshake(JSON.parse(packet.data));
          break;
        case "ping":
          this._sendPacket("pong");
          this.emitReserved("ping");
          this.emitReserved("pong");
          this._resetPingTimeout();
          break;
        case "error":
          const err = new Error("server error");
          err.code = packet.data;
          this._onError(err);
          break;
        case "message":
          this.emitReserved("data", packet.data);
          this.emitReserved("message", packet.data);
          break;
      }
    } else {
    }
  }
  /**
   * Called upon handshake completion.
   *
   * @param {Object} data - handshake obj
   * @private
   */
  onHandshake(data) {
    this.emitReserved("handshake", data);
    this.id = data.sid;
    this.transport.query.sid = data.sid;
    this._pingInterval = data.pingInterval;
    this._pingTimeout = data.pingTimeout;
    this._maxPayload = data.maxPayload;
    this.onOpen();
    if ("closed" === this.readyState) return;
    this._resetPingTimeout();
  }
  /**
   * Sets and resets ping timeout timer based on server pings.
   *
   * @private
   */
  _resetPingTimeout() {
    this.clearTimeoutFn(this._pingTimeoutTimer);
    const delay = this._pingInterval + this._pingTimeout;
    this._pingTimeoutTime = Date.now() + delay;
    this._pingTimeoutTimer = this.setTimeoutFn(() => {
      this._onClose("ping timeout");
    }, delay);
    if (this.opts.autoUnref) {
      this._pingTimeoutTimer.unref();
    }
  }
  /**
   * Called on `drain` event
   *
   * @private
   */
  _onDrain() {
    this.writeBuffer.splice(0, this._prevBufferLen);
    this._prevBufferLen = 0;
    if (0 === this.writeBuffer.length) {
      this.emitReserved("drain");
    } else {
      this.flush();
    }
  }
  /**
   * Flush write buffers.
   *
   * @private
   */
  flush() {
    if ("closed" !== this.readyState && this.transport.writable && !this.upgrading && this.writeBuffer.length) {
      const packets = this._getWritablePackets();
      this.transport.send(packets);
      this._prevBufferLen = packets.length;
      this.emitReserved("flush");
    }
  }
  /**
   * Ensure the encoded size of the writeBuffer is below the maxPayload value sent by the server (only for HTTP
   * long-polling)
   *
   * @private
   */
  _getWritablePackets() {
    const shouldCheckPayloadSize = this._maxPayload && this.transport.name === "polling" && this.writeBuffer.length > 1;
    if (!shouldCheckPayloadSize) {
      return this.writeBuffer;
    }
    let payloadSize = 1;
    for (let i = 0; i < this.writeBuffer.length; i++) {
      const data = this.writeBuffer[i].data;
      if (data) {
        payloadSize += byteLength(data);
      }
      if (i > 0 && payloadSize > this._maxPayload) {
        return this.writeBuffer.slice(0, i);
      }
      payloadSize += 2;
    }
    return this.writeBuffer;
  }
  /**
   * Checks whether the heartbeat timer has expired but the socket has not yet been notified.
   *
   * Note: this method is private for now because it does not really fit the WebSocket API, but if we put it in the
   * `write()` method then the message would not be buffered by the Socket.IO client.
   *
   * @return {boolean}
   * @private
   */
  /* private */
  _hasPingExpired() {
    if (!this._pingTimeoutTime) return true;
    const hasExpired = Date.now() > this._pingTimeoutTime;
    if (hasExpired) {
      this._pingTimeoutTime = 0;
      nextTick(() => {
        this._onClose("ping timeout");
      }, this.setTimeoutFn);
    }
    return hasExpired;
  }
  /**
   * Sends a message.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  write(msg, options, fn) {
    this._sendPacket("message", msg, options, fn);
    return this;
  }
  /**
   * Sends a message. Alias of {@link Socket#write}.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  send(msg, options, fn) {
    this._sendPacket("message", msg, options, fn);
    return this;
  }
  /**
   * Sends a packet.
   *
   * @param {String} type: packet type.
   * @param {String} data.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @private
   */
  _sendPacket(type, data, options, fn) {
    if ("function" === typeof data) {
      fn = data;
      data = void 0;
    }
    if ("function" === typeof options) {
      fn = options;
      options = null;
    }
    if ("closing" === this.readyState || "closed" === this.readyState) {
      return;
    }
    options = options || {};
    options.compress = false !== options.compress;
    const packet = {
      type,
      data,
      options
    };
    this.emitReserved("packetCreate", packet);
    this.writeBuffer.push(packet);
    if (fn) this.once("flush", fn);
    this.flush();
  }
  /**
   * Closes the connection.
   */
  close() {
    const close = () => {
      this._onClose("forced close");
      this.transport.close();
    };
    const cleanupAndClose = () => {
      this.off("upgrade", cleanupAndClose);
      this.off("upgradeError", cleanupAndClose);
      close();
    };
    const waitForUpgrade = () => {
      this.once("upgrade", cleanupAndClose);
      this.once("upgradeError", cleanupAndClose);
    };
    if ("opening" === this.readyState || "open" === this.readyState) {
      this.readyState = "closing";
      if (this.writeBuffer.length) {
        this.once("drain", () => {
          if (this.upgrading) {
            waitForUpgrade();
          } else {
            close();
          }
        });
      } else if (this.upgrading) {
        waitForUpgrade();
      } else {
        close();
      }
    }
    return this;
  }
  /**
   * Called upon transport error
   *
   * @private
   */
  _onError(err) {
    _SocketWithoutUpgrade.priorWebsocketSuccess = false;
    if (this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === "opening") {
      this.transports.shift();
      return this._open();
    }
    this.emitReserved("error", err);
    this._onClose("transport error", err);
  }
  /**
   * Called upon transport close.
   *
   * @private
   */
  _onClose(reason, description) {
    if ("opening" === this.readyState || "open" === this.readyState || "closing" === this.readyState) {
      this.clearTimeoutFn(this._pingTimeoutTimer);
      this.transport.removeAllListeners("close");
      this.transport.close();
      this.transport.removeAllListeners();
      if (withEventListeners) {
        if (this._beforeunloadEventListener) {
          removeEventListener("beforeunload", this._beforeunloadEventListener, false);
        }
        if (this._offlineEventListener) {
          const i = OFFLINE_EVENT_LISTENERS.indexOf(this._offlineEventListener);
          if (i !== -1) {
            OFFLINE_EVENT_LISTENERS.splice(i, 1);
          }
        }
      }
      this.readyState = "closed";
      this.id = null;
      this.emitReserved("close", reason, description);
      this.writeBuffer = [];
      this._prevBufferLen = 0;
    }
  }
};
SocketWithoutUpgrade.protocol = protocol;
var SocketWithUpgrade = class extends SocketWithoutUpgrade {
  constructor() {
    super(...arguments);
    this._upgrades = [];
  }
  onOpen() {
    super.onOpen();
    if ("open" === this.readyState && this.opts.upgrade) {
      for (let i = 0; i < this._upgrades.length; i++) {
        this._probe(this._upgrades[i]);
      }
    }
  }
  /**
   * Probes a transport.
   *
   * @param {String} name - transport name
   * @private
   */
  _probe(name) {
    let transport = this.createTransport(name);
    let failed = false;
    SocketWithoutUpgrade.priorWebsocketSuccess = false;
    const onTransportOpen = () => {
      if (failed) return;
      transport.send([{
        type: "ping",
        data: "probe"
      }]);
      transport.once("packet", (msg) => {
        if (failed) return;
        if ("pong" === msg.type && "probe" === msg.data) {
          this.upgrading = true;
          this.emitReserved("upgrading", transport);
          if (!transport) return;
          SocketWithoutUpgrade.priorWebsocketSuccess = "websocket" === transport.name;
          this.transport.pause(() => {
            if (failed) return;
            if ("closed" === this.readyState) return;
            cleanup();
            this.setTransport(transport);
            transport.send([{
              type: "upgrade"
            }]);
            this.emitReserved("upgrade", transport);
            transport = null;
            this.upgrading = false;
            this.flush();
          });
        } else {
          const err = new Error("probe error");
          err.transport = transport.name;
          this.emitReserved("upgradeError", err);
        }
      });
    };
    function freezeTransport() {
      if (failed) return;
      failed = true;
      cleanup();
      transport.close();
      transport = null;
    }
    const onerror = (err) => {
      const error = new Error("probe error: " + err);
      error.transport = transport.name;
      freezeTransport();
      this.emitReserved("upgradeError", error);
    };
    function onTransportClose() {
      onerror("transport closed");
    }
    function onclose() {
      onerror("socket closed");
    }
    function onupgrade(to) {
      if (transport && to.name !== transport.name) {
        freezeTransport();
      }
    }
    const cleanup = () => {
      transport.removeListener("open", onTransportOpen);
      transport.removeListener("error", onerror);
      transport.removeListener("close", onTransportClose);
      this.off("close", onclose);
      this.off("upgrading", onupgrade);
    };
    transport.once("open", onTransportOpen);
    transport.once("error", onerror);
    transport.once("close", onTransportClose);
    this.once("close", onclose);
    this.once("upgrading", onupgrade);
    if (this._upgrades.indexOf("webtransport") !== -1 && name !== "webtransport") {
      this.setTimeoutFn(() => {
        if (!failed) {
          transport.open();
        }
      }, 200);
    } else {
      transport.open();
    }
  }
  onHandshake(data) {
    this._upgrades = this._filterUpgrades(data.upgrades);
    super.onHandshake(data);
  }
  /**
   * Filters upgrades, returning only those matching client transports.
   *
   * @param {Array} upgrades - server upgrades
   * @private
   */
  _filterUpgrades(upgrades) {
    const filteredUpgrades = [];
    for (let i = 0; i < upgrades.length; i++) {
      if (~this.transports.indexOf(upgrades[i])) filteredUpgrades.push(upgrades[i]);
    }
    return filteredUpgrades;
  }
};
var Socket = class extends SocketWithUpgrade {
  constructor(uri, opts = {}) {
    const o = typeof uri === "object" ? uri : opts;
    if (!o.transports || o.transports && typeof o.transports[0] === "string") {
      o.transports = (o.transports || ["polling", "websocket", "webtransport"]).map((transportName) => transports[transportName]).filter((t) => !!t);
    }
    super(uri, o);
  }
};

// node_modules/engine.io-client/build/esm/index.js
var protocol2 = Socket.protocol;

// node_modules/socket.io-client/build/esm/url.js
function url(uri, path = "", loc) {
  let obj = uri;
  loc = loc || typeof location !== "undefined" && location;
  if (null == uri) uri = loc.protocol + "//" + loc.host;
  if (typeof uri === "string") {
    if ("/" === uri.charAt(0)) {
      if ("/" === uri.charAt(1)) {
        uri = loc.protocol + uri;
      } else {
        uri = loc.host + uri;
      }
    }
    if (!/^(https?|wss?):\/\//.test(uri)) {
      if ("undefined" !== typeof loc) {
        uri = loc.protocol + "//" + uri;
      } else {
        uri = "https://" + uri;
      }
    }
    obj = parse(uri);
  }
  if (!obj.port) {
    if (/^(http|ws)$/.test(obj.protocol)) {
      obj.port = "80";
    } else if (/^(http|ws)s$/.test(obj.protocol)) {
      obj.port = "443";
    }
  }
  obj.path = obj.path || "/";
  const ipv6 = obj.host.indexOf(":") !== -1;
  const host = ipv6 ? "[" + obj.host + "]" : obj.host;
  obj.id = obj.protocol + "://" + host + ":" + obj.port + path;
  obj.href = obj.protocol + "://" + host + (loc && loc.port === obj.port ? "" : ":" + obj.port);
  return obj;
}

// node_modules/socket.io-parser/build/esm/index.js
var esm_exports = {};
__export(esm_exports, {
  Decoder: () => Decoder,
  Encoder: () => Encoder,
  PacketType: () => PacketType,
  protocol: () => protocol3
});

// node_modules/socket.io-parser/build/esm/is-binary.js
var withNativeArrayBuffer3 = typeof ArrayBuffer === "function";
var isView2 = (obj) => {
  return typeof ArrayBuffer.isView === "function" ? ArrayBuffer.isView(obj) : obj.buffer instanceof ArrayBuffer;
};
var toString = Object.prototype.toString;
var withNativeBlob2 = typeof Blob === "function" || typeof Blob !== "undefined" && toString.call(Blob) === "[object BlobConstructor]";
var withNativeFile = typeof File === "function" || typeof File !== "undefined" && toString.call(File) === "[object FileConstructor]";
function isBinary(obj) {
  return withNativeArrayBuffer3 && (obj instanceof ArrayBuffer || isView2(obj)) || withNativeBlob2 && obj instanceof Blob || withNativeFile && obj instanceof File;
}
function hasBinary(obj, toJSON) {
  if (!obj || typeof obj !== "object") {
    return false;
  }
  if (Array.isArray(obj)) {
    for (let i = 0, l = obj.length; i < l; i++) {
      if (hasBinary(obj[i])) {
        return true;
      }
    }
    return false;
  }
  if (isBinary(obj)) {
    return true;
  }
  if (obj.toJSON && typeof obj.toJSON === "function" && arguments.length === 1) {
    return hasBinary(obj.toJSON(), true);
  }
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key) && hasBinary(obj[key])) {
      return true;
    }
  }
  return false;
}

// node_modules/socket.io-parser/build/esm/binary.js
function deconstructPacket(packet) {
  const buffers = [];
  const packetData = packet.data;
  const pack = packet;
  pack.data = _deconstructPacket(packetData, buffers);
  pack.attachments = buffers.length;
  return {
    packet: pack,
    buffers
  };
}
function _deconstructPacket(data, buffers) {
  if (!data) return data;
  if (isBinary(data)) {
    const placeholder = {
      _placeholder: true,
      num: buffers.length
    };
    buffers.push(data);
    return placeholder;
  } else if (Array.isArray(data)) {
    const newData = new Array(data.length);
    for (let i = 0; i < data.length; i++) {
      newData[i] = _deconstructPacket(data[i], buffers);
    }
    return newData;
  } else if (typeof data === "object" && !(data instanceof Date)) {
    const newData = {};
    for (const key in data) {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        newData[key] = _deconstructPacket(data[key], buffers);
      }
    }
    return newData;
  }
  return data;
}
function reconstructPacket(packet, buffers) {
  packet.data = _reconstructPacket(packet.data, buffers);
  delete packet.attachments;
  return packet;
}
function _reconstructPacket(data, buffers) {
  if (!data) return data;
  if (data && data._placeholder === true) {
    const isIndexValid = typeof data.num === "number" && data.num >= 0 && data.num < buffers.length;
    if (isIndexValid) {
      return buffers[data.num];
    } else {
      throw new Error("illegal attachments");
    }
  } else if (Array.isArray(data)) {
    for (let i = 0; i < data.length; i++) {
      data[i] = _reconstructPacket(data[i], buffers);
    }
  } else if (typeof data === "object") {
    for (const key in data) {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        data[key] = _reconstructPacket(data[key], buffers);
      }
    }
  }
  return data;
}

// node_modules/socket.io-parser/build/esm/index.js
var RESERVED_EVENTS = [
  "connect",
  "connect_error",
  "disconnect",
  "disconnecting",
  "newListener",
  "removeListener"
  // used by the Node.js EventEmitter
];
var protocol3 = 5;
var PacketType;
(function(PacketType2) {
  PacketType2[PacketType2["CONNECT"] = 0] = "CONNECT";
  PacketType2[PacketType2["DISCONNECT"] = 1] = "DISCONNECT";
  PacketType2[PacketType2["EVENT"] = 2] = "EVENT";
  PacketType2[PacketType2["ACK"] = 3] = "ACK";
  PacketType2[PacketType2["CONNECT_ERROR"] = 4] = "CONNECT_ERROR";
  PacketType2[PacketType2["BINARY_EVENT"] = 5] = "BINARY_EVENT";
  PacketType2[PacketType2["BINARY_ACK"] = 6] = "BINARY_ACK";
})(PacketType || (PacketType = {}));
var Encoder = class {
  /**
   * Encoder constructor
   *
   * @param {function} replacer - custom replacer to pass down to JSON.parse
   */
  constructor(replacer) {
    this.replacer = replacer;
  }
  /**
   * Encode a packet as a single string if non-binary, or as a
   * buffer sequence, depending on packet type.
   *
   * @param {Object} obj - packet object
   */
  encode(obj) {
    if (obj.type === PacketType.EVENT || obj.type === PacketType.ACK) {
      if (hasBinary(obj)) {
        return this.encodeAsBinary({
          type: obj.type === PacketType.EVENT ? PacketType.BINARY_EVENT : PacketType.BINARY_ACK,
          nsp: obj.nsp,
          data: obj.data,
          id: obj.id
        });
      }
    }
    return [this.encodeAsString(obj)];
  }
  /**
   * Encode packet as string.
   */
  encodeAsString(obj) {
    let str = "" + obj.type;
    if (obj.type === PacketType.BINARY_EVENT || obj.type === PacketType.BINARY_ACK) {
      str += obj.attachments + "-";
    }
    if (obj.nsp && "/" !== obj.nsp) {
      str += obj.nsp + ",";
    }
    if (null != obj.id) {
      str += obj.id;
    }
    if (null != obj.data) {
      str += JSON.stringify(obj.data, this.replacer);
    }
    return str;
  }
  /**
   * Encode packet as 'buffer sequence' by removing blobs, and
   * deconstructing packet into object with placeholders and
   * a list of buffers.
   */
  encodeAsBinary(obj) {
    const deconstruction = deconstructPacket(obj);
    const pack = this.encodeAsString(deconstruction.packet);
    const buffers = deconstruction.buffers;
    buffers.unshift(pack);
    return buffers;
  }
};
function isObject(value2) {
  return Object.prototype.toString.call(value2) === "[object Object]";
}
var Decoder = class _Decoder extends Emitter {
  /**
   * Decoder constructor
   *
   * @param {function} reviver - custom reviver to pass down to JSON.stringify
   */
  constructor(reviver) {
    super();
    this.reviver = reviver;
  }
  /**
   * Decodes an encoded packet string into packet JSON.
   *
   * @param {String} obj - encoded packet
   */
  add(obj) {
    let packet;
    if (typeof obj === "string") {
      if (this.reconstructor) {
        throw new Error("got plaintext data when reconstructing a packet");
      }
      packet = this.decodeString(obj);
      const isBinaryEvent = packet.type === PacketType.BINARY_EVENT;
      if (isBinaryEvent || packet.type === PacketType.BINARY_ACK) {
        packet.type = isBinaryEvent ? PacketType.EVENT : PacketType.ACK;
        this.reconstructor = new BinaryReconstructor(packet);
        if (packet.attachments === 0) {
          super.emitReserved("decoded", packet);
        }
      } else {
        super.emitReserved("decoded", packet);
      }
    } else if (isBinary(obj) || obj.base64) {
      if (!this.reconstructor) {
        throw new Error("got binary data when not reconstructing a packet");
      } else {
        packet = this.reconstructor.takeBinaryData(obj);
        if (packet) {
          this.reconstructor = null;
          super.emitReserved("decoded", packet);
        }
      }
    } else {
      throw new Error("Unknown type: " + obj);
    }
  }
  /**
   * Decode a packet String (JSON data)
   *
   * @param {String} str
   * @return {Object} packet
   */
  decodeString(str) {
    let i = 0;
    const p = {
      type: Number(str.charAt(0))
    };
    if (PacketType[p.type] === void 0) {
      throw new Error("unknown packet type " + p.type);
    }
    if (p.type === PacketType.BINARY_EVENT || p.type === PacketType.BINARY_ACK) {
      const start = i + 1;
      while (str.charAt(++i) !== "-" && i != str.length) {
      }
      const buf = str.substring(start, i);
      if (buf != Number(buf) || str.charAt(i) !== "-") {
        throw new Error("Illegal attachments");
      }
      p.attachments = Number(buf);
    }
    if ("/" === str.charAt(i + 1)) {
      const start = i + 1;
      while (++i) {
        const c = str.charAt(i);
        if ("," === c) break;
        if (i === str.length) break;
      }
      p.nsp = str.substring(start, i);
    } else {
      p.nsp = "/";
    }
    const next = str.charAt(i + 1);
    if ("" !== next && Number(next) == next) {
      const start = i + 1;
      while (++i) {
        const c = str.charAt(i);
        if (null == c || Number(c) != c) {
          --i;
          break;
        }
        if (i === str.length) break;
      }
      p.id = Number(str.substring(start, i + 1));
    }
    if (str.charAt(++i)) {
      const payload = this.tryParse(str.substr(i));
      if (_Decoder.isPayloadValid(p.type, payload)) {
        p.data = payload;
      } else {
        throw new Error("invalid payload");
      }
    }
    return p;
  }
  tryParse(str) {
    try {
      return JSON.parse(str, this.reviver);
    } catch (e) {
      return false;
    }
  }
  static isPayloadValid(type, payload) {
    switch (type) {
      case PacketType.CONNECT:
        return isObject(payload);
      case PacketType.DISCONNECT:
        return payload === void 0;
      case PacketType.CONNECT_ERROR:
        return typeof payload === "string" || isObject(payload);
      case PacketType.EVENT:
      case PacketType.BINARY_EVENT:
        return Array.isArray(payload) && (typeof payload[0] === "number" || typeof payload[0] === "string" && RESERVED_EVENTS.indexOf(payload[0]) === -1);
      case PacketType.ACK:
      case PacketType.BINARY_ACK:
        return Array.isArray(payload);
    }
  }
  /**
   * Deallocates a parser's resources
   */
  destroy() {
    if (this.reconstructor) {
      this.reconstructor.finishedReconstruction();
      this.reconstructor = null;
    }
  }
};
var BinaryReconstructor = class {
  constructor(packet) {
    this.packet = packet;
    this.buffers = [];
    this.reconPack = packet;
  }
  /**
   * Method to be called when binary data received from connection
   * after a BINARY_EVENT packet.
   *
   * @param {Buffer | ArrayBuffer} binData - the raw binary data received
   * @return {null | Object} returns null if more binary data is expected or
   *   a reconstructed packet object if all buffers have been received.
   */
  takeBinaryData(binData) {
    this.buffers.push(binData);
    if (this.buffers.length === this.reconPack.attachments) {
      const packet = reconstructPacket(this.reconPack, this.buffers);
      this.finishedReconstruction();
      return packet;
    }
    return null;
  }
  /**
   * Cleans up binary packet reconstruction variables.
   */
  finishedReconstruction() {
    this.reconPack = null;
    this.buffers = [];
  }
};

// node_modules/socket.io-client/build/esm/on.js
function on(obj, ev, fn) {
  obj.on(ev, fn);
  return function subDestroy() {
    obj.off(ev, fn);
  };
}

// node_modules/socket.io-client/build/esm/socket.js
var RESERVED_EVENTS2 = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  // EventEmitter reserved events: https://nodejs.org/api/events.html#events_event_newlistener
  newListener: 1,
  removeListener: 1
});
var Socket2 = class extends Emitter {
  /**
   * `Socket` constructor.
   */
  constructor(io, nsp, opts) {
    super();
    this.connected = false;
    this.recovered = false;
    this.receiveBuffer = [];
    this.sendBuffer = [];
    this._queue = [];
    this._queueSeq = 0;
    this.ids = 0;
    this.acks = {};
    this.flags = {};
    this.io = io;
    this.nsp = nsp;
    if (opts && opts.auth) {
      this.auth = opts.auth;
    }
    this._opts = Object.assign({}, opts);
    if (this.io._autoConnect) this.open();
  }
  /**
   * Whether the socket is currently disconnected
   *
   * @example
   * const socket = io();
   *
   * socket.on("connect", () => {
   *   console.log(socket.disconnected); // false
   * });
   *
   * socket.on("disconnect", () => {
   *   console.log(socket.disconnected); // true
   * });
   */
  get disconnected() {
    return !this.connected;
  }
  /**
   * Subscribe to open, close and packet events
   *
   * @private
   */
  subEvents() {
    if (this.subs) return;
    const io = this.io;
    this.subs = [on(io, "open", this.onopen.bind(this)), on(io, "packet", this.onpacket.bind(this)), on(io, "error", this.onerror.bind(this)), on(io, "close", this.onclose.bind(this))];
  }
  /**
   * Whether the Socket will try to reconnect when its Manager connects or reconnects.
   *
   * @example
   * const socket = io();
   *
   * console.log(socket.active); // true
   *
   * socket.on("disconnect", (reason) => {
   *   if (reason === "io server disconnect") {
   *     // the disconnection was initiated by the server, you need to manually reconnect
   *     console.log(socket.active); // false
   *   }
   *   // else the socket will automatically try to reconnect
   *   console.log(socket.active); // true
   * });
   */
  get active() {
    return !!this.subs;
  }
  /**
   * "Opens" the socket.
   *
   * @example
   * const socket = io({
   *   autoConnect: false
   * });
   *
   * socket.connect();
   */
  connect() {
    if (this.connected) return this;
    this.subEvents();
    if (!this.io["_reconnecting"]) this.io.open();
    if ("open" === this.io._readyState) this.onopen();
    return this;
  }
  /**
   * Alias for {@link connect()}.
   */
  open() {
    return this.connect();
  }
  /**
   * Sends a `message` event.
   *
   * This method mimics the WebSocket.send() method.
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send
   *
   * @example
   * socket.send("hello");
   *
   * // this is equivalent to
   * socket.emit("message", "hello");
   *
   * @return self
   */
  send(...args) {
    args.unshift("message");
    this.emit.apply(this, args);
    return this;
  }
  /**
   * Override `emit`.
   * If the event is in `events`, it's emitted normally.
   *
   * @example
   * socket.emit("hello", "world");
   *
   * // all serializable datastructures are supported (no need to call JSON.stringify)
   * socket.emit("hello", 1, "2", { 3: ["4"], 5: Uint8Array.from([6]) });
   *
   * // with an acknowledgement from the server
   * socket.emit("hello", "world", (val) => {
   *   // ...
   * });
   *
   * @return self
   */
  emit(ev, ...args) {
    var _a, _b, _c;
    if (RESERVED_EVENTS2.hasOwnProperty(ev)) {
      throw new Error('"' + ev.toString() + '" is a reserved event name');
    }
    args.unshift(ev);
    if (this._opts.retries && !this.flags.fromQueue && !this.flags.volatile) {
      this._addToQueue(args);
      return this;
    }
    const packet = {
      type: PacketType.EVENT,
      data: args
    };
    packet.options = {};
    packet.options.compress = this.flags.compress !== false;
    if ("function" === typeof args[args.length - 1]) {
      const id = this.ids++;
      const ack = args.pop();
      this._registerAckCallback(id, ack);
      packet.id = id;
    }
    const isTransportWritable = (_b = (_a = this.io.engine) === null || _a === void 0 ? void 0 : _a.transport) === null || _b === void 0 ? void 0 : _b.writable;
    const isConnected = this.connected && !((_c = this.io.engine) === null || _c === void 0 ? void 0 : _c._hasPingExpired());
    const discardPacket = this.flags.volatile && !isTransportWritable;
    if (discardPacket) {
    } else if (isConnected) {
      this.notifyOutgoingListeners(packet);
      this.packet(packet);
    } else {
      this.sendBuffer.push(packet);
    }
    this.flags = {};
    return this;
  }
  /**
   * @private
   */
  _registerAckCallback(id, ack) {
    var _a;
    const timeout = (_a = this.flags.timeout) !== null && _a !== void 0 ? _a : this._opts.ackTimeout;
    if (timeout === void 0) {
      this.acks[id] = ack;
      return;
    }
    const timer = this.io.setTimeoutFn(() => {
      delete this.acks[id];
      for (let i = 0; i < this.sendBuffer.length; i++) {
        if (this.sendBuffer[i].id === id) {
          this.sendBuffer.splice(i, 1);
        }
      }
      ack.call(this, new Error("operation has timed out"));
    }, timeout);
    const fn = (...args) => {
      this.io.clearTimeoutFn(timer);
      ack.apply(this, args);
    };
    fn.withError = true;
    this.acks[id] = fn;
  }
  /**
   * Emits an event and waits for an acknowledgement
   *
   * @example
   * // without timeout
   * const response = await socket.emitWithAck("hello", "world");
   *
   * // with a specific timeout
   * try {
   *   const response = await socket.timeout(1000).emitWithAck("hello", "world");
   * } catch (err) {
   *   // the server did not acknowledge the event in the given delay
   * }
   *
   * @return a Promise that will be fulfilled when the server acknowledges the event
   */
  emitWithAck(ev, ...args) {
    return new Promise((resolve, reject) => {
      const fn = (arg1, arg2) => {
        return arg1 ? reject(arg1) : resolve(arg2);
      };
      fn.withError = true;
      args.push(fn);
      this.emit(ev, ...args);
    });
  }
  /**
   * Add the packet to the queue.
   * @param args
   * @private
   */
  _addToQueue(args) {
    let ack;
    if (typeof args[args.length - 1] === "function") {
      ack = args.pop();
    }
    const packet = {
      id: this._queueSeq++,
      tryCount: 0,
      pending: false,
      args,
      flags: Object.assign({
        fromQueue: true
      }, this.flags)
    };
    args.push((err, ...responseArgs) => {
      if (packet !== this._queue[0]) {
        return;
      }
      const hasError = err !== null;
      if (hasError) {
        if (packet.tryCount > this._opts.retries) {
          this._queue.shift();
          if (ack) {
            ack(err);
          }
        }
      } else {
        this._queue.shift();
        if (ack) {
          ack(null, ...responseArgs);
        }
      }
      packet.pending = false;
      return this._drainQueue();
    });
    this._queue.push(packet);
    this._drainQueue();
  }
  /**
   * Send the first packet of the queue, and wait for an acknowledgement from the server.
   * @param force - whether to resend a packet that has not been acknowledged yet
   *
   * @private
   */
  _drainQueue(force = false) {
    if (!this.connected || this._queue.length === 0) {
      return;
    }
    const packet = this._queue[0];
    if (packet.pending && !force) {
      return;
    }
    packet.pending = true;
    packet.tryCount++;
    this.flags = packet.flags;
    this.emit.apply(this, packet.args);
  }
  /**
   * Sends a packet.
   *
   * @param packet
   * @private
   */
  packet(packet) {
    packet.nsp = this.nsp;
    this.io._packet(packet);
  }
  /**
   * Called upon engine `open`.
   *
   * @private
   */
  onopen() {
    if (typeof this.auth == "function") {
      this.auth((data) => {
        this._sendConnectPacket(data);
      });
    } else {
      this._sendConnectPacket(this.auth);
    }
  }
  /**
   * Sends a CONNECT packet to initiate the Socket.IO session.
   *
   * @param data
   * @private
   */
  _sendConnectPacket(data) {
    this.packet({
      type: PacketType.CONNECT,
      data: this._pid ? Object.assign({
        pid: this._pid,
        offset: this._lastOffset
      }, data) : data
    });
  }
  /**
   * Called upon engine or manager `error`.
   *
   * @param err
   * @private
   */
  onerror(err) {
    if (!this.connected) {
      this.emitReserved("connect_error", err);
    }
  }
  /**
   * Called upon engine `close`.
   *
   * @param reason
   * @param description
   * @private
   */
  onclose(reason, description) {
    this.connected = false;
    delete this.id;
    this.emitReserved("disconnect", reason, description);
    this._clearAcks();
  }
  /**
   * Clears the acknowledgement handlers upon disconnection, since the client will never receive an acknowledgement from
   * the server.
   *
   * @private
   */
  _clearAcks() {
    Object.keys(this.acks).forEach((id) => {
      const isBuffered = this.sendBuffer.some((packet) => String(packet.id) === id);
      if (!isBuffered) {
        const ack = this.acks[id];
        delete this.acks[id];
        if (ack.withError) {
          ack.call(this, new Error("socket has been disconnected"));
        }
      }
    });
  }
  /**
   * Called with socket packet.
   *
   * @param packet
   * @private
   */
  onpacket(packet) {
    const sameNamespace = packet.nsp === this.nsp;
    if (!sameNamespace) return;
    switch (packet.type) {
      case PacketType.CONNECT:
        if (packet.data && packet.data.sid) {
          this.onconnect(packet.data.sid, packet.data.pid);
        } else {
          this.emitReserved("connect_error", new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
        }
        break;
      case PacketType.EVENT:
      case PacketType.BINARY_EVENT:
        this.onevent(packet);
        break;
      case PacketType.ACK:
      case PacketType.BINARY_ACK:
        this.onack(packet);
        break;
      case PacketType.DISCONNECT:
        this.ondisconnect();
        break;
      case PacketType.CONNECT_ERROR:
        this.destroy();
        const err = new Error(packet.data.message);
        err.data = packet.data.data;
        this.emitReserved("connect_error", err);
        break;
    }
  }
  /**
   * Called upon a server event.
   *
   * @param packet
   * @private
   */
  onevent(packet) {
    const args = packet.data || [];
    if (null != packet.id) {
      args.push(this.ack(packet.id));
    }
    if (this.connected) {
      this.emitEvent(args);
    } else {
      this.receiveBuffer.push(Object.freeze(args));
    }
  }
  emitEvent(args) {
    if (this._anyListeners && this._anyListeners.length) {
      const listeners = this._anyListeners.slice();
      for (const listener of listeners) {
        listener.apply(this, args);
      }
    }
    super.emit.apply(this, args);
    if (this._pid && args.length && typeof args[args.length - 1] === "string") {
      this._lastOffset = args[args.length - 1];
    }
  }
  /**
   * Produces an ack callback to emit with an event.
   *
   * @private
   */
  ack(id) {
    const self2 = this;
    let sent = false;
    return function(...args) {
      if (sent) return;
      sent = true;
      self2.packet({
        type: PacketType.ACK,
        id,
        data: args
      });
    };
  }
  /**
   * Called upon a server acknowledgement.
   *
   * @param packet
   * @private
   */
  onack(packet) {
    const ack = this.acks[packet.id];
    if (typeof ack !== "function") {
      return;
    }
    delete this.acks[packet.id];
    if (ack.withError) {
      packet.data.unshift(null);
    }
    ack.apply(this, packet.data);
  }
  /**
   * Called upon server connect.
   *
   * @private
   */
  onconnect(id, pid) {
    this.id = id;
    this.recovered = pid && this._pid === pid;
    this._pid = pid;
    this.connected = true;
    this.emitBuffered();
    this.emitReserved("connect");
    this._drainQueue(true);
  }
  /**
   * Emit buffered events (received and emitted).
   *
   * @private
   */
  emitBuffered() {
    this.receiveBuffer.forEach((args) => this.emitEvent(args));
    this.receiveBuffer = [];
    this.sendBuffer.forEach((packet) => {
      this.notifyOutgoingListeners(packet);
      this.packet(packet);
    });
    this.sendBuffer = [];
  }
  /**
   * Called upon server disconnect.
   *
   * @private
   */
  ondisconnect() {
    this.destroy();
    this.onclose("io server disconnect");
  }
  /**
   * Called upon forced client/server side disconnections,
   * this method ensures the manager stops tracking us and
   * that reconnections don't get triggered for this.
   *
   * @private
   */
  destroy() {
    if (this.subs) {
      this.subs.forEach((subDestroy) => subDestroy());
      this.subs = void 0;
    }
    this.io["_destroy"](this);
  }
  /**
   * Disconnects the socket manually. In that case, the socket will not try to reconnect.
   *
   * If this is the last active Socket instance of the {@link Manager}, the low-level connection will be closed.
   *
   * @example
   * const socket = io();
   *
   * socket.on("disconnect", (reason) => {
   *   // console.log(reason); prints "io client disconnect"
   * });
   *
   * socket.disconnect();
   *
   * @return self
   */
  disconnect() {
    if (this.connected) {
      this.packet({
        type: PacketType.DISCONNECT
      });
    }
    this.destroy();
    if (this.connected) {
      this.onclose("io client disconnect");
    }
    return this;
  }
  /**
   * Alias for {@link disconnect()}.
   *
   * @return self
   */
  close() {
    return this.disconnect();
  }
  /**
   * Sets the compress flag.
   *
   * @example
   * socket.compress(false).emit("hello");
   *
   * @param compress - if `true`, compresses the sending data
   * @return self
   */
  compress(compress) {
    this.flags.compress = compress;
    return this;
  }
  /**
   * Sets a modifier for a subsequent event emission that the event message will be dropped when this socket is not
   * ready to send messages.
   *
   * @example
   * socket.volatile.emit("hello"); // the server may or may not receive it
   *
   * @returns self
   */
  get volatile() {
    this.flags.volatile = true;
    return this;
  }
  /**
   * Sets a modifier for a subsequent event emission that the callback will be called with an error when the
   * given number of milliseconds have elapsed without an acknowledgement from the server:
   *
   * @example
   * socket.timeout(5000).emit("my-event", (err) => {
   *   if (err) {
   *     // the server did not acknowledge the event in the given delay
   *   }
   * });
   *
   * @returns self
   */
  timeout(timeout) {
    this.flags.timeout = timeout;
    return this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback.
   *
   * @example
   * socket.onAny((event, ...args) => {
   *   console.log(`got ${event}`);
   * });
   *
   * @param listener
   */
  onAny(listener) {
    this._anyListeners = this._anyListeners || [];
    this._anyListeners.push(listener);
    return this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback. The listener is added to the beginning of the listeners array.
   *
   * @example
   * socket.prependAny((event, ...args) => {
   *   console.log(`got event ${event}`);
   * });
   *
   * @param listener
   */
  prependAny(listener) {
    this._anyListeners = this._anyListeners || [];
    this._anyListeners.unshift(listener);
    return this;
  }
  /**
   * Removes the listener that will be fired when any event is emitted.
   *
   * @example
   * const catchAllListener = (event, ...args) => {
   *   console.log(`got event ${event}`);
   * }
   *
   * socket.onAny(catchAllListener);
   *
   * // remove a specific listener
   * socket.offAny(catchAllListener);
   *
   * // or remove all listeners
   * socket.offAny();
   *
   * @param listener
   */
  offAny(listener) {
    if (!this._anyListeners) {
      return this;
    }
    if (listener) {
      const listeners = this._anyListeners;
      for (let i = 0; i < listeners.length; i++) {
        if (listener === listeners[i]) {
          listeners.splice(i, 1);
          return this;
        }
      }
    } else {
      this._anyListeners = [];
    }
    return this;
  }
  /**
   * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
   * e.g. to remove listeners.
   */
  listenersAny() {
    return this._anyListeners || [];
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback.
   *
   * Note: acknowledgements sent to the server are not included.
   *
   * @example
   * socket.onAnyOutgoing((event, ...args) => {
   *   console.log(`sent event ${event}`);
   * });
   *
   * @param listener
   */
  onAnyOutgoing(listener) {
    this._anyOutgoingListeners = this._anyOutgoingListeners || [];
    this._anyOutgoingListeners.push(listener);
    return this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback. The listener is added to the beginning of the listeners array.
   *
   * Note: acknowledgements sent to the server are not included.
   *
   * @example
   * socket.prependAnyOutgoing((event, ...args) => {
   *   console.log(`sent event ${event}`);
   * });
   *
   * @param listener
   */
  prependAnyOutgoing(listener) {
    this._anyOutgoingListeners = this._anyOutgoingListeners || [];
    this._anyOutgoingListeners.unshift(listener);
    return this;
  }
  /**
   * Removes the listener that will be fired when any event is emitted.
   *
   * @example
   * const catchAllListener = (event, ...args) => {
   *   console.log(`sent event ${event}`);
   * }
   *
   * socket.onAnyOutgoing(catchAllListener);
   *
   * // remove a specific listener
   * socket.offAnyOutgoing(catchAllListener);
   *
   * // or remove all listeners
   * socket.offAnyOutgoing();
   *
   * @param [listener] - the catch-all listener (optional)
   */
  offAnyOutgoing(listener) {
    if (!this._anyOutgoingListeners) {
      return this;
    }
    if (listener) {
      const listeners = this._anyOutgoingListeners;
      for (let i = 0; i < listeners.length; i++) {
        if (listener === listeners[i]) {
          listeners.splice(i, 1);
          return this;
        }
      }
    } else {
      this._anyOutgoingListeners = [];
    }
    return this;
  }
  /**
   * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
   * e.g. to remove listeners.
   */
  listenersAnyOutgoing() {
    return this._anyOutgoingListeners || [];
  }
  /**
   * Notify the listeners for each packet sent
   *
   * @param packet
   *
   * @private
   */
  notifyOutgoingListeners(packet) {
    if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
      const listeners = this._anyOutgoingListeners.slice();
      for (const listener of listeners) {
        listener.apply(this, packet.data);
      }
    }
  }
};

// node_modules/socket.io-client/build/esm/contrib/backo2.js
function Backoff(opts) {
  opts = opts || {};
  this.ms = opts.min || 100;
  this.max = opts.max || 1e4;
  this.factor = opts.factor || 2;
  this.jitter = opts.jitter > 0 && opts.jitter <= 1 ? opts.jitter : 0;
  this.attempts = 0;
}
Backoff.prototype.duration = function() {
  var ms = this.ms * Math.pow(this.factor, this.attempts++);
  if (this.jitter) {
    var rand = Math.random();
    var deviation = Math.floor(rand * this.jitter * ms);
    ms = (Math.floor(rand * 10) & 1) == 0 ? ms - deviation : ms + deviation;
  }
  return Math.min(ms, this.max) | 0;
};
Backoff.prototype.reset = function() {
  this.attempts = 0;
};
Backoff.prototype.setMin = function(min) {
  this.ms = min;
};
Backoff.prototype.setMax = function(max) {
  this.max = max;
};
Backoff.prototype.setJitter = function(jitter) {
  this.jitter = jitter;
};

// node_modules/socket.io-client/build/esm/manager.js
var Manager = class extends Emitter {
  constructor(uri, opts) {
    var _a;
    super();
    this.nsps = {};
    this.subs = [];
    if (uri && "object" === typeof uri) {
      opts = uri;
      uri = void 0;
    }
    opts = opts || {};
    opts.path = opts.path || "/socket.io";
    this.opts = opts;
    installTimerFunctions(this, opts);
    this.reconnection(opts.reconnection !== false);
    this.reconnectionAttempts(opts.reconnectionAttempts || Infinity);
    this.reconnectionDelay(opts.reconnectionDelay || 1e3);
    this.reconnectionDelayMax(opts.reconnectionDelayMax || 5e3);
    this.randomizationFactor((_a = opts.randomizationFactor) !== null && _a !== void 0 ? _a : 0.5);
    this.backoff = new Backoff({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    });
    this.timeout(null == opts.timeout ? 2e4 : opts.timeout);
    this._readyState = "closed";
    this.uri = uri;
    const _parser = opts.parser || esm_exports;
    this.encoder = new _parser.Encoder();
    this.decoder = new _parser.Decoder();
    this._autoConnect = opts.autoConnect !== false;
    if (this._autoConnect) this.open();
  }
  reconnection(v) {
    if (!arguments.length) return this._reconnection;
    this._reconnection = !!v;
    if (!v) {
      this.skipReconnect = true;
    }
    return this;
  }
  reconnectionAttempts(v) {
    if (v === void 0) return this._reconnectionAttempts;
    this._reconnectionAttempts = v;
    return this;
  }
  reconnectionDelay(v) {
    var _a;
    if (v === void 0) return this._reconnectionDelay;
    this._reconnectionDelay = v;
    (_a = this.backoff) === null || _a === void 0 ? void 0 : _a.setMin(v);
    return this;
  }
  randomizationFactor(v) {
    var _a;
    if (v === void 0) return this._randomizationFactor;
    this._randomizationFactor = v;
    (_a = this.backoff) === null || _a === void 0 ? void 0 : _a.setJitter(v);
    return this;
  }
  reconnectionDelayMax(v) {
    var _a;
    if (v === void 0) return this._reconnectionDelayMax;
    this._reconnectionDelayMax = v;
    (_a = this.backoff) === null || _a === void 0 ? void 0 : _a.setMax(v);
    return this;
  }
  timeout(v) {
    if (!arguments.length) return this._timeout;
    this._timeout = v;
    return this;
  }
  /**
   * Starts trying to reconnect if reconnection is enabled and we have not
   * started reconnecting yet
   *
   * @private
   */
  maybeReconnectOnOpen() {
    if (!this._reconnecting && this._reconnection && this.backoff.attempts === 0) {
      this.reconnect();
    }
  }
  /**
   * Sets the current transport `socket`.
   *
   * @param {Function} fn - optional, callback
   * @return self
   * @public
   */
  open(fn) {
    if (~this._readyState.indexOf("open")) return this;
    this.engine = new Socket(this.uri, this.opts);
    const socket = this.engine;
    const self2 = this;
    this._readyState = "opening";
    this.skipReconnect = false;
    const openSubDestroy = on(socket, "open", function() {
      self2.onopen();
      fn && fn();
    });
    const onError = (err) => {
      this.cleanup();
      this._readyState = "closed";
      this.emitReserved("error", err);
      if (fn) {
        fn(err);
      } else {
        this.maybeReconnectOnOpen();
      }
    };
    const errorSub = on(socket, "error", onError);
    if (false !== this._timeout) {
      const timeout = this._timeout;
      const timer = this.setTimeoutFn(() => {
        openSubDestroy();
        onError(new Error("timeout"));
        socket.close();
      }, timeout);
      if (this.opts.autoUnref) {
        timer.unref();
      }
      this.subs.push(() => {
        this.clearTimeoutFn(timer);
      });
    }
    this.subs.push(openSubDestroy);
    this.subs.push(errorSub);
    return this;
  }
  /**
   * Alias for open()
   *
   * @return self
   * @public
   */
  connect(fn) {
    return this.open(fn);
  }
  /**
   * Called upon transport open.
   *
   * @private
   */
  onopen() {
    this.cleanup();
    this._readyState = "open";
    this.emitReserved("open");
    const socket = this.engine;
    this.subs.push(
      on(socket, "ping", this.onping.bind(this)),
      on(socket, "data", this.ondata.bind(this)),
      on(socket, "error", this.onerror.bind(this)),
      on(socket, "close", this.onclose.bind(this)),
      // @ts-ignore
      on(this.decoder, "decoded", this.ondecoded.bind(this))
    );
  }
  /**
   * Called upon a ping.
   *
   * @private
   */
  onping() {
    this.emitReserved("ping");
  }
  /**
   * Called with data.
   *
   * @private
   */
  ondata(data) {
    try {
      this.decoder.add(data);
    } catch (e) {
      this.onclose("parse error", e);
    }
  }
  /**
   * Called when parser fully decodes a packet.
   *
   * @private
   */
  ondecoded(packet) {
    nextTick(() => {
      this.emitReserved("packet", packet);
    }, this.setTimeoutFn);
  }
  /**
   * Called upon socket error.
   *
   * @private
   */
  onerror(err) {
    this.emitReserved("error", err);
  }
  /**
   * Creates a new socket for the given `nsp`.
   *
   * @return {Socket}
   * @public
   */
  socket(nsp, opts) {
    let socket = this.nsps[nsp];
    if (!socket) {
      socket = new Socket2(this, nsp, opts);
      this.nsps[nsp] = socket;
    } else if (this._autoConnect && !socket.active) {
      socket.connect();
    }
    return socket;
  }
  /**
   * Called upon a socket close.
   *
   * @param socket
   * @private
   */
  _destroy(socket) {
    const nsps = Object.keys(this.nsps);
    for (const nsp of nsps) {
      const socket2 = this.nsps[nsp];
      if (socket2.active) {
        return;
      }
    }
    this._close();
  }
  /**
   * Writes a packet.
   *
   * @param packet
   * @private
   */
  _packet(packet) {
    const encodedPackets = this.encoder.encode(packet);
    for (let i = 0; i < encodedPackets.length; i++) {
      this.engine.write(encodedPackets[i], packet.options);
    }
  }
  /**
   * Clean up transport subscriptions and packet buffer.
   *
   * @private
   */
  cleanup() {
    this.subs.forEach((subDestroy) => subDestroy());
    this.subs.length = 0;
    this.decoder.destroy();
  }
  /**
   * Close the current socket.
   *
   * @private
   */
  _close() {
    this.skipReconnect = true;
    this._reconnecting = false;
    this.onclose("forced close");
  }
  /**
   * Alias for close()
   *
   * @private
   */
  disconnect() {
    return this._close();
  }
  /**
   * Called when:
   *
   * - the low-level engine is closed
   * - the parser encountered a badly formatted packet
   * - all sockets are disconnected
   *
   * @private
   */
  onclose(reason, description) {
    var _a;
    this.cleanup();
    (_a = this.engine) === null || _a === void 0 ? void 0 : _a.close();
    this.backoff.reset();
    this._readyState = "closed";
    this.emitReserved("close", reason, description);
    if (this._reconnection && !this.skipReconnect) {
      this.reconnect();
    }
  }
  /**
   * Attempt a reconnection.
   *
   * @private
   */
  reconnect() {
    if (this._reconnecting || this.skipReconnect) return this;
    const self2 = this;
    if (this.backoff.attempts >= this._reconnectionAttempts) {
      this.backoff.reset();
      this.emitReserved("reconnect_failed");
      this._reconnecting = false;
    } else {
      const delay = this.backoff.duration();
      this._reconnecting = true;
      const timer = this.setTimeoutFn(() => {
        if (self2.skipReconnect) return;
        this.emitReserved("reconnect_attempt", self2.backoff.attempts);
        if (self2.skipReconnect) return;
        self2.open((err) => {
          if (err) {
            self2._reconnecting = false;
            self2.reconnect();
            this.emitReserved("reconnect_error", err);
          } else {
            self2.onreconnect();
          }
        });
      }, delay);
      if (this.opts.autoUnref) {
        timer.unref();
      }
      this.subs.push(() => {
        this.clearTimeoutFn(timer);
      });
    }
  }
  /**
   * Called upon successful reconnect.
   *
   * @private
   */
  onreconnect() {
    const attempt = this.backoff.attempts;
    this._reconnecting = false;
    this.backoff.reset();
    this.emitReserved("reconnect", attempt);
  }
};

// node_modules/socket.io-client/build/esm/index.js
var cache = {};
function lookup2(uri, opts) {
  if (typeof uri === "object") {
    opts = uri;
    uri = void 0;
  }
  opts = opts || {};
  const parsed = url(uri, opts.path || "/socket.io");
  const source = parsed.source;
  const id = parsed.id;
  const path = parsed.path;
  const sameNamespace = cache[id] && path in cache[id]["nsps"];
  const newConnection = opts.forceNew || opts["force new connection"] || false === opts.multiplex || sameNamespace;
  let io;
  if (newConnection) {
    io = new Manager(source, opts);
  } else {
    if (!cache[id]) {
      cache[id] = new Manager(source, opts);
    }
    io = cache[id];
  }
  if (parsed.query && !opts.query) {
    opts.query = parsed.queryKey;
  }
  return io.socket(parsed.path, opts);
}
Object.assign(lookup2, {
  Manager,
  Socket: Socket2,
  io: lookup2,
  connect: lookup2
});

// src/app/shared/services/web-socket-service.service.ts
var _WebSocketService = class _WebSocketService {
  constructor() {
    this.commonService = inject(CommonService);
  }
  initializeWebSocketConnection() {
    this.socket = lookup2(environment.socket, {
      transports: ["websocket"]
    });
    this.socket.on("connect", () => {
    });
  }
  onDisconnect(callBack) {
    this.socket.on("disconnect", callBack);
  }
  onConnectError(callBack) {
    this.socket.on("connect_error", callBack);
  }
  sendPayload(event, payload, isRetry) {
    this.socket.emit(event, payload, isRetry);
  }
  startTask(taskId, isRetry) {
    this.sendPayload("start-task", taskId, isRetry);
  }
  onTaskStatus(callback) {
    this.socket.on("task-status", callback);
  }
  onError(callback) {
    this.socket.on("error", callback);
  }
  closeWebSocket() {
    this.socket.disconnect();
  }
};
_WebSocketService.\u0275fac = function WebSocketService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _WebSocketService)();
};
_WebSocketService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _WebSocketService, factory: _WebSocketService.\u0275fac, providedIn: "root" });
var WebSocketService = _WebSocketService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WebSocketService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/doctor-conversation/dr-new-conversation/dr.new.conversation.component.ts
var _c05 = ["openAddNote"];
var _c12 = ["CreateSummaryToolbarModel"];
var _c22 = ["highlightboxWrapper"];
var _c3 = ["audioPlayer"];
var _c4 = ["editPatientModal"];
var _c5 = ["editSummaryModal"];
var _c6 = ["feedbackForm"];
var _c7 = ["editoptimizeTranscript"];
var _c8 = ["progressstepper"];
var _c9 = (a0) => ({ "width": a0 });
function DrNewConversationComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "dr-patient-profile", 41);
    \u0275\u0275listener("showDetail", function DrNewConversationComponent_Conditional_3_Template_dr_patient_profile_showDetail_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.showDetail($event));
    })("showEditPatientForm", function DrNewConversationComponent_Conditional_3_Template_dr_patient_profile_showEditPatientForm_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.showEditForm($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("patientData", ctx_r2.patientData)("medicalHistory", ctx_r2.medicalHistory)("doctorData", ctx_r2.doctorData)("consultationData", ctx_r2.consultationData)("symptomsArray", ctx_r2.symptomsArray);
  }
}
function DrNewConversationComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2771");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2770");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "dr-patient-session", 42);
    \u0275\u0275listener("isTranscriptGenerated", function DrNewConversationComponent_Conditional_11_Template_dr_patient_session_isTranscriptGenerated_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.checkAudioRecorded($event, false, false));
    })("isFileUploadedAndRecorded", function DrNewConversationComponent_Conditional_11_Template_dr_patient_session_isFileUploadedAndRecorded_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.isFileUploadedOrRecorded($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("downloadBackupURL", ctx_r2.downloadableFileUrl)("progressComponent", ctx_r2.progressComponent);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 47)(1, "button", 58);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_5_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.ShowTranscript());
    });
    \u0275\u0275elementStart(2, "p", 59);
    \u0275\u0275text(3, "Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "img", 60);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r2.is_summary_available);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_7_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 62)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const items_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275property("value", items_r7);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(items_r7 === "Summary" && ctx_r2.selectedPrompt ? ctx_r2.selectedPrompt : items_r7);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49)(1, "mat-form-field")(2, "mat-select", 61);
    \u0275\u0275listener("valueChange", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_7_Template_mat_select_valueChange_2_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.getSelectedSummary($event));
    });
    \u0275\u0275repeaterCreate(3, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_7_For_4_Template, 3, 2, "mat-option", 62, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "mat-hint");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r2.selectedSummary)("matTooltip", ctx_r2.selectedPrompt);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.summaryDataList);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((ctx_r2.selectedSession == null ? null : ctx_r2.selectedSession.created_at) ? ctx_r2.selectedSession == null ? null : ctx_r2.selectedSession.created_at : "--");
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-skeleton-loader", 50);
  }
  if (rf & 2) {
    \u0275\u0275property("loaderType", "sessionList");
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 63)(1, "img", 64);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_10_Template_img_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.Re_Generate_Summary());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "button", 65);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_10_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.copyToClipboard("main .summary-wrapper"));
    });
    \u0275\u0275element(3, "img", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 67);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_10_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.editSummary());
    });
    \u0275\u0275element(5, "img", 68);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 69);
    \u0275\u0275element(7, "img", 70);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(6);
    \u0275\u0275property("href", ctx_r2.report_url || null, \u0275\u0275sanitizeUrl);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-skeleton-loader", 71);
  }
  if (rf & 2) {
    \u0275\u0275property("loaderType", "summary")("lines", 5);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-summary", 72);
    \u0275\u0275listener("emitHighlightedText", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_13_Conditional_2_Template_app_summary_emitHighlightedText_1_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.highlightfromSummary($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275property("summaryData", ctx_r2.summaryDataValue);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_13_Conditional_1_Template, 1, 2, "app-skeleton-loader", 71)(2, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_13_Conditional_2_Template, 2, 1, "ng-container");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.summaryDataValue ? 1 : 2);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 54);
    \u0275\u0275text(1, "Coming Soon");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 54);
    \u0275\u0275text(1, "Coming Soon");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_ng_container_16_div_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 76)(1, "div", 77)(2, "div", 78)(3, "div", 79)(4, "span");
    \u0275\u0275text(5, "Doctor\u2019s Note");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(6, "textarea", 80);
    \u0275\u0275listener("input", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_ng_container_16_div_1_div_1_Template_textarea_input_6_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.getNotesvalue($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 81)(8, "button", 82);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_ng_container_16_div_1_div_1_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.sendNotes());
    });
    \u0275\u0275text(9, "Save");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 83);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_ng_container_16_div_1_div_1_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.cancelNotes());
    });
    \u0275\u0275text(11, "Cancel");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", ctx_r2.tempNotesValue);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_ng_container_16_div_1_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 76)(1, "div", 77)(2, "div", 78)(3, "div", 79)(4, "span");
    \u0275\u0275text(5, "Doctor\u2019s Note");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "div", 84)(7, "div", 85)(8, "img", 86);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_ng_container_16_div_1_div_2_Template_img_click_8_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.editNotes());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 87)(10, "img", 88);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_ng_container_16_div_1_div_2_Template_img_click_10_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.deleteNotes());
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(11, "textarea", 89);
    \u0275\u0275elementStart(12, "p", 90);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(11);
    \u0275\u0275property("value", ctx_r2.notesValue);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 2, ctx_r2.currentTime, "EEE MMM d, y, hh:mma"));
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_ng_container_16_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 74);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_ng_container_16_div_1_div_1_Template, 12, 1, "div", 75)(2, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_ng_container_16_div_1_div_2_Template, 15, 5, "div", 75);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.is_addNote);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.is_addNote && ctx_r2.notesValue);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_ng_container_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_ng_container_16_div_1_Template, 3, 2, "div", 73);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.is_addNote || ctx_r2.notesValue);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_18_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 91)(1, "button", 92);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_18_Conditional_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.scroll_top(""));
    });
    \u0275\u0275text(2, "Add note");
    \u0275\u0275elementEnd()();
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_18_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 95);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_18_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.GenerateReferralLetter());
    });
    \u0275\u0275text(1, "Generate Follow-up Letter");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_18_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 92);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_18_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.isreferralLetter = true);
    });
    \u0275\u0275text(1, "Show Follow-up Letter ");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ul", 57);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_18_Conditional_1_Template, 3, 0, "li", 91);
    \u0275\u0275elementStart(2, "li", 91)(3, "button", 92);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_18_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.Start_New_Session());
    });
    \u0275\u0275text(4, "Start New Recording");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "li", 91);
    \u0275\u0275template(6, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_18_Conditional_6_Template, 2, 0, "button", 93)(7, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_18_Conditional_7_Template, 2, 0, "button", 94);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.hideNotesButton ? 1 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(!ctx_r2.referralLetterData ? 6 : 7);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45)(1, "header")(2, "div", 46)(3, "h1");
    \u0275\u0275text(4, "Output");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_5_Template, 5, 1, "div", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 48);
    \u0275\u0275template(7, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_7_Template, 7, 3, "div", 49)(8, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_8_Template, 1, 1, "app-skeleton-loader", 50);
    \u0275\u0275elementStart(9, "div", 51);
    \u0275\u0275template(10, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_10_Template, 8, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 52)(12, "main");
    \u0275\u0275template(13, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_13_Template, 3, 1, "div", 53)(14, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_14_Template, 2, 0, "h2", 54)(15, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_15_Template, 2, 0, "h2", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_ng_container_16_Template, 2, 1, "ng-container", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "footer", 56);
    \u0275\u0275template(18, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Conditional_18_Template, 8, 2, "ul", 57);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.transcriptToggaled ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.summaryDataValue ? 7 : 8);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.selectedSummary === "Summary" && ctx_r2.summaryDataValue ? 10 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.selectedSummary === "Summary" ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.selectedSummary === "ICD Code" ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.selectedSummary === "CPT Code" ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.hideNotesForm);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.summaryDataValue ? 18 : -1);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 47)(1, "button", 58);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_5_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.ShowTranscript());
    });
    \u0275\u0275elementStart(2, "p", 59);
    \u0275\u0275text(3, "Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "img", 60);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r2.is_summary_available);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_11_Conditional_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 65);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_11_Conditional_4_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.dowanloadPdf());
    });
    \u0275\u0275element(1, "img", 70);
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_11_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 102);
    \u0275\u0275element(1, "img", 70);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275property("href", ctx_r2.report_url || null, \u0275\u0275sanitizeUrl);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_11_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_11_Conditional_4_Conditional_0_Template, 2, 0, "button", 63)(1, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_11_Conditional_4_Conditional_1_Template, 2, 1, "a", 102);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275conditional(ctx_r2.selectedPromptId === 28 || ctx_r2.selectedPrompt === "medical discharge summary" || (ctx_r2.selectedPromptId === 29 || ctx_r2.selectedPrompt === "medical summary imcu") ? 0 : 1);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 63)(1, "img", 99);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_11_Template_img_click_1_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.GenerateReferralLetter());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "button", 100);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_11_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.copyToClipboard("main .followUp-letter"));
    });
    \u0275\u0275element(3, "img", 101);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_11_Conditional_4_Template, 2, 1);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(!ctx_r2.referralLetterData ? 4 : -1);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 98)(1, "div", 103)(2, "p", 104);
    \u0275\u0275text(3, "To");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 104);
    \u0275\u0275text(5, "[Doctor Name]");
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "div", 105);
    \u0275\u0275elementStart(7, "p", 104);
    \u0275\u0275text(8, "Best regards,");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 104);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("contentEditable", true);
    \u0275\u0275advance(5);
    \u0275\u0275property("innerHTML", ctx_r2.referralLetterData.value.replace("Your Doctor", ctx_r2.authService.userData$().full_name) || ctx_r2.referralLetterData.value.replace("Your Name", ctx_r2.authService.userData$().full_name), \u0275\u0275sanitizeHtml);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.authService.userData$().full_name);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 45)(1, "header")(2, "div", 46)(3, "h1");
    \u0275\u0275text(4, "Output");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_5_Template, 5, 1, "div", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 96)(7, "div", 49)(8, "p", 97);
    \u0275\u0275text(9, "Follow-up Letter");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 51);
    \u0275\u0275template(11, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_11_Template, 5, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 52)(13, "main");
    \u0275\u0275template(14, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Conditional_14_Template, 11, 3, "div", 98);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "footer", 56)(16, "ul", 57)(17, "li", 91)(18, "button", 92);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.isreferralLetter = false);
    });
    \u0275\u0275text(19, "Show Summary");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "li", 91)(21, "button", 92);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.Start_New_Session());
    });
    \u0275\u0275text(22, "Start New Recording");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.transcriptToggaled ? 5 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r2.selectedSummary === "Summary" ? 11 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.referralLetterData ? 14 : -1);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_0_Template, 19, 8, "div", 45)(1, DrNewConversationComponent_Conditional_12_Conditional_1_Conditional_1_Template, 23, 3, "div", 45);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!ctx_r2.isreferralLetter ? 0 : 1);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-notification-banner");
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 116);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 60);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_10_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 62)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const session_r23 = ctx.$implicit;
    \u0275\u0275property("value", session_r23);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(session_r23 == null ? null : session_r23.session_id);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 117)(1, "mat-form-field")(2, "mat-select", 120);
    \u0275\u0275listener("valueChange", function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_10_Template_mat_select_valueChange_2_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.getSelectedSession($event));
    });
    \u0275\u0275twoWayListener("ngModelChange", function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_10_Template_mat_select_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r2 = \u0275\u0275nextContext(4);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedSession, $event) || (ctx_r2.selectedSession = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(3, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_10_For_4_Template, 3, 2, "mat-option", 62, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "mat-hint");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 121);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275property("compareWith", ctx_r2.compareObjects);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.selectedSession);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.sessionList);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((ctx_r2.selectedSession == null ? null : ctx_r2.selectedSession.created_at) ? ctx_r2.selectedSession == null ? null : ctx_r2.selectedSession.created_at : "--");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.sessionList.length);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-skeleton-loader", 50);
  }
  if (rf & 2) {
    \u0275\u0275property("loaderType", "sessionList");
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_12_Conditional_1_audio_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "audio", 124, 8);
    \u0275\u0275element(2, "source", 125);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r2.file_url, \u0275\u0275sanitizeUrl);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_12_Conditional_1_button_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 126)(1, "a", 127);
    \u0275\u0275element(2, "img", 128);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r2.file_url, \u0275\u0275sanitizeUrl);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_12_Conditional_1_audio_0_Template, 3, 1, "audio", 122)(1, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_12_Conditional_1_button_1_Template, 3, 1, "button", 123);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275property("ngIf", ctx_r2.file_url);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.file_url);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 118);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_12_Conditional_1_Template, 2, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.file_url ? 1 : -1);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_13_button_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 126)(1, "a", 127);
    \u0275\u0275element(2, "img", 128);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r2.file_url, \u0275\u0275sanitizeUrl);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_13_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 134);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_13_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 135);
    \u0275\u0275text(1, " Optimised with AI ");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 119)(1, "div", 129)(2, "audio", 124, 8);
    \u0275\u0275element(4, "source", 125);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_13_button_5_Template, 3, 1, "button", 123);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 130)(7, "button", 131);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_13_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.transcriptType("original"));
    });
    \u0275\u0275elementStart(8, "p", 132);
    \u0275\u0275text(9, "Original");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 133);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_13_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.transcriptType("optimised"));
    });
    \u0275\u0275template(11, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_13_Conditional_11_Template, 1, 0, "mat-spinner", 134)(12, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_13_Conditional_12_Template, 2, 0, "p", 135);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275property("src", ctx_r2.file_url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.file_url);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.transcriptOption === "original" ? "active" : "");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r2.transcriptOption === "optimised" ? "active" : "")("disabled", !ctx_r2.optimized_transcrip_value);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.optimized_transcrip_value && !ctx_r2.optimizeTranscriptFailed ? 11 : 12);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "header")(1, "div", 112)(2, "div", 113)(3, "h1");
    \u0275\u0275text(4, "Transcript");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 114)(6, "button", 115);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.ShowTranscript());
    });
    \u0275\u0275template(7, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_7_Template, 1, 0, "img", 116)(8, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_8_Template, 1, 0, "img", 60);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 96);
    \u0275\u0275template(10, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_10_Template, 9, 4, "div", 117)(11, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_11_Template, 1, 1, "app-skeleton-loader", 50)(12, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_12_Template, 2, 1, "div", 118)(13, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Conditional_13_Template, 13, 6, "div", 119);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", !ctx_r2.is_summary_available);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.summaryToggaled ? 7 : 8);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.sessionList.length > 0 ? 10 : 11);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.summaryToggaled ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.summaryToggaled ? 13 : -1);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 109)(1, "p", 136);
    \u0275\u0275text(2, "We are unable to process your audio due to the presence of silence or disturbances, which prevent successful processing.");
    \u0275\u0275elementEnd()();
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_7_Conditional_11_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 146);
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275property("innerHTML", item_r26.start, \u0275\u0275sanitizeHtml)("hidden", !ctx_r2.isCitationOff);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_7_Conditional_11_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 147);
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("innerHTML", item_r26.text, \u0275\u0275sanitizeHtml);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_7_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 145);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_7_Conditional_11_For_2_Conditional_1_Template, 1, 2, "p", 146)(2, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_7_Conditional_11_For_2_Conditional_2_Template, 1, 1, "p", 147);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r26 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r26.start ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r26.text ? 2 : -1);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_7_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 144);
    \u0275\u0275repeaterCreate(1, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_7_Conditional_11_For_2_Template, 3, 2, "li", 145, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.optimized_transcrip_value);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 137)(1, "p", 138);
    \u0275\u0275text(2, "Optimised Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 139);
    \u0275\u0275elementContainerStart(4);
    \u0275\u0275elementStart(5, "button", 140);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_7_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.editOptimizeTranscript());
    });
    \u0275\u0275element(6, "img", 141);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(7);
    \u0275\u0275elementStart(8, "p", 142);
    \u0275\u0275text(9, "Timestamp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-slide-toggle", 143);
    \u0275\u0275listener("change", function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_7_Template_mat_slide_toggle_change_10_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.hideCitation($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_7_Conditional_11_Template, 3, 0, "ul", 144);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(10);
    \u0275\u0275property("checked", ctx_r2.isCitationOff);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.optimized_transcrip_value ? 11 : -1);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 148)(1, "p", 138);
    \u0275\u0275text(2, "Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 150);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 151);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_8_Conditional_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.copyTranscript());
    });
    \u0275\u0275element(6, "img", 152);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r2.transcript_value, " ");
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-skeleton-loader", 149);
  }
  if (rf & 2) {
    \u0275\u0275property("lines", 10);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_8_Conditional_0_Template, 7, 1, "div", 148)(1, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_8_Conditional_1_Template, 1, 1, "app-skeleton-loader", 149);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(ctx_r2.transcript_value ? 0 : 1);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 91)(1, "button", 110);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_11_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.retryTranscript());
    });
    \u0275\u0275text(2, "Regenerate Transcript");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r2.optimized_transcrip_value || !ctx_r2.file_url);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_12_Template(rf, ctx) {
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 92);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_17_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.Re_Generate_Summary());
    });
    \u0275\u0275text(1, "Regenerate Summary");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 92);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_17_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.Show_Summary());
    });
    \u0275\u0275text(1, "Show Summary");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_17_Conditional_0_Template, 2, 0, "button", 94)(1, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_17_Conditional_1_Template, 2, 0, "button", 94);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(ctx_r2.summaryToggaled ? 0 : 1);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 110);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.Generate_Summary());
    });
    \u0275\u0275text(1, "Generate Summary");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", !ctx_r2.optimized_transcrip_value);
  }
}
function DrNewConversationComponent_Conditional_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_1_Template, 1, 0, "app-notification-banner")(2, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_2_Template, 14, 5, "header");
    \u0275\u0275elementStart(3, "main", 106)(4, "div", 107)(5, "div", 108);
    \u0275\u0275template(6, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_6_Template, 3, 0, "div", 109)(7, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_7_Template, 12, 2)(8, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_8_Template, 2, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "footer", 56)(10, "ul", 57);
    \u0275\u0275template(11, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_11_Template, 3, 1, "li", 91)(12, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_12_Template, 0, 0);
    \u0275\u0275elementStart(13, "li", 91)(14, "button", 110);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_2_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.retryOptimizeTranscript());
    });
    \u0275\u0275text(15, "Regenerate Optimize Transcript");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "li", 91);
    \u0275\u0275template(17, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_17_Template, 2, 1)(18, DrNewConversationComponent_Conditional_12_Conditional_2_Conditional_18_Template, 2, 1, "button", 111);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "li", 91)(20, "button", 110);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_12_Conditional_2_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.Start_New_Session());
    });
    \u0275\u0275text(21, "Start New Recording");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.notificationBannerService.isShowNotification() ? 1 : 2);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.isHasError ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.transcriptOption === "optimised" ? 7 : 8);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.optimized_transcrip_value ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.optimizeTranscriptFailed ? 12 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.retryCount > 1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.is_summary_available ? 17 : 18);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r2.optimized_transcrip_value);
  }
}
function DrNewConversationComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_12_Conditional_1_Template, 2, 1)(2, DrNewConversationComponent_Conditional_12_Conditional_2_Template, 22, 8, "div", 44);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("isProgressBarShow", !ctx_r2.summaryDataValue);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.summaryToggaled ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.transcriptToggaled ? 2 : -1);
  }
}
function DrNewConversationComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 153);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openFeedbackForm());
    });
    \u0275\u0275element(1, "img", 154);
    \u0275\u0275elementStart(2, "span", 155);
    \u0275\u0275text(3, "Share your feedback");
    \u0275\u0275elementEnd()();
  }
}
function DrNewConversationComponent_ng_template_14_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " It looks like you've already created a summary. Are you sure you want to regenerate it? If yes, please select the template and recording to proceed. ");
  }
}
function DrNewConversationComponent_ng_template_14_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Sure! It seems like there isn't a summary created yet. Could you please fill out the form to create one? ");
  }
}
function DrNewConversationComponent_ng_template_14_Conditional_14_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 184);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_14_Conditional_14_For_1_Template_button_click_0_listener() {
      const template_r35 = \u0275\u0275restoreView(_r34).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.selectQuickTemplate(template_r35.id));
    });
    \u0275\u0275elementStart(1, "p", 185);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const template_r35 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("selected", ctx_r2.selectedPromptId === template_r35.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((template_r35.name || template_r35.key) === "Prose Template" ? "Descriptive" : template_r35.name || template_r35.key);
  }
}
function DrNewConversationComponent_ng_template_14_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrNewConversationComponent_ng_template_14_Conditional_14_For_1_Template, 3, 3, "button", 183, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r2.quickTemplateSelection);
  }
}
function DrNewConversationComponent_ng_template_14_For_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 62)(1, "p", 170);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const template_r36 = ctx.$implicit;
    \u0275\u0275property("value", template_r36.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((template_r36.name || template_r36.key) === "Prose Template" ? "Descriptive" : template_r36.name || template_r36.key);
  }
}
function DrNewConversationComponent_ng_template_14_For_34_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 186)(1, "p", 187);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "img", 188);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_14_For_34_Conditional_0_Template_img_click_3_listener() {
      \u0275\u0275restoreView(_r37);
      const item_r38 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.remove(item_r38, "session"));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r38 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r38 == null ? null : item_r38.session_id.split("_")[0]);
  }
}
function DrNewConversationComponent_ng_template_14_For_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_ng_template_14_For_34_Conditional_0_Template, 4, 1, "div", 186);
  }
  if (rf & 2) {
    const item_r38 = ctx.$implicit;
    \u0275\u0275conditional((item_r38 == null ? null : item_r38.selected) ? 0 : -1);
  }
}
function DrNewConversationComponent_ng_template_14_For_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r39 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 189);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_14_For_45_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r39);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "mat-checkbox", 143);
    \u0275\u0275listener("change", function DrNewConversationComponent_ng_template_14_For_45_Template_mat_checkbox_change_1_listener($event) {
      const \u0275$index_588_r40 = \u0275\u0275restoreView(_r39).$index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.getSelectedSess($event, \u0275$index_588_r40));
    });
    \u0275\u0275elementStart(2, "p", 190);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const session_r41 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("checked", session_r41 == null ? null : session_r41.selected);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(session_r41.session_id);
  }
}
function DrNewConversationComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 156)(1, "div", 77)(2, "div", 157);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 158);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_14_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancelSummary());
    });
    \u0275\u0275element(5, "img", 159);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 160)(7, "p", 161);
    \u0275\u0275template(8, DrNewConversationComponent_ng_template_14_Conditional_8_Template, 1, 0)(9, DrNewConversationComponent_ng_template_14_Conditional_9_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 162)(11, "p", 163);
    \u0275\u0275text(12, "Quick Template Selection");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 164);
    \u0275\u0275template(14, DrNewConversationComponent_ng_template_14_Conditional_14_Template, 2, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 165)(16, "p", 163);
    \u0275\u0275text(17, "Template Selected ");
    \u0275\u0275elementStart(18, "span", 166);
    \u0275\u0275text(19, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "mat-form-field", 167)(21, "mat-select", 168);
    \u0275\u0275twoWayListener("ngModelChange", function DrNewConversationComponent_ng_template_14_Template_mat_select_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r33);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedPromptId, $event) || (ctx_r2.selectedPromptId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("selectionChange", function DrNewConversationComponent_ng_template_14_Template_mat_select_selectionChange_21_listener($event) {
      \u0275\u0275restoreView(_r33);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.getSelectedTemp($event.value));
    });
    \u0275\u0275elementStart(22, "mat-option", 169)(23, "p", 170);
    \u0275\u0275text(24, "Select Template");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(25, DrNewConversationComponent_ng_template_14_For_26_Template, 3, 2, "mat-option", 62, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 171)(28, "p", 163);
    \u0275\u0275text(29, "Select Recording ");
    \u0275\u0275elementStart(30, "span", 166);
    \u0275\u0275text(31, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 172);
    \u0275\u0275repeaterCreate(33, DrNewConversationComponent_ng_template_14_For_34_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(35, "button", 173);
    \u0275\u0275text(36, "+");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "mat-menu", 174, 9)(39, "div", 175);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_14_Template_div_click_39_listener($event) {
      \u0275\u0275restoreView(_r33);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(40, "span");
    \u0275\u0275text(41, "Select All");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "mat-checkbox", 176);
    \u0275\u0275listener("change", function DrNewConversationComponent_ng_template_14_Template_mat_checkbox_change_42_listener($event) {
      \u0275\u0275restoreView(_r33);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleAll($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 177);
    \u0275\u0275repeaterCreate(44, DrNewConversationComponent_ng_template_14_For_45_Template, 4, 2, "button", 178, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(46, "div", 179)(47, "button", 180);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_14_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clearAll());
    });
    \u0275\u0275text(48, "Clear All");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "button", 181);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_14_Template_button_click_49_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.Create());
    });
    \u0275\u0275element(50, "img", 182);
    \u0275\u0275text(51, "Go");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const sessionMenu_r42 = \u0275\u0275reference(38);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.is_summary_available ? "Regenerate Summary" : "Create summary");
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.is_summary_available ? 8 : 9);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r2.quickTemplateSelection.length > 0 ? 14 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.selectedPromptId);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r2.templateList);
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx_r2.sessionList);
    \u0275\u0275advance(2);
    \u0275\u0275property("matMenuTriggerFor", sessionMenu_r42);
    \u0275\u0275advance(7);
    \u0275\u0275property("disableRipple", true)("indeterminate", ctx_r2.isIndeterminate())("checked", ctx_r2.isAllChecked());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.sessionList);
  }
}
function DrNewConversationComponent_ng_template_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r43 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-patient-form", 191);
    \u0275\u0275listener("emitPatientDetails", function DrNewConversationComponent_ng_template_40_Template_app_patient_form_emitPatientDetails_0_listener($event) {
      \u0275\u0275restoreView(_r43);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updatePatientDetails($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("componentType", "ModalForm")("patientDetails", ctx_r2.patientData);
  }
}
function DrNewConversationComponent_ng_template_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r44 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 76)(1, "div", 77)(2, "div", 78)(3, "div", 113)(4, "h3");
    \u0275\u0275text(5, "Add Note");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "div", 84)(7, "div", 87)(8, "img", 192);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_42_Template_img_click_8_listener() {
      \u0275\u0275restoreView(_r44);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.deleteNotes());
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(9, "mat-form-field", 193)(10, "mat-label");
    \u0275\u0275text(11, " Add Note");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "textarea", 194, 10);
    \u0275\u0275twoWayListener("ngModelChange", function DrNewConversationComponent_ng_template_42_Template_textarea_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r44);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.currentNote, $event) || (ctx_r2.currentNote = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function DrNewConversationComponent_ng_template_42_Template_textarea_input_12_listener($event) {
      \u0275\u0275restoreView(_r44);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.getNotesvalue($event));
    });
    \u0275\u0275text(14, "          ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 195)(16, "button", 83);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_42_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r44);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.close());
    });
    \u0275\u0275text(17, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 196);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_42_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r44);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.sendNotes());
    });
    \u0275\u0275text(19, "Save");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.currentNote);
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", ctx_r2.currentNote ? false : true);
  }
}
function DrNewConversationComponent_ng_template_44_Conditional_9_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 146);
  }
  if (rf & 2) {
    const item_r46 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("innerHTML", item_r46.start, \u0275\u0275sanitizeHtml)("hidden", !ctx_r2.isCitationOff);
  }
}
function DrNewConversationComponent_ng_template_44_Conditional_9_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r47 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 209);
    \u0275\u0275listener("blur", function DrNewConversationComponent_ng_template_44_Conditional_9_For_2_Conditional_2_Template_p_blur_0_listener($event) {
      \u0275\u0275restoreView(_r47);
      const \u0275$index_710_r48 = \u0275\u0275nextContext().$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onSaveChanges($event, \u0275$index_710_r48));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r46 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("editable", ctx_r2.isOptimizeTranscriptEditable);
    \u0275\u0275property("innerHTML", item_r46.text, \u0275\u0275sanitizeHtml)("contentEditable", ctx_r2.isOptimizeTranscriptEditable);
  }
}
function DrNewConversationComponent_ng_template_44_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 145);
    \u0275\u0275template(1, DrNewConversationComponent_ng_template_44_Conditional_9_For_2_Conditional_1_Template, 1, 2, "p", 146)(2, DrNewConversationComponent_ng_template_44_Conditional_9_For_2_Conditional_2_Template, 1, 4, "p", 208);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r46 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r46.start ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r46.text ? 2 : -1);
  }
}
function DrNewConversationComponent_ng_template_44_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 144);
    \u0275\u0275repeaterCreate(1, DrNewConversationComponent_ng_template_44_Conditional_9_For_2_Template, 3, 2, "li", 145, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.backupOptimizeData);
  }
}
function DrNewConversationComponent_ng_template_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r45 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 197)(1, "header", 198)(2, "p", 157);
    \u0275\u0275text(3, "Edit Optimize Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 199);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_44_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r45);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeOptimizeTranscriptEdit());
    });
    \u0275\u0275element(5, "img", 200);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "main", 201)(7, "div", 202)(8, "div", 53);
    \u0275\u0275template(9, DrNewConversationComponent_ng_template_44_Conditional_9_Template, 3, 0, "ul", 144);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "footer", 203)(11, "div", 204)(12, "button", 205);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_44_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r45);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeOptimizeTranscriptEdit());
    });
    \u0275\u0275elementStart(13, "p", 206);
    \u0275\u0275text(14, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "button", 207);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_44_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r45);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.saveOptimizeTranscriptOnEdit());
    });
    \u0275\u0275elementStart(16, "p", 206);
    \u0275\u0275text(17, "Save");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r2.backupOptimizeData ? 9 : -1);
  }
}
function DrNewConversationComponent_ng_template_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r49 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 197)(1, "header", 198)(2, "p", 157);
    \u0275\u0275text(3, "Edit Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 199);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_46_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r49);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancelEditSummary());
    });
    \u0275\u0275element(5, "img", 200);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "main", 201)(7, "div", 202)(8, "div", 53);
    \u0275\u0275element(9, "app-summary", 210);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 211)(11, "p", 212);
    \u0275\u0275text(12, "Instructions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 213)(14, "p", 104);
    \u0275\u0275text(15, "Add a New Line");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p", 214);
    \u0275\u0275text(17, ' To add a new line, click the "Add New Line" button located below to the list. ');
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "p", 215);
    \u0275\u0275text(19, ` Example: If you're editing a summary about "Subjective," click the "Add List Line" button to add new list. `);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 213)(21, "p", 104);
    \u0275\u0275text(22, "Save Content for a Specific Line");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "p", 214);
    \u0275\u0275text(24, " To save the content of a specific line, click away or remove focus from the current line by clicking on another part of the screen. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 215);
    \u0275\u0275text(26, ' Example: After typing "Severe headache" under "Subjective," click anywhere outside the text box to automatically save the content. ');
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 213)(28, "p", 104);
    \u0275\u0275text(29, "Save All Changes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "p", 214);
    \u0275\u0275text(31, ` To save all the changes you've made, click the "Save" button located at the bottom of the screen. `);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "p", 215);
    \u0275\u0275text(33, ' Example: After making updates to "Subjective" click the "Save" button to confirm and save all edits to the summary. ');
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 213)(35, "p", 104);
    \u0275\u0275text(36, "Cancel Changes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "p", 214);
    \u0275\u0275text(38, ' If you want to discard your edits, click the "Cancel" button located next to the "Apply" button. This will restore the content to its original state. ');
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "p", 215);
    \u0275\u0275text(40, ` Example: If you've added a new line by mistake under "Subjective," click "Cancel" to remove the changes. `);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(41, "footer", 203)(42, "div", 204)(43, "button", 205);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_46_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r49);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancelEditSummary());
    });
    \u0275\u0275elementStart(44, "p", 206);
    \u0275\u0275text(45, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "button", 207);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_46_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r49);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.saveEditedSummary());
    });
    \u0275\u0275elementStart(47, "p", 206);
    \u0275\u0275text(48, "Save");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275property("summaryData", ctx_r2.summaryDataValue)("isEditable", ctx_r2.isSummaryEditable);
  }
}
function DrNewConversationComponent_ng_template_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r50 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-feedback-and-rating", 216);
    \u0275\u0275listener("closeFeedbackForm", function DrNewConversationComponent_ng_template_48_Template_app_feedback_and_rating_closeFeedbackForm_0_listener() {
      \u0275\u0275restoreView(_r50);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeFeedbackForm());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("feedbackData", ctx_r2.feedbackData);
  }
}
var _DrNewConversationComponent = class _DrNewConversationComponent {
  constructor(wsService, modalService, patientService, conversationService, toasterService, encryptionService, ngZone, route) {
    this.wsService = wsService;
    this.modalService = modalService;
    this.patientService = patientService;
    this.conversationService = conversationService;
    this.toasterService = toasterService;
    this.encryptionService = encryptionService;
    this.ngZone = ngZone;
    this.route = route;
    this.currentNote = "";
    this.sessionList = [];
    this.templateList = [];
    this.templateListBackup = [];
    this.quickTemplateSelection = [];
    this.selectedSessionList = [];
    this.selectedTemplateList = [];
    this.selectedTemplateId = "";
    this.errors = [];
    this.summaryDataList = ["Summary", "ICD Code", "CPT Code"];
    this.CPTCodes = [];
    this.ICDCodes = [];
    this.tableColumn = ["Code", "Description"];
    this.isTranscriptGenerated = false;
    this.summaryToggaled = false;
    this.transcriptToggaled = false;
    this.is_summary_available = false;
    this.is_addNote = false;
    this.isPlaying = false;
    this.isCitationOff = false;
    this.isreferralLetter = false;
    this.isSummaryEditable = false;
    this.isOptimizeTranscriptEditable = false;
    this.isUserClicked = false;
    this.isHasError = false;
    this.isAudioAdded = false;
    this.isProseSelected = false;
    this.isFeedBackShow = false;
    this.feedbackData = false;
    this.currentErrorIndex = 0;
    this.transcriptOption = "original";
    this.selectedSummary = "Summary";
    this.transcript_value = "";
    this.transcriptValue = "";
    this.summaryDataValue = [];
    this.backupSummaryData = [];
    this.notesValue = "";
    this.notesInputValue = "";
    this.currentTime = (/* @__PURE__ */ new Date()).toISOString();
    this.report_url = "";
    this.file_url = "";
    this.patientData = {};
    this.doctorData = {};
    this.consultationData = [];
    this.selectedPrompt = "";
    this.pagination = {
      search_key: "",
      search_column: "",
      page: 1,
      per_page: 10
    };
    this.socketRetryCount = 0;
    this.maxSocketRetryCount = 5;
    this.$destroy = new Subject();
    this.domSanitizer = inject(DomSanitizer);
    this.changeDetectionRef = inject(ChangeDetectorRef);
    this.patientFormService = inject(PatientFormService);
    this.commonService = inject(CommonService);
    this.authService = inject(AuthService);
    this.recordingService = inject(RecodingService);
    this.dateService = inject(DateService);
    this.askAiService = inject(AskAiService);
    this.templeteService = inject(TemplateService);
    this.notificationBannerService = inject(NotificationBannerService);
    this.collapse_btn = false;
    this.destroy$ = new Subject();
    this.optimizeTranscriptFailed = false;
    this.retryCount = 1;
    this.citaitonHighlightArray = [];
    this.isCitaionHighlightReady = false;
    this.symptomsArray = [];
    this.referralLetterData = null;
    this.taskStatus = null;
    this.taskResult = null;
    this.hideNotesButton = true;
    this.taskId = "example-task-id";
    this.isTaskCompleted = false;
    this.hideNotesForm = false;
    this.originalNotesValue = "";
    this.tempNotesValue = "";
    this.socketErrorCount = 0;
    this.maxSocketErrorCount = 2;
    this.typingQueue = [];
    this.isTyping = false;
    this.totalTypedText = "";
    this.containerEl = null;
    this.cursorEl = null;
  }
  ngOnInit() {
    this.conversationService.isTranslate.update((prevValue) => prevValue = true);
    this.askAiService.askAIContext$.update((prevValue) => prevValue = this.askAiService.context.patientContext);
    this.askAiService.isTabEnable$.update((prevValue) => prevValue = true);
    this.recordingService.audioBlob$.update((preValue) => preValue = void 0);
    this.callOnInit();
    window.addEventListener("offline", () => {
      this.toasterService.showToaster({
        title: "Error",
        message: "Internet is not connected"
      }, "error-light");
    });
    this.currentTime = this.dateService.formatToFullDateWithTime((/* @__PURE__ */ new Date()).toISOString());
    if (this.wsService.socket && this.wsService.socket.connected) {
      this.wsService.closeWebSocket();
    }
  }
  checkSteps(currentStep) {
    if (currentStep === "Summary") {
      if (this.summaryDataValue) {
        this.summaryToggaled = true;
        this.transcriptToggaled = true;
      } else {
        this.Generate_Summary();
      }
    } else if (currentStep === "Transcript" && this.transcript_value) {
      this.isTranscriptGenerated = true;
      this.summaryToggaled = false;
      this.transcriptToggaled = false;
      this.transcriptOption = "original";
    } else if (currentStep === "Optimize Transcript" && this.optimized_transcrip_value) {
      this.isTranscriptGenerated = true;
      this.summaryToggaled = false;
      this.transcriptToggaled = false;
      this.transcriptOption = "optimised";
    }
  }
  getSelectedTemplate(event) {
    if (event.value === "prose") {
      this.isProseSelected = true;
      this.templateList.forEach((template) => template.selected = false);
    } else {
      this.isProseSelected = false;
    }
  }
  getSelectedTemp(selectedTemplete) {
    this.selectedPromptId = +selectedTemplete;
    localStorage.setItem("lastselectedPrompt", this.selectedPromptId.toString());
  }
  selectQuickTemplate(quickTemplateId) {
    this.selectedPromptId = +quickTemplateId;
    localStorage.setItem("lastselectedPrompt", this.selectedPromptId.toString());
  }
  showDetail(event) {
    this.isCitationOff = false;
    this.recordingService.audioBlob$.update((preValue) => preValue = void 0);
    this.doctorData.name = event?.created_by?.full_name;
    this.doctorData.spaciality = event?.created_by?.specialities.map((specialization) => ({ name: specialization?.name }));
    if (event?.sessions?.length) {
      this.sessionList = event?.sessions;
      this.selectedPrompt = this.sessionList[0]?.prompt;
      this.symptomsArray = this.sessionList.map((session) => session?.symptoms)[0] && this.sessionList.map((session) => session?.symptoms)[0].split(",");
      this.selectedSession = this.sessionList[0];
      this.taskId = this.selectedSession?.task_id;
      this.appendData(event?.sessions[0]);
      if (this.selectedSession?.optimized_transcript) {
        this.optimizeTranscriptFailed = false;
      } else {
        this.optimizeTranscriptFailed = true;
      }
    } else {
      this.is_summary_available = false;
      this.isTranscriptGenerated = false;
    }
  }
  appendData(data) {
    if (data) {
      this.update_file_url(data?.file_url);
      this.update_report_url(data?.report_url);
      this.update_transcript(data?.transcript);
      this.update_optimized_transcript(data?.optimized_transcript, false);
      this.update_summary(data);
      this.update_codes(data?.codes);
      this.update_note(data?.note);
    }
  }
  checkObject(target) {
    return typeof target === "object";
  }
  checkArray(taregt) {
    return Array.isArray(taregt);
  }
  update_summary(data) {
    const showSummary = () => {
      this.is_summary_available = true;
      this.summaryToggaled = true;
      this.collapse_btn = true;
      this.transcriptToggaled = true;
    };
    const hideSummary = () => {
      this.is_summary_available = false;
      this.summaryToggaled = false;
      this.transcriptToggaled = false;
    };
    const showUnexpectedError = () => {
      this.toasterService.showToaster({
        title: "Unexpected Error",
        message: "An unexpected issue occurred while processing the AI response. Please try again."
      }, "error-light");
      hideSummary();
    };
    this.summaryDataValue = null;
    if (data?.edited_summary) {
      try {
        this.summaryDataValue = this.commonService.handleAIResponse(data?.edited_summary);
        if (this.summaryDataValue) {
          this.removeHighlightAfterSummary();
          setTimeout(() => this.removeExistingHighlights(), 0);
          showSummary();
          this.isAudioAdded = false;
          this.changeDetectionRef.detectChanges();
        }
      } catch (error) {
        showUnexpectedError();
        this.progressComponent.setStepStatus(3, { active: false, completed: false, error: true });
      }
    } else if (data?.summary) {
      const originalSummary = data?.summary;
      try {
        const parsedSummary = this.commonService.handleAIResponse(originalSummary);
        if (parsedSummary) {
          this.summaryDataValue = parsedSummary;
          this.removeHighlightAfterSummary();
          setTimeout(() => this.removeExistingHighlights(), 0);
          showSummary();
          this.isAudioAdded = false;
          this.changeDetectionRef.detectChanges();
        }
      } catch (error) {
        showUnexpectedError();
        this.progressComponent.setStepStatus(3, { active: false, completed: false, error: true });
      }
    } else {
      this.is_summary_available = false;
      this.summaryToggaled = false;
      this.transcriptToggaled = false;
    }
  }
  update_codes(codes) {
    if (codes) {
      const icd = JSON.parse(codes)?.icd;
      const cpt = JSON.parse(codes)?.cpt;
      if (icd) {
        this.ICDCodes = icd;
      } else {
        this.ICDCodes = [];
      }
      if (cpt) {
        this.CPTCodes = cpt;
      } else {
        this.CPTCodes = [];
      }
    }
  }
  update_transcript(transcript) {
    if (transcript) {
      this.transcript_value = transcript;
      this.isTranscriptGenerated = true;
      this.transcriptToggaled = false;
      this.collapse_btn = true;
      this.progressComponent.setStepStatus(1, { active: false, completed: true, error: false });
      this.recordingService.audioBlob$.set(void 0);
      this.notificationBannerService.hideNotification();
    } else {
      this.transcript_value = "";
      this.transcriptToggaled = false;
      this.collapse_btn = false;
      this.isTranscriptGenerated = false;
      this.notificationBannerService.hideNotification();
    }
  }
  saveOptimizeTranscript(optimize_transcript) {
    if (!optimize_transcript)
      return;
    const payload = {
      transcription_id: this.transcripttion_id || this.selectedSession?.transcription_id,
      optimized_transcript: JSON.stringify({
        OptimizedTranscription: optimize_transcript
      })
    };
    this.conversationService.saveOptimizeTranscript(payload).subscribe({
      next: (response) => {
        if (response && response?.status === 200) {
          if (response?.data?.optimized_transcript) {
            this.toasterService.showToaster({
              title: "Success",
              message: "Optimized Transcript saved successfully"
            }, "success-light");
            this.optimizeTranscriptBackup = response?.data?.optimized_transcript;
            if (this.optimized_transcrip_value) {
              this.optimized_transcrip_value = [];
              this.update_optimized_transcript(response?.data?.optimized_transcript, false);
            }
            this.optimizeTranscriptFailed = false;
          } else {
            this.optimizeTranscriptFailed = true;
          }
          if (this.dialogRef) {
            this.dialogRef.close();
          }
        }
      },
      error: (error) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error.error || error.error.message
        }, "error-light");
      }
    });
  }
  update_optimized_transcript(optimized_transcript_input, isSave) {
    let formatedResponse;
    if (optimized_transcript_input) {
      this.optimizeTranscriptBackup = optimized_transcript_input;
      try {
        const optimized_transcript = JSON.parse(optimized_transcript_input);
        const optimized_transcript_array = optimized_transcript["OptimizedTranscription"];
        if (optimized_transcript_array.length) {
          let data = optimized_transcript_array.map((data2) => {
            if ("speaker" in data2) {
              return {
                start: data2.start,
                text: data2.speaker ? data2.speaker + ": " + data2.text : data2.text
              };
            } else {
              return {
                start: data2.start,
                text: data2.text
              };
            }
          });
          formatedResponse = {
            JSONText: optimized_transcript["JSONText"],
            OptimizedTranscription: data
          };
        }
        this.conversationType = Array.isArray(optimized_transcript?.OptimizedTranscription) ? 2 : 1;
        if (this.conversationType === 1 || this.conversationType === 2) {
          this.transcriptOption = "optimised";
          this.highlightTranscriptArrayErrors(this.transcriptValue, formatedResponse).then((modifiedTranscript) => {
            this.optimized_transcrip_value = modifiedTranscript.map((item) => {
              return {
                start: this.commonService.processCitations(item.start),
                text: this.domSanitizer.bypassSecurityTrustHtml(item.text)
              };
            });
            if (isSave) {
              let parsedOptimizeTranscript = this.commonService.parseOptimizeTranscriptForSave(this.optimized_transcrip_value);
              this.saveOptimizeTranscript(parsedOptimizeTranscript);
            }
            this.backupOptimizeData = this.commonService.parseOptimizeTranscriptForSave(this.optimized_transcrip_value);
          }).then(() => {
            this.isFeedBackShow = true;
            this.transcriptOption = "optimised";
            this.changeDetectionRef.detectChanges();
            this.addErrorEventListeners();
          });
        }
        const defaultTemplate = this.encryptionService.getDecryptedData("defaultTemplate");
        if (defaultTemplate) {
          this.templateList = this.templateList.map((template) => {
            if (template?.key === defaultTemplate) {
              return __spreadProps(__spreadValues({}, template), { selected: true });
            }
            return __spreadValues({}, template);
          });
        }
        this.progressComponent.setStepStatus(2, { active: false, completed: true, error: false });
      } catch (error) {
        this.toasterService.showToaster({
          title: "Error",
          message: "Unexpected error occurs while generating optimize transcript."
        }, "error-light");
        this.optimized_transcrip_value = "";
        this.progressComponent.setStepStatus(2, { active: false, completed: false, error: true });
      }
    } else {
      this.optimized_transcrip_value = "";
    }
  }
  update_report_url(report_url) {
    if (report_url) {
      this.report_url = report_url;
    } else {
      this.report_url = "";
    }
  }
  update_file_url(file_url) {
    this.file_url = "";
    if (file_url) {
      this.file_url = file_url;
      this.isAudioAdded = true;
      setTimeout(() => {
        this.progressComponent.setStepStatus(0, { active: false, completed: true, error: false });
      }, 0);
      if (this.audioPlayer?.nativeElement) {
        this.audioPlayer.nativeElement.load();
      }
      this.commonService.convertFileObjectFromUrl(this.file_url).then((data) => {
        if (data) {
          this.retryTranscriptPayload = data;
          this.changeDetectionRef.detectChanges();
        }
      });
      this.changeDetectionRef.detectChanges();
    } else {
      this.file_url = "";
      this.changeDetectionRef.detectChanges();
    }
  }
  retryTranscript() {
    this.modalService.open(RegenerateConfirmationComponent, {
      panelClass: "regenerateModal",
      width: "550px",
      data: { type: "transcript" }
    }).afterClosed().subscribe({
      next: (isRetry) => {
        if (isRetry) {
          if (this.retryTranscriptPayload) {
            this.socketErrorCount = 0;
            this.socketRetryCount = 0;
            this.isAudioAdded = true;
            this.isCitationOff = false;
            this.transcriptOption = "original";
            this.transcript_value = "";
            this.optimized_transcrip_value = "";
            this.summaryDataValue = null;
            this.summaryToggaled = false;
            this.is_summary_available = false;
            this.progressComponent.setStepStatus(0, { active: false, completed: true, error: false });
            this.progressComponent.setStepStatus(1, { active: true, completed: false, error: false });
            this.progressComponent.setStepStatus(2, { active: false, completed: false, error: false });
            this.progressComponent.setStepStatus(3, { active: false, completed: false, error: false });
            this.checkAudioRecorded(this.retryTranscriptPayload, true, false);
          }
        }
      }
    });
  }
  isFileUploadedOrRecorded(isAudioAdded) {
    if (isAudioAdded) {
      this.isAudioAdded = isAudioAdded;
      setTimeout(() => this.progressComponent.setStepStatus(0, { active: false, completed: true, error: false }), 0);
    }
  }
  checkAudioRecorded(isAudioRecorded, isRetry, isFallBack) {
    if (!(isAudioRecorded instanceof File)) {
      return;
    }
    if (!navigator.onLine) {
      this.toasterService.showToaster({
        title: "Internet Connection",
        message: "Check your network connection."
      }, "error-light");
      return;
    }
    this.isAudioRecordedBackup = isAudioRecorded;
    this.prepareTranscriptPayload(isAudioRecorded, isRetry);
    const formData = this.buildFormData(isAudioRecorded, isRetry, isFallBack);
    this.notificationBannerService.showNotification({
      title: "In Progress",
      message: "Transcript is being generated."
    });
    this.conversationService.isTranslate.update((prevValue) => prevValue = false);
    this.progressComponent.setStepStatus(1, { active: true, completed: false, error: false });
    this.isTranscriptGenerated = true;
    this.retryCount = 2;
    this.transcript_value = "";
    this.optimized_transcrip_value = "";
    this.summaryDataValue = null;
    this.summaryToggaled = false;
    this.transcriptToggaled = false;
    this.sessionList = [];
    this.is_summary_available = false;
    this.conversationService.generateTranscript(formData).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        this.taskId = response?.task_id;
        const modalType = response?.model_type;
        if (this.taskId) {
          this.startWebSocketTask(this.taskId, isAudioRecorded, isRetry, isFallBack);
        } else {
          this.handleTranscriptResponse(response, isAudioRecorded);
        }
      },
      error: (error) => this.handleTranscriptError(error, isAudioRecorded),
      complete: () => {
        this.optimized_transcrip_value = "";
      }
    });
  }
  prepareTranscriptPayload(isAudioRecorded, isRetry) {
    this.retryTranscriptPayload = isAudioRecorded;
    this.transcriptOption = "original";
    if (this.summaryToggaled) {
      this.summaryToggaled = false;
      this.summaryDataValue = null;
    }
    this.is_addNote = false;
    this.notesValue = "";
    if (isRetry) {
      this.conversationService.startNewSession$.update(() => "0");
    }
  }
  buildFormData(isAudioRecorded, isRetry, isFallBack) {
    const formData = new FormData();
    if (isFallBack) {
      formData.append("fallback", "true");
    }
    formData.append("session_type", isRetry ? "1" : this.getSessionType());
    if (this.getDecryptedData("session_type") !== conversationOptions.Start_New_Conversation) {
      formData.append("session_model_id", this.getDecryptedData("last_session_modal_id"));
    }
    formData.append("audio_file", isAudioRecorded);
    formData.append("type_id", "1");
    formData.append("uuid", this.route.snapshot.params["id"]);
    formData.append("language", this.conversationService.selectedLangugae());
    formData.append("language_codes", this.conversationService.inputLanguage$());
    formData.append("is_starting_new_transcription_session", this.conversationService.startNewSession$());
    if (this.getDecryptedData("session_type") !== conversationOptions.Start_New_Conversation) {
      const lastConsultationId = this.getDecryptedData("last_consultation_id");
      if (lastConsultationId) {
        formData.append("last_consultation_id", lastConsultationId);
      }
    }
    return formData;
  }
  getSessionType() {
    return this.getDecryptedData("session_type") === conversationOptions.Start_New_Conversation ? "1" : "2";
  }
  getDecryptedData(key) {
    return this.encryptionService.getDecryptedData(key);
  }
  handleTranscriptResponse(response, isAudioRecorded) {
    ;
    if (response.status === 200) {
      this.handleSuccessfulTranscript(response);
    } else if (response.status === 500) {
      this.toasterService.showToaster({
        title: "Error",
        message: response.message
      }, "error-light");
      this.progressComponent.setStepStatus(1, { active: false, completed: false, error: true });
      this.showDownloadAudio(isAudioRecorded, response.message);
    }
  }
  handleTranscriptError(error, isAudioRecorded) {
    this.notificationBannerService.hideNotification();
    if (error.status === 500) {
      if (this.socketErrorCount < this.maxSocketErrorCount) {
        this.checkAudioRecorded(isAudioRecorded, true, false);
      } else {
        this.progressComponent.setStepStatus(1, { active: false, completed: false, error: true });
        this.showDownloadAudio(isAudioRecorded, error.error.message || error.message);
        this.socketErrorCount = 0;
      }
    } else {
      this.progressComponent.setStepStatus(1, { active: false, completed: false, error: true });
      if (error?.message.includes("net::ERR_INTERNET_DISCONNECTED")) {
        this.showDownloadAudio(isAudioRecorded, error.message);
      } else {
        this.showDownloadAudio(isAudioRecorded, error.error.message || error.message);
      }
    }
  }
  handleSuccessfulTranscript(response) {
    const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
    localStorage.setItem("session_type", encryptSession);
    this.toasterService.showToaster({
      title: "Success",
      message: "Transcript generated successfully."
    }, "success-light");
    this.isHasError = response?.data?.has_error;
    this.updateTranscriptData(response);
    this.handleOptimizeTranscript();
  }
  updateTranscriptData(response) {
    this.update_transcript(response?.data?.transcript);
    this.update_file_url(response?.data?.file_url);
    this.transcripttion_id = response?.data?.id;
    if (this.consultationData.length > 0) {
      this.consultationData.shift();
      this.consultationData.unshift(response?.data?.consultations);
    } else {
      this.consultationData.unshift(response?.data?.consultations);
    }
    this.sessionList = response?.data?.consultations?.sessions.sort((a, b) => a.id - b.id).map((session) => __spreadProps(__spreadValues({}, session), {
      created_at: this.dateService.formatToFullDateWithTime(session?.created_at)
    }));
    this.sessionList[this.sessionList.length - 1].selected = true;
    this.symptomsArray = this.sessionList[0]?.symptoms?.split(",");
    this.askAiService.activeSessionId$.update((prevValue) => prevValue = this.sessionList[0]?.id);
    if (this.sessionList.length) {
      this.selectedSession = __spreadProps(__spreadValues({}, this.sessionList[this.sessionList.length - 1]), {
        created_at: this.dateService.formatToFullDateWithTime(this.sessionList[this.sessionList.length - 1]?.created_at)
      });
      const encryptedSessionId = this.encryptionService.encrypt(this.selectedSession?.id);
      localStorage.setItem("last_session_modal_id", encryptedSessionId);
    }
    this.is_summary_available = false;
    this.ngZone.run(() => {
      this.isTranscriptGenerated = true;
    });
    const lastConsultationId = this.encryptionService.encrypt(response?.data?.last_consultation_id);
    localStorage.setItem("last_consultation_id", lastConsultationId);
  }
  retryOptimizeTranscript() {
    this.modalService.open(RegenerateConfirmationComponent, {
      panelClass: "regenerateModal",
      width: "550px",
      data: { type: "optimize" }
    }).afterClosed().subscribe({
      next: (isRetry) => {
        if (isRetry) {
          this.isCitationOff = false;
          this.isAudioAdded = true;
          this.transcriptOption = "original";
          this.optimized_transcrip_value = "";
          this.summaryToggaled = false;
          this.optimizeTranscriptFailed = false;
          this.summaryDataValue = null;
          this.is_summary_available = false;
          this.handleOptimizeTranscript();
          this.progressComponent.setStepStatus(3, { active: false, completed: false, error: false });
        }
      }
    });
  }
  showDownloadAudio(AudioBlob, errorMessage = "Please try again") {
    this.notificationBannerService.hideNotification();
    this.isTranscriptGenerated = false;
    this.downloadableFileUrl = AudioBlob;
    this.toasterService.showToaster({
      title: "Error",
      message: errorMessage
    }, "error-light");
  }
  handleOptimizeTranscript() {
    if (+this.selectedSession?.id && this.transcripttion_id) {
      this.optimizeTranscriptFailed = false;
      this.retryCount++;
      this.toasterService.showToaster({
        title: "In Progress",
        message: "Optimize Transcript is Generating"
      }, "processing-light");
      this.isUserClicked = false;
      this.progressComponent.setStepStatus(2, { active: true, completed: false, error: false });
      this.conversationService.optimiseTranscript({ session_model_id: +this.selectedSession?.id, transcription_id: this.transcripttion_id }).subscribe({
        next: (response) => {
          if (response && response?.status === 200) {
            if (response?.data?.optimized_transcript) {
              this.toasterService.showToaster({
                title: "Success",
                message: "Optimized Transcript generated successfully"
              }, "success-light");
              this.optimizeTranscriptBackup = response?.data?.optimized_transcript;
              this.update_optimized_transcript(response?.data?.optimized_transcript, true);
              this.optimizeTranscriptFailed = false;
            } else {
              this.optimizeTranscriptFailed = true;
            }
          }
        },
        error: (error) => {
          this.retryCount = 0;
          this.optimized_transcrip_value = "";
          this.optimizeTranscriptFailed = true;
          this.transcriptOption = "original";
          this.changeDetectionRef.detectChanges();
          this.toasterService.showToaster({
            title: "Error",
            message: error?.error?.message
          }, "error-light");
          this.progressComponent.setStepStatus(2, { active: false, completed: false, error: true });
        },
        complete: () => {
          this.transcriptOption = "optimised";
          this.retryCount = 1;
          this.changeDetectionRef.detectChanges();
        }
      });
    } else {
      this.toasterService.showToaster({
        title: "Error",
        message: "Session model id and transcription id is required to optimize transcript"
      }, "error-light");
    }
  }
  //============================= add or create summary model start ========================================
  cancelSummary() {
    this.closeModel(false);
    this.templateList = this.templateList?.map((data) => {
      return __spreadProps(__spreadValues({}, data), { selected: false });
    });
    this.sessionList = this.sessionList?.map((data) => {
      return __spreadProps(__spreadValues({}, data), { selected: false });
    });
  }
  isIndeterminate() {
    this.seletedData();
    if (this.sessionList.every((session) => session.selected)) {
      return false;
    } else {
      return this.sessionList.some((session) => session.selected);
    }
  }
  isAllChecked() {
    this.seletedData();
    return this.sessionList.every((session) => session.selected);
  }
  toggleAll(event) {
    this.sessionList.map((el) => {
      el.selected = event?.checked;
    });
    this.seletedData();
  }
  // getSelectedTemp(item: any) {
  //   const index = this.templateList.indexOf(item);
  //   this.templateList.forEach((el: any, i: number) => {
  //     if (index === i) {
  //       el.selected = true;
  //     } else {
  //       el.selected = false;
  //     }
  //   });
  //   this.seletedData();
  // }
  getSelectedSess(event, index) {
    this.sessionList[index].selected = event?.checked;
    this.seletedData();
  }
  remove(item, type) {
    if (type === "session") {
      const index = this.sessionList.indexOf(item);
      this.sessionList[index].selected = false;
    }
    if (type === "templete") {
      this.templateList.map((el) => {
        el.selected = false;
      });
    }
    this.seletedData();
  }
  disabled_create() {
    if (!this.isProseSelected) {
      const selectedTemplateId = this.selectedPromptId;
      const lastSessionId = this.selectedSessionList.length;
      return !!selectedTemplateId && !!lastSessionId;
    } else {
      const lastSessionId = this.selectedSessionList.length;
      return !!lastSessionId;
    }
  }
  dowanloadPdf() {
    this.conversationService.pdfTemplate(this.transcripttion_id || this.selectedSession?.transcription_id, this.selectedPromptId).subscribe({
      next: (response) => {
        if (response) {
        }
      }
    });
  }
  Create() {
    if (!this.disabled_create() && !this.isProseSelected) {
      this.toasterService.showToaster({
        message: "Please select template and recording to generate the summary."
      }, "info-light");
      return;
    } else if (!this.disabled_create() && this.isProseSelected) {
      this.toasterService.showToaster({
        message: "Please select recording to generate the summary."
      }, "info-light");
      return;
    }
    if (this.selectedSessionList.length >= 5) {
      this.isCitationOff = false;
      this.toasterService.showToaster({
        title: "Error",
        message: "Please select fewer sessions to generate the summary."
      }, "error-light");
      return;
    }
    const createSummaryPayload = () => {
      let payload = {};
      if (!this.isProseSelected) {
        payload = {
          prompt_id: this.selectedPromptId,
          session_model_id: this.sessionList[this.sessionList.length - 1].id,
          transcription_id: this.transcripttion_id || this.selectedSession?.transcription_id,
          selected_sessions: this.selectedSessionList.map((el) => el?.id).join()
        };
      } else if (this.isProseSelected && this.proseTemplateId) {
        payload = {
          prompt_id: this.selectedPromptId,
          session_model_id: this.sessionList[this.sessionList.length - 1].id,
          transcription_id: this.transcripttion_id || this.selectedSession?.transcription_id,
          selected_sessions: this.selectedSessionList.map((el) => el?.id).join()
        };
      }
      return payload;
    };
    const summaryPayload = createSummaryPayload();
    if (summaryPayload) {
      if (this.selectedPromptId) {
        localStorage.setItem("lastselectedPrompt", this.selectedPromptId.toString());
      }
      this.isreferralLetter = false;
      this.referralLetterData = null;
      this.toasterService.showToaster({
        title: "In Progress",
        message: "Summary is Generating"
      }, "info-light");
      this.progressComponent.setStepStatus(3, { active: true, completed: false, error: false });
      this.dialogRef.close(true);
      this.summaryDataValue = null;
      this.summaryToggaled = true;
      this.transcriptToggaled = true;
      this.conversationService.createSummary(summaryPayload).pipe(takeUntil(this.destroy$)).subscribe({
        next: (res) => {
          if (res) {
            if (res && res?.status === 200) {
              this.toasterService.showToaster({
                title: "Success",
                message: "Summary generated successfully"
              }, "success-light");
              this.currentSummary = res?.data?.summary;
              this.selectedPrompt = res?.data?.prompt;
              this.update_summary(res?.data);
              this.toggaleSummary();
              this.transcriptOption = "optimised";
              this.update_report_url(res?.data?.report_url);
              this.update_file_url(res?.data?.file_url);
              this.dialogRef.close(true);
              this.checkNotesstatus();
              this.processHighlightCitations();
              this.removeExistingHighlights();
            }
          }
        },
        error: (error) => {
          this.toasterService.showToaster({
            title: "Error",
            message: error?.error?.message || error?.error
          }, "error-light");
          this.is_summary_available = false;
          this.summaryToggaled = false;
          this.transcriptToggaled = false;
          this.progressComponent.setStepStatus(3, { active: false, completed: false, error: true });
        },
        complete: () => {
          this.hideSuggestionBox();
          this.summaryToggaled = true;
          this.removeHighlightAfterSummary();
        }
      });
    }
  }
  startWebSocketTask(taskId, isAudioRecorded, isRetry, isFallBack) {
    this.wsService.initializeWebSocketConnection();
    this.wsService.startTask(taskId, isFallBack);
    this.wsService.onConnectError(() => {
      if (this.socketRetryCount === this.maxSocketRetryCount) {
        this.checkAudioRecorded(isAudioRecorded, true, true);
        this.socketRetryCount = 0;
      }
      this.socketRetryCount++;
    });
    this.wsService.onError((error) => {
      console.log(error, "Error in WebSocket connection");
      this.notificationBannerService.hideNotification();
      if (error?.status === 404 || error?.status === 500) {
        this.notificationBannerService.showNotification({
          title: "Thank you for your patience.",
          message: "Transcripts are typically processed within a minute on HealthOrbit, but this task is taking a little longer than usual. We're actively working on it and will notify you as soon as it's ready."
        });
        if (this.socketErrorCount < this.maxSocketErrorCount) {
          console.log(`WebSocket error occurred: ${error.message}`);
          this.wsService.startTask(taskId, isFallBack);
        } else if (this.socketErrorCount === this.maxSocketErrorCount) {
          this.checkAudioRecorded(this.retryTranscriptPayload, true, true);
        }
        this.socketErrorCount++;
      } else {
        this.wsService.closeWebSocket();
        this.showDownloadAudio(isAudioRecorded, error.message);
        this.toasterService.showToaster({
          title: "Error",
          message: error.message
        }, "error-light");
      }
    });
    this.wsService.onTaskStatus((data) => this.handleTaskStatus(data, isAudioRecorded));
  }
  processTypingQueue() {
    if (this.isTyping || this.typingQueue.length === 0)
      return;
    this.isTyping = true;
    const nextChunk = this.typingQueue.shift();
    const startIndex = this.totalTypedText.length;
    const endIndex = startIndex + nextChunk.length;
    this.totalTypedText += nextChunk;
    this.animateTextBySentence(nextChunk, () => {
      console.log(`Typed chunk from index ${startIndex} to ${endIndex}`);
      this.isTyping = false;
      this.processTypingQueue();
    });
  }
  animateTextBySentence(text, onComplete) {
    if (!this.containerEl) {
      this.containerEl = document.querySelector(".Originaltranscript");
    }
    if (!this.containerEl)
      return;
    if (!this.cursorEl) {
      this.cursorEl = document.createElement("span");
      this.cursorEl.className = "blinking-cursor";
      this.cursorEl.textContent = "|";
    }
    if (!this.containerEl.contains(this.cursorEl)) {
      this.containerEl.appendChild(this.cursorEl);
    }
    const sentences = text.match(/[^.?!…]+[.?!…]+(\s+|$)|[^.?!…]+$/g) || [];
    let index = 0;
    const typeSentence = () => {
      if (index < sentences.length) {
        const sentence = sentences[index].trim();
        if (sentence) {
          const span = document.createElement("span");
          span.textContent = sentence + " ";
          this.cursorEl.before(span);
        }
        index++;
        if (this.typingTimeout)
          clearTimeout(this.typingTimeout);
        this.typingTimeout = setTimeout(typeSentence, 120);
        if (this.containerEl.scrollHeight) {
          document.querySelector(".output-container").scrollTop = this.containerEl.scrollHeight;
        }
      } else {
        onComplete();
      }
    };
    typeSentence();
  }
  // Separate function to handle task status updates
  handleTaskStatus(data, isAudioRecorded) {
    console.log("Task status update received:", data);
    switch (data.status) {
      case "pending":
        this.notificationBannerService.showNotification({
          title: "Pending",
          message: data?.message
        });
        if (data?.response_data) {
          this.transcript_value += data.response_data;
          this.isTranscriptGenerated = true;
          this.transcriptToggaled = false;
          this.collapse_btn = true;
          this.typingQueue.push(data.response_data.trim());
          if (!this.isTyping) {
            setTimeout(() => this.processTypingQueue(), 300);
          }
        }
        break;
      case "success":
        this.isTaskCompleted = true;
        this.fetchTaskDetails(data, isAudioRecorded);
        break;
      case "failed":
        this.wsService.closeWebSocket();
        this.showDownloadAudio(isAudioRecorded, data.message);
        break;
    }
  }
  fetchTaskDetails(data, isAudioRecorded) {
    const payload = {
      task_id: this.taskId
    };
    this.conversationService.getResultBasedOnTaskId(payload).subscribe({
      next: (response) => {
        if (response) {
          if (this.wsService.socket) {
            this.wsService.closeWebSocket();
          }
          this.toasterService.showToaster({
            title: data?.status,
            message: "Transcript generated successfully"
          }, "success-light");
          this.handleTranscriptResponse(response, isAudioRecorded);
        }
      },
      error: (error) => {
        if (error.status === 302) {
          this.toasterService.showToaster({
            title: "In Progress",
            message: error.error.message
          }, "processing-light");
        } else {
          if (this.wsService.socket) {
            this.wsService.closeWebSocket();
          }
          this.showDownloadAudio(isAudioRecorded, error.error.message);
        }
      },
      complete: () => {
      }
    });
  }
  /* ********************** Process Citation for highlighting matching content ************************** ******* */
  processHighlightCitations() {
    this.conversationService.processHighlightCitation(this.transcripttion_id || this.selectedSession?.transcription_id).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        if (response) {
          try {
            const parsedResponse = JSON.parse(`${response.data}`);
            if (parsedResponse.length) {
              this.citaitonHighlightArray = parsedResponse;
              this.isCitaionHighlightReady = true;
            }
          } catch (error) {
            this.isCitaionHighlightReady = false;
          }
        }
      },
      error: (error) => {
        this.isCitaionHighlightReady = false;
      },
      complete: () => {
      }
    });
  }
  removeHighlightAfterSummary() {
    if (this.summaryDataValue) {
      setTimeout(() => {
        this.optimized_transcrip_value.forEach((citaitonText) => {
          if (citaitonText) {
            const innerText = citaitonText?.text?.changingThisBreaksApplicationSecurity.trim().replace(/<span[^>]*>(.*?)<\/span>/g, "$1");
            citaitonText.text = this.domSanitizer.bypassSecurityTrustHtml(innerText);
          }
        });
      }, 0);
    }
  }
  fetchTemplate() {
    this.templeteService.fetchTemplateWithoutPagination().subscribe({
      next: (res) => {
        if (res) {
          this.isProseSelected = false;
          this.selectedPromptId = res?.data?.filter((template) => template.name === "Prose Template")[0]?.id;
          this.quickTemplateSelection = res?.data?.filter((template) => template.name === "Prose Template" || template.name === "SOAP" || template.name === "CHAP").sort((a, b) => b.id - a.id);
          this.templateList = res?.data?.map((template) => {
            return __spreadProps(__spreadValues({}, template), { selected: false });
          });
          const lastSelectedId = localStorage.getItem("lastselectedPrompt");
          if (lastSelectedId) {
            this.selectedPromptId = +lastSelectedId;
          }
          this.templateListBackup = this.templateList;
        }
      }
    });
  }
  seletedData() {
    if (this.sessionList?.length) {
      this.selectedSessionList = this.sessionList.filter((el) => el.selected);
    }
    if (this.templateList?.length) {
      this.selectedTemplateList = this.templateList.filter((el) => el.selected);
    }
  }
  //============================= add or create summary model end ========================================
  callOnInit() {
    this.fetchTemplate();
    this.route.paramMap.subscribe((params) => {
      const patient_id = params.get("id");
      const encryptedPatientId = this.encryptionService.encrypt(patient_id);
      localStorage.setItem("patientId", encryptedPatientId);
      const payload = {
        uuid: patient_id,
        session_type: this.encryptionService.getDecryptedData("session_type") === conversationOptions.Start_New_Conversation ? 1 : 2
      };
      this.conversationService.fetchConversation(payload).pipe(takeUntil(this.destroy$)).subscribe({
        next: (response) => {
          const patientId = response?.data?.id;
          this.conversationService.socketModalUsed$.update((prevValue) => prevValue = response?.data?.s2t_model);
          this.setPatientData(response?.data);
          this.setDoctorData(response?.data);
          this.handleLocalStorage(response?.data);
          if (response?.data?.patientmedical_history) {
            this.medicalHistory = response?.data?.patientmedical_history[0] || null;
          }
        },
        error: (error) => {
        },
        complete: () => {
          const conversationType = this.encryptionService.getDecryptedData("session_type");
          if (conversationType === conversationOptions.Show_Consultation_History) {
            this.handleComplete();
          }
        }
      });
    });
  }
  setPatientData(data) {
    this.consultationData = data?.consultations || null;
    const conversationType = this.encryptionService.getDecryptedData("session_type");
    if (conversationType === conversationOptions.Start_New_Conversation) {
      this.consultationData.unshift({
        created_at: this.dateService.formatToFullDateWithTime(/* @__PURE__ */ new Date()),
        title: `Consultation ${this.consultationData.length + 1}`
      });
    }
    this.currentConsultation = data?.myConsultation || null;
    this.patientData.name = data?.name || null;
    this.askAiService.patientDetails$.update((prevValue) => prevValue = {
      id: data?.id,
      name: data?.name,
      age: data?.age,
      gender: data?.gender,
      activeConsultation: this.currentConsultation?.title,
      activeConsultationId: this.currentConsultation?.id,
      activeRecording: null,
      activeRecordingId: null
    });
    this.patientData.avtar = data?.avtar || null;
    this.patientData.city = data?.city || null;
    this.patientData.country = data?.country || null;
    this.patientData.blood = data?.blood || null;
    this.patientData.height = data?.height || null;
    this.patientData.weight = data?.weight || null;
    this.patientData.age = data?.age || null;
    this.patientData.gender = data?.gender || null;
    this.patientData.state = data?.location || null;
    this.patientData.patient_id = data?.patient_id || null;
    this.patientData.id = data?.id || null;
    this.patientData.date = data?.date || null;
    this.symptomsArray = data?.symptoms && data?.symptoms.split(",");
  }
  setDoctorData(data) {
    this.doctorData.name = data?.myConsultation?.created_by?.full_name;
    this.doctorData.avtar = data?.avtar;
    this.doctorData.patient_type = data?.patient_type;
    this.doctorData.spaciality = data?.myConsultation?.created_by?.specialization.map((specialization) => ({ name: specialization }));
  }
  handleLocalStorage(data) {
    const encryptedSessioModalId = this.encryptionService.encrypt(data?.last_session_id);
    localStorage.setItem("last_session_modal_id", encryptedSessioModalId);
    const consultation_id = this.encryptionService.getDecryptedData("last_consultation_id");
    if (!consultation_id) {
      const last_consultation_id = this.encryptionService.encrypt(this.consultationData[0]?.id);
      localStorage.setItem("last_consultation_id", last_consultation_id);
    }
    const patient_model_id = this.encryptionService.encrypt(data?.id);
    localStorage.setItem("patient_model_id", patient_model_id);
  }
  handleComplete() {
    if (this.conversationService.startNewSession$() === "1")
      return;
    const lastConsultationId = this.encryptionService.getDecryptedData("last_consultation_id");
    this.conversationService.getAllConsultationDetail(lastConsultationId).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        if (!response || response.status !== 200)
          return;
        const sessionData = response?.data?.sessions ?? [];
        this.session_id = sessionData[0]?.id ?? null;
        if (sessionData.length === 0)
          return;
        this.sessionList = sessionData.sort((a, b) => (a.id ?? 0) - (b.id ?? 0)).map((session) => __spreadProps(__spreadValues({}, session), {
          created_at: this.dateService.formatToFullDateWithTime(session?.created_at.replace(" ", "T") ?? "")
        }));
        const firstSessionSymptoms = this.sessionList[0]?.symptoms ?? "";
        this.symptomsArray = firstSessionSymptoms.split(",").filter(Boolean);
        const latestSession = sessionData[sessionData.length - 1] ?? {};
        this.askAiService.activeSessionId$.update((prevValue) => prevValue = latestSession?.id);
        this.selectedSession = __spreadProps(__spreadValues({}, latestSession), {
          created_at: this.dateService.formatToFullDateWithTime(latestSession?.created_at.replace(" ", "T") ?? "")
        });
        this.taskId = this.selectedSession.task_id;
        const createdBy = response?.data?.created_by ?? {};
        this.doctorData.name = createdBy?.full_name ?? "";
        this.doctorData.spaciality = (createdBy?.specialities ?? []).map((specialization) => ({
          name: specialization?.name ?? ""
        }));
        this.selectedPrompt = latestSession?.prompt ?? "";
        this.selectedPromptId = this.templateList.find((prompt) => prompt?.key === this.selectedPrompt)?.id ?? null;
        this.transcripttion_id = latestSession?.transcription_id ?? null;
        if (latestSession.proccess_highlight_response) {
          try {
            const parsedHighlight = JSON.parse(latestSession.proccess_highlight_response);
            this.citaitonHighlightArray = parsedHighlight;
            this.isCitaionHighlightReady = true;
          } catch (error) {
            this.toasterService.showToaster({ title: "Error", message: "Unexpected error occurred while parsing highlights." }, "error-light");
          }
        }
        this.isHasError = sessionData[0]?.has_error;
        this.optimizeTranscriptFailed = !latestSession?.optimized_transcript;
        this.appendData(latestSession);
        this.sessionList[this.sessionList.length - 1].selected = true;
      },
      error: (err) => {
        this.toasterService.showToaster({ title: "Error", message: err.error.error || err.error || err.error.message }, "error-light");
      }
    });
  }
  closeModel(value2) {
    this.dialogRef.close(value2);
  }
  clearAll() {
    this.templateList = this.templateList?.map((data) => {
      return __spreadProps(__spreadValues({}, data), { selected: false });
    });
    this.sessionList = this.sessionList?.map((data) => {
      return __spreadProps(__spreadValues({}, data), { selected: false });
    });
    this.selectedSessionList = [];
    this.selectedTemplateList = [];
  }
  //================================================================================================
  copyToClipboard(target) {
    const summaryElement = document.querySelector(`${target}`);
    const textAreaElement = document.createElement("textarea");
    if (summaryElement) {
      textAreaElement.value = summaryElement.innerText;
      document.body.appendChild(textAreaElement);
      navigator.clipboard.writeText(textAreaElement.value).then(() => {
        this.toasterService.showToaster({
          title: "Success",
          message: "Summary Copied"
        }, "success-light");
        document.body.removeChild(textAreaElement);
      });
    }
  }
  copyTranscript() {
    const transcriptElement = document.querySelector("main .transcriptWrapper .Originaltranscript");
    if (transcriptElement) {
      navigator.clipboard.writeText(transcriptElement.textContent).then(() => {
        this.toasterService.showToaster({
          title: "Success",
          message: "Transcript Copied"
        }, "success-light");
      });
    }
  }
  getSelectedSummary(event) {
    this.selectedSummary = event;
    if (this.selectedSummary === "ICD Code" || this.selectedSummary === "CPT Code") {
      this.hideNotesButton = false;
      this.hideNotesForm = false;
    } else {
      this.hideNotesButton = !this.notesValue;
      this.hideNotesForm = this.notesValue ? true : false;
    }
  }
  compareObjects(o1, o2) {
    return o1.id === o2.id;
  }
  getSelectedSession(data) {
    if (data) {
      this.session_id = data?.id;
      this.isCitationOff = false;
      this.selectedSession = data;
      this.conversationService.getSessionData({
        session_id: data?.session_id,
        session_model_id: data?.id
      }).pipe(takeUntil(this.destroy$)).subscribe({
        next: (response) => {
          if (response?.status === 200 && response?.data.length) {
            const data2 = response?.data[0];
            let session_id = data2?.id;
            this.sessionList.forEach((session) => {
              if (session?.id === session_id) {
                session.selected = true;
              } else {
                session.selected = false;
              }
            });
            this.isHasError = response?.data[0]?.has_error;
            this.transcripttion_id = response?.data[0].transcription_id;
            this.selectedPrompt = response?.data[0]?.prompt;
            this.taskId = response?.data[0]?.task_id;
            this.notesInputValue = "";
            this.notesValue = "";
            this.cancelNotes();
            this.appendData(data2);
          }
        }
      });
    }
  }
  transcriptType(item) {
    this.isCitationOff = false;
    document.querySelector(".output-container").classList.replace("overflow-hidden", "overflow-auto");
    this.transcriptOption = item;
    if (item === "original") {
      const highlightBox = document.querySelector(".highlightboxWrapper");
      if (highlightBox && highlightBox?.classList.contains("show"))
        highlightBox.classList.remove("show");
    } else {
      this.update_optimized_transcript(this.optimizeTranscriptBackup, false);
    }
  }
  playCitation(type) {
    const audioPlayer = this.audioPlayer.nativeElement;
    if (type === "play" && audioPlayer.paused) {
      audioPlayer.play().catch((error) => {
        this.toasterService.showToaster({
          title: "Audio playback Failed",
          message: error
        }, "error-light");
      });
    } else if (type === "pause" && !audioPlayer.paused) {
      audioPlayer.pause();
    }
    this.isPlaying = !this.isPlaying;
  }
  toggaleSummary() {
    this.summaryToggaled = !this.summaryToggaled;
    if (this.summaryToggaled) {
      this.transcriptOption = "optimised";
    } else {
      this.transcriptOption = "original";
    }
  }
  GenerateReferralLetter() {
    this.toasterService.showToaster({
      title: "In Progress",
      message: "Follow up letter is generating"
    }, "info-light");
    this.conversationService.refereLetter({ id: this.transcripttion_id || this.selectedSession?.transcription_id }).subscribe({
      next: (response) => {
        if (response && response?.status) {
          this.isreferralLetter = true;
          try {
            const parsedResponse = JSON.parse(response?.data);
            if (parsedResponse) {
              this.referralLetterData = parsedResponse["Follow-Up Letter"];
              const htmlParse = new DOMParser();
              const parsedHtml = htmlParse.parseFromString(this.referralLetterData?.value, "text/html");
              parsedHtml.body.querySelectorAll("p").forEach((element) => {
                if (element.textContent?.includes("Best regards") || element.textContent?.includes("Take care") || element.textContent?.includes("Your Doctor") || element.textContent?.includes("Your Name") || element.textContent?.includes("Your Title")) {
                  element.remove();
                }
              });
              this.referralLetterData.value = parsedHtml.body.innerHTML;
              this.toasterService.showToaster({
                title: "Success",
                message: "Follow up letter generated Successfully"
              }, "success-light");
            }
          } catch (error) {
          }
        }
      }
    });
  }
  Re_Generate_Summary() {
    this.fetchTemplate();
    this.isCitationOff = false;
    this.Generate_Summary();
  }
  Show_Summary() {
    this.isCitationOff = false;
    this.toggaleSummary();
  }
  Generate_Summary() {
    this.fetchTemplate();
    const lastSelectedId = localStorage.getItem("lastselectedPrompt");
    if (lastSelectedId) {
      this.templateList.forEach((template) => {
        if (template?.id === +lastSelectedId) {
          template.selected = true;
        } else {
          template.selected = false;
        }
      });
    }
    this.dialogRef = this.modalService.open(this.CreateSummaryToolbarModel, {
      width: "650px",
      disableClose: true
    });
  }
  Start_New_Session() {
    this.isFeedBackShow = false;
    this.isCitationOff = false;
    this.isTranscriptGenerated = false;
    this.recordingService.audioBlob$.set(void 0);
    this.conversationService.startNewSession$.update((prevValue) => prevValue = "1");
    const encryptSession = this.encryptionService.encrypt(conversationOptions.Follow_Up_Conversation);
    localStorage.setItem("session_type", encryptSession);
    this.conversationService.isTranslate.update((prevValue) => prevValue = true);
    this.progressComponent.resetStepStatus();
  }
  getNotesvalue(event) {
    const inputElement = event.target;
    this.tempNotesValue = inputElement.value;
  }
  sendNotes() {
    if (!this.tempNotesValue) {
      this.toasterService.showToaster({
        title: "Error",
        message: "Please enter some text first."
      }, "error-light");
      return;
    }
    const payload = { id: this.transcripttion_id || this.selectedSession?.transcription_id, text: this.tempNotesValue };
    this.patientService.addNotes(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        if (response?.status === 200) {
          this.currentTime = (/* @__PURE__ */ new Date()).toISOString();
          this.update_note(response?.data);
          this.toasterService.showToaster({
            title: "Success",
            message: response?.message
          }, "success-light");
          this.is_addNote = false;
          this.tempNotesValue = "";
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
  update_note(note) {
    if (note) {
      this.notesValue = note;
      this.checkNotesstatus();
      this.hideNotesForm = true;
      this.notesInputValue = this.notesValue;
      this.hideNotesButton = false;
      this.conversationService.isTranslate.update((prevValue) => prevValue = false);
    } else {
      this.notesValue = "";
      this.hideNotesButton = true;
    }
    if (this.selectedSummary === "ICD Code" || this.selectedSummary === "CPT Code") {
      this.hideNotesButton = false;
      this.hideNotesForm = false;
    }
  }
  checkNotesstatus() {
    if (this.notesValue) {
      this.hideNotesForm = true;
    } else {
      this.hideNotesForm = false;
      this.hideNotesButton = true;
    }
  }
  deleteNotes() {
    const payload = {
      id: this.transcripttion_id || this.selectedSession?.transcription_id
    };
    this.patientService.removeNotes(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        if (response?.status === 200) {
          this.update_note(response?.data);
          this.hideNotesButton = true;
          this.is_addNote = false;
          this.notesInputValue = "";
          this.notesValue = "";
          this.notesValue = "";
          this.tempNotesValue = "";
          this.originalNotesValue = "";
          this.toasterService.showToaster({
            title: "Success",
            message: response?.message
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
  close() {
    this.dialogRef.close(true);
  }
  scroll_top(noteValue) {
    this.hideNotesForm = true;
    this.is_addNote = true;
    this.hideNotesButton = false;
    const scroll_top_for_note = document.getElementById("scroll_top_for_note");
    if (scroll_top_for_note) {
      scroll_top_for_note.scrollTo({
        top: scroll_top_for_note.scrollHeight,
        behavior: "smooth"
      });
    }
  }
  // highlight transcript response start
  highlightTranscriptArrayErrors(transcript, optimizedTranscript) {
    return new Promise((resolve) => {
      if (!optimizedTranscript) {
        resolve(transcript);
        return;
      }
      let jsonTextIndex = optimizedTranscript?.OptimizedTranscription;
      if (!jsonTextIndex) {
        resolve(transcript);
        return;
      }
      let errorData;
      try {
        errorData = optimizedTranscript["JSONText"];
      } catch (e) {
        resolve(jsonTextIndex);
        return;
      }
      const errorsList = [];
      for (const key in errorData) {
        if (key.toLowerCase() !== "prescription") {
          errorsList.push(...errorData[key].map((err) => __spreadProps(__spreadValues({}, err), { key })));
          this.errors = errorsList;
        }
      }
      for (let i = 0; i <= jsonTextIndex.length - 1; i++) {
        let targetText = jsonTextIndex[i].text;
        for (let j = 0; j < this.errors.length; j++) {
          const correctionRegex = new RegExp(this.errors[j].correction.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
          const errorRegex = new RegExp(this.errors[j].error.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
          const targetCorrectionRegex = new RegExp(`<span[^>]*data-issuggestionboxcorrection="true"[^>]*>${this.errors[j].correction}</span>`, "g");
          const targetErrorRegex = new RegExp(`<span[^>]*data-issuggestionboxerror="true"[^>]*>${this.errors[j].error}</span>`, "g");
          if (!this.isUserClicked) {
            if (!targetCorrectionRegex.test(targetText) && targetText.includes(this.errors[j].correction)) {
              targetText = targetText.replaceAll(this.errors[j].correction, `<span class="error-highlight correction" data-id="${j}" data-key="${this.errors[j].key}" data-issuggestionboxcorrection="true">${this.errors[j].correction}</span>`);
            } else if (!targetErrorRegex.test(targetText) && targetText.includes(this.errors[j].error)) {
              targetText = targetText.replaceAll(this.errors[j].error, `<span class="error-highlight error " data-id="${j}" data-key="${this.errors[j].key}" data-issuggestionboxerror="true">${this.errors[j].correction}</span>`);
            }
          } else {
            if (!targetCorrectionRegex.test(targetText) && targetText.includes(this.errors[j].correction)) {
              targetText = targetText.replaceAll(this.errors[j].correction, `<span class="error-highlight correction" data-id="${j}" data-key="${this.errors[j].key}" data-issuggestionboxcorrection="true">${this.errors[j].correction}</span>`);
            } else if (!targetErrorRegex.test(targetText) && targetText.includes(this.errors[j].error)) {
              targetText = targetText.replaceAll(this.errors[j].error, `<span class="error-highlight error error-highlight-red " data-id="${j}" data-key="${this.errors[j].key}" data-issuggestionboxerror="true">${this.errors[j].error}</span>`);
            }
          }
        }
        jsonTextIndex[i].text = targetText;
      }
      resolve(jsonTextIndex);
    });
  }
  addErrorEventListeners() {
    this.transcriptOption = "optimised";
    this.changeDetectionRef.detectChanges();
    setTimeout(() => {
      const errorElements = document.querySelectorAll(".error-highlight");
      this.totalError = errorElements.length;
      errorElements.forEach((element, index) => {
        element.addEventListener("click", (event) => {
          const errorIndex = event.target.getAttribute("data-id");
          if (errorIndex !== null) {
            this.showSuggestionBox(event, +errorIndex, index);
          }
        });
      });
    }, 1e3);
  }
  showSuggestionBox(event, errorIndex, showIndex) {
    this.currentErrorIndex = errorIndex;
    this.showIndex = showIndex;
    const error = this.errors[errorIndex];
    const errorKey = this.errors[errorIndex]?.key;
    this.updateHighlightboxContent(error, errorKey, this.currentErrorIndex);
    const highlightbox = this.highlightboxWrapper.nativeElement;
    highlightbox.classList.add("show");
    document.querySelector(".output-container").classList.replace("overflow-auto", "overflow-hidden");
    document.body.style.overflowY = "hidden";
    const boxRect = highlightbox.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    let left = event.pageX;
    let top = event.pageY;
    if (left + boxRect.width > viewportWidth) {
      left = viewportWidth - boxRect.width - 10;
    }
    if (top + boxRect.height > viewportHeight) {
      top = viewportHeight - boxRect.height - 10;
    }
    highlightbox.style.left = `${left}px`;
    highlightbox.style.top = `${top}px`;
  }
  hideSuggestionBox() {
    const highlightbox = this.highlightboxWrapper.nativeElement;
    if (highlightbox.classList.contains("show")) {
      highlightbox.classList.remove("show");
      document.querySelector(".output-container").classList.replace("overflow-hidden", "overflow-auto");
      document.body.style.overflowY = "auto";
    }
  }
  updateHighlightboxContent(error, errorKey, showIndex) {
    const errorTextElement = this.highlightboxWrapper.nativeElement.querySelector(".errorText");
    const correctTextElement = this.highlightboxWrapper.nativeElement.querySelector(".correctText");
    const errorTag = this.highlightboxWrapper.nativeElement.querySelector(".errorTag");
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector(".changesentenceControl");
    if (errorTextElement && correctTextElement && inputElement && errorTag) {
      errorTextElement.textContent = error.error;
      correctTextElement.textContent = error.correction;
      inputElement.value = "";
      errorTag.textContent = errorKey;
      const newCorrectTextElement = correctTextElement.cloneNode(true);
      const newErrorTextElement = errorTextElement.cloneNode(true);
      correctTextElement.replaceWith(newCorrectTextElement);
      errorTextElement.replaceWith(newErrorTextElement);
      newCorrectTextElement.addEventListener("click", (event) => {
        event.stopPropagation();
        this.replaceErrorWithCorrection(error, newCorrectTextElement, showIndex);
      });
      newErrorTextElement.addEventListener("click", (event) => {
        event.stopPropagation();
        this.replaceCorrectionWithError(error, newErrorTextElement, showIndex);
      });
    }
  }
  replaceErrorWithCorrection(error, correctTextElement, showIndex) {
    let parsedOptimizeTranscript = this.commonService.parseOptimizeTranscriptForSave(this.optimized_transcrip_value);
    if (parsedOptimizeTranscript) {
      parsedOptimizeTranscript.forEach((element) => {
        element.text = element.text.replace(error.error, error.correction);
      });
      this.saveOptimizeTranscript(parsedOptimizeTranscript);
    }
    const targetElement = document.querySelectorAll(`.error-highlight[data-id="${showIndex}"]`);
    targetElement.forEach((element) => {
      element.innerHTML = error.correction;
      element.classList.remove("error-highlight-red");
      element.setAttribute("data-issuggestionboxcorrection", "true");
      element.removeAttribute("data-issuggestionboxerror");
    });
    this.hideSuggestionBox();
    this.isUserClicked = true;
  }
  replaceCorrectionWithError(correction, errorTextElement, showIndex) {
    let parsedOptimizeTranscript = this.commonService.parseOptimizeTranscriptForSave(this.optimized_transcrip_value);
    if (parsedOptimizeTranscript) {
      parsedOptimizeTranscript.forEach((element) => {
        element.text = element.text.replace(correction.correction, correction.error);
      });
      this.saveOptimizeTranscript(parsedOptimizeTranscript);
      this.isUserClicked = true;
    }
    const targetElement = document.querySelectorAll(`.error-highlight[data-id="${showIndex}"]`);
    targetElement.forEach((element) => {
      element.innerHTML = correction.error;
      element.classList.add("error-highlight-red");
      element.setAttribute("data-issuggestionboxerror", "true");
      element.removeAttribute("data-issuggestionboxcorrection");
    });
    this.hideSuggestionBox();
  }
  updateTranscriptWithCorrection() {
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector(".changesentenceControl");
    const newSentence = inputElement.value.trim();
    if (newSentence) {
      const error = this.errors[this.currentErrorIndex];
      const targetElements = document.querySelectorAll(`.error-highlight[data-id="${this.currentErrorIndex}"]`);
      targetElements.forEach((element) => {
        if (newSentence !== error.error && newSentence !== error.correction) {
          const plainTextNode = document.createTextNode(newSentence);
          element.replaceWith(plainTextNode);
        } else {
          if (element.hasAttribute("data-issuggestionboxerror")) {
            element.innerHTML = newSentence;
            element.classList.add("error-highlight-red");
            element.setAttribute("data-issuggestionboxerror", "true");
            element.removeAttribute("data-issuggestionboxcorrection");
          } else if (element.hasAttribute("data-issuggestionboxcorrection")) {
            element.innerHTML = newSentence;
            element.classList.remove("error-highlight-red");
            element.setAttribute("data-issuggestionboxcorrection", "true");
            element.removeAttribute("data-issuggestionboxerror");
          }
        }
      });
      let parsedOptimizeTranscript = this.commonService.parseOptimizeTranscriptForSave(this.optimized_transcrip_value);
      if (parsedOptimizeTranscript) {
        parsedOptimizeTranscript.forEach((element) => {
          if (newSentence !== error.error && newSentence !== error.correction) {
            element.text = element.text.replace(error.error, newSentence);
            element.text = element.text.replace(error.correction, newSentence);
          } else {
            if (targetElements[0]?.hasAttribute("data-issuggestionboxerror")) {
              element.text = element.text.replace(error.error, newSentence);
            } else if (targetElements[0]?.hasAttribute("data-issuggestionboxcorrection")) {
              element.text = element.text.replace(error.correction, newSentence);
            }
          }
        });
        this.saveOptimizeTranscript(parsedOptimizeTranscript);
      }
      this.hideSuggestionBox();
    }
  }
  nextError() {
    if (this.currentErrorIndex < this.totalError - 1) {
      this.currentErrorIndex++;
    } else {
      this.currentErrorIndex = 0;
    }
    const nextError = this.errors[this.currentErrorIndex];
    const errorKey = this.errors[this.currentErrorIndex]?.key;
    this.updateHighlightboxContent(nextError, errorKey, this.showIndex);
    this.moveSuggestionBoxToError(this.currentErrorIndex);
  }
  prevError() {
    if (this.currentErrorIndex > 0) {
      this.currentErrorIndex--;
    } else {
      this.currentErrorIndex = this.totalError - 1;
    }
    const prevError = this.errors[this.currentErrorIndex];
    const errorKey = this.errors[this.currentErrorIndex]?.key;
    this.updateHighlightboxContent(prevError, errorKey, this.showIndex);
    this.moveSuggestionBoxToError(this.currentErrorIndex);
  }
  moveSuggestionBoxToError(errorIndex) {
    const errorElement = document.querySelector(`.error-highlight[data-id="${errorIndex}"]`);
    if (errorElement) {
      errorElement.scrollIntoView({ behavior: "smooth", block: "center" });
      const rect = errorElement.getBoundingClientRect();
      const highlightbox = this.highlightboxWrapper.nativeElement;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      let left = rect.left + window.scrollX;
      let top = rect.bottom + window.scrollY;
      if (left + highlightbox.offsetWidth > viewportWidth) {
        left = viewportWidth - highlightbox.offsetWidth - 10;
      }
      if (top + highlightbox.offsetHeight > viewportHeight) {
        top = viewportHeight - highlightbox.offsetHeight - 10;
      }
      highlightbox.style.left = `${left}px`;
      highlightbox.style.top = `${top}px`;
      highlightbox.classList.add("show");
    }
  }
  // Helper function to wrap a string in a span with a class
  wrapWithSpan(text, className) {
    return `<span class="${className}">${text}</span>`;
  }
  highlightfromSummary(event) {
    if (this.isCitaionHighlightReady) {
      const highlighted = document.querySelector(".highlight");
      if (highlighted) {
        highlighted.classList.remove("highlight");
      }
      this.removeExistingHighlights();
      const target = event?.target;
      const value2 = target?.textContent?.trim().toLowerCase();
      if (this.citaitonHighlightArray.length) {
        const data = this.findMostSimilarMatch(value2, this.citaitonHighlightArray, "summary");
        if (data) {
          const matchingTexts = data?.optimizeTranscript;
          if (matchingTexts) {
            matchingTexts.forEach((text) => {
              this.optimized_transcrip_value.forEach((citaitonText) => {
                if (citaitonText) {
                  const innerText = citaitonText?.text?.changingThisBreaksApplicationSecurity.trim().toLowerCase().replace(/<span[^>]*>(.*?)<\/span>/g, "$1");
                  if (this.getCosineSimilarity(innerText, text.trim().toLowerCase()) > 0.5) {
                    const textAfterReplace = this.wrapWithSpan(innerText, "highlight");
                    citaitonText.text = this.domSanitizer.bypassSecurityTrustHtml(textAfterReplace);
                    target.innerHTML = `<span class="highlight">${target.textContent}</span>`;
                    const elementToScrollTo = document.querySelector(".doctorPatientConversation .highlight");
                    if (elementToScrollTo) {
                      elementToScrollTo.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                        // Aligns the element at the top of the scrollable area
                      });
                    }
                  }
                }
              });
            });
          }
        }
      }
    }
  }
  /**
  * Finds the most similar match using cosine similarity.
  * @param target - The text to compare.
  * @param array - Array of objects to search.
  * @param key - The key to compare (e.g., 'summary').
  * @returns The most similar object or null.
  */
  findMostSimilarMatch(target, array, key) {
    if (!target || !array || !key)
      return null;
    let mostSimilarItem = null;
    let highestScore = 0;
    array.forEach((item) => {
      const values = Array.isArray(item[key]) ? item[key] : [item[key]];
      values.forEach((value2) => {
        const text = value2?.trim().toLowerCase();
        if (text) {
          const similarityScore = this.getCosineSimilarity(target, text);
          if (similarityScore > highestScore) {
            highestScore = similarityScore;
            mostSimilarItem = item;
          }
        }
      });
    });
    return highestScore >= 0.7 ? mostSimilarItem : null;
  }
  /**
   * Computes the cosine similarity between two strings.
   * @param text1 - First string.
   * @param text2 - Second string.
   * @returns Cosine similarity score between 0 and 1.
   */
  getCosineSimilarity(text1, text2) {
    if (!text1 || !text2)
      return 0;
    const words1 = text1.split(/\s+/);
    const words2 = text2.split(/\s+/);
    const wordSet = /* @__PURE__ */ new Set([...words1, ...words2]);
    const vector1 = Array.from(wordSet).map((word) => words1.filter((w) => w === word).length);
    const vector2 = Array.from(wordSet).map((word) => words2.filter((w) => w === word).length);
    return (0, import_compute_cosine_similarity.default)(vector1, vector2);
  }
  removeExistingHighlights() {
    this.optimized_transcrip_value.forEach((citaitonText) => {
      if (citaitonText?.text) {
        const innerText = citaitonText.text.changingThisBreaksApplicationSecurity.replace(/<span[^>]*>(.*?)<\/span>/g, "$1");
        citaitonText.text = this.domSanitizer.bypassSecurityTrustHtml(innerText);
      }
    });
  }
  removeHighlighedSummary() {
    this.optimized_transcrip_value.forEach((data, index) => {
      if (data && data?.text?.changingThisBreaksApplicationSecurity) {
        const text = data?.text?.changingThisBreaksApplicationSecurity;
        const textAfterReplace = text.replace(/<span class="highlight">|<\/span>/g, "");
        this.optimized_transcrip_value[index].text = this.domSanitizer.bypassSecurityTrustHtml(textAfterReplace);
      }
    });
    const highlightedArray = Array.from(document.querySelectorAll(".highlight"));
    if (highlightedArray.length) {
      highlightedArray.forEach((el) => {
        const targetEl = el;
        if (targetEl.classList.contains("highlight")) {
          targetEl.classList.remove("highlight");
        }
      });
    }
  }
  ShowTranscript() {
    setTimeout(() => {
      this.isCitationOff = false;
      this.transcriptToggaled = !this.transcriptToggaled;
      this.removeHighlighedSummary();
      if (!this.transcriptToggaled) {
        this.removeHighlightAfterSummary();
      }
    }, 0);
  }
  // highlight transcript response end
  // show Edit Form
  showEditForm(isShowForm) {
    if (isShowForm) {
      this.dialogRef = this.modalService.open(this.editForm, {
        panelClass: "editPatientForm",
        width: "720px",
        disableClose: true
      });
    }
  }
  updatePatientDetails(patientDetails) {
    if (patientDetails) {
      this.patientFormService.updateExistingPatient(patientDetails).subscribe({
        next: (response) => {
          if (response && response?.status === 200) {
            this.patientData.name = response?.data?.name || null;
            this.patientData.avtar = response?.data?.avtar || null;
            this.patientData.city = response?.data?.city || null;
            this.patientData.country = response?.data?.country || null;
            this.patientData.blood = response?.data?.blood || null;
            this.patientData.height = response?.data?.height || null;
            this.patientData.weight = response?.data?.weight || null;
            this.patientData.age = response?.data?.age || null;
            this.patientData.gender = response?.data?.gender || null;
            this.patientData.state = response?.data?.location || null;
            this.patientData.patient_id = response?.data?.patient_id || null;
            this.patientData.id = response?.data?.id || null;
            this.dialogRef.close();
          }
        }
      });
    }
  }
  hideCitation(event) {
    this.isCitationOff = !this.isCitationOff;
  }
  enableSummaryEditable() {
    this.isSummaryEditable = true;
  }
  editOptimizeTranscript() {
    this.isOptimizeTranscriptEditable = true;
    this.dialogRef = this.modalService.open(this.editoptimizeTranscript, {
      width: "1200px",
      panelClass: "editoptimizeTranscript",
      height: "calc(100% - 100px)",
      autoFocus: false
    });
  }
  onSaveChanges(event, index) {
    const target = event.target;
    const textContent = target.textContent?.trim() || "";
    if (this.backupOptimizeData) {
      if (textContent) {
        this.backupOptimizeData[index].text = textContent;
      } else {
        this.backupOptimizeData.splice(index, 1);
      }
    }
  }
  closeOptimizeTranscriptEdit() {
    this.dialogRef.close();
  }
  saveOptimizeTranscriptOnEdit() {
    if (this.backupOptimizeData.length) {
      this.saveOptimizeTranscript(this.backupOptimizeData);
    }
  }
  editSummary() {
    this.isSummaryEditable = true;
    this.dialogRef = this.modalService.open(this.editSummaryModal, {
      width: "1200px",
      panelClass: "editSummary",
      height: "calc(100vh - 100px)",
      autoFocus: false
    });
    this.backupSummaryData = JSON.parse(JSON.stringify(this.summaryDataValue));
  }
  saveEditedSummary() {
    this.summaryDataValue = JSON.parse(JSON.stringify(this.summaryDataValue));
    this.isSummaryEditable = false;
    const payload = {
      transcription_id: this.transcripttion_id || this.selectedSession?.transcription_id,
      summary: JSON.stringify(this.summaryDataValue)
    };
    this.conversationService.saveEditSummary(payload).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this.update_summary(response.data);
          this.dialogRef.close();
        }
      }
    });
  }
  cancelEditSummary() {
    this.isSummaryEditable = false;
    this.summaryDataValue = JSON.parse(JSON.stringify(this.backupSummaryData));
    this.dialogRef.close();
  }
  filterTemplate(event) {
    let value2 = event.target.value;
    if (value2) {
      this.templateList = this.templateListBackup.filter((template) => template.name.toLowerCase().includes(value2.toLowerCase()));
    } else {
      this.templateList = this.templateListBackup;
    }
  }
  postPatientHistory() {
    const consultation_id = this.encryptionService.getDecryptedData("last_consultation_id");
    if (consultation_id) {
      const payload = {
        id: consultation_id
      };
      this.patientService.postMedicalHistory(payload).subscribe({
        next: (response) => {
          if (response && response?.status === 200) {
          }
        }
      });
    }
  }
  editNotes() {
    this.is_addNote = true;
    this.originalNotesValue = this.notesValue;
    this.tempNotesValue = this.notesValue;
  }
  cancelNotes() {
    this.notesValue = this.originalNotesValue;
    this.tempNotesValue = "";
    this.is_addNote = false;
    if (!this.notesValue) {
      this.hideNotesButton = true;
    }
  }
  openFeedbackForm() {
    this.feedbackData = this.selectedSession?.id;
    this.dialogRef = this.modalService.open(this.feedbackForm, {
      width: "500px",
      disableClose: true,
      data: { feedbackData: this.feedbackData }
    });
  }
  closeFeedbackForm() {
    this.dialogRef.close();
  }
  ngOnDestroy() {
    this.conversationService.isTranslate.update((prevValue) => prevValue = false);
    this.askAiService.askAIContext$.update((prevValue) => prevValue = this.askAiService.context.globalContext);
    this.askAiService.isTabEnable$.update((prevValue) => prevValue = false);
    this.destroy$.next();
    this.destroy$.complete();
    if (this.wsService.socket && this.wsService.socket.connected) {
      this.wsService.closeWebSocket();
    }
  }
};
_DrNewConversationComponent.\u0275fac = function DrNewConversationComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DrNewConversationComponent)(\u0275\u0275directiveInject(WebSocketService), \u0275\u0275directiveInject(MatDialog), \u0275\u0275directiveInject(PatientService), \u0275\u0275directiveInject(ConversationService), \u0275\u0275directiveInject(ToasterService), \u0275\u0275directiveInject(EncryptionService), \u0275\u0275directiveInject(NgZone), \u0275\u0275directiveInject(ActivatedRoute));
};
_DrNewConversationComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrNewConversationComponent, selectors: [["app-dr-home"]], viewQuery: function DrNewConversationComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c05, 7);
    \u0275\u0275viewQuery(_c12, 7);
    \u0275\u0275viewQuery(_c22, 5);
    \u0275\u0275viewQuery(_c3, 5);
    \u0275\u0275viewQuery(_c4, 7);
    \u0275\u0275viewQuery(_c5, 7);
    \u0275\u0275viewQuery(_c6, 7);
    \u0275\u0275viewQuery(_c7, 7);
    \u0275\u0275viewQuery(_c8, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.openAddNote = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.CreateSummaryToolbarModel = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.highlightboxWrapper = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.audioPlayer = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.editForm = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.editSummaryModal = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.feedbackForm = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.editoptimizeTranscript = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.progressComponent = _t.first);
  }
}, decls: 50, vars: 15, consts: [["progressstepper", ""], ["CreateSummaryToolbarModel", ""], ["highlightboxWrapper", ""], ["editPatientModal", ""], ["openAddNote", ""], ["editoptimizeTranscript", ""], ["editSummaryModal", ""], ["feedbackForm", ""], ["audioPlayer", ""], ["sessionMenu", "matMenu"], ["addNote", ""], [1, "dr-home", "h-100"], [1, "consulation", "d-block", "d-sm-block", "d-md-flex", "d-lg-flex", "d-xl-flex", "justify-content-between", "gap-0", "gap-sm-0", "gap-md-3", "lg-md-3", "flex-wrap", "flex-sm-wrap", "flex-md-nowrap", "flex-lg-nowrap", "flex-xl-nowrap", "h-100"], [1, "position-relative", "patient-profile", 3, "ngStyle"], [1, "dr-patient-profile"], [1, "collapse_btn", 3, "click"], [1, "transcript-generation", "my-2", "my-sm-2", "my-md-0", "my-lg-0", 3, "ngStyle"], [1, "dr-patient-session", "h-100"], [1, "progressStep", 3, "stepEmitter", "manualStepControl"], [3, "downloadBackupURL", "progressComponent"], [1, "patient-session-summary", 3, "isProgressBarShow"], [1, "btn-feedback", "d-flex", "align-items-center"], [1, "highlightboxWrapper"], [1, "toolBar", "d-flex", "align-items-center", "justify-content-between"], [1, "errorTag", "caption-bold"], [1, "paginationControl", "d-flex", "align-items-center"], [1, "count", "body"], [1, "highlightedCount", "body"], [1, "control"], [1, "controlBtn", 3, "click"], ["src", "../../../assets/icons/arrow-square-left.svg"], ["src", "../../../assets/icons/arrow-square-right.svg"], [1, "dismissbtn", "btn", "d-flex", "align-items-center", 3, "click"], ["src", "../../../assets/icons/close-circle.svg", 1, "me-2"], [1, "errorBody"], [1, "body-medium", "errorText", "m-0"], [1, "body-medium", "correctText", "m-0"], [1, "actionWrapper"], ["type", "text", "name", "changeSentence", "id", "changeSentence", "placeholder", "Change the sentence", 1, "changesentenceControl", "body"], [1, "changeCta", 3, "click"], ["src", "../../../assets/icons/dr-home/patient-session/Vector.svg", "alt", ""], [3, "showDetail", "showEditPatientForm", "patientData", "medicalHistory", "doctorData", "consultationData", "symptomsArray"], [3, "isTranscriptGenerated", "isFileUploadedAndRecorded", "downloadBackupURL", "progressComponent"], [1, "patient-session-summary"], [1, "session-transcript", "d-flex", "flex-column", "h-100"], [1, "session-summary", "d-flex", "flex-column", "h-100"], [1, "upper-heading", "d-flex", "align-items-center", "justify-content-between"], [1, "transcriptActionWrapper"], [1, "lower-heading", "flex-wrap", "flex-sm-wrap", "flex-md-nowrap", "flex-lg-nowrap"], [1, "summarySelectWrapper"], [3, "loaderType"], [1, "summary-btn"], ["id", "scroll_top_for_note", 1, "custom-scroll", "h-100", "overflow-auto"], [1, "p-3", "summary-wrapper"], [1, "text-center", "my-4"], [4, "ngIf"], [1, "mt-auto", "p-2"], [1, "optionList", "p-0"], [1, "btn", 3, "click", "disabled"], [1, "headline-medium", "mb-0"], ["src", "assets/icons/dr-summary/summary.svg", "alt", "summary"], [3, "valueChange", "value", "matTooltip"], [3, "value"], [1, "action-btn"], ["src", "assets/icons/rotate-left.svg", "alt", "copy", "matTooltip", "Regenerate Summary", 3, "click"], [1, "action-btn", 3, "click"], ["src", "assets/icons/document-copy.svg", "alt", "copy", "matTooltip", "Copy summary"], ["matTooltip", "Edit summary", 1, "action-btn", "editSummary", 3, "click"], ["src", "../../../assets/icons/edit.svg", "alt", "editSummary", "matTooltip", "Edit summary"], ["download", "", "matTooltip", "Download Report", 1, "action-btn", 3, "href"], ["src", "assets/icons/dr-summary/import.svg", "alt", "import"], [3, "loaderType", "lines"], [3, "emitHighlightedText", "summaryData"], ["class", "note-value", 4, "ngIf"], [1, "note-value"], ["class", "add-notes", 4, "ngIf"], [1, "add-notes"], [1, "header"], [1, "doctor"], [1, "name"], ["name", "add-notes", "cols", "4", 3, "input", "value"], [1, "d-flex", "justify-content-end", "align-items-center", "gap-2"], [1, "savebtn", 3, "click"], ["type", "button", 1, "cancel", 3, "click"], [2, "display", "flex", "gap", "16px", "margin-bottom", "12px"], [1, "edit"], ["src", "../../../assets/icons/edit.svg", "alt", "edit", "matTooltip", "Edit Notes", 3, "click"], [1, "delete"], ["src", "assets/icons/dr-home/patient-session/trash.svg", "alt", "trash", "matTooltip", "Remove Notes", 3, "click"], ["name", "add-notes", "cols", "4", "disabled", "", 3, "value"], [1, "time"], [1, "optionlistItem"], [1, "optioncta", 3, "click"], ["hidden", "", 1, "optioncta"], [1, "optioncta"], ["hidden", "", 1, "optioncta", 3, "click"], [1, "lower-heading"], [1, "headline-medium", 2, "color", "#A5666C", "padding", "12px 24px"], [1, "p-3"], ["src", "assets/icons/rotate-left.svg", "alt", "copy", 3, "click"], ["matTooltip", "Copy summary", 1, "action-btn", 3, "click"], ["src", "assets/icons/document-copy.svg", "alt", "copy"], ["download", "", 1, "action-btn", 3, "href"], [1, "p-3", "followUp-letter", 3, "contentEditable"], [1, "body"], [1, "body", 3, "innerHTML"], [1, "h-100", "overflow-auto", "custom-scroll", "output-container"], [1, "show-transcript", "h-100"], [1, "contentbody", "h-100"], [1, "noteBanner", "my-3"], [1, "optioncta", 3, "click", "disabled"], [1, "optioncta", 3, "disabled"], [1, "upper-heading", "d-flex", "justify-content-between", "align-items-center"], [1, ""], [1, "d-flex", "align-items-center", "justify-content-center", "me-2"], [1, "action_btn", 3, "click", "disabled"], ["src", "assets/icons/dr-summary/summary_active.svg", "alt", "summary_active"], [1, "sessionSelectWrapper"], [1, "play-pause", "d-flex", "align-items-center"], [1, "transcriptControlWrapper", "d-flex", "align-items-center", "flex-wrap"], [3, "valueChange", "ngModelChange", "compareWith", "ngModel"], [1, "count"], ["controls", "", 4, "ngIf"], ["class", "transcriptBtn", "matTooltip", "Download Audio", 4, "ngIf"], ["controls", ""], [3, "src"], ["matTooltip", "Download Audio", 1, "transcriptBtn"], ["download", "", 3, "href"], ["src", "assets/icons/dr-summary/import.svg"], [1, "audioWrapper", "d-flex", "align-items-center"], [1, "ctaWrapper", "d-flex", "items-center"], [1, "transcriptBtn", 3, "click", "ngClass"], [1, "subtitle-medium", "m-0", "transcript"], [1, "transcriptBtn", 3, "click", "ngClass", "disabled"], ["diameter", "20"], [1, "subtitle-medium", "m-0"], [1, "noteBannerText", "body-medium", "m-0"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "subtitle-medium", "title"], [1, "d-flex", "align-items-center"], ["matTooltip", "Edit Optimize Transcript", 1, "action-btn", "editSummary", "bg-transparent", "btn", 3, "click"], ["src", "../../../assets/icons/edit.svg", "alt", "edit optimize transcript"], [1, "subtitle-medium", "mb-0", "me-3"], ["color", "primary", 3, "change", "checked"], [1, "doctorPatientConversation", "p-0", "custom-scroll"], [1, "doctor", "mb-3"], [1, "speaker", "body", 3, "innerHTML", "hidden"], [1, "speaker", "body", 3, "innerHTML"], [1, "transcriptWrapper"], [3, "lines"], [1, "body", "transcript", "Originaltranscript", "custom-scroll"], [1, "btn", "transcriptCopy", 3, "click"], ["src", "assets/icons/document-copy.svg"], [1, "btn-feedback", "d-flex", "align-items-center", 3, "click"], ["src", "assets/icons/feedbackIcon.svg", "alt", "feedback", 1, "me-4"], [1, "subtitle-medium"], [1, "create-summary-model"], [1, "headline-medium"], [1, "cancel", 3, "click"], ["src", "../../../assets/icons/close.svg"], [1, "modalBody"], [1, "body-medium"], [1, "quickTemplateSelectionWrapper"], [1, "title", "body-medium"], [1, "quickTemplateSelection"], [1, "templateSelectionWrapper"], [1, "text-danger"], [1, "custom-form-field"], [1, "custom-form-control", 3, "ngModelChange", "selectionChange", "ngModel"], ["value", ""], [1, "body-medium", "mb-0"], [1, "recordingSelectionWrapper"], [1, "selectedRecording"], [1, "addRecordingBtn", 3, "matMenuTriggerFor"], ["xPosition", "before", 1, "session-menu"], [1, "header", 3, "click"], ["color", "primary", 3, "change", "disableRipple", "indeterminate", "checked"], [2, "max-height", "200px", "overflow-y", "auto"], ["mat-menu-item", ""], [1, "footer"], ["type", "button", 1, "cancel", "body", 3, "click"], ["type", "button", 1, "create", "d-flex", "align-items-center", 3, "click"], ["src", "../../../assets/icons/generatebtnstar.svg", "alt", ""], [1, "quickTemplatePill", 3, "selected"], [1, "quickTemplatePill", 3, "click"], [1, "templateName", "subtitle-medium", "mb-0"], [1, "item"], [1, "body", "mb-0"], ["src", "assets/icons/closeblue.svg", 3, "click"], ["mat-menu-item", "", 3, "click"], [1, "body", "m-0"], [3, "emitPatientDetails", "componentType", "patientDetails"], ["src", "../../../assets/icons/close.svg", "alt", "trash", "matTooltip", "Remove Notes", 3, "click"], ["color", "primary", 1, "custom-form-field", "w-100", "p-0"], ["name", "add-doctor", "id", "add-doctor", "placeholder", "Type your note here....", "matInput", "", 1, "formControl", "addnotesPlaceholder", "custom-scroll", 3, "ngModelChange", "input", "ngModel"], [1, "d-flex", "justify-content-end", "align-items-center", "gap-3", "mt-2"], ["type", "button", 1, "savebtn", 3, "click", "disabled"], [1, "editSummaryModalWrapper"], [1, "modal-header", "d-flex", "align-items-center", "justify-content-between"], [1, "btn", 3, "click"], ["src", "assets/icons/close.svg", "alt", "close"], [1, "modal-body", "custom-scroll"], [1, "contentWrapper"], [1, "modal-footer"], [1, "ctaWrapper"], [1, "btn", "cancel", 3, "click"], [1, "mb-0"], [1, "btn", "savebtn", 3, "click"], [1, "speaker", "body", 3, "innerHTML", "editable", "contentEditable"], [1, "speaker", "body", 3, "blur", "innerHTML", "contentEditable"], [3, "summaryData", "isEditable"], [1, "instructionWrapper"], [1, "body-bold"], [1, "instructionItem"], [1, "subtitle"], [1, "example"], [3, "closeFeedbackForm", "feedbackData"]], template: function DrNewConversationComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 12)(2, "div", 13);
    \u0275\u0275template(3, DrNewConversationComponent_Conditional_3_Template, 2, 5, "div", 14);
    \u0275\u0275elementStart(4, "button", 15);
    \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.collapse_btn = !ctx.collapse_btn);
    });
    \u0275\u0275template(5, DrNewConversationComponent_Conditional_5_Template, 2, 0, "span")(6, DrNewConversationComponent_Conditional_6_Template, 2, 0, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 16)(8, "div", 17)(9, "app-progress", 18, 0);
    \u0275\u0275listener("stepEmitter", function DrNewConversationComponent_Template_app_progress_stepEmitter_9_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.checkSteps($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, DrNewConversationComponent_Conditional_11_Template, 1, 2, "dr-patient-session", 19)(12, DrNewConversationComponent_Conditional_12_Template, 3, 4, "div", 20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(13, DrNewConversationComponent_Conditional_13_Template, 4, 0, "button", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, DrNewConversationComponent_ng_template_14_Template, 52, 8, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(16, "div", 22, 2)(18, "div", 23)(19, "span", 24);
    \u0275\u0275text(20, "Clarity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 25)(22, "div", 26);
    \u0275\u0275text(23);
    \u0275\u0275elementStart(24, "span", 27);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 28)(27, "button", 29);
    \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.prevError());
    });
    \u0275\u0275element(28, "img", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 29);
    \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.nextError());
    });
    \u0275\u0275element(30, "img", 31);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "button", 32);
    \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.hideSuggestionBox());
    });
    \u0275\u0275element(32, "img", 33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 34);
    \u0275\u0275element(34, "p", 35)(35, "p", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 37);
    \u0275\u0275element(37, "input", 38);
    \u0275\u0275elementStart(38, "button", 39);
    \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.updateTranscriptWithCorrection());
    });
    \u0275\u0275element(39, "img", 40);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(40, DrNewConversationComponent_ng_template_40_Template, 1, 2, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(42, DrNewConversationComponent_ng_template_42_Template, 20, 2, "ng-template", null, 4, \u0275\u0275templateRefExtractor)(44, DrNewConversationComponent_ng_template_44_Template, 18, 1, "ng-template", null, 5, \u0275\u0275templateRefExtractor)(46, DrNewConversationComponent_ng_template_46_Template, 49, 2, "ng-template", null, 6, \u0275\u0275templateRefExtractor)(48, DrNewConversationComponent_ng_template_48_Template, 1, 1, "ng-template", null, 7, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(11, _c9, ctx.collapse_btn ? "0px" : "400px"));
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx.collapse_btn ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.collapse_btn ? 5 : 6);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(13, _c9, ctx.collapse_btn ? "98%" : "calc(100% - 400px)"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("hide", ctx.summaryDataValue || !ctx.isTranscriptGenerated);
    \u0275\u0275property("manualStepControl", true);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx.isTranscriptGenerated ? 11 : 12);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.isFeedBackShow ? 13 : -1);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx.showIndex + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("/", ctx.totalError, "");
  }
}, dependencies: [
  SharedModule,
  NgClass,
  NgIf,
  NgStyle,
  DefaultValueAccessor,
  NgControlStatus,
  NgModel,
  MatInput,
  MatFormField,
  MatLabel,
  MatHint,
  MatSlideToggle,
  MatSelect,
  MatOption,
  MatTooltip,
  MatMenu,
  MatMenuItem,
  MatMenuTrigger,
  MatCheckbox,
  MatProgressSpinner,
  DatePipe,
  DrPatientSessionComponent,
  DrPatientProfileComponent,
  PatientFormComponent,
  MatDialogModule,
  SummaryComponent,
  ProgressComponent,
  SkeletonLoaderComponent,
  FeedbackAndRatingComponent,
  NotificationBannerComponent
], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .savebtn[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%], \n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .savebtn[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-home[_ngcontent-%COMP%] {\n  background-color: #fff;\n}\n@media screen and (max-width: 576px) {\n  .dr-home[_ngcontent-%COMP%] {\n    overflow-y: auto;\n    overflow-x: hidden;\n  }\n}\n.dr-home[_ngcontent-%COMP%]   .dr-patient-session[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  padding: 24px;\n  background-color: #F2F0F4;\n  height: 637px;\n  position: relative;\n}\n.dr-home[_ngcontent-%COMP%]   .dr-patient-session[_ngcontent-%COMP%]   .progressStep[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  background-color: #fff;\n  border-radius: 8px;\n  border: 4px solid #fff;\n  margin-bottom: 14px;\n}\n.dr-home[_ngcontent-%COMP%]   .dr-patient-session[_ngcontent-%COMP%]   .progressStep.hide[_ngcontent-%COMP%] {\n  display: none;\n}\n@media screen and (max-width: 568px) {\n  .dr-home[_ngcontent-%COMP%]   .consulation[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%] {\n    width: 100% !important;\n    margin-top: 40px;\n  }\n}\n@media screen and (max-width: 568px) {\n  .dr-home[_ngcontent-%COMP%]   .consulation[_ngcontent-%COMP%]   .transcript-generation[_ngcontent-%COMP%] {\n    width: 100% !important;\n  }\n}\n.dr-toolbar[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 12px;\n  left: 50%;\n  transform: translate(-50%);\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%] {\n  padding: 4px 8px;\n  border-radius: 8px;\n  background-color: #fff;\n  box-shadow: 0px 6px 12px 0px rgba(0, 0, 0, 0.1294117647);\n  border: 1px solid #e3dfe7;\n  gap: 6px;\n  display: flex;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .toolbarButton[_ngcontent-%COMP%] {\n  all: unset;\n  padding: 6px 8px;\n  cursor: pointer;\n  transition: all ease 0.5s;\n  border-radius: 4px;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .toolbarButton[_ngcontent-%COMP%]:hover {\n  background-color: rgba(185, 185, 185, 0.3019607843);\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {\n  background-color: #592de8;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%]:hover {\n  background-color: #4b1ce6;\n}\n  .session-menu .header {\n  padding: 0px 12px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n  .session-menu .header span {\n  font-size: 12px;\n  font-weight: 500;\n  color: #a5666c;\n}\n.templeteList[_ngcontent-%COMP%] {\n  height: 200px;\n  overflow-y: auto;\n}\n.create-summary-model[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #4121B3;\n}\n.create-summary-model[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 8px 8px 16px;\n  border-bottom: 1px solid #e3dfe7;\n  margin-bottom: 16px;\n}\n.create-summary-model[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  padding: 0px;\n  border-radius: 50%;\n  background-color: transparent;\n  border: none;\n  transition: all ease 0.5s;\n}\n.create-summary-model[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%]:hover {\n  background-color: rgba(0, 0, 0, 0.0784313725);\n}\n.create-summary-model[_ngcontent-%COMP%]   .quickTemplateSelectionWrapper[_ngcontent-%COMP%]   .quickTemplateSelection[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.create-summary-model[_ngcontent-%COMP%]   .quickTemplateSelectionWrapper[_ngcontent-%COMP%]   .quickTemplateSelection[_ngcontent-%COMP%]   .quickTemplatePill[_ngcontent-%COMP%] {\n  border: 2px solid #DBD6E1;\n  border-radius: 8px;\n  padding: 10px 18px;\n  width: fit-content;\n  background-color: transparent;\n}\n.create-summary-model[_ngcontent-%COMP%]   .quickTemplateSelectionWrapper[_ngcontent-%COMP%]   .quickTemplateSelection[_ngcontent-%COMP%]   .quickTemplatePill[_ngcontent-%COMP%]   .templateName[_ngcontent-%COMP%] {\n  color: #827198;\n}\n.create-summary-model[_ngcontent-%COMP%]   .quickTemplateSelectionWrapper[_ngcontent-%COMP%]   .quickTemplateSelection[_ngcontent-%COMP%]   .quickTemplatePill.selected[_ngcontent-%COMP%] {\n  border: 2px solid #4121B3;\n}\n.create-summary-model[_ngcontent-%COMP%]   .quickTemplateSelectionWrapper[_ngcontent-%COMP%]   .quickTemplateSelection[_ngcontent-%COMP%]   .quickTemplatePill.selected[_ngcontent-%COMP%]   .templateName[_ngcontent-%COMP%] {\n  color: #4121B3;\n}\n.create-summary-model[_ngcontent-%COMP%]   .templateSelectionWrapper[_ngcontent-%COMP%] {\n  margin: 18px 0;\n}\n.create-summary-model[_ngcontent-%COMP%]   .templateSelectionWrapper[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.create-summary-model[_ngcontent-%COMP%]   .templateSelectionWrapper[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.create-summary-model[_ngcontent-%COMP%]   .templateSelectionWrapper[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper.mdc-text-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.create-summary-model[_ngcontent-%COMP%]   .templateSelectionWrapper[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper.mdc-text-field--focused.mdc-text-field[_ngcontent-%COMP%] {\n  border: none !important;\n}\n.create-summary-model[_ngcontent-%COMP%]   .templateSelectionWrapper[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper[_ngcontent-%COMP%]   .mat-mdc-form-field-flex[_ngcontent-%COMP%]   .mat-mdc-form-field-infix[_ngcontent-%COMP%] {\n  padding: 0 !important;\n}\n.create-summary-model[_ngcontent-%COMP%]   .templateSelectionWrapper[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper[_ngcontent-%COMP%]   .mat-mdc-form-field-flex[_ngcontent-%COMP%]   .mat-mdc-form-field-infix[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.create-summary-model[_ngcontent-%COMP%]   .templateSelectionWrapper[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper[_ngcontent-%COMP%]   .mat-mdc-form-field-flex[_ngcontent-%COMP%]   .mat-mdc-form-field-infix[_ngcontent-%COMP%]   .mat-mdc-select[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 1px solid #DBD6E1 !important;\n  outline: none;\n  border-radius: 8px;\n  background: #FCFCFD;\n  padding: 10px 12px;\n  font-family: "Poppins", sans-serif;\n}\n.create-summary-model[_ngcontent-%COMP%]   .templateSelectionWrapper[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper[_ngcontent-%COMP%]   .mat-mdc-form-field-flex[_ngcontent-%COMP%]   .mat-mdc-form-field-infix[_ngcontent-%COMP%]   .mdc-floating-label.mat-mdc-floating-label[_ngcontent-%COMP%] {\n  color: #2B2532;\n  font-family: "Poppins", sans-serif;\n}\n.create-summary-model[_ngcontent-%COMP%]   .templateSelectionWrapper[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .mat-mdc-text-field-wrapper[_ngcontent-%COMP%]   .mat-mdc-form-field-flex[_ngcontent-%COMP%]   .mat-mdc-form-field-infix[_ngcontent-%COMP%]   .mat-mdc-input-element[_ngcontent-%COMP%]::placeholder {\n  color: #554864;\n  font-family: "Poppins", sans-serif;\n}\n.create-summary-model[_ngcontent-%COMP%]   .templateSelectionWrapper[_ngcontent-%COMP%]   .custom-form-field[_ngcontent-%COMP%]   .custom-form-control[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 1px solid #DBD6E1 !important;\n  outline: none;\n  border-radius: 8px;\n  background: #FCFCFD;\n  padding: 10px 12px;\n  font-size: 1.4rem !important;\n  font-weight: 400 !important;\n  color: #000 !important;\n}\n.create-summary-model[_ngcontent-%COMP%]   .recordingSelectionWrapper[_ngcontent-%COMP%]   .selectedRecording[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 18px;\n}\n.create-summary-model[_ngcontent-%COMP%]   .recordingSelectionWrapper[_ngcontent-%COMP%]   .selectedRecording[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%] {\n  border: 2px solid #4121B3;\n  color: #4121B3;\n  padding: 10px 18px;\n  border-radius: 8px;\n  width: fit-content;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.create-summary-model[_ngcontent-%COMP%]   .recordingSelectionWrapper[_ngcontent-%COMP%]   .addRecordingBtn[_ngcontent-%COMP%] {\n  border: none;\n  background-color: #F2F0F4;\n  width: 42px;\n  height: 50px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  color: #827198;\n  font-size: 18px;\n  font-weight: 500;\n}\n.create-summary-model[_ngcontent-%COMP%]   .modalBody[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.create-summary-model[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  padding: 8px;\n  gap: 8px;\n  border-top: 1px solid #e3dfe7;\n}\n.create-summary-model[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  color: #4121B3;\n  border: none;\n  background-color: transparent;\n}\n.create-summary-model[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .create[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  border-radius: 8px;\n  background-color: #4121b3;\n  color: #fff;\n  gap: 8px;\n  border: none;\n}\n.patient-session-summary[_ngcontent-%COMP%] {\n  background-color: #fff;\n  height: 100%;\n  border-radius: 8px;\n  display: flex;\n}\n.patient-session-summary.isProgressBarShow[_ngcontent-%COMP%] {\n  height: calc(100% - 90px);\n}\n@media screen and (max-width: 576px) {\n  .patient-session-summary[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%] {\n  flex: 1 0 50%;\n  border-right: 1px solid #e3dfe7;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e3dfe7;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  text-align: left;\n  color: #a5666c;\n  padding: 12px 24px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   .transcriptActionWrapper[_ngcontent-%COMP%] {\n  border-left: 1px solid #e3dfe7;\n  padding: 12px 24px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   .transcriptActionWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: none;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   .transcriptActionWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-right: 24px;\n  color: #a5666c;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e3dfe7;\n  display: flex;\n  justify-content: space-between;\n  padding: 12px 8px;\n  align-items: center;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summarySelectWrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summarySelectWrapper[_ngcontent-%COMP%]   mat-hint[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 4px;\n  left: 16px;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2b2532;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summarySelectWrapper[_ngcontent-%COMP%]   .count[_ngcontent-%COMP%] {\n  position: absolute;\n  background-color: #df3529;\n  font-size: 1rem;\n  font-weight: 700;\n  color: #fff;\n  padding: 1px 5px 0px 5px;\n  border-radius: 50%;\n  top: -9px;\n  right: -9px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summary-btn[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summary-btn[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  padding: 4px 6px;\n  background-color: #faf9fb;\n  border: none;\n  transition: all ease 0.5s;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summary-btn[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]:hover {\n  background-color: #f6ecff;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%] {\n  padding: 16px;\n  list-style: none;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%] {\n  padding-bottom: 8px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%]   .optioncta[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4b26d2;\n  text-align: left;\n  border: none;\n  background: transparent;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .summary-value[_ngcontent-%COMP%] {\n  height: 50vh;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .summary-value[_ngcontent-%COMP%]   .summary_data[_ngcontent-%COMP%] {\n  border: none;\n  resize: none;\n  padding: 16px;\n  border-radius: 8px;\n  background-color: #fff;\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .icd-code-value[_ngcontent-%COMP%], \n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .cpt-code-value[_ngcontent-%COMP%] {\n  padding: 16px;\n  border-radius: 8px;\n  background-color: #fff;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%] {\n  flex: 1 0 50%;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e3dfe7;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  text-align: left;\n  color: #a5666c;\n  padding: 12px 24px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   .action_btn[_ngcontent-%COMP%] {\n  border: none;\n  padding: 0px;\n  background-color: transparent;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e3dfe7;\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  padding: 12px 8px;\n  align-items: center;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .sessionSelectWrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .sessionSelectWrapper[_ngcontent-%COMP%]   mat-hint[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 4px;\n  left: 16px;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2b2532;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .sessionSelectWrapper[_ngcontent-%COMP%]   .count[_ngcontent-%COMP%] {\n  position: absolute;\n  background-color: #df3529;\n  font-size: 1rem;\n  font-weight: 700;\n  color: #fff;\n  padding: 1px 5px 0px 5px;\n  border-radius: 50%;\n  top: -9px;\n  right: -9px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 12px 24px;\n}\n@media screen and (max-width: 576px) {\n  .patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%] {\n    width: 100%;\n    display: block !important;\n    padding: 8px 0;\n  }\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .audioWrapper[_ngcontent-%COMP%] {\n  padding-right: 12px;\n  border-right: 1px solid #e3dfe7;\n  margin-right: 12px;\n}\n@media screen and (max-width: 576px) {\n  .patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .audioWrapper[_ngcontent-%COMP%] {\n    border-right: none;\n  }\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%] {\n  padding: 24px;\n  height: 100%;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%] {\n  border: 1px solid #eae7ee;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #faf9fb;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%] {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #a5666c;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2b2532;\n  padding: 8px;\n  border: 1px solid #eae7ee;\n  border-radius: 4px;\n  background-color: #faf9fb;\n  outline: none;\n  min-height: 100px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .doctorPatientConversation[_ngcontent-%COMP%] {\n  list-style: none;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%] {\n  padding: 16px;\n  list-style: none;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%] {\n  padding-bottom: 8px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%]   .optioncta[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4b26d2;\n  text-align: left;\n  border: none;\n  background: transparent;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%]   .optioncta[_ngcontent-%COMP%]:disabled {\n  color: #c4c4c4;\n}\n  mat-form-field .mat-mdc-text-field-wrapper {\n  height: 55px !important;\n}\n  mat-form-field .mat-mdc-form-field-infix {\n  padding: 8px 0px !important;\n  width: 220px !important;\n}\n  mat-form-field mat-select {\n  color: #a5666c !important;\n  font-size: 1.8rem !important;\n  font-weight: 500 !important;\n}\n.note-value[_ngcontent-%COMP%] {\n  padding: 16px;\n  border-radius: 8px;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%] {\n  border: 1px solid #eae7ee;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #faf9fb;\n  margin: 16px 0px;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%] {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #a5666c;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .copy[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .edit[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2b2532;\n  padding: 8px;\n  border: 1px solid #eae7ee;\n  border-radius: 4px;\n  background-color: #faf9fb;\n  outline: none;\n  min-height: 100px;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .savebtn[_ngcontent-%COMP%] {\n  border: none;\n  background-color: #4121B3;\n  color: #fff;\n  border-radius: 8px;\n  margin-top: 4px;\n  display: block;\n  margin-left: auto;\n}\n.collapse_btn[_ngcontent-%COMP%] {\n  position: absolute;\n  right: -18px;\n  top: 50%;\n  transform: translate(-50%);\n  background-color: #4121b3;\n  color: #fff;\n  height: 54px;\n  width: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  font-weight: 600;\n  border-top-right-radius: 8px;\n  border-bottom-right-radius: 8px;\n  border: none;\n  z-index: 9;\n}\n.add-notes[_ngcontent-%COMP%] {\n  border: 1px solid #eae7ee;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #faf9fb;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%] {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #a5666c;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.add-notes[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2b2532;\n  padding: 8px;\n  border: 1px solid #eae7ee;\n  border-radius: 4px;\n  background-color: #faf9fb;\n  outline: none;\n  min-height: 100px;\n}\n.add-notes[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.addnotesPlaceholder[_ngcontent-%COMP%] {\n  padding: 16px 0px 0px 0px;\n}\n.note-timestamp[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #9e9e9e;\n}\n.note-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n}\n.note-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #554864;\n  font-size: 1.4rem;\n  font-weight: 500;\n}\n.add-notes[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  border: none;\n  padding: 12px 0px 0px 0px;\n  margin-top: 22px;\n  resize: none;\n}\n.editable[_ngcontent-%COMP%] {\n  padding: 8px;\n  margin: 8px 0;\n  border: 1px solid #DBD6E1;\n  border-radius: 8px;\n  background: #FCFCFD;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 100%;\n  overflow-y: auto;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%] {\n  display: flex;\n}\n@media screen and (max-width: 576px) {\n  .editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .summary-wrapper[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow: auto;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .instructionWrapper[_ngcontent-%COMP%] {\n  flex: 0 0 400px;\n  padding: 10px;\n  background-color: #ECE4FC;\n  border-radius: 8px;\n  overflow: auto;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .savebtn[_ngcontent-%COMP%] {\n  background: #4121b3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  background: transparent;\n  padding: 8px 16px;\n  border-radius: 8px;\n  border: none;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121b3;\n}\n.transcriptBtn[_ngcontent-%COMP%] {\n  padding: 8px 18px;\n  border-radius: 64px;\n  border: 1px solid #EAE7EE;\n  color: #000;\n}\n.transcriptBtn.active[_ngcontent-%COMP%] {\n  background-color: #554864;\n  border: 1px solid #554864;\n  color: #fff;\n}\n.transcriptBtn[_ngcontent-%COMP%]:first-child {\n  margin-right: 6px;\n}\n.transcriptBtn[_ngcontent-%COMP%]:last-child {\n  margin-left: 6px;\n}\n.noteBanner[_ngcontent-%COMP%] {\n  background-color: #F5C6C5;\n  padding: 8px;\n  border-radius: 8px;\n}\n.noteBanner[_ngcontent-%COMP%]   .noteBannerText[_ngcontent-%COMP%] {\n  color: #DF3529;\n}\n.btn-feedback[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 50px;\n  right: 45px;\n  z-index: 1000;\n  background: linear-gradient(#725BAD, #271465);\n  box-shadow: 2px 4px 28px 0px rgba(0, 0, 0, 0.39);\n  color: #fff;\n  padding: 15px 18px;\n  border-radius: 8px;\n  border: none;\n}\n.blinking-cursor[_ngcontent-%COMP%] {\n  display: inline-block;\n  width: 1px;\n  background-color: black;\n  animation: _ngcontent-%COMP%_blink 1s steps(1) infinite;\n  vertical-align: bottom;\n}\n@keyframes _ngcontent-%COMP%_blink {\n  0%, 100% {\n    opacity: 1;\n  }\n  50% {\n    opacity: 0;\n  }\n}'] });
var DrNewConversationComponent = _DrNewConversationComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DrNewConversationComponent, [{
    type: Component,
    args: [{ selector: "app-dr-home", imports: [
      SharedModule,
      DrPatientSessionComponent,
      DrPatientProfileComponent,
      PatientFormComponent,
      MatDialogModule,
      SummaryComponent,
      ProgressComponent,
      SkeletonLoaderComponent,
      FeedbackAndRatingComponent,
      NotificationBannerComponent
    ], template: `<div class="dr-home h-100">\r
    <!-- <div class="row"> -->\r
    <div\r
        class="consulation d-block d-sm-block d-md-flex d-lg-flex d-xl-flex justify-content-between gap-0 gap-sm-0 gap-md-3 lg-md-3 flex-wrap flex-sm-wrap flex-md-nowrap flex-lg-nowrap flex-xl-nowrap h-100">\r
        <div class="position-relative patient-profile" [ngStyle]="{'width':collapse_btn?'0px':'400px'}">\r
            @if (!collapse_btn) {\r
            <div class="dr-patient-profile">\r
                <dr-patient-profile (showDetail)="showDetail($event)" [patientData]="patientData"\r
                    [medicalHistory]="medicalHistory" [doctorData]="doctorData" [consultationData]="consultationData"\r
                    [symptomsArray]="symptomsArray" (showEditPatientForm)="showEditForm($event)"></dr-patient-profile>\r
            </div>\r
            }\r
            <button class="collapse_btn" (click)="collapse_btn=!collapse_btn;">\r
                @if (collapse_btn) {\r
                <span>&#10097;</span>\r
                }@else {\r
                <span>&#10096;</span>\r
                }\r
            </button>\r
        </div>\r
        <div class="transcript-generation my-2 my-sm-2 my-md-0 my-lg-0"\r
            [ngStyle]="{'width':collapse_btn?'98%':'calc(100% - 400px)'}">\r
            <div class="dr-patient-session h-100">\r
                    <app-progress class="progressStep" [manualStepControl]="true" #progressstepper (stepEmitter)="checkSteps($event)" [class.hide]="summaryDataValue || !isTranscriptGenerated"></app-progress>\r
                @if(!isTranscriptGenerated){\r
                <dr-patient-session (isTranscriptGenerated)="checkAudioRecorded($event, false, false)"\r
                    [downloadBackupURL]="downloadableFileUrl"\r
                    (isFileUploadedAndRecorded)="isFileUploadedOrRecorded($event)" [progressComponent]="progressComponent"></dr-patient-session>\r
                }@else {\r
                <div class="patient-session-summary" [class.isProgressBarShow]="!summaryDataValue">\r
                    @if (summaryToggaled) {\r
                    @if(!isreferralLetter){\r
                    <div class="session-summary  d-flex flex-column h-100 ">\r
                        <header>\r
                            <div class="upper-heading d-flex align-items-center justify-content-between">\r
                                <h1>Output</h1>\r
\r
                                @if(transcriptToggaled){\r
                                <div class="transcriptActionWrapper">\r
                                    <button class="btn" (click)="ShowTranscript()" [disabled]="!is_summary_available">\r
                                        <p class="headline-medium mb-0">Transcript</p>\r
                                        <img src="assets/icons/dr-summary/summary.svg" alt="summary">\r
                                    </button>\r
                                </div>\r
                                }\r
                            </div>\r
                            <div class="lower-heading flex-wrap flex-sm-wrap flex-md-nowrap flex-lg-nowrap">\r
                                @if(summaryDataValue){\r
                                    <div class="summarySelectWrapper">\r
                                        <mat-form-field>\r
                                            <mat-select (valueChange)="getSelectedSummary($event)" [value]="selectedSummary"\r
                                                [matTooltip]="selectedPrompt">\r
                                                @for (items of summaryDataList; track items) {\r
                                                <mat-option [value]="items">\r
                                                    <span>{{items === 'Summary' && selectedPrompt ? selectedPrompt :\r
                                                        items}}</span>\r
                                                </mat-option>\r
                                                }\r
                                            </mat-select>\r
                                        </mat-form-field>\r
                                        <mat-hint>{{selectedSession?.created_at ? (selectedSession?.created_at) :\r
                                            '--'}}</mat-hint>\r
                                        <!-- <span class="count">{{summaryDataList.length}}</span> -->\r
                                    </div>\r
                                }@else{\r
                                    <app-skeleton-loader [loaderType]="'sessionList'"></app-skeleton-loader>\r
                                }\r
                                <div class="summary-btn">\r
\r
                                    @if (selectedSummary==='Summary' && summaryDataValue) {\r
                                    <button class="action-btn"><img src="assets/icons/rotate-left.svg"\r
                                            (click)="Re_Generate_Summary()" alt="copy"\r
                                            matTooltip="Regenerate Summary"></button>\r
                                    <button class="action-btn" (click)="copyToClipboard('main .summary-wrapper')"><img\r
                                            src="assets/icons/document-copy.svg" alt="copy"\r
                                            matTooltip="Copy summary"></button>\r
                                    <button class="action-btn editSummary" (click)="editSummary()"\r
                                        matTooltip="Edit summary">\r
                                        <img src="../../../assets/icons/edit.svg" alt="editSummary"\r
                                            matTooltip="Edit summary">\r
                                    </button>\r
\r
                                    <a [href]="report_url || null" download class="action-btn"\r
                                        matTooltip="Download Report"><img src="assets/icons/dr-summary/import.svg"\r
                                            alt="import"></a>\r
\r
                                    }\r
                                </div>\r
                            </div>\r
                        </header>\r
                        <div class="custom-scroll h-100 overflow-auto" id="scroll_top_for_note">\r
                            <main>\r
                                @if (selectedSummary==='Summary') {\r
                                <div class="p-3 summary-wrapper">\r
                                    @if(!summaryDataValue){\r
                                        <app-skeleton-loader [loaderType]="'summary'" [lines]="5"></app-skeleton-loader>\r
                                    }@else {\r
                                        <ng-container>\r
                                            <app-summary [summaryData]="summaryDataValue"\r
                                                (emitHighlightedText)="highlightfromSummary($event)"></app-summary>\r
                                        </ng-container>\r
                                    }\r
                                </div>\r
                                }\r
                                @if (selectedSummary==='ICD Code') {\r
                                <h2 class="text-center my-4">Coming Soon</h2>\r
                                }\r
                                @if (selectedSummary==='CPT Code') {\r
                                <h2 class="text-center my-4">Coming Soon</h2>\r
                                }\r
                            </main>\r
                            <ng-container *ngIf="hideNotesForm">\r
                                <div class="note-value" *ngIf="is_addNote || notesValue">\r
                                    <div class="add-notes" *ngIf="is_addNote">\r
                                        <div class="header">\r
                                            <div class="doctor">\r
                                                <div class="name"><span>Doctor\u2019s Note</span></div>\r
                                            </div>\r
                                        </div>\r
                                        <textarea name="add-notes" [value]="tempNotesValue"\r
                                            (input)="getNotesvalue($event)" cols="4"></textarea>\r
                                        <!-- <p class="time">{{ currentTime | date: 'hh:mm a' }}</p> -->\r
\r
                                        <div class="d-flex justify-content-end align-items-center gap-2">\r
                                            <button class="savebtn" (click)="sendNotes()">Save</button>\r
                                            <button class="cancel" type="button" (click)="cancelNotes()">Cancel</button>\r
                                        </div>\r
                                    </div>\r
                                    <div class="add-notes" *ngIf="!is_addNote && notesValue">\r
                                        <div class="header">\r
                                            <div class="doctor">\r
                                                <div class="name"><span>Doctor\u2019s Note</span></div>\r
                                            </div>\r
                                            <div style="display: flex; gap: 16px; margin-bottom: 12px;">\r
                                                <div class="edit">\r
                                                    <img src="../../../assets/icons/edit.svg" alt="edit"\r
                                                        (click)="editNotes()" matTooltip="Edit Notes">\r
                                                </div>\r
                                                <div class="delete">\r
                                                    <img src="assets/icons/dr-home/patient-session/trash.svg"\r
                                                        alt="trash" (click)="deleteNotes()" matTooltip="Remove Notes">\r
                                                </div>\r
                                            </div>\r
                                        </div>\r
                                        <textarea [value]="notesValue" name="add-notes" cols="4" disabled></textarea>\r
                                        <p class="time">{{ currentTime | date: 'EEE MMM d, y, hh:mma' }}</p>\r
                                    </div>\r
                                </div>\r
                            </ng-container>\r
                        </div>\r
                        <footer class="mt-auto p-2">\r
                            @if (summaryDataValue) {\r
                                <ul class="optionList p-0">\r
                                    @if (hideNotesButton) {\r
                                    <li class="optionlistItem">\r
                                        <button class="optioncta" (click)="scroll_top('')">Add note</button>\r
                                    </li>\r
                                    }\r
                                    <li class="optionlistItem">\r
                                        <button class="optioncta" (click)="Start_New_Session()">Start New\r
                                            Recording</button>\r
                                    </li>\r
                                    <li class="optionlistItem">\r
                                        @if(!referralLetterData){\r
                                        <button class="optioncta" (click)="GenerateReferralLetter()" hidden>Generate\r
                                            Follow-up\r
                                            Letter</button>\r
                                        }@else {\r
                                        <button class="optioncta" (click)="isreferralLetter = true;">Show Follow-up\r
                                            Letter </button>\r
                                        }\r
                                    </li>\r
                                </ul>\r
                            }\r
                        </footer>\r
                    </div>\r
                    }@else {\r
                    <div class="session-summary  d-flex flex-column h-100 ">\r
                        <header>\r
                            <div class="upper-heading d-flex align-items-center justify-content-between">\r
                                <h1>Output</h1>\r
                                @if(transcriptToggaled){\r
                                <div class="transcriptActionWrapper">\r
                                    <button class="btn" (click)="ShowTranscript()" [disabled]="!is_summary_available">\r
                                        <p class="headline-medium mb-0">Transcript</p>\r
                                        <img src="assets/icons/dr-summary/summary.svg" alt="summary">\r
                                    </button>\r
                                </div>\r
                                }\r
                            </div>\r
                            <div class="lower-heading">\r
                                <div class="summarySelectWrapper">\r
                                    <p class="headline-medium" style="color: #A5666C; padding: 12px 24px;">Follow-up\r
                                        Letter</p>\r
                                </div>\r
                                <div class="summary-btn">\r
\r
                                    @if (selectedSummary==='Summary') {\r
                                    <button class="action-btn"><img src="assets/icons/rotate-left.svg"\r
                                            (click)="GenerateReferralLetter()" alt="copy"></button>\r
                                    <button class="action-btn" (click)="copyToClipboard('main .followUp-letter')"\r
                                        matTooltip="Copy summary"><img src="assets/icons/document-copy.svg"\r
                                            alt="copy"></button>\r
\r
                                    @if(!referralLetterData){\r
                                    @if((selectedPromptId === 28 || selectedPrompt === 'medical discharge summary') ||\r
                                    (selectedPromptId === 29 || selectedPrompt === 'medical summary imcu' )){\r
\r
                                    <button class="action-btn" (click)="dowanloadPdf()">\r
                                        <img src="assets/icons/dr-summary/import.svg" alt="import">\r
                                    </button>\r
                                    }@else{\r
                                    <a [href]="report_url || null" download class="action-btn"><img\r
                                            src="assets/icons/dr-summary/import.svg" alt="import"></a>\r
                                    }\r
                                    }\r
                                    }\r
                                </div>\r
                            </div>\r
                        </header>\r
                        <div class="custom-scroll h-100 overflow-auto" id="scroll_top_for_note">\r
                            <main>\r
                                @if(referralLetterData){\r
                                <div class="p-3">\r
                                    <div class="p-3 followUp-letter" [contentEditable]="true">\r
                                        <p class="body">To</p>\r
                                        <p class="body">[Doctor Name]</p>\r
                                        <div [innerHTML]="referralLetterData.value.replace('Your Doctor', authService.userData$().full_name) || referralLetterData.value.replace('Your Name', authService.userData$().full_name)"\r
                                            class="body"></div>\r
                                        <p class="body">Best regards,</p>\r
                                        <p class="body">{{authService.userData$().full_name}}</p>\r
                                    </div>\r
                                </div>\r
                                }\r
                            </main>\r
                        </div>\r
                        <footer class="mt-auto p-2">\r
                            <ul class="optionList p-0">\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta" (click)="isreferralLetter = false;">Show Summary</button>\r
                                </li>\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta" (click)="Start_New_Session()">Start New\r
                                        Recording</button>\r
                                </li>\r
\r
                            </ul>\r
                        </footer>\r
                    </div>\r
                    }\r
\r
                    }\r
\r
                    @if(!transcriptToggaled){\r
                    <div class="session-transcript d-flex flex-column h-100">\r
                         @if(notificationBannerService.isShowNotification()){\r
                            <app-notification-banner></app-notification-banner>\r
                        }@else {\r
                            <header>\r
                            <div class="upper-heading d-flex justify-content-between align-items-center">\r
                                <!-- <div class="row"> -->\r
                                <div class="">\r
                                    <h1>Transcript</h1>\r
                                </div>\r
                                <div class="d-flex align-items-center justify-content-center me-2">\r
                                    <button class="action_btn" (click)="ShowTranscript()"\r
                                        [disabled]="!is_summary_available">\r
                                        @if (summaryToggaled) {\r
                                        <img src="assets/icons/dr-summary/summary_active.svg" alt="summary_active">\r
                                        }@else {\r
                                        <img src="assets/icons/dr-summary/summary.svg" alt="summary">\r
                                        }\r
                                    </button>\r
                                </div>\r
                                <!-- </div> -->\r
                            </div>\r
                            <div class="lower-heading">\r
                                @if(sessionList.length > 0){\r
                                    <div class="sessionSelectWrapper">\r
                                        <mat-form-field>\r
                                            <mat-select (valueChange)="getSelectedSession($event)"\r
                                                [compareWith]="compareObjects" [(ngModel)]="selectedSession">\r
                                                @for (session of sessionList; track session) {\r
                                                <mat-option [value]="session">\r
                                                    <span>{{session?.session_id}}</span>\r
                                                </mat-option>\r
                                                }\r
                                            </mat-select>\r
                                        </mat-form-field>\r
                                        <mat-hint>{{selectedSession?.created_at ?\r
                                            (selectedSession?.created_at):'--'}}</mat-hint>\r
                                        <span class="count">{{sessionList.length}}</span>\r
                                    </div>\r
                                }@else {\r
                                    <app-skeleton-loader [loaderType]="'sessionList'"></app-skeleton-loader>\r
                                }\r
                                \r
                                @if (summaryToggaled) {\r
                                <div class="play-pause d-flex align-items-center">\r
                                    @if (file_url) {\r
                                    <audio controls #audioPlayer *ngIf="file_url">\r
                                        <source [src]="file_url">\r
                                    </audio>\r
                                    <button class="transcriptBtn" matTooltip="Download Audio" *ngIf="file_url">\r
                                        <a download [href]="file_url">\r
                                            <img src="assets/icons/dr-summary/import.svg" />\r
                                        </a>\r
                                    </button>\r
                                    }\r
                                </div>\r
                                }\r
                                <!-- @else { -->\r
                                @if (!summaryToggaled) {\r
                                <div class="transcriptControlWrapper d-flex align-items-center flex-wrap">\r
                                    <div class="audioWrapper d-flex align-items-center">\r
                                        <audio controls #audioPlayer>\r
                                            <source [src]="file_url" />\r
                                        </audio>\r
                                        <button class="transcriptBtn" matTooltip="Download Audio" *ngIf="file_url">\r
                                            <a download [href]="file_url">\r
                                                <img src="assets/icons/dr-summary/import.svg" />\r
                                            </a>\r
                                        </button>\r
                                    </div>\r
                                    <div class="ctaWrapper d-flex items-center">\r
                                        <button class="transcriptBtn" (click)="transcriptType('original')"\r
                                            [ngClass]="transcriptOption==='original'?'active':''">\r
                                            <p class="subtitle-medium m-0 transcript">Original</p>\r
                                        </button>\r
                                        <button class="transcriptBtn" (click)="transcriptType('optimised')"\r
                                            [ngClass]="transcriptOption==='optimised'?'active':''"\r
                                            [disabled]="!optimized_transcrip_value">\r
                                            @if(!optimized_transcrip_value && !optimizeTranscriptFailed){\r
                                            <mat-spinner diameter="20"></mat-spinner>\r
                                            }@else {\r
                                            <p class="subtitle-medium m-0">\r
                                                Optimised with AI\r
                                            </p>\r
                                            }\r
                                        </button>\r
                                    </div>\r
                                </div>\r
                                }\r
                            </div>\r
                        </header>\r
                        }\r
                        \r
                        <main class="h-100 overflow-auto custom-scroll output-container">\r
                            <div class="show-transcript h-100">\r
                                <div class="contentbody h-100">\r
                                    @if(isHasError){\r
                                    <div class="noteBanner my-3">\r
                                        <p class="noteBannerText body-medium m-0">We are unable to process your audio\r
                                            due to the presence of silence or disturbances, which prevent successful\r
                                            processing.</p>\r
                                    </div>\r
                                    }\r
                                    @if (transcriptOption==='optimised') {\r
                                    <div class="d-flex align-items-center justify-content-between">\r
                                        <p class="subtitle-medium title">Optimised Transcript</p>\r
                                        <div class="d-flex align-items-center">\r
                                            <ng-container>\r
                                                <button class="action-btn editSummary bg-transparent btn"\r
                                                    matTooltip="Edit Optimize Transcript"\r
                                                    (click)="editOptimizeTranscript()">\r
                                                    <img src="../../../assets/icons/edit.svg"\r
                                                        alt="edit optimize transcript">\r
                                                </button>\r
                                            </ng-container>\r
                                            <ng-container>\r
                                                <p class="subtitle-medium mb-0 me-3">Timestamp</p>\r
                                                <mat-slide-toggle color="primary" (change)="hideCitation($event)"\r
                                                    [checked]="isCitationOff"></mat-slide-toggle>\r
                                            </ng-container>\r
                                        </div>\r
                                    </div>\r
                                    @if (optimized_transcrip_value) {\r
                                    <ul class="doctorPatientConversation p-0 custom-scroll">\r
                                        @for (item of optimized_transcrip_value; track $index) {\r
                                        <li class="doctor mb-3">\r
                                            @if(item.start){\r
                                            <p class="speaker body" [innerHTML]="item.start" [hidden]="!isCitationOff">\r
                                            </p>\r
                                            }\r
                                            @if(item.text){\r
                                            <p class="speaker body" [innerHTML]="item.text"></p>\r
                                            }\r
                                        </li>\r
                                        }\r
                                    </ul>\r
                                    }\r
                                    }@else {\r
                                        @if(transcript_value){\r
                                            <div class="transcriptWrapper">\r
                                                <p class="subtitle-medium title">Transcript</p>\r
                                                <p class="body transcript Originaltranscript custom-scroll">{{transcript_value}}\r
                                                </p>\r
                                                <button class="btn transcriptCopy" (click)="copyTranscript()">\r
                                                    <img src="assets/icons/document-copy.svg" />\r
                                                </button>\r
                                            </div>\r
                                        }@else {\r
                                            <app-skeleton-loader [lines]="10"></app-skeleton-loader>\r
                                        }\r
                                    }\r
                                </div>\r
                            </div>\r
                        </main>\r
                        <footer class="mt-auto p-2">\r
                            <ul class="optionList p-0">\r
                                @if(optimized_transcrip_value){\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta" (click)="retryTranscript()"\r
                                        [disabled]="!optimized_transcrip_value || !file_url">Regenerate\r
                                        Transcript</button>\r
                                </li>\r
                                }\r
                                @if(optimizeTranscriptFailed){\r
                                }\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta" (click)="retryOptimizeTranscript()"\r
                                        [disabled]="retryCount > 1">Regenerate Optimize Transcript</button>\r
                                </li>\r
                                <li class="optionlistItem">\r
                                    @if (is_summary_available) {\r
                                    @if (summaryToggaled) {\r
                                    <button class="optioncta" (click)="Re_Generate_Summary()">Regenerate\r
                                        Summary</button>\r
                                    }@else {\r
                                    <button class="optioncta" (click)="Show_Summary()">Show Summary</button>\r
                                    }\r
                                    }@else {\r
                                    <button class="optioncta" (click)="Generate_Summary()"\r
                                        [disabled]="!optimized_transcrip_value">Generate Summary</button>\r
                                    }\r
\r
                                </li>\r
\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta" (click)="Start_New_Session()"\r
                                        [disabled]="!optimized_transcrip_value">Start New Recording</button>\r
                                </li>\r
                            </ul>\r
                        </footer>\r
\r
                    </div>\r
\r
                    }\r
\r
\r
                </div>\r
\r
                }\r
            </div>\r
        </div>\r
\r
    </div>\r
    @if(isFeedBackShow){\r
    <button class="btn-feedback d-flex align-items-center" (click)="openFeedbackForm()">\r
        <img src="assets/icons/feedbackIcon.svg" alt="feedback" class="me-4"><span class="subtitle-medium">Share your feedback</span>\r
    </button>\r
    }\r
</div>\r
\r
\r
\r
\r
<!-- Generate Summary popup -->\r
<ng-template #CreateSummaryToolbarModel let-message>\r
    <div class="create-summary-model">\r
        <div class="header">\r
            <div class="headline-medium">{{is_summary_available ? 'Regenerate Summary': 'Create summary'}}</div>\r
            <button class="cancel" (click)="cancelSummary()"><img src="../../../assets/icons/close.svg"></button>\r
        </div>\r
        <div class="modalBody">\r
            <p class="body-medium">\r
                @if(is_summary_available){\r
                It looks like you've already created a summary. Are you sure you want to regenerate it? If yes,\r
                please\r
                select\r
                the template and recording to proceed.\r
                }@else {\r
                Sure! It seems like there isn't a summary created yet. Could you please fill out the form to create\r
                one?\r
                }\r
            </p>\r
            <div class="quickTemplateSelectionWrapper">\r
                <p class="title body-medium">Quick Template Selection</p>\r
                <div class="quickTemplateSelection">\r
                    @if(quickTemplateSelection.length > 0){\r
                    @for(template of quickTemplateSelection; track $index){\r
                    <button class="quickTemplatePill" (click)="selectQuickTemplate(template.id)" [class.selected]="selectedPromptId === template.id">\r
                        <p class="templateName subtitle-medium mb-0">{{((template.name || template.key) === 'Prose Template') ? 'Descriptive' : (template.name || template.key)}}</p>\r
                    </button>\r
                    }\r
                    }\r
                </div>\r
            </div>\r
            <div class="templateSelectionWrapper">\r
                <p class="title body-medium">Template Selected <span class="text-danger">*</span></p>\r
                <mat-form-field class="custom-form-field">\r
                    <mat-select class="custom-form-control" [(ngModel)]="selectedPromptId"\r
                        (selectionChange)="getSelectedTemp($event.value)">\r
                        <mat-option value="">\r
                            <p class="body-medium mb-0">Select Template</p>\r
                        </mat-option>\r
                        @for (template of templateList; track template) {\r
                        <mat-option [value]="template.id">\r
                            <p class="body-medium mb-0">{{((template.name || template.key) === 'Prose Template') ? 'Descriptive' : (template.name || template.key)}}</p>\r
                        </mat-option>\r
                        }\r
                    </mat-select>\r
                </mat-form-field>\r
            </div>\r
            <div class="recordingSelectionWrapper">\r
                <p class="title body-medium">Select Recording <span class="text-danger">*</span></p>\r
                <div class="selectedRecording">\r
                    @for (item of sessionList; track $index) {\r
                    @if(item?.selected){\r
                    <div class="item">\r
                        <p class="body mb-0">{{item?.session_id.split('_')[0]}}</p><img src="assets/icons/closeblue.svg"\r
                            (click)="remove(item, 'session')">\r
                    </div>\r
                    }\r
                    }\r
                    <button class="addRecordingBtn" [matMenuTriggerFor]="sessionMenu">+</button>\r
                </div>\r
                <mat-menu #sessionMenu="matMenu" class="session-menu" xPosition="before">\r
                    <div class="header" (click)="$event.stopPropagation()">\r
                        <span>Select All</span>\r
                        <mat-checkbox color="primary" [disableRipple]="true" [indeterminate]="isIndeterminate()"\r
                            [checked]="isAllChecked()" (change)="toggleAll($event)"></mat-checkbox>\r
                    </div>\r
                    <div style="max-height: 200px;overflow-y: auto;">\r
                        @for (session of sessionList; track session; let index = $index) {\r
                        <button mat-menu-item (click)="$event.stopPropagation()">\r
                            <mat-checkbox [checked]="session?.selected" (change)="getSelectedSess($event, index)"\r
                                color="primary">\r
                                <p class="body m-0">{{ session.session_id }}</p>\r
                            </mat-checkbox>\r
                        </button>\r
                        }\r
                    </div>\r
                </mat-menu>\r
            </div>\r
        </div>\r
        <div class="footer">\r
            <button class="cancel body" type="button" (click)="clearAll()">Clear All</button>\r
            <button class="create d-flex align-items-center" type="button" (click)="Create()">\r
                <img src="../../../assets/icons/generatebtnstar.svg" alt="">Go</button>\r
        </div>\r
    </div>\r
</ng-template>\r
\r
\r
<!-- Error Detection Box -->\r
<div #highlightboxWrapper class="highlightboxWrapper">\r
    <div class="toolBar d-flex align-items-center justify-content-between">\r
        <span class="errorTag caption-bold">Clarity</span>\r
        <div class="paginationControl d-flex align-items-center">\r
            <div class="count body">{{this.showIndex + 1}}<span class="highlightedCount body">/{{totalError}}</span>\r
            </div>\r
            <div class="control">\r
                <button class="controlBtn" (click)="prevError()">\r
                    <img src="../../../assets/icons/arrow-square-left.svg" />\r
                </button>\r
                <button class="controlBtn" (click)="nextError()">\r
                    <img src="../../../assets/icons/arrow-square-right.svg" />\r
                </button>\r
            </div>\r
        </div>\r
        <button class="dismissbtn btn d-flex align-items-center" (click)="hideSuggestionBox()">\r
            <img src="../../../assets/icons/close-circle.svg" class="me-2" />\r
            <!-- <p class="dismiss-text body m-0">Dismiss</p> -->\r
        </button>\r
    </div>\r
    <div class="errorBody">\r
        <p class="body-medium errorText m-0"></p>\r
        <p class="body-medium correctText m-0"></p>\r
    </div>\r
\r
    <div class="actionWrapper">\r
        <input type="text" name="changeSentence" id="changeSentence" class="changesentenceControl body"\r
            placeholder="Change the sentence">\r
        <button class="changeCta" (click)="updateTranscriptWithCorrection()">\r
            <img src="../../../assets/icons/dr-home/patient-session/Vector.svg" alt="">\r
        </button>\r
    </div>\r
</div>\r
\r
\r
<!-- Edit patient Details popup -->\r
<ng-template #editPatientModal>\r
    <app-patient-form [componentType]="'ModalForm'" [patientDetails]="patientData"\r
        (emitPatientDetails)="updatePatientDetails($event)"></app-patient-form>\r
</ng-template>\r
\r
\r
<!-- Add Notes popup -->\r
<ng-template #openAddNote let-message>\r
    <div class="add-notes">\r
        <div class="header">\r
            <div class="doctor">\r
                <div class="">\r
                    <h3>Add Note</h3>\r
                </div>\r
            </div>\r
            <div style="display: flex; gap: 16px; margin-bottom: 12px;">\r
                <div class="delete">\r
                    <img src="../../../assets/icons/close.svg" alt="trash" (click)="deleteNotes()"\r
                        matTooltip="Remove Notes">\r
                </div>\r
            </div>\r
        </div>\r
        <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
            <mat-label> Add Note</mat-label>\r
            <textarea name="add-doctor" id="add-doctor" class="formControl addnotesPlaceholder custom-scroll"\r
                [(ngModel)]="currentNote" (input)="getNotesvalue($event)" #addNote placeholder="Type your note here...."\r
                matInput>\r
          </textarea>\r
        </mat-form-field>\r
        <div class="d-flex justify-content-end align-items-center gap-3 mt-2">\r
            <button class="cancel" type="button" (click)="close()">Cancel</button>\r
            <button class="savebtn" type="button" (click)="sendNotes()"\r
                [disabled]="currentNote ? false :true">Save</button>\r
        </div>\r
\r
    </div>\r
</ng-template>\r
\r
<!-- edit optimize transcript -->\r
\r
\r
<ng-template #editoptimizeTranscript>\r
    <div class="editSummaryModalWrapper">\r
        <header class="modal-header d-flex align-items-center justify-content-between">\r
            <p class="headline-medium">Edit Optimize Transcript</p>\r
            <button class="btn" (click)="closeOptimizeTranscriptEdit()">\r
                <img src="assets/icons/close.svg" alt="close">\r
            </button>\r
        </header>\r
        <main class="modal-body custom-scroll">\r
            <div class="contentWrapper">\r
                <div class="p-3 summary-wrapper">\r
                    @if (backupOptimizeData) {\r
                    <ul class="doctorPatientConversation p-0 custom-scroll">\r
                        @for (item of backupOptimizeData; track $index; let mainIndex = $index) {\r
                        <li class="doctor mb-3">\r
                            @if(item.start){\r
                            <p class="speaker body" [innerHTML]="item.start" [hidden]="!isCitationOff">\r
                            </p>\r
                            }\r
                            @if(item.text){\r
                            <p class="speaker body" [innerHTML]="item.text"\r
                                [class.editable]="isOptimizeTranscriptEditable"\r
                                [contentEditable]="isOptimizeTranscriptEditable"\r
                                (blur)="onSaveChanges($event, mainIndex)"></p>\r
                            }\r
                        </li>\r
                        }\r
                    </ul>\r
                    }\r
                </div>\r
            </div>\r
\r
        </main>\r
        <footer class="modal-footer">\r
            <div class="ctaWrapper">\r
\r
                <button class="btn cancel" (click)="closeOptimizeTranscriptEdit()">\r
                    <p class="mb-0">Cancel</p>\r
                </button>\r
                <button class="btn savebtn" (click)="saveOptimizeTranscriptOnEdit()">\r
                    <p class="mb-0">Save</p>\r
                </button>\r
            </div>\r
        </footer>\r
    </div>\r
</ng-template>\r
\r
<!-- edit clinical Summary -->\r
\r
<ng-template #editSummaryModal>\r
    <div class="editSummaryModalWrapper">\r
        <header class="modal-header d-flex align-items-center justify-content-between">\r
            <p class="headline-medium">Edit Summary</p>\r
            <button class="btn" (click)="cancelEditSummary()">\r
                <img src="assets/icons/close.svg" alt="close">\r
            </button>\r
        </header>\r
        <main class="modal-body custom-scroll">\r
            <div class="contentWrapper">\r
                <div class="p-3 summary-wrapper">\r
                    <app-summary [summaryData]="summaryDataValue" [isEditable]="isSummaryEditable"></app-summary>\r
                </div>\r
                <div class="instructionWrapper">\r
                    <p class="body-bold">Instructions</p>\r
                    <!-- Instruction 1 -->\r
                    <div class="instructionItem">\r
                        <p class="body">Add a New Line</p>\r
                        <p class="subtitle">\r
                            To add a new line, click the "Add New Line" button located below to the list.\r
                        </p>\r
                        <p class="example">\r
                            Example: If you're editing a summary about "Subjective," click the "Add List Line" button to\r
                            add new list.\r
                        </p>\r
                    </div>\r
\r
                    <!-- Instruction 2 -->\r
                    <div class="instructionItem">\r
                        <p class="body">Save Content for a Specific Line</p>\r
                        <p class="subtitle">\r
                            To save the content of a specific line, click away or remove focus from the current line by\r
                            clicking on another part of the screen.\r
                        </p>\r
                        <p class="example">\r
                            Example: After typing "Severe headache" under "Subjective," click anywhere outside the text\r
                            box to automatically save the content.\r
                        </p>\r
                    </div>\r
\r
                    <!-- Instruction 3 -->\r
                    <div class="instructionItem">\r
                        <p class="body">Save All Changes</p>\r
                        <p class="subtitle">\r
                            To save all the changes you've made, click the "Save" button located at the bottom of the\r
                            screen.\r
                        </p>\r
                        <p class="example">\r
                            Example: After making updates to "Subjective" click the "Save" button to confirm and save\r
                            all edits to the summary.\r
                        </p>\r
                    </div>\r
\r
                    <!-- Instruction 4 -->\r
                    <div class="instructionItem">\r
                        <p class="body">Cancel Changes</p>\r
                        <p class="subtitle">\r
                            If you want to discard your edits, click the "Cancel" button located next to the "Apply"\r
                            button. This will restore the content to its original state.\r
                        </p>\r
                        <p class="example">\r
                            Example: If you've added a new line by mistake under "Subjective," click "Cancel" to remove\r
                            the changes.\r
                        </p>\r
                    </div>\r
                </div>\r
\r
            </div>\r
\r
        </main>\r
        <footer class="modal-footer">\r
            <div class="ctaWrapper">\r
\r
                <button class="btn cancel" (click)="cancelEditSummary()">\r
                    <p class="mb-0">Cancel</p>\r
                </button>\r
                <button class="btn savebtn" (click)="saveEditedSummary()">\r
                    <p class="mb-0">Save</p>\r
                </button>\r
            </div>\r
        </footer>\r
    </div>\r
</ng-template>\r
<ng-template #feedbackForm>\r
    <app-feedback-and-rating (closeFeedbackForm)="closeFeedbackForm()"\r
        [feedbackData]="feedbackData"></app-feedback-and-rating>\r
</ng-template>`, styles: ['/* src/app/doctor-conversation/dr-new-conversation/dr.new.conversation.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.note-value .add-notes .savebtn,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium,\n.note-value .add-notes .savebtn {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.dr-home {\n  background-color: #fff;\n}\n@media screen and (max-width: 576px) {\n  .dr-home {\n    overflow-y: auto;\n    overflow-x: hidden;\n  }\n}\n.dr-home .dr-patient-session {\n  border-radius: 12px;\n  padding: 24px;\n  background-color: #F2F0F4;\n  height: 637px;\n  position: relative;\n}\n.dr-home .dr-patient-session .progressStep {\n  display: block;\n  width: 100%;\n  background-color: #fff;\n  border-radius: 8px;\n  border: 4px solid #fff;\n  margin-bottom: 14px;\n}\n.dr-home .dr-patient-session .progressStep.hide {\n  display: none;\n}\n@media screen and (max-width: 568px) {\n  .dr-home .consulation .patient-profile {\n    width: 100% !important;\n    margin-top: 40px;\n  }\n}\n@media screen and (max-width: 568px) {\n  .dr-home .consulation .transcript-generation {\n    width: 100% !important;\n  }\n}\n.dr-toolbar {\n  position: absolute;\n  bottom: 12px;\n  left: 50%;\n  transform: translate(-50%);\n}\n.dr-toolbar .footerToolbar {\n  padding: 4px 8px;\n  border-radius: 8px;\n  background-color: #fff;\n  box-shadow: 0px 6px 12px 0px rgba(0, 0, 0, 0.1294117647);\n  border: 1px solid #e3dfe7;\n  gap: 6px;\n  display: flex;\n}\n.dr-toolbar .footerToolbar .toolbarButton {\n  all: unset;\n  padding: 6px 8px;\n  cursor: pointer;\n  transition: all ease 0.5s;\n  border-radius: 4px;\n}\n.dr-toolbar .footerToolbar .toolbarButton:hover {\n  background-color: rgba(185, 185, 185, 0.3019607843);\n}\n.dr-toolbar .footerToolbar .active {\n  background-color: #592de8;\n}\n.dr-toolbar .footerToolbar .active:hover {\n  background-color: #4b1ce6;\n}\n::ng-deep .session-menu .header {\n  padding: 0px 12px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n::ng-deep .session-menu .header span {\n  font-size: 12px;\n  font-weight: 500;\n  color: #a5666c;\n}\n.templeteList {\n  height: 200px;\n  overflow-y: auto;\n}\n.create-summary-model .title {\n  color: #4121B3;\n}\n.create-summary-model .header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 8px 8px 16px;\n  border-bottom: 1px solid #e3dfe7;\n  margin-bottom: 16px;\n}\n.create-summary-model .header .cancel {\n  padding: 0px;\n  border-radius: 50%;\n  background-color: transparent;\n  border: none;\n  transition: all ease 0.5s;\n}\n.create-summary-model .header .cancel:hover {\n  background-color: rgba(0, 0, 0, 0.0784313725);\n}\n.create-summary-model .quickTemplateSelectionWrapper .quickTemplateSelection {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.create-summary-model .quickTemplateSelectionWrapper .quickTemplateSelection .quickTemplatePill {\n  border: 2px solid #DBD6E1;\n  border-radius: 8px;\n  padding: 10px 18px;\n  width: fit-content;\n  background-color: transparent;\n}\n.create-summary-model .quickTemplateSelectionWrapper .quickTemplateSelection .quickTemplatePill .templateName {\n  color: #827198;\n}\n.create-summary-model .quickTemplateSelectionWrapper .quickTemplateSelection .quickTemplatePill.selected {\n  border: 2px solid #4121B3;\n}\n.create-summary-model .quickTemplateSelectionWrapper .quickTemplateSelection .quickTemplatePill.selected .templateName {\n  color: #4121B3;\n}\n.create-summary-model .templateSelectionWrapper {\n  margin: 18px 0;\n}\n.create-summary-model .templateSelectionWrapper .custom-form-field {\n  width: 100%;\n}\n.create-summary-model .templateSelectionWrapper .custom-form-field .mat-mdc-text-field-wrapper {\n  width: 100%;\n}\n.create-summary-model .templateSelectionWrapper .custom-form-field .mat-mdc-text-field-wrapper.mdc-text-field {\n  width: 100%;\n}\n.create-summary-model .templateSelectionWrapper .custom-form-field .mat-mdc-text-field-wrapper.mdc-text-field--focused.mdc-text-field {\n  border: none !important;\n}\n.create-summary-model .templateSelectionWrapper .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix {\n  padding: 0 !important;\n}\n.create-summary-model .templateSelectionWrapper .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix input {\n  width: 100%;\n}\n.create-summary-model .templateSelectionWrapper .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix .mat-mdc-select {\n  width: 100%;\n  border: 1px solid #DBD6E1 !important;\n  outline: none;\n  border-radius: 8px;\n  background: #FCFCFD;\n  padding: 10px 12px;\n  font-family: "Poppins", sans-serif;\n}\n.create-summary-model .templateSelectionWrapper .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix .mdc-floating-label.mat-mdc-floating-label {\n  color: #2B2532;\n  font-family: "Poppins", sans-serif;\n}\n.create-summary-model .templateSelectionWrapper .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix .mat-mdc-input-element::placeholder {\n  color: #554864;\n  font-family: "Poppins", sans-serif;\n}\n.create-summary-model .templateSelectionWrapper .custom-form-field .custom-form-control {\n  width: 100%;\n  border: 1px solid #DBD6E1 !important;\n  outline: none;\n  border-radius: 8px;\n  background: #FCFCFD;\n  padding: 10px 12px;\n  font-size: 1.4rem !important;\n  font-weight: 400 !important;\n  color: #000 !important;\n}\n.create-summary-model .recordingSelectionWrapper .selectedRecording {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 18px;\n}\n.create-summary-model .recordingSelectionWrapper .selectedRecording .item {\n  border: 2px solid #4121B3;\n  color: #4121B3;\n  padding: 10px 18px;\n  border-radius: 8px;\n  width: fit-content;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.create-summary-model .recordingSelectionWrapper .addRecordingBtn {\n  border: none;\n  background-color: #F2F0F4;\n  width: 42px;\n  height: 50px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  color: #827198;\n  font-size: 18px;\n  font-weight: 500;\n}\n.create-summary-model .modalBody {\n  padding: 24px;\n}\n.create-summary-model .footer {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  padding: 8px;\n  gap: 8px;\n  border-top: 1px solid #e3dfe7;\n}\n.create-summary-model .footer .cancel {\n  color: #4121B3;\n  border: none;\n  background-color: transparent;\n}\n.create-summary-model .footer .create {\n  padding: 8px 16px;\n  border-radius: 8px;\n  background-color: #4121b3;\n  color: #fff;\n  gap: 8px;\n  border: none;\n}\n.patient-session-summary {\n  background-color: #fff;\n  height: 100%;\n  border-radius: 8px;\n  display: flex;\n}\n.patient-session-summary.isProgressBarShow {\n  height: calc(100% - 90px);\n}\n@media screen and (max-width: 576px) {\n  .patient-session-summary {\n    display: block;\n  }\n}\n.patient-session-summary .session-summary {\n  flex: 1 0 50%;\n  border-right: 1px solid #e3dfe7;\n}\n.patient-session-summary .session-summary .upper-heading {\n  border-bottom: 1px solid #e3dfe7;\n}\n.patient-session-summary .session-summary .upper-heading h1 {\n  font-size: 1.8rem;\n  font-weight: 500;\n  text-align: left;\n  color: #a5666c;\n  padding: 12px 24px;\n}\n.patient-session-summary .session-summary .upper-heading .transcriptActionWrapper {\n  border-left: 1px solid #e3dfe7;\n  padding: 12px 24px;\n}\n.patient-session-summary .session-summary .upper-heading .transcriptActionWrapper button {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: none;\n}\n.patient-session-summary .session-summary .upper-heading .transcriptActionWrapper button p {\n  margin-right: 24px;\n  color: #a5666c;\n}\n.patient-session-summary .session-summary .lower-heading {\n  border-bottom: 1px solid #e3dfe7;\n  display: flex;\n  justify-content: space-between;\n  padding: 12px 8px;\n  align-items: center;\n}\n.patient-session-summary .session-summary .lower-heading .summarySelectWrapper {\n  position: relative;\n}\n.patient-session-summary .session-summary .lower-heading .summarySelectWrapper mat-hint {\n  position: absolute;\n  bottom: 4px;\n  left: 16px;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2b2532;\n}\n.patient-session-summary .session-summary .lower-heading .summarySelectWrapper .count {\n  position: absolute;\n  background-color: #df3529;\n  font-size: 1rem;\n  font-weight: 700;\n  color: #fff;\n  padding: 1px 5px 0px 5px;\n  border-radius: 50%;\n  top: -9px;\n  right: -9px;\n}\n.patient-session-summary .session-summary .lower-heading .summary-btn {\n  display: flex;\n  gap: 4px;\n}\n.patient-session-summary .session-summary .lower-heading .summary-btn .action-btn {\n  border-radius: 8px;\n  padding: 4px 6px;\n  background-color: #faf9fb;\n  border: none;\n  transition: all ease 0.5s;\n}\n.patient-session-summary .session-summary .lower-heading .summary-btn .action-btn:hover {\n  background-color: #f6ecff;\n}\n.patient-session-summary .session-summary .optionList {\n  padding: 16px;\n  list-style: none;\n}\n.patient-session-summary .session-summary .optionList .optionlistItem {\n  padding-bottom: 8px;\n}\n.patient-session-summary .session-summary .optionList .optionlistItem .optioncta {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4b26d2;\n  text-align: left;\n  border: none;\n  background: transparent;\n}\n.patient-session-summary .session-summary .summary-value {\n  height: 50vh;\n}\n.patient-session-summary .session-summary .summary-value .summary_data {\n  border: none;\n  resize: none;\n  padding: 16px;\n  border-radius: 8px;\n  background-color: #fff;\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.patient-session-summary .session-summary .icd-code-value,\n.patient-session-summary .session-summary .cpt-code-value {\n  padding: 16px;\n  border-radius: 8px;\n  background-color: #fff;\n}\n.patient-session-summary .session-transcript {\n  flex: 1 0 50%;\n}\n.patient-session-summary .session-transcript .upper-heading {\n  border-bottom: 1px solid #e3dfe7;\n}\n.patient-session-summary .session-transcript .upper-heading h1 {\n  font-size: 1.8rem;\n  font-weight: 500;\n  text-align: left;\n  color: #a5666c;\n  padding: 12px 24px;\n}\n.patient-session-summary .session-transcript .upper-heading .action_btn {\n  border: none;\n  padding: 0px;\n  background-color: transparent;\n}\n.patient-session-summary .session-transcript .lower-heading {\n  border-bottom: 1px solid #e3dfe7;\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  padding: 12px 8px;\n  align-items: center;\n}\n.patient-session-summary .session-transcript .lower-heading .sessionSelectWrapper {\n  position: relative;\n}\n.patient-session-summary .session-transcript .lower-heading .sessionSelectWrapper mat-hint {\n  position: absolute;\n  bottom: 4px;\n  left: 16px;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2b2532;\n}\n.patient-session-summary .session-transcript .lower-heading .sessionSelectWrapper .count {\n  position: absolute;\n  background-color: #df3529;\n  font-size: 1rem;\n  font-weight: 700;\n  color: #fff;\n  padding: 1px 5px 0px 5px;\n  border-radius: 50%;\n  top: -9px;\n  right: -9px;\n}\n.patient-session-summary .session-transcript .lower-heading .transcriptControlWrapper {\n  display: flex;\n  align-items: center;\n  padding: 12px 24px;\n}\n@media screen and (max-width: 576px) {\n  .patient-session-summary .session-transcript .lower-heading .transcriptControlWrapper {\n    width: 100%;\n    display: block !important;\n    padding: 8px 0;\n  }\n}\n.patient-session-summary .session-transcript .lower-heading .transcriptControlWrapper .audioWrapper {\n  padding-right: 12px;\n  border-right: 1px solid #e3dfe7;\n  margin-right: 12px;\n}\n@media screen and (max-width: 576px) {\n  .patient-session-summary .session-transcript .lower-heading .transcriptControlWrapper .audioWrapper {\n    border-right: none;\n  }\n}\n.patient-session-summary .session-transcript .show-transcript .contentbody {\n  padding: 24px;\n  height: 100%;\n}\n.patient-session-summary .session-transcript .show-transcript .contentbody .title {\n  color: #A5666C;\n}\n.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes {\n  border: 1px solid #eae7ee;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #faf9fb;\n}\n.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes .header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes .header .doctor {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes .header .doctor img {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes .header .doctor .name {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #a5666c;\n}\n.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes .header .delete img {\n  cursor: pointer;\n}\n.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes textarea {\n  width: 100%;\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2b2532;\n  padding: 8px;\n  border: 1px solid #eae7ee;\n  border-radius: 4px;\n  background-color: #faf9fb;\n  outline: none;\n  min-height: 100px;\n}\n.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes .time {\n  font-family: Poppins;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.patient-session-summary .session-transcript .show-transcript .contentbody .doctorPatientConversation {\n  list-style: none;\n}\n.patient-session-summary .session-transcript .optionList {\n  padding: 16px;\n  list-style: none;\n}\n.patient-session-summary .session-transcript .optionList .optionlistItem {\n  padding-bottom: 8px;\n}\n.patient-session-summary .session-transcript .optionList .optionlistItem .optioncta {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4b26d2;\n  text-align: left;\n  border: none;\n  background: transparent;\n}\n.patient-session-summary .session-transcript .optionList .optionlistItem .optioncta:disabled {\n  color: #c4c4c4;\n}\n::ng-deep mat-form-field .mat-mdc-text-field-wrapper {\n  height: 55px !important;\n}\n::ng-deep mat-form-field .mat-mdc-form-field-infix {\n  padding: 8px 0px !important;\n  width: 220px !important;\n}\n::ng-deep mat-form-field mat-select {\n  color: #a5666c !important;\n  font-size: 1.8rem !important;\n  font-weight: 500 !important;\n}\n.note-value {\n  padding: 16px;\n  border-radius: 8px;\n}\n.note-value .add-notes {\n  border: 1px solid #eae7ee;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #faf9fb;\n  margin: 16px 0px;\n}\n.note-value .add-notes .header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.note-value .add-notes .header .doctor {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.note-value .add-notes .header .doctor img {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.note-value .add-notes .header .doctor .name {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #a5666c;\n}\n.note-value .add-notes .header .delete img {\n  cursor: pointer;\n}\n.note-value .add-notes .header .copy img {\n  cursor: pointer;\n}\n.note-value .add-notes .header .edit img {\n  cursor: pointer;\n}\n.note-value .add-notes textarea {\n  width: 100%;\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2b2532;\n  padding: 8px;\n  border: 1px solid #eae7ee;\n  border-radius: 4px;\n  background-color: #faf9fb;\n  outline: none;\n  min-height: 100px;\n}\n.note-value .add-notes .time {\n  font-family: Poppins;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.note-value .add-notes .savebtn {\n  border: none;\n  background-color: #4121B3;\n  color: #fff;\n  border-radius: 8px;\n  margin-top: 4px;\n  display: block;\n  margin-left: auto;\n}\n.collapse_btn {\n  position: absolute;\n  right: -18px;\n  top: 50%;\n  transform: translate(-50%);\n  background-color: #4121b3;\n  color: #fff;\n  height: 54px;\n  width: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  font-weight: 600;\n  border-top-right-radius: 8px;\n  border-bottom-right-radius: 8px;\n  border: none;\n  z-index: 9;\n}\n.add-notes {\n  border: 1px solid #eae7ee;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #faf9fb;\n}\n.add-notes .header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.add-notes .header .doctor {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.add-notes .header .doctor img {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.add-notes .header .doctor .name {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #a5666c;\n}\n.add-notes .header .delete img {\n  cursor: pointer;\n}\n.add-notes textarea {\n  width: 100%;\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2b2532;\n  padding: 8px;\n  border: 1px solid #eae7ee;\n  border-radius: 4px;\n  background-color: #faf9fb;\n  outline: none;\n  min-height: 100px;\n}\n.add-notes .time {\n  font-family: Poppins;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.addnotesPlaceholder {\n  padding: 16px 0px 0px 0px;\n}\n.note-timestamp {\n  font-size: 12px;\n  color: #9e9e9e;\n}\n.note-actions {\n  display: flex;\n  gap: 14px;\n}\n.note-body p {\n  color: #554864;\n  font-size: 1.4rem;\n  font-weight: 500;\n}\n.add-notes textarea {\n  border: none;\n  padding: 12px 0px 0px 0px;\n  margin-top: 22px;\n  resize: none;\n}\n.editable {\n  padding: 8px;\n  margin: 8px 0;\n  border: 1px solid #DBD6E1;\n  border-radius: 8px;\n  background: #FCFCFD;\n}\n.editSummaryModalWrapper {\n  padding: 10px 12px;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.editSummaryModalWrapper .modal-header {\n  padding: 10px 12px;\n}\n.editSummaryModalWrapper .modal-body {\n  flex: 1;\n  height: 100%;\n  overflow-y: auto;\n}\n.editSummaryModalWrapper .modal-body .contentWrapper {\n  display: flex;\n}\n@media screen and (max-width: 576px) {\n  .editSummaryModalWrapper .modal-body .contentWrapper {\n    flex-wrap: wrap;\n  }\n}\n.editSummaryModalWrapper .modal-body .contentWrapper .summary-wrapper {\n  flex: 1;\n  overflow: auto;\n}\n.editSummaryModalWrapper .modal-body .contentWrapper .instructionWrapper {\n  flex: 0 0 400px;\n  padding: 10px;\n  background-color: #ECE4FC;\n  border-radius: 8px;\n  overflow: auto;\n}\n.editSummaryModalWrapper .modal-footer {\n  padding: 10px 12px;\n}\n.editSummaryModalWrapper .modal-footer .savebtn {\n  background: #4121b3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n}\n.editSummaryModalWrapper .modal-footer .cancel {\n  background: transparent;\n  padding: 8px 16px;\n  border-radius: 8px;\n  border: none;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121b3;\n}\n.transcriptBtn {\n  padding: 8px 18px;\n  border-radius: 64px;\n  border: 1px solid #EAE7EE;\n  color: #000;\n}\n.transcriptBtn.active {\n  background-color: #554864;\n  border: 1px solid #554864;\n  color: #fff;\n}\n.transcriptBtn:first-child {\n  margin-right: 6px;\n}\n.transcriptBtn:last-child {\n  margin-left: 6px;\n}\n.noteBanner {\n  background-color: #F5C6C5;\n  padding: 8px;\n  border-radius: 8px;\n}\n.noteBanner .noteBannerText {\n  color: #DF3529;\n}\n.btn-feedback {\n  position: fixed;\n  bottom: 50px;\n  right: 45px;\n  z-index: 1000;\n  background: linear-gradient(#725BAD, #271465);\n  box-shadow: 2px 4px 28px 0px rgba(0, 0, 0, 0.39);\n  color: #fff;\n  padding: 15px 18px;\n  border-radius: 8px;\n  border: none;\n}\n.blinking-cursor {\n  display: inline-block;\n  width: 1px;\n  background-color: black;\n  animation: blink 1s steps(1) infinite;\n  vertical-align: bottom;\n}\n@keyframes blink {\n  0%, 100% {\n    opacity: 1;\n  }\n  50% {\n    opacity: 0;\n  }\n}\n'] }]
  }], () => [{ type: WebSocketService }, { type: MatDialog }, { type: PatientService }, { type: ConversationService }, { type: ToasterService }, { type: EncryptionService }, { type: NgZone }, { type: ActivatedRoute }], { openAddNote: [{
    type: ViewChild,
    args: ["openAddNote", { static: true }]
  }], CreateSummaryToolbarModel: [{
    type: ViewChild,
    args: ["CreateSummaryToolbarModel", { static: true }]
  }], highlightboxWrapper: [{
    type: ViewChild,
    args: ["highlightboxWrapper"]
  }], audioPlayer: [{
    type: ViewChild,
    args: ["audioPlayer"]
  }], editForm: [{
    type: ViewChild,
    args: ["editPatientModal", { static: true }]
  }], editSummaryModal: [{
    type: ViewChild,
    args: ["editSummaryModal", { static: true }]
  }], feedbackForm: [{
    type: ViewChild,
    args: ["feedbackForm", { static: true }]
  }], editoptimizeTranscript: [{
    type: ViewChild,
    args: ["editoptimizeTranscript", { static: true }]
  }], progressComponent: [{
    type: ViewChild,
    args: ["progressstepper"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrNewConversationComponent, { className: "DrNewConversationComponent", filePath: "src/app/doctor-conversation/dr-new-conversation/dr.new.conversation.component.ts", lineNumber: 89 });
})();
export {
  DrNewConversationComponent
};
