import {
  DrConsultationComponent,
  PatientFormComponent,
  PatientFormService,
  conversationOptions
} from "./chunk-56HONLXA.js";
import {
  AskAiService
} from "./chunk-7ZS5SWF6.js";
import {
  InitialsPipe
} from "./chunk-72P3C2Y3.js";
import {
  ConversationService
} from "./chunk-G3IF7JRF.js";
import {
  RecodingService
} from "./chunk-VQZUYEER.js";
import {
  DateService
} from "./chunk-LJXU3UNR.js";
import {
  PatientService
} from "./chunk-TPMY74XM.js";
import {
  CommonService
} from "./chunk-DI32CTKY.js";
import {
  DefaultValueAccessor,
  MAT_DIALOG_DATA,
  MatCheckbox,
  MatDialog,
  MatDialogClose,
  MatDialogModule,
  MatFormField,
  MatHint,
  MatInput,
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
} from "./chunk-B2CTN77N.js";
import "./chunk-U2OHEHOU.js";
import {
  AuthService,
  EncryptionService
} from "./chunk-FIL5LHZH.js";
import {
  ActivatedRoute,
  DomSanitizer,
  Router
} from "./chunk-RGVM6YLI.js";
import {
  NgClass,
  NgIf,
  NgStyle,
  TitleCasePipe
} from "./chunk-IM4TJEU5.js";
import {
  ChangeDetectorRef,
  EventEmitter,
  NgZone,
  Subject,
  effect,
  inject,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵStandaloneFeature,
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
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
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-5IRMTUZH.js";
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
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 24);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 25)(15, "div", 26)(16, "div", 27)(17, "span");
    \u0275\u0275text(18, "Blood");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 28)(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 26)(23, "div", 27)(24, "span");
    \u0275\u0275text(25, "Height");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 28)(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 26)(30, "div", 27)(31, "span");
    \u0275\u0275text(32, "Weight");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 28)(34, "span");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(36, "button", 29);
    \u0275\u0275listener("click", function DrPatientProfileComponent_Conditional_1_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showEditForm());
    });
    \u0275\u0275element(37, "img", 30);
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
    \u0275\u0275textInterpolate3("", (ctx_r1.patientData == null ? null : ctx_r1.patientData.gender) ? \u0275\u0275pipeBind1(11, 12, ctx_r1.patientData == null ? null : ctx_r1.patientData.gender) : "Gender", ",", (ctx_r1.patientData == null ? null : ctx_r1.patientData.age) ? ctx_r1.patientData == null ? null : ctx_r1.patientData.age : "0", " Years, ", ctx_r1.patientData == null ? null : ctx_r1.patientData.state, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("ID: ", (ctx_r1.patientData == null ? null : ctx_r1.patientData.patient_id) ? ctx_r1.patientData == null ? null : ctx_r1.patientData.patient_id : "--", "");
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
    \u0275\u0275elementStart(0, "div", 31);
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
    \u0275\u0275element(0, "span", 36);
  }
}
function DrPatientProfileComponent_Conditional_8_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275listener("click", function DrPatientProfileComponent_Conditional_8_For_1_Template_div_click_0_listener() {
      const ctx_r4 = \u0275\u0275restoreView(_r4);
      const consultation_r6 = ctx_r4.$implicit;
      const \u0275$index_82_r7 = ctx_r4.$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.getConsultation(consultation_r6, \u0275$index_82_r7, "consultationCard"));
    });
    \u0275\u0275elementStart(1, "div", 34)(2, "span", 35);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, DrPatientProfileComponent_Conditional_8_For_1_Conditional_4_Template, 1, 0, "span", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 37);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const consultation_r6 = ctx.$implicit;
    const \u0275$index_82_r7 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", consultation_r6.id === ctx_r1.activeConsultation ? "co-active" : "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((consultation_r6 == null ? null : consultation_r6.created_at) || "");
    \u0275\u0275advance();
    \u0275\u0275conditional(\u0275$index_82_r7 === 0 ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(consultation_r6 == null ? null : consultation_r6.title);
  }
}
function DrPatientProfileComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrPatientProfileComponent_Conditional_8_For_1_Template, 7, 4, "div", 32, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r1.consultationData);
  }
}
function DrPatientProfileComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 34)(2, "span", 35);
    \u0275\u0275text(3, "Date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 37);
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
    const \u0275$index_125_r9 = ctx.$index;
    const \u0275$count_125_r10 = ctx.$count;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", (spaciality_r8 == null ? null : spaciality_r8.name) ? spaciality_r8 == null ? null : spaciality_r8.name : "---", "", \u0275$index_125_r9 === \u0275$count_125_r10 - 1 ? "" : ",", " ");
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
    \u0275\u0275elementStart(0, "span", 40);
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
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1, "Symptoms ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 39);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_28_For_4_Template, 2, 1, "span", 40, \u0275\u0275repeaterTrackByIndex);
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
    \u0275\u0275element(3, "img", 42);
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
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1, "Current Medication");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 41);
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
    \u0275\u0275elementStart(0, "span", 43);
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
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1, "Chronic Conditions ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 39);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_30_For_4_Template, 2, 1, "span", 43, \u0275\u0275repeaterTrackByIndex);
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
    \u0275\u0275elementStart(0, "span", 40);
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
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1, "Medications ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 39);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_31_For_4_Template, 2, 1, "span", 40, \u0275\u0275repeaterTrackByIndex);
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
    \u0275\u0275elementStart(0, "span", 44);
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
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1, "Surgeries ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 39);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_32_For_4_Template, 2, 1, "span", 44, \u0275\u0275repeaterTrackByIndex);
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
    \u0275\u0275elementStart(0, "span", 45);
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
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1, "Hospitalizations ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 39);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_33_For_4_Template, 2, 1, "span", 45, \u0275\u0275repeaterTrackByIndex);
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
    \u0275\u0275elementStart(0, "span", 46);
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
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1, "Family History ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 39);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_34_For_4_Template, 2, 1, "span", 46, \u0275\u0275repeaterTrackByIndex);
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
    \u0275\u0275elementStart(0, "span", 47);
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
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1, "Allergies");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 39);
    \u0275\u0275repeaterCreate(3, DrPatientProfileComponent_Conditional_35_For_4_Template, 2, 1, "span", 47, \u0275\u0275repeaterTrackByIndex);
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
    const last_consultation_id = this.encryptionService.encrypt(data?.id);
    localStorage.setItem("last_consultation_id", last_consultation_id);
    this.activeConsultation = data.id;
    this.conversationService.getAllConsultationDetail(data.id).pipe(takeUntil(this.destroy$)).subscribe((res) => {
      if (res && res.status === 200) {
        this.showDetail.emit(res?.data);
        const encryptedSessionModalId = this.encryptionService.encrypt(res?.data?.sessions[0]?.id);
        localStorage.setItem("last_session_modal_id", encryptedSessionModalId);
      }
    });
  }
  showConsultationModel(data, modalType) {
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
_DrPatientProfileComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrPatientProfileComponent, selectors: [["dr-patient-profile"]], inputs: { medicalHistory: "medicalHistory", patientData: "patientData", consultationData: "consultationData", doctorData: "doctorData", symptomsArray: "symptomsArray" }, outputs: { showDetail: "showDetail", showEditPatientForm: "showEditPatientForm" }, standalone: true, features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature], decls: 36, vars: 17, consts: [[1, "dr-patient-profile"], [1, "patient-profile"], [1, "consultation"], [1, "heading"], [1, "co-title"], [1, "co-title1"], [1, "consultation-list"], [1, "co-list", "co-active"], [1, "doctor-profile", "custom-scroll"], [1, "profile-pic"], [1, "pic"], [1, "body-medium"], [1, "profile"], [1, "dr-name"], [1, "dr-spaciality"], [1, "patient-history", "custom-scroll"], [1, "patient-type"], [1, "patient-type-list", "type-list-data"], [1, "type-list", "chip-style"], [1, "font24-500"], [1, "name", 3, "matTooltip"], [1, "patientName"], [1, "p-id"], [1, "gender"], [1, "ids"], [1, "meta-data"], [1, "meta"], [1, "meta-name"], [1, "meta-value"], ["id", "editPatientDetails", 1, "btn", "editCtaButton", 3, "click"], ["src", "../../../assets/icons/edit.svg", "alt", "editIcon"], [1, "co-title1", 3, "click"], [1, "co-list", 3, "ngClass"], [1, "co-list", 3, "click", "ngClass"], [1, "co-date"], [1, "date"], [1, "status-icon"], [1, "co-name"], [1, "medication-type"], [1, "symptoms-type-list", "type-list-data"], [1, "medications-list", "chip-style"], [1, "medication-type-list", "type-list-data"], ["src", "assets/icons/dr-home/info-circle.svg", "alt", "info", 1, "ms-2"], [1, "chronic-list", "chip-style"], [1, "surgeries-list", "chip-style"], [1, "hospitalizations-list", "chip-style"], [1, "family-list", "chip-style"], [1, "allergies-list", "chip-style"]], template: function DrPatientProfileComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275template(1, DrPatientProfileComponent_Conditional_1_Template, 38, 14, "div", 1);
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
}, dependencies: [SharedModule, NgClass, MatTooltip, TitleCasePipe, InitialsPipe], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n  position: relative;\n  text-align: center;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%] {\n  width: fit-content;\n  top: -38px;\n  position: absolute;\n  left: 50%;\n  transform: translateX(-50%);\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 75px;\n  height: 75px;\n  display: block;\n  border-radius: 50%;\n  border: 2px solid #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  background: linear-gradient(#271465, #BCA1F4);\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .editCtaButton[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 24px;\n  right: 24px;\n  z-index: 999;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%]   .patientName[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 16px;\n  font-size: 1.8rem;\n  font-weight: 500;\n  color: #000000;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .p-id[_ngcontent-%COMP%] {\n  color: #554864;\n  font-size: 1.2rem;\n  font-weight: 400;\n  text-align: center;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .p-id[_ngcontent-%COMP%]   .gender[_ngcontent-%COMP%] {\n  margin: 0px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .p-id[_ngcontent-%COMP%]   .ids[_ngcontent-%COMP%] {\n  margin: 0px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n  justify-content: center;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%] {\n  padding: 10px;\n  width: 110px;\n  border-radius: 12px;\n  background-color: #fff;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%]   .meta-name[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  letter-spacing: 0.5px;\n  line-height: 18px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%]   .meta-value[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 27px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%] {\n  margin-top: 20px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .co-title[_ngcontent-%COMP%] {\n  color: #A5666C;\n  font-size: 1.2rem;\n  font-weight: 700;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .co-title1[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #592DE8;\n  cursor: pointer;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .co-info[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  overflow-x: auto;\n  padding-bottom: 6px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #F2F0F4;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #888;\n  border-radius: 12px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #555;\n  cursor: pointer;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 12px;\n  height: 6px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%] {\n  cursor: pointer;\n  border: 1px solid #EAE7EE;\n  padding: 12px 10px;\n  border-radius: 12px;\n  min-width: 180px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-date[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-date[_ngcontent-%COMP%]   .date[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  letter-spacing: 0.5px;\n  line-height: 18px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-date[_ngcontent-%COMP%]   .status-icon[_ngcontent-%COMP%] {\n  background-color: #95E848;\n  width: 8px;\n  height: 8px;\n  display: block;\n  border-radius: 50%;\n  border: 1px solid #fff;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-name[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 24px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-list[_ngcontent-%COMP%]   .co-value[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #554864;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-active[_ngcontent-%COMP%] {\n  background-color: #4121B3;\n  color: #fff !important;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .consultation[_ngcontent-%COMP%]   .consultation-list[_ngcontent-%COMP%]   .co-active[_ngcontent-%COMP%]   .co-value[_ngcontent-%COMP%] {\n  color: #fff !important;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%] {\n  margin-top: 14px;\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-history[_ngcontent-%COMP%] {\n  overflow-y: auto;\n  max-height: 33rem;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-history[_ngcontent-%COMP%]   .medications-list[_ngcontent-%COMP%], \n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-history[_ngcontent-%COMP%]   .hospitalizations-list[_ngcontent-%COMP%], \n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-history[_ngcontent-%COMP%]   .allergies-list[_ngcontent-%COMP%] {\n  background-color: #ECE4FC;\n  border: 1px solid #BCA1F4;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-history[_ngcontent-%COMP%]   .chronic-list[_ngcontent-%COMP%], \n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-history[_ngcontent-%COMP%]   .surgeries-list[_ngcontent-%COMP%], \n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-history[_ngcontent-%COMP%]   .family-list[_ngcontent-%COMP%] {\n  background-color: #E0F8C4;\n  border: 1px solid #95E848;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 20px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  border: 1px solid #fff;\n  background:\n    linear-gradient(\n      #D7A6E3,\n      #A494F2,\n      #592DE8);\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .dr-name[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-size: 1.4rem;\n  font-weight: 500;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .profile-pic[_ngcontent-%COMP%]   .profile[_ngcontent-%COMP%]   .dr-spaciality[_ngcontent-%COMP%] {\n  margin: 0px;\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 24px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-type[_ngcontent-%COMP%], \n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .medication-type[_ngcontent-%COMP%], \n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .symptoms-type[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  margin-bottom: 12px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .patient-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #DDB035;\n  background-color: #FCECB2;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .symptoms-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #F5C6C5;\n  background-color: #FAE4E4;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .doctor-profile[_ngcontent-%COMP%]   .medication-type-list[_ngcontent-%COMP%]   .type-list[_ngcontent-%COMP%] {\n  border-color: #A1D1F9;\n  background-color: #E9F4FE;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%] {\n  margin-top: 20px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .en-title[_ngcontent-%COMP%] {\n  color: #A5666C;\n  font-size: 1.2rem;\n  font-weight: 700;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  padding: 24px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .pic[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  border: 1px solid #fff;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .detail-data[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  display: flex;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .detail-data[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  margin-right: 8px;\n  white-space: nowrap;\n  font-size: 1.4rem;\n  font-weight: 500;\n  max-width: 220px;\n  color: #000000;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .detail-data[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #4B26D2;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .detail-data[_ngcontent-%COMP%]   .validity[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.dr-patient-profile[_ngcontent-%COMP%]   .policy-enrolled[_ngcontent-%COMP%]   .policy-enrolled-data[_ngcontent-%COMP%]   .price[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 700;\n  line-height: 27px;\n  text-align: right;\n}\n.chip-style[_ngcontent-%COMP%] {\n  border: 1px solid;\n  border-radius: 64px;\n  padding: 8px 18px;\n  font-size: 1.2rem;\n}\n.chip-style[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n}\n.type-list-data[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 8px;\n}'] });
var DrPatientProfileComponent = _DrPatientProfileComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrPatientProfileComponent, { className: "DrPatientProfileComponent", filePath: "src\\app\\doctor-conversation\\dr-patient-profile\\dr.patient.profile.component.ts", lineNumber: 21 });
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
    \u0275\u0275elementStart(0, "div", 53)(1, "mat-label", 59);
    \u0275\u0275text(2, "Do you have patient consent for recording the session ?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 49)(4, "input", 60, 2);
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
function DrPatientSessionComponent_ng_template_2_Conditional_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-label", 48);
    \u0275\u0275text(1, "Select language for recording");
    \u0275\u0275elementEnd();
  }
}
function DrPatientSessionComponent_ng_template_2_Conditional_15_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-label", 48);
    \u0275\u0275text(1, "Select language for uploading file");
    \u0275\u0275elementEnd();
  }
}
function DrPatientSessionComponent_ng_template_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275template(1, DrPatientSessionComponent_ng_template_2_Conditional_15_Conditional_1_Template, 2, 0, "mat-label", 48)(2, DrPatientSessionComponent_ng_template_2_Conditional_15_Conditional_2_Template, 2, 0, "mat-label", 48);
    \u0275\u0275elementStart(3, "mat-select", 61);
    \u0275\u0275listener("selectionChange", function DrPatientSessionComponent_ng_template_2_Conditional_15_Template_mat_select_selectionChange_3_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateInputChange($event));
    });
    \u0275\u0275elementStart(4, "mat-option", 62);
    \u0275\u0275text(5, "English (en-US)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-option", 62);
    \u0275\u0275text(7, "Malayalam (ml-IN)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "mat-option", 62);
    \u0275\u0275text(9, "Hindi (hi-IN)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-option", 62);
    \u0275\u0275text(11, "Indonesia (id-ID)");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isRecording ? 1 : 2);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", "en-US");
    \u0275\u0275advance();
    \u0275\u0275property("value", "en-US");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", "ml-IN");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", "hi-IN");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", "id-ID");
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
    \u0275\u0275template(14, DrPatientSessionComponent_ng_template_2_Conditional_14_Template, 8, 2, "div", 53)(15, DrPatientSessionComponent_ng_template_2_Conditional_15_Template, 12, 6, "div", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 55)(17, "button", 56);
    \u0275\u0275listener("click", function DrPatientSessionComponent_ng_template_2_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMode(false));
    });
    \u0275\u0275elementStart(18, "p", 57);
    \u0275\u0275text(19, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "button", 58);
    \u0275\u0275listener("click", function DrPatientSessionComponent_ng_template_2_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.Start());
    });
    \u0275\u0275elementStart(21, "p", 57);
    \u0275\u0275text(22, "Start");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(14);
    \u0275\u0275conditional(ctx_r1.isRecording ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.conversationService.socketModalUsed$() === 7 ? 15 : -1);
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
      "x-m4a",
      "mp4"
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
    this.dialogRef = this.modalService.open(this.PatientConsentModel, {
      width: "550px",
      disableClose: true
    });
    this.dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res) => {
      if (res) {
        if (this.audioControl.nativeElement) {
          const targetElement = this.audioControl.nativeElement;
          targetElement.addEventListener("click", (event) => event.stopPropagation());
          targetElement.click();
        }
      }
    });
  }
  updateInputChange(event) {
    console.log(event, "event");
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
}, inputs: { downloadBackupURL: "downloadBackupURL" }, outputs: { isTranscriptGenerated: "isTranscriptGenerated" }, standalone: true, features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature], decls: 4, vars: 2, consts: [["PatientConsentModel", ""], ["audioControl", ""], ["recordingConsent", ""], [1, "record-page"], [1, "record-started-page"], [1, "frame"], ["src", "assets/icons/dr-home/patient-session/frame-view.png", "alt", "frame"], [1, "dr-tile"], [1, "dr-description", "mb-3"], [1, "dr-file-uploaded"], [1, "file-data"], [1, "file"], [1, "name-size"], [1, "name", 3, "matTooltip"], [1, "size"], [1, "progress"], ["mode", "determinate", 3, "value"], [1, "delete"], ["src", "assets/icons/dr-home/patient-session/trash.svg", "alt", "trash", 3, "click"], [1, "upload", "btn"], ["src", "assets/icons/dr-home/patient-session/Vector.svg", "alt", "Vector"], ["src", "assets/icons/dr-home/patient-session/Vector1.svg", "alt", "Vector1"], [1, "downaloadAbleLink"], ["src", "assets/icons/dr-home/patient-session/Vector.svg", "alt", "Vector", 3, "click"], ["download", "", 3, "href"], ["src", "../../../assets/icons/Audio-download.svg"], [1, "dr-record-btn"], ["src", "assets/icons/dr-home/patient-session/Frame.svg", "alt", "Frame", 3, "click"], [1, "dr-file", 3, "click"], ["type", "file", "id", "recorded_file", 3, "change"], ["src", "assets/icons/dr-home/patient-session/paperclip.svg", "alt", "paperclip"], ["src", "assets/icons/dr-home/patient-session/audio_wave.png", "alt", "audio_wave"], ["src", "assets/icons/dr-home/patient-session/wave.png", "alt", "wave"], [1, "timing-status"], [1, "timing"], [1, "status"], [1, "action-btn"], [1, "pause"], ["alt", "pause", 3, "click", "src"], [1, "stop"], ["src", "assets/icons/dr-home/patient-session/stop.svg", "alt", "stop", 3, "click"], [1, "patient-consent"], [1, "heading"], [1, "title"], [1, "close-btn"], ["src", "assets/icons/dr-home/patient-session/close.svg", "alt", "close", 3, "click"], [1, "model-body", "text-start"], [1, "patient-session", "d-flex", "gap-2", "mb-3", "justify-content-between", "flex-wrap"], [1, "body"], ["id", "button-1", 1, "button", "r", "m-0"], ["type", "checkbox", 1, "checkbox", 3, "change"], [1, "knobs"], [1, "layer"], [1, "d-flex", "gap-4", "justify-content-between", "flex-wrap", 3, "ngClass"], [1, "patient-session", "d-flex", "gap-2", "mb-3", "mt-3", "justify-content-between", "align-items-center"], [1, "model-footer"], ["type", "button", 1, "cancel", 3, "click"], [1, "body", "m-0"], ["type", "button", 1, "start", 3, "click"], [1, "body", "text-left"], ["type", "checkbox", 1, "checkbox", 3, "change", "disabled"], ["placeholder", "language", "id", "demo", 1, "languageSelect", 3, "selectionChange", "value"], [3, "value"]], template: function DrPatientSessionComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrPatientSessionComponent_Conditional_0_Template, 9, 1, "div", 3)(1, DrPatientSessionComponent_Conditional_1_Template, 14, 2, "div", 4)(2, DrPatientSessionComponent_ng_template_2_Template, 23, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.startRecord ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx.startRecord ? 1 : -1);
  }
}, dependencies: [SharedModule, NgClass, MatLabel, MatSelect, MatOption, MatTooltip, MatProgressBar, MatSlideToggleModule], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.record-page[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  height: 100%;\n  text-align: center;\n}\n.record-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-width: 250px;\n  max-height: 250px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-tile[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n  margin-bottom: 10px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-description[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  margin-bottom: 10px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-record-btn[_ngcontent-%COMP%] {\n  margin: 20px 0px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-record-btn[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 84px;\n  height: 84px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file[_ngcontent-%COMP%] {\n  border: 1px solid #EAE7EE;\n  background-color: #FCFCFD;\n  border-radius: 64px;\n  padding: 8px 18px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  margin-right: 8px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  display: none;\n}\n.record-page[_ngcontent-%COMP%]   .downaloadAbleLink[_ngcontent-%COMP%] {\n  border: 1px solid #EAE7EE;\n  background-color: #FCFCFD;\n  border-radius: 64px;\n  padding: 8px 18px;\n  margin-top: 12px;\n}\n.record-page[_ngcontent-%COMP%]   .downaloadAbleLink[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  margin-right: 8px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .downaloadAbleLink[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  text-decoration: none;\n  color: #000;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n@media screen and (max-width: 576px) {\n  .record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    width: 100%;\n  }\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%] {\n  padding: 12px 18px;\n  background-color: #FCFCFD;\n  border: 1px solid #EAE7EE;\n  border-radius: 64px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n@media screen and (max-width: 576px) {\n  .record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n@media screen and (max-width: 576px) {\n  .record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .name-size[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  margin-bottom: 8px;\n}\n@media screen and (max-width: 576px) {\n  .record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .name-size[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .name-size[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #554864;\n}\n@media screen and (max-width: 576px) {\n  .record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .name-size[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n    text-overflow: ellipsis;\n    display: block;\n    overflow: hidden;\n    width: 152px;\n  }\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .name-size[_ngcontent-%COMP%]   .size[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 400;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  color: #827198;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .progress[_ngcontent-%COMP%] {\n  height: 100%;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .file[_ngcontent-%COMP%]   .progress[_ngcontent-%COMP%]   mat-progress-bar[_ngcontent-%COMP%] {\n  border-radius: 6px;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .file-data[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.record-page[_ngcontent-%COMP%]   .dr-file-uploaded[_ngcontent-%COMP%]   .upload[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.patient-consent[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px;\n}\n.patient-consent[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n}\n.patient-consent[_ngcontent-%COMP%]   .heading[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 24px;\n  border-top: 1px solid #E3DFE7;\n  border-bottom: 1px solid #E3DFE7;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%]   .danger-img[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-body[_ngcontent-%COMP%]   .consent[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-footer[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  justify-content: flex-end;\n  padding: 12px 18px;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-footer[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  background: transparent;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121B3;\n}\n.patient-consent[_ngcontent-%COMP%]   .model-footer[_ngcontent-%COMP%]   .start[_ngcontent-%COMP%] {\n  background: #4121B3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n}\n.record-started-page[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  height: 100%;\n  text-align: center;\n}\n.record-started-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%] {\n  position: relative;\n}\n.record-started-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  object-fit: fill;\n}\n.record-started-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]:first-child {\n  position: absolute;\n  left: 50%;\n  transform: translateX(-50%);\n}\n.record-started-page[_ngcontent-%COMP%]   .frame[_ngcontent-%COMP%]   .wave[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 200px;\n  object-fit: fill;\n}\n.record-started-page[_ngcontent-%COMP%]   .timing-status[_ngcontent-%COMP%]   .timing[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  line-height: 28.8px;\n  color: #DF3529;\n}\n.record-started-page[_ngcontent-%COMP%]   .timing-status[_ngcontent-%COMP%]   .status[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  color: #2B2532;\n}\n.record-started-page[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  margin-top: 20px;\n}\n.record-started-page[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]   .pause[_ngcontent-%COMP%] {\n  width: 68px;\n  height: 68px;\n  cursor: pointer;\n}\n.record-started-page[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]   .stop[_ngcontent-%COMP%] {\n  width: 68px;\n  height: 68px;\n  cursor: pointer;\n}\n.disabled[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  -webkit-user-select: none;\n  user-select: none;\n  pointer-events: none;\n}\nmat-select[_ngcontent-%COMP%] {\n  color: #2B2532;\n  font-size: 1.4rem;\n  font-weight: 700;\n  line-height: 23.8px;\n  text-align: left;\n  flex: 0 0 150px;\n}'] });
var DrPatientSessionComponent = _DrPatientSessionComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrPatientSessionComponent, { className: "DrPatientSessionComponent", filePath: "src\\app\\doctor-conversation\\dr-patient-session\\dr.patient.session.component.ts", lineNumber: 19 });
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
_RegenerateConfirmationComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegenerateConfirmationComponent, selectors: [["app-regenerate-confirmation"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 16, vars: 3, consts: [[1, "regenrateModalWrapper"], [1, "modalHeader", "d-flex", "align-items-center", "justify-content-between"], [1, "headline-medium"], ["mat-dialog-close", "", 1, "btn"], ["src", "../../../assets/icons/close.svg"], [1, "modalBody"], [1, "body"], [1, "modalFooter", "d-flex", "align-items-center", "justify-content-end"], ["mat-dialog-close", "", 1, "cancelBtn", "btn"], [1, "body-medium", "mb-0"], [1, "confirmBtn", "btn", 3, "mat-dialog-close"]], template: function RegenerateConfirmationComponent_Template(rf, ctx) {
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegenerateConfirmationComponent, { className: "RegenerateConfirmationComponent", filePath: "src\\app\\shared\\components\\regenerate-confirmation\\regenerate-confirmation.component.ts", lineNumber: 12 });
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
  }
  initializeWebSocketConnection() {
    this.socket = lookup2("https://stage-api.healthorbit.ai:3000", {});
    this.socket.on("connect", () => console.log("WebSocket connected."));
    this.socket.on("disconnect", (reason) => console.warn(`WebSocket disconnected: ${reason}`));
    this.socket.on("connect_error", (error) => console.error("WebSocket connection error:", error));
  }
  sendPayload(event, payload) {
    this.socket.emit(event, payload);
  }
  startTask(taskId) {
    this.sendPayload("start-task", taskId);
  }
  onTaskStatus(callback) {
    this.socket.on("task-status", callback);
  }
  onError(callback) {
    this.socket.on("error", callback);
  }
  closeWebSocket() {
    console.log(this.socket.connected);
    if (this.socket.connected) {
      this.socket.disconnect();
      console.log("WebSocket connection closed.");
    }
  }
};
_WebSocketService.\u0275fac = function WebSocketService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _WebSocketService)();
};
_WebSocketService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _WebSocketService, factory: _WebSocketService.\u0275fac, providedIn: "root" });
var WebSocketService = _WebSocketService;

// src/app/doctor-conversation/dr-new-conversation/dr.new.conversation.component.ts
var _c02 = ["openAddNote"];
var _c12 = ["CreateSummaryToolbarModel"];
var _c22 = ["highlightboxWrapper"];
var _c3 = ["audioPlayer"];
var _c4 = ["editPatientModal"];
var _c5 = ["editSummaryModal"];
var _c6 = (a0) => ({ "width": a0 });
function DrNewConversationComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "dr-patient-profile", 37);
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
function DrNewConversationComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "dr-patient-session", 38);
    \u0275\u0275listener("isTranscriptGenerated", function DrNewConversationComponent_Conditional_9_Template_dr_patient_session_isTranscriptGenerated_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.checkAudioRecorded($event, false));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("downloadBackupURL", ctx_r2.downloadableFileUrl);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "button", 57);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_5_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.ShowTranscript());
    });
    \u0275\u0275elementStart(2, "p", 58);
    \u0275\u0275text(3, "Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "img", 59);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r2.is_summary_available);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 46)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const items_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("value", items_r7);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(items_r7 === "Summary" && ctx_r2.selectedPrompt ? ctx_r2.selectedPrompt : items_r7);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_15_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 62);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_15_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.dowanloadPdf());
    });
    \u0275\u0275element(1, "img", 67);
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_15_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 66);
    \u0275\u0275element(1, "img", 68);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275property("href", ctx_r2.report_url || null, \u0275\u0275sanitizeUrl);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 60)(1, "img", 61);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_15_Template_img_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.Re_Generate_Summary());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "button", 62);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_15_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.copyToClipboard("main .summary-wrapper"));
    });
    \u0275\u0275element(3, "img", 63);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 64);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_15_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.editSummary());
    });
    \u0275\u0275element(5, "img", 65);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_15_Conditional_6_Template, 2, 0, "button", 60)(7, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_15_Conditional_7_Template, 2, 1, "a", 66);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r2.selectedPromptId === 28 || ctx_r2.selectedPrompt === "medical discharge summary" || (ctx_r2.selectedPromptId === 29 || ctx_r2.selectedPrompt === "medical summary imcu") ? 6 : 7);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 70);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r10 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", item_r10.primary_key, " ");
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 72);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subItem_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", subItem_r11.primary_key, "");
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_3_Conditional_0_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 76);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_3_Conditional_0_For_4_Template_li_click_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(16);
      return \u0275\u0275resetView(ctx_r2.highlightfromSummary($event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subChildItem_r13 = ctx.$implicit;
    \u0275\u0275property("innerHTML", subChildItem_r13 || "Not Applicable", \u0275\u0275sanitizeHtml);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", subChildItem_r13, " ");
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 75);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "ul");
    \u0275\u0275repeaterCreate(3, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_3_Conditional_0_For_4_Template, 2, 2, "li", 71, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const childItem_r14 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", childItem_r14.primary_key, "");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(childItem_r14.value);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 76);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_3_Conditional_1_Template_li_click_0_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(15);
      return \u0275\u0275resetView(ctx_r2.highlightfromSummary($event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const childItem_r14 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("innerHTML", childItem_r14 || "Not Applicable", \u0275\u0275sanitizeHtml);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", childItem_r14, " ");
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_3_Conditional_0_Template, 5, 1)(1, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_3_Conditional_1_Template, 2, 2, "li", 71);
  }
  if (rf & 2) {
    const childItem_r14 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(14);
    \u0275\u0275conditional(ctx_r2.checkObject(childItem_r14) ? 0 : 1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 74);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(2, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_3_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const item_r16 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r16.primary_key, "");
    \u0275\u0275advance();
    \u0275\u0275repeater(item_r16.value);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 76);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_1_Conditional_0_Template_li_click_0_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext(14);
      return \u0275\u0275resetView(ctx_r2.highlightfromSummary($event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r16 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("innerHTML", item_r16 || "Not Applicable", \u0275\u0275sanitizeHtml);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r16, " ");
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_1_Conditional_0_Template, 2, 2, "li", 71);
  }
  if (rf & 2) {
    const item_r16 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275conditional(item_r16 !== "[not provided]" ? 0 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_Template, 4, 1)(1, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_1_Template, 1, 1);
  }
  if (rf & 2) {
    const item_r16 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(12);
    \u0275\u0275conditional(ctx_r2.checkObject(item_r16) ? 0 : 1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subItem_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(subItem_r11.value);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 73);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subItem_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(subItem_r11.value || "Not Applicable");
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_0_Template, 2, 1, "p", 72)(1, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_Template, 3, 0, "ul")(2, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_2_Template, 2, 1, "p", 73);
  }
  if (rf & 2) {
    const subItem_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(9);
    \u0275\u0275conditional(subItem_r11.primary_key && subItem_r11.value[0] !== "[not provided]" ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.checkArray(subItem_r11.value) ? 1 : 2);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 76);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_1_Template_li_click_0_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext(10);
      return \u0275\u0275resetView(ctx_r2.highlightfromSummary($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subItem_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("innerHTML", subItem_r11 || "Not Applicable", \u0275\u0275sanitizeHtml);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Template, 3, 2)(1, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Conditional_1_Template, 1, 1, "li", 71);
  }
  if (rf & 2) {
    const subItem_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(9);
    \u0275\u0275conditional(ctx_r2.checkObject(subItem_r11) ? 0 : 1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_For_2_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r10 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(item_r10.value);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_0_Template, 2, 1, "p", 70)(1, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Conditional_1_Template, 3, 0, "ul");
  }
  if (rf & 2) {
    const item_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275conditional(item_r10.primary_key ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r10.value ? 1 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Conditional_0_Template, 2, 2);
  }
  if (rf & 2) {
    const item_r10 = ctx.$implicit;
    \u0275\u0275conditional(item_r10 ? 0 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_For_1_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275repeater(ctx_r2.summaryDataValue);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 69);
    \u0275\u0275template(2, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Conditional_2_Template, 2, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.summaryDataValue.length ? 2 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 49);
    \u0275\u0275text(1, "Coming Soon");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 49);
    \u0275\u0275text(1, "Coming Soon");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_div_21_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 79)(1, "div", 80)(2, "div", 81)(3, "div", 82)(4, "span");
    \u0275\u0275text(5, "Doctor\u2019s Note");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(6, "textarea", 83);
    \u0275\u0275listener("input", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_div_21_div_1_Template_textarea_input_6_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.getNotesvalue($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 84);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 85);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_div_21_div_1_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.sendNotes());
    });
    \u0275\u0275text(10, "Save");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", ctx_r2.notesValue);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.currentTime);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_div_21_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 79)(1, "div", 80)(2, "div", 81)(3, "div", 82)(4, "span");
    \u0275\u0275text(5, "Doctor\u2019s Note");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "div", 86)(7, "div", 87)(8, "img", 88);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_div_21_div_2_Template_img_click_8_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.is_addNote = true);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 89)(10, "img", 90);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_div_21_div_2_Template_img_click_10_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.deleteNotes());
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(11, "textarea", 91);
    \u0275\u0275elementStart(12, "p", 84);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(11);
    \u0275\u0275property("value", ctx_r2.notesValue);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.currentTime);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 77);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_div_21_div_1_Template, 11, 2, "div", 78)(2, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_div_21_div_2_Template, 14, 2, "div", 78);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.is_addNote);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.is_addNote && ctx_r2.notesValue);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 53)(1, "button", 54);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_24_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.scroll_top(""));
    });
    \u0275\u0275text(2, "Add note");
    \u0275\u0275elementEnd()();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 92);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.GenerateReferralLetter());
    });
    \u0275\u0275text(1, "Generate Follow-up Letter");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 54);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_30_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.isreferralLetter = true);
    });
    \u0275\u0275text(1, "Show Follow-up Letter ");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "header")(2, "div", 41)(3, "h1");
    \u0275\u0275text(4, "Output");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_5_Template, 5, 1, "div", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 43)(7, "div", 44)(8, "mat-form-field")(9, "mat-select", 45);
    \u0275\u0275listener("valueChange", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Template_mat_select_valueChange_9_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.getSelectedSummary($event));
    });
    \u0275\u0275repeaterCreate(10, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_For_11_Template, 3, 2, "mat-option", 46, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "mat-hint");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 47);
    \u0275\u0275template(15, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_15_Template, 8, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 48)(17, "main");
    \u0275\u0275template(18, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_18_Template, 3, 1, "ng-container")(19, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_19_Template, 2, 0, "h2", 49)(20, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_20_Template, 2, 0, "h2", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_div_21_Template, 3, 2, "div", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "footer", 51)(23, "ul", 52);
    \u0275\u0275template(24, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_24_Template, 3, 0, "li", 53);
    \u0275\u0275elementStart(25, "li", 53)(26, "button", 54);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.Start_New_Session());
    });
    \u0275\u0275text(27, "Start New Recording");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "li", 53);
    \u0275\u0275template(29, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_29_Template, 2, 0, "button", 55)(30, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Conditional_30_Template, 2, 0, "button", 56);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.transcriptToggaled ? 5 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r2.selectedSummary)("matTooltip", ctx_r2.selectedPrompt);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.summaryDataList);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((ctx_r2.selectedSession == null ? null : ctx_r2.selectedSession.created_at) ? ctx_r2.selectedSession == null ? null : ctx_r2.selectedSession.created_at : "--");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.selectedSummary === "Summary" ? 15 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.selectedSummary === "Summary" ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.selectedSummary === "ICD Code" ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.selectedSummary === "CPT Code" ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.is_addNote || ctx_r2.notesValue);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.hideNotesButton ? 24 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(!ctx_r2.referralLetterData ? 29 : 30);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "button", 57);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_5_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.ShowTranscript());
    });
    \u0275\u0275elementStart(2, "p", 58);
    \u0275\u0275text(3, "Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "img", 59);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r2.is_summary_available);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_11_Conditional_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 62);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_11_Conditional_4_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.dowanloadPdf());
    });
    \u0275\u0275element(1, "img", 68);
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_11_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 97);
    \u0275\u0275element(1, "img", 68);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275property("href", ctx_r2.report_url || null, \u0275\u0275sanitizeUrl);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_11_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_11_Conditional_4_Conditional_0_Template, 2, 0, "button", 60)(1, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_11_Conditional_4_Conditional_1_Template, 2, 1, "a", 97);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275conditional(ctx_r2.selectedPromptId === 28 || ctx_r2.selectedPrompt === "medical discharge summary" || (ctx_r2.selectedPromptId === 29 || ctx_r2.selectedPrompt === "medical summary imcu") ? 0 : 1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 60)(1, "img", 96);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_11_Template_img_click_1_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.GenerateReferralLetter());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "button", 62);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_11_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.copyToClipboard("main .followUp-letter"));
    });
    \u0275\u0275element(3, "img", 63);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_11_Conditional_4_Template, 2, 1);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(!ctx_r2.referralLetterData ? 4 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 95)(1, "div", 98)(2, "p", 99);
    \u0275\u0275text(3, "To");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 99);
    \u0275\u0275text(5, "[Doctor Name]");
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "div", 100);
    \u0275\u0275elementStart(7, "p", 99);
    \u0275\u0275text(8, "Best regards,");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 99);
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
function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "header")(2, "div", 41)(3, "h1");
    \u0275\u0275text(4, "Output");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_5_Template, 5, 1, "div", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 93)(7, "div", 44)(8, "p", 94);
    \u0275\u0275text(9, "Follow-up Letter");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 47);
    \u0275\u0275template(11, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_11_Template, 5, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 48)(13, "main");
    \u0275\u0275template(14, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Conditional_14_Template, 11, 3, "div", 95);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "footer", 51)(16, "ul", 52)(17, "li", 53)(18, "button", 54);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.isreferralLetter = false);
    });
    \u0275\u0275text(19, "Show Summary");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "li", 53)(21, "button", 54);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r24);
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
function DrNewConversationComponent_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_0_Template, 31, 11, "div", 40)(1, DrNewConversationComponent_Conditional_10_Conditional_1_Conditional_1_Template, 23, 3, "div", 40);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!ctx_r2.isreferralLetter ? 0 : 1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 105);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 59);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 46)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const session_r29 = ctx.$implicit;
    \u0275\u0275property("value", session_r29);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(session_r29 == null ? null : session_r29.session_id);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_20_Conditional_1_audio_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "audio", 117, 5);
    \u0275\u0275element(2, "source", 119);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r2.file_url, \u0275\u0275sanitizeUrl);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_20_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_20_Conditional_1_audio_0_Template, 3, 1, "audio", 118);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngIf", ctx_r2.file_url);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 109);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_20_Conditional_1_Template, 1, 1, "audio", 117);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.file_url ? 1 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_21_button_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 128)(1, "a", 129);
    \u0275\u0275element(2, "img", 130);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r2.file_url, \u0275\u0275sanitizeUrl);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_21_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 126);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_21_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 127);
    \u0275\u0275text(1, " Optimised with AI ");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 110)(1, "div", 120)(2, "audio", 117, 5);
    \u0275\u0275element(4, "source", 119);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_21_button_5_Template, 3, 1, "button", 121);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 122)(7, "button", 123);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_21_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.transcriptType("original"));
    });
    \u0275\u0275elementStart(8, "p", 124);
    \u0275\u0275text(9, "Original");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 125);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_21_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.transcriptType("optimised"));
    });
    \u0275\u0275template(11, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_21_Conditional_11_Template, 1, 0, "mat-spinner", 126)(12, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_21_Conditional_12_Template, 2, 0, "p", 127);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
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
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_25_Conditional_7_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 138);
  }
  if (rf & 2) {
    const item_r32 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275property("innerHTML", item_r32.start, \u0275\u0275sanitizeHtml)("hidden", !ctx_r2.isCitationOff);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_25_Conditional_7_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 139);
  }
  if (rf & 2) {
    const item_r32 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("innerHTML", item_r32.text, \u0275\u0275sanitizeHtml);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_25_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 137);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_25_Conditional_7_For_2_Conditional_1_Template, 1, 2, "p", 138)(2, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_25_Conditional_7_For_2_Conditional_2_Template, 1, 1, "p", 139);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r32 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r32.start ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r32.text ? 2 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_25_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 136);
    \u0275\u0275repeaterCreate(1, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_25_Conditional_7_For_2_Template, 3, 2, "li", 137, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.optimized_transcrip_value);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 131)(1, "p", 132);
    \u0275\u0275text(2, "Optimised Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 133)(4, "p", 134);
    \u0275\u0275text(5, "Timestamp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-slide-toggle", 135);
    \u0275\u0275listener("change", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_25_Template_mat_slide_toggle_change_6_listener($event) {
      \u0275\u0275restoreView(_r31);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.hideCitation($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(7, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_25_Conditional_7_Template, 3, 0, "ul", 136);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(6);
    \u0275\u0275property("checked", ctx_r2.isCitationOff);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.optimized_transcrip_value ? 7 : -1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 114)(1, "p", 132);
    \u0275\u0275text(2, "Transcript");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 140);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 141);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_26_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.copyTranscript());
    });
    \u0275\u0275element(6, "img", 142);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r2.transcript_value, " ");
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 53)(1, "button", 115);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_29_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r34);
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
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_30_Template(rf, ctx) {
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_35_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 54);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_35_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r35);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.Re_Generate_Summary());
    });
    \u0275\u0275text(1, "Regenerate Summary");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_35_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 54);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_35_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r36);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.Show_Summary());
    });
    \u0275\u0275text(1, "Show Summary");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_35_Conditional_0_Template, 2, 0, "button", 56)(1, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_35_Conditional_1_Template, 2, 0, "button", 56);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(ctx_r2.summaryToggaled ? 0 : 1);
  }
}
function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 115);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_36_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r37);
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
function DrNewConversationComponent_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39)(1, "header")(2, "div", 101)(3, "div", 102)(4, "h1");
    \u0275\u0275text(5, "Transcript");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 103)(7, "button", 104);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.ShowTranscript());
    });
    \u0275\u0275template(8, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_8_Template, 1, 0, "img", 105)(9, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_9_Template, 1, 0, "img", 59);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 93)(11, "div", 106)(12, "mat-form-field")(13, "mat-select", 107);
    \u0275\u0275listener("valueChange", function DrNewConversationComponent_Conditional_10_Conditional_2_Template_mat_select_valueChange_13_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.getSelectedSession($event));
    });
    \u0275\u0275twoWayListener("ngModelChange", function DrNewConversationComponent_Conditional_10_Conditional_2_Template_mat_select_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedSession, $event) || (ctx_r2.selectedSession = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(14, DrNewConversationComponent_Conditional_10_Conditional_2_For_15_Template, 3, 2, "mat-option", 46, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "mat-hint");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 108);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(20, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_20_Template, 2, 1, "div", 109)(21, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_21_Template, 13, 6, "div", 110);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "main", 111)(23, "div", 112)(24, "div", 113);
    \u0275\u0275template(25, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_25_Template, 8, 2)(26, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_26_Template, 7, 1, "div", 114);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "footer", 51)(28, "ul", 52);
    \u0275\u0275template(29, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_29_Template, 3, 1, "li", 53)(30, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_30_Template, 0, 0);
    \u0275\u0275elementStart(31, "li", 53)(32, "button", 115);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.retryOptimizeTranscript());
    });
    \u0275\u0275text(33, "Regenerate Optimize Transcript");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "li", 53);
    \u0275\u0275template(35, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_35_Template, 2, 1)(36, DrNewConversationComponent_Conditional_10_Conditional_2_Conditional_36_Template, 2, 1, "button", 116);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "li", 53)(38, "button", 115);
    \u0275\u0275listener("click", function DrNewConversationComponent_Conditional_10_Conditional_2_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.Start_New_Session());
    });
    \u0275\u0275text(39, "Start New Recording");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", !ctx_r2.is_summary_available);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.summaryToggaled ? 8 : 9);
    \u0275\u0275advance(5);
    \u0275\u0275property("compareWith", ctx_r2.compareObjects);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.selectedSession);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.sessionList);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((ctx_r2.selectedSession == null ? null : ctx_r2.selectedSession.created_at) ? ctx_r2.selectedSession == null ? null : ctx_r2.selectedSession.created_at : "--");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.sessionList.length);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.summaryToggaled ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.summaryToggaled ? 21 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.transcriptOption === "optimised" ? 25 : 26);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.optimized_transcrip_value ? 29 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.optimizeTranscriptFailed ? 30 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.retryCount > 1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.is_summary_available ? 35 : 36);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r2.optimized_transcrip_value);
  }
}
function DrNewConversationComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275template(1, DrNewConversationComponent_Conditional_10_Conditional_1_Template, 2, 1)(2, DrNewConversationComponent_Conditional_10_Conditional_2_Template, 40, 14, "div", 39);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.summaryToggaled ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.transcriptToggaled ? 2 : -1);
  }
}
function DrNewConversationComponent_ng_template_11_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " It looks like you've already created a summary. Are you sure you want to regenerate it? If yes, please select the template and recording to proceed. ");
  }
}
function DrNewConversationComponent_ng_template_11_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Sure! It seems like there isn't a summary created yet. Could you please fill out the form to create one? ");
  }
}
function DrNewConversationComponent_ng_template_11_For_18_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r39 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 163)(1, "span", 99);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "img", 164);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_For_18_Conditional_0_Template_img_click_3_listener() {
      \u0275\u0275restoreView(_r39);
      const item_r40 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.remove(item_r40, "templete"));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r40 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r40 == null ? null : item_r40.key);
  }
}
function DrNewConversationComponent_ng_template_11_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_ng_template_11_For_18_Conditional_0_Template, 4, 1, "div", 163);
  }
  if (rf & 2) {
    const item_r40 = ctx.$implicit;
    \u0275\u0275conditional((item_r40 == null ? null : item_r40.selected) ? 0 : -1);
  }
}
function DrNewConversationComponent_ng_template_11_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r41 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 165);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_For_22_Template_button_click_0_listener() {
      const template_r42 = \u0275\u0275restoreView(_r41).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.getSelectedTemp(template_r42));
    });
    \u0275\u0275elementStart(1, "span", 99);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const template_r42 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(template_r42.key);
  }
}
function DrNewConversationComponent_ng_template_11_For_30_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r43 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 163)(1, "span", 99);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "img", 164);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_For_30_Conditional_0_Template_img_click_3_listener() {
      \u0275\u0275restoreView(_r43);
      const item_r44 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.remove(item_r44, "session"));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r44 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r44 == null ? null : item_r44.session_id);
  }
}
function DrNewConversationComponent_ng_template_11_For_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_ng_template_11_For_30_Conditional_0_Template, 4, 1, "div", 163);
  }
  if (rf & 2) {
    const item_r44 = ctx.$implicit;
    \u0275\u0275conditional((item_r44 == null ? null : item_r44.selected) ? 0 : -1);
  }
}
function DrNewConversationComponent_ng_template_11_For_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r45 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 165);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_For_39_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r45);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "mat-checkbox", 135);
    \u0275\u0275listener("change", function DrNewConversationComponent_ng_template_11_For_39_Template_mat_checkbox_change_1_listener($event) {
      const \u0275$index_572_r46 = \u0275\u0275restoreView(_r45).$index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.getSelectedSess($event, \u0275$index_572_r46));
    });
    \u0275\u0275elementStart(2, "p", 166);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const session_r47 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("checked", session_r47 == null ? null : session_r47.selected);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(session_r47.session_id);
  }
}
function DrNewConversationComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 143)(1, "div", 80)(2, "div", 82);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 144);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r38);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancelSummary());
    });
    \u0275\u0275element(5, "img", 145);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 146)(7, "p");
    \u0275\u0275template(8, DrNewConversationComponent_ng_template_11_Conditional_8_Template, 1, 0)(9, DrNewConversationComponent_ng_template_11_Conditional_9_Template, 1, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 147)(11, "div", 148)(12, "div", 82);
    \u0275\u0275text(13, "Select template");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 149);
    \u0275\u0275text(15, " + add ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 150);
    \u0275\u0275repeaterCreate(17, DrNewConversationComponent_ng_template_11_For_18_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-menu", 151, 6);
    \u0275\u0275repeaterCreate(21, DrNewConversationComponent_ng_template_11_For_22_Template, 3, 1, "button", 152, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 153)(24, "div", 82);
    \u0275\u0275text(25, "Select session");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 149);
    \u0275\u0275text(27, " + add ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 154);
    \u0275\u0275repeaterCreate(29, DrNewConversationComponent_ng_template_11_For_30_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "mat-menu", 155, 7)(33, "div", 156);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_Template_div_click_33_listener($event) {
      \u0275\u0275restoreView(_r38);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(34, "span");
    \u0275\u0275text(35, "Select All");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "mat-checkbox", 157);
    \u0275\u0275listener("change", function DrNewConversationComponent_ng_template_11_Template_mat_checkbox_change_36_listener($event) {
      \u0275\u0275restoreView(_r38);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleAll($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 158);
    \u0275\u0275repeaterCreate(38, DrNewConversationComponent_ng_template_11_For_39_Template, 4, 2, "button", 152, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "div", 159)(41, "button", 160);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r38);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clearAll());
    });
    \u0275\u0275text(42, "Clear All");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "button", 161);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_11_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r38);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.Create());
    });
    \u0275\u0275element(44, "img", 162);
    \u0275\u0275text(45, "Go");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const templateMenu_r48 = \u0275\u0275reference(20);
    const sessionMenu_r49 = \u0275\u0275reference(32);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.is_summary_available ? "Regenerate Summary" : "Create summary");
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.is_summary_available ? 8 : 9);
    \u0275\u0275advance(6);
    \u0275\u0275property("matMenuTriggerFor", templateMenu_r48);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.templateList);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r2.templateList);
    \u0275\u0275advance(5);
    \u0275\u0275property("matMenuTriggerFor", sessionMenu_r49);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.sessionList);
    \u0275\u0275advance(7);
    \u0275\u0275property("disableRipple", true)("indeterminate", ctx_r2.isIndeterminate())("checked", ctx_r2.isAllChecked());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.sessionList);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", !ctx_r2.disabled_create());
  }
}
function DrNewConversationComponent_ng_template_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r50 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-patient-form", 167);
    \u0275\u0275listener("emitPatientDetails", function DrNewConversationComponent_ng_template_37_Template_app_patient_form_emitPatientDetails_0_listener($event) {
      \u0275\u0275restoreView(_r50);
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
function DrNewConversationComponent_ng_template_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r51 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 79)(1, "div", 80)(2, "div", 81)(3, "div", 102)(4, "h3");
    \u0275\u0275text(5, "Add Note");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "div", 86)(7, "div", 89)(8, "img", 168);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_39_Template_img_click_8_listener() {
      \u0275\u0275restoreView(_r51);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.deleteNotes());
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(9, "mat-form-field", 169)(10, "mat-label");
    \u0275\u0275text(11, " Add Note");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "textarea", 170, 8);
    \u0275\u0275twoWayListener("ngModelChange", function DrNewConversationComponent_ng_template_39_Template_textarea_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r51);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.currentNote, $event) || (ctx_r2.currentNote = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function DrNewConversationComponent_ng_template_39_Template_textarea_input_12_listener($event) {
      \u0275\u0275restoreView(_r51);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.getNotesvalue($event));
    });
    \u0275\u0275text(14, "          ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 171)(16, "button", 160);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_39_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r51);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.close());
    });
    \u0275\u0275text(17, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 172);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_39_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r51);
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
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 70);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r53 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", item_r53.primary_key, " ");
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 72);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subItem_r54 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", subItem_r54.primary_key, "");
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_4_Conditional_0_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r55 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 193);
    \u0275\u0275listener("blur", function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_4_Conditional_0_For_4_Template_li_blur_0_listener($event) {
      const \u0275$index_724_r56 = \u0275\u0275restoreView(_r55).$index;
      const subChildItem_r57 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(11);
      return \u0275\u0275resetView(ctx_r2.onNewSubChildItem($event, subChildItem_r57.value, \u0275$index_724_r56));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subChildItem2_r58 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(13);
    \u0275\u0275classProp("editable", ctx_r2.isSummaryEditable);
    \u0275\u0275property("innerHTML", subChildItem2_r58 || "", \u0275\u0275sanitizeHtml)("contentEditable", ctx_r2.isSummaryEditable);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_4_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r59 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 176);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_4_Conditional_0_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r59);
      const subChildItem_r57 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(11);
      return \u0275\u0275resetView(ctx_r2.addNewSubChildItem(subChildItem_r57.value));
    });
    \u0275\u0275text(1, " Add New Line ");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 75);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "ul");
    \u0275\u0275repeaterCreate(3, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_4_Conditional_0_For_4_Template, 1, 4, "li", 191, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_4_Conditional_0_Conditional_5_Template, 2, 0, "button", 190);
  }
  if (rf & 2) {
    const subChildItem_r57 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", subChildItem_r57.primary_key, "");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(subChildItem_r57.value);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isSummaryEditable ? 5 : -1);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r60 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 193);
    \u0275\u0275listener("blur", function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_4_Conditional_1_Template_li_blur_0_listener($event) {
      \u0275\u0275restoreView(_r60);
      const \u0275$index_717_r61 = \u0275\u0275nextContext().$index;
      const childItem_r62 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(9);
      return \u0275\u0275resetView(ctx_r2.onSubChildListBlur($event, childItem_r62.value, \u0275$index_717_r61));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subChildItem_r57 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(11);
    \u0275\u0275classProp("editable", ctx_r2.isSummaryEditable);
    \u0275\u0275property("innerHTML", subChildItem_r57 || "", \u0275\u0275sanitizeHtml)("contentEditable", ctx_r2.isSummaryEditable);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_4_Conditional_0_Template, 6, 2)(1, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_4_Conditional_1_Template, 1, 4, "li", 191);
  }
  if (rf & 2) {
    const subChildItem_r57 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(11);
    \u0275\u0275conditional(ctx_r2.checkObject(subChildItem_r57) ? 0 : 1);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r63 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 176);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r63);
      const childItem_r62 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(9);
      return \u0275\u0275resetView(ctx_r2.addSubChildItem(childItem_r62.value));
    });
    \u0275\u0275text(1, "Add New Line");
    \u0275\u0275elementEnd();
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 74);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "ul");
    \u0275\u0275repeaterCreate(3, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_For_4_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275template(5, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_5_Template, 2, 0, "button", 190);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const childItem_r62 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(9);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(childItem_r62.primary_key);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(childItem_r62.value);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isSummaryEditable ? 5 : -1);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r64 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 193);
    \u0275\u0275listener("blur", function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_1_Conditional_0_Template_li_blur_0_listener($event) {
      \u0275\u0275restoreView(_r64);
      const \u0275$index_710_r65 = \u0275\u0275nextContext(2).$index;
      const \u0275$index_701_r66 = \u0275\u0275nextContext(3).$index;
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.onSubItemItemBlur($event, \u0275$index_701_r66, \u0275$index_710_r65));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const childItem_r62 = \u0275\u0275nextContext(2).$implicit;
    const item_r53 = \u0275\u0275nextContext(6).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("editable", ctx_r2.isSummaryEditable);
    \u0275\u0275property("innerHTML", childItem_r62 || " ", \u0275\u0275sanitizeHtml)("contentEditable", ctx_r2.isSummaryEditable);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r53);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_1_Conditional_0_Template, 2, 5, "li", 191);
  }
  if (rf & 2) {
    const childItem_r62 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275conditional(childItem_r62 !== "[not provided]" ? 0 : -1);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_0_Template, 6, 2)(1, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Conditional_1_Template, 1, 1);
  }
  if (rf & 2) {
    const childItem_r62 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(9);
    \u0275\u0275conditional(ctx_r2.checkObject(childItem_r62) ? 0 : 1);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r67 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 176);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r67);
      const \u0275$index_701_r66 = \u0275\u0275nextContext(3).$index;
      const \u0275$index_692_r68 = \u0275\u0275nextContext(3).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.addNewSubItem(\u0275$index_692_r68, \u0275$index_701_r66));
    });
    \u0275\u0275elementStart(1, "p", 183);
    \u0275\u0275text(2, "Add New Line");
    \u0275\u0275elementEnd()();
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_For_2_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_Conditional_3_Template, 3, 0, "button", 190);
  }
  if (rf & 2) {
    const subItem_r54 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275advance();
    \u0275\u0275repeater(subItem_r54.value);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isSummaryEditable && !ctx_r2.checkObject(subItem_r54.value[0]) ? 3 : -1);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r69 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 194);
    \u0275\u0275listener("blur", function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_2_Template_p_blur_0_listener($event) {
      \u0275\u0275restoreView(_r69);
      const subItem_r54 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.onSubChildBlur($event, subItem_r54));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subItem_r54 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275classProp("editable", ctx_r2.isSummaryEditable);
    \u0275\u0275property("contentEditable", ctx_r2.isSummaryEditable);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", subItem_r54.value || "", "");
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_0_Template, 2, 1, "p", 72)(1, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_1_Template, 4, 1)(2, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Conditional_2_Template, 2, 4, "p", 192);
  }
  if (rf & 2) {
    const subItem_r54 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275conditional(subItem_r54.primary_key && subItem_r54.value[0] !== "[not provided]" ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.checkArray(subItem_r54.value) ? 1 : 2);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r70 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 193);
    \u0275\u0275listener("blur", function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_1_Template_li_blur_0_listener($event) {
      \u0275\u0275restoreView(_r70);
      const \u0275$index_701_r66 = \u0275\u0275nextContext().$index;
      const \u0275$index_692_r68 = \u0275\u0275nextContext(3).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onListItemBlur($event, \u0275$index_692_r68, \u0275$index_701_r66));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subItem_r54 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275classProp("editable", ctx_r2.isSummaryEditable);
    \u0275\u0275property("innerHTML", subItem_r54 || "", \u0275\u0275sanitizeHtml)("contentEditable", ctx_r2.isSummaryEditable);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_0_Template, 3, 2)(1, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Conditional_1_Template, 1, 4, "li", 191);
  }
  if (rf & 2) {
    const subItem_r54 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275conditional(ctx_r2.checkObject(subItem_r54) ? 0 : 1);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r71 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 176);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r71);
      const $index_r72 = \u0275\u0275nextContext(3).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.addNewList($index_r72));
    });
    \u0275\u0275elementStart(1, "p", 183);
    \u0275\u0275text(2, "Add New Line");
    \u0275\u0275elementEnd()();
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_For_2_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_Conditional_3_Template, 3, 0, "button", 190);
  }
  if (rf & 2) {
    const item_r53 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(item_r53.value);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isSummaryEditable ? 3 : -1);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_0_Template, 2, 1, "p", 70)(1, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Conditional_1_Template, 4, 1);
  }
  if (rf & 2) {
    const item_r53 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275conditional(item_r53.primary_key ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r53.value ? 1 : -1);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Conditional_0_Template, 2, 2);
  }
  if (rf & 2) {
    const item_r53 = ctx.$implicit;
    \u0275\u0275conditional(item_r53 ? 0 : -1);
  }
}
function DrNewConversationComponent_ng_template_41_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DrNewConversationComponent_ng_template_41_Conditional_9_For_1_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r2.backupSummaryData);
  }
}
function DrNewConversationComponent_ng_template_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r52 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 173)(1, "header", 174)(2, "p", 175);
    \u0275\u0275text(3, "Edit Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 176);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_41_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r52);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancelEditSummary());
    });
    \u0275\u0275element(5, "img", 177);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "main", 178)(7, "div", 179)(8, "div", 69);
    \u0275\u0275template(9, DrNewConversationComponent_ng_template_41_Conditional_9_Template, 2, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 180)(11, "p", 181);
    \u0275\u0275text(12, "Instructions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 182)(14, "p", 99);
    \u0275\u0275text(15, "Add a New Line");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p", 183);
    \u0275\u0275text(17, ' To add a new line, click the "Add New Line" button located below to the list. ');
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "p", 184);
    \u0275\u0275text(19, ` Example: If you're editing a summary about "Subjective," click the "Add List Line" button to add new list. `);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 182)(21, "p", 99);
    \u0275\u0275text(22, "Save Content for a Specific Line");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "p", 183);
    \u0275\u0275text(24, " To save the content of a specific line, click away or remove focus from the current line by clicking on another part of the screen. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 184);
    \u0275\u0275text(26, ' Example: After typing "Severe headache" under "Subjective," click anywhere outside the text box to automatically save the content. ');
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 182)(28, "p", 99);
    \u0275\u0275text(29, "Save All Changes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "p", 183);
    \u0275\u0275text(31, ` To save all the changes you've made, click the "Save" button located at the bottom of the screen. `);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "p", 184);
    \u0275\u0275text(33, ' Example: After making updates to "Subjective" click the "Save" button to confirm and save all edits to the summary. ');
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 182)(35, "p", 99);
    \u0275\u0275text(36, "Cancel Changes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "p", 183);
    \u0275\u0275text(38, ' If you want to discard your edits, click the "Cancel" button located next to the "Apply" button. This will restore the content to its original state. ');
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "p", 184);
    \u0275\u0275text(40, ` Example: If you've added a new line by mistake under "Subjective," click "Cancel" to remove the changes. `);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(41, "footer", 185)(42, "div", 186)(43, "button", 187);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_41_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r52);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancelEditSummary());
    });
    \u0275\u0275elementStart(44, "p", 188);
    \u0275\u0275text(45, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "button", 189);
    \u0275\u0275listener("click", function DrNewConversationComponent_ng_template_41_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r52);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.saveEditedSummary());
    });
    \u0275\u0275elementStart(47, "p", 188);
    \u0275\u0275text(48, "Save");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r2.backupSummaryData.length ? 9 : -1);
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
    this.selectedSessionList = [];
    this.selectedTemplateList = [];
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
    this.$destroy = new Subject();
    this.domSanitizer = inject(DomSanitizer);
    this.changeDetectionRef = inject(ChangeDetectorRef);
    this.patientFormService = inject(PatientFormService);
    this.commonService = inject(CommonService);
    this.authService = inject(AuthService);
    this.recordingService = inject(RecodingService);
    this.dateService = inject(DateService);
    this.askAiService = inject(AskAiService);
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
  }
  ngOnInit() {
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
  showDetail(event) {
    this.isCitationOff = false;
    this.doctorData.name = event?.created_by?.full_name;
    this.doctorData.spaciality = event?.created_by?.specialities.map((specialization) => ({ name: specialization?.name }));
    if (event?.sessions?.length) {
      this.sessionList = event?.sessions;
      this.selectedPrompt = this.sessionList[0]?.prompt;
      this.symptomsArray = this.sessionList.map((session) => session?.symptoms)[0] && this.sessionList.map((session) => session?.symptoms)[0].split(",");
      this.selectedSession = this.sessionList[0];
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
      this.update_summary(data);
      this.update_codes(data?.codes);
      this.update_note(data?.note);
      this.update_transcript(data?.transcript);
      this.update_optimized_transcript(data?.optimized_transcript);
      this.update_report_url(data?.report_url);
      this.update_file_url(data?.file_url);
    }
  }
  flattenNestedObject(parsedObj) {
    let result = {};
    if (!parsedObj || typeof parsedObj !== "object")
      return [];
    function recursive(parentKey, parentObj, childObj) {
      let tempArray = [];
      for (const key2 in childObj) {
        if (Object.prototype.hasOwnProperty.call(childObj, key2)) {
          const childValue = childObj[key2]?.["value"];
          if (Array.isArray(childValue)) {
            for (const value2 of childValue) {
              if (typeof value2 === "object") {
                recursive(key2, childObj, value2);
              }
            }
          }
          tempArray.push(childObj[key2]);
          parentObj[parentKey]["value"] = tempArray;
        }
      }
    }
    for (const key in parsedObj) {
      if (Object.prototype.hasOwnProperty.call(parsedObj, key)) {
        if (Array.isArray(parsedObj[key]?.["value"])) {
          const nestedObject = parsedObj[key]["value"];
          if (nestedObject.length) {
            for (const nestedobj of nestedObject) {
              if (typeof nestedobj === "object") {
                recursive(key, parsedObj, nestedobj);
              }
            }
          }
        }
        result[key] = parsedObj[key];
      }
    }
    return Object.values(result);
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
    this.summaryDataValue = [];
    if (data?.edited_summary) {
      try {
        this.summaryDataValue = this.commonService.handleAIResponse(data?.edited_summary);
        if (this.summaryDataValue) {
          showSummary();
        }
      } catch (error) {
        showUnexpectedError();
      }
    } else if (data?.summary) {
      const originalSummary = data?.summary;
      try {
        const parsedSummary = this.commonService.handleAIResponse(originalSummary);
        if (parsedSummary) {
          this.summaryDataValue = this.flattenNestedObject(parsedSummary);
          showSummary();
          this.removeHighlightAfterSummary();
          setTimeout(() => this.removeExistingHighlights(), 0);
          this.changeDetectionRef.detectChanges();
        }
      } catch (error) {
        showUnexpectedError();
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
      this.askAiService.isShowAskAi.update((prevValue) => prevValue = true);
    } else {
      this.transcript_value = "";
      this.transcriptToggaled = false;
      this.collapse_btn = false;
      this.isTranscriptGenerated = false;
    }
  }
  update_optimized_transcript(optimized_transcript_input) {
    if (optimized_transcript_input) {
      this.optimizeTranscriptBackup = optimized_transcript_input;
      try {
        const optimized_transcript = JSON.parse(optimized_transcript_input);
        this.conversationType = Array.isArray(optimized_transcript?.OptimizedTranscription) ? 2 : 1;
        if (this.conversationType === 1 || this.conversationType === 2) {
          this.transcriptOption = "optimised";
          this.highlightTranscriptArrayErrors(this.transcriptValue, optimized_transcript).then((modifiedTranscript) => {
            this.optimized_transcrip_value = modifiedTranscript.map((item) => {
              return {
                start: this.commonService.processCitations(item.start),
                text: this.domSanitizer.bypassSecurityTrustHtml(item.text)
              };
            });
          }).then(() => {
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
      } catch (error) {
        this.toasterService.showToaster({
          title: "Error",
          message: "Unexpected error occurs while generating optimize transcript."
        }, "error-light");
        this.optimized_transcrip_value = "";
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
            this.isCitationOff = false;
            this.transcriptOption = "original";
            this.optimized_transcrip_value = "";
            this.summaryDataValue = [];
            this.summaryToggaled = false;
            if (this.taskId) {
              this.fetchTaskDetails(this.taskId, this.isAudioRecordedBackup);
            } else {
              this.checkAudioRecorded(this.retryTranscriptPayload, true);
            }
          }
        }
      }
    });
  }
  checkAudioRecorded(isAudioRecorded, isRetry) {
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
    const formData = this.buildFormData(isAudioRecorded, isRetry);
    this.commonService.showLoader();
    this.toasterService.showToaster({
      title: "In Progress",
      message: "Transcript is being generated."
    }, "info-light");
    this.conversationService.generateTranscript(formData).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        this.taskId = response?.task_id;
        if (this.taskId) {
          this.startWebSocketTask(this.taskId, isAudioRecorded);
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
      this.summaryDataValue = [];
    }
    this.is_addNote = false;
    this.notesValue = "";
    if (isRetry) {
      this.conversationService.startNewSession$.update(() => "0");
    }
  }
  buildFormData(isAudioRecorded, isRetry) {
    const formData = new FormData();
    formData.append("session_type", isRetry ? "2" : this.getSessionType());
    formData.append("session_model_id", this.getDecryptedData("last_session_modal_id"));
    formData.append("audio_file", isAudioRecorded);
    formData.append("type_id", "1");
    formData.append("language", this.conversationService.selectedLangugae());
    formData.append("language_codes", this.conversationService.inputLanguage$());
    formData.append("is_starting_new_transcription_session", this.conversationService.startNewSession$());
    const lastConsultationId = this.getDecryptedData("last_consultation_id");
    if (lastConsultationId) {
      formData.append("last_consultation_id", lastConsultationId);
    }
    formData.append("conversation_type", this.conversationService.selectConversation$().toString());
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
      this.showDownloadAudio(isAudioRecorded);
    }
  }
  handleTranscriptError(error, isAudioRecorded) {
    if (error?.message.includes("net::ERR_INTERNET_DISCONNECTED")) {
      this.showDownloadAudio(isAudioRecorded);
    } else {
      this.showDownloadAudio(isAudioRecorded);
      if (error?.error?.message) {
        this.toasterService.showToaster({
          title: "Error",
          message: error.error.message
        }, "error-light");
      }
    }
  }
  handleSuccessfulTranscript(response) {
    const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
    localStorage.setItem("session_type", encryptSession);
    ;
    this.toasterService.showToaster({
      title: "Success",
      message: "Transcript generated successfully."
    }, "success-light");
    this.updateTranscriptData(response);
    this.handleOptimizeTranscript();
  }
  updateTranscriptData(response) {
    this.update_transcript(response?.data?.transcript);
    this.update_file_url(response?.data?.file_url);
    this.transcripttion_id = response?.data?.id;
    this.sessionList = response?.data?.sessions.sort((a, b) => a.id - b.id).map((session) => __spreadProps(__spreadValues({}, session), {
      created_at: this.dateService.formatToFullDateWithTime(session?.created_at)
    }));
    this.symptomsArray = this.sessionList[0]?.symptoms?.split(",");
    if (this.sessionList.length) {
      this.selectedSession = __spreadProps(__spreadValues({}, this.sessionList[this.sessionList.length - 1]), {
        created_at: this.dateService.formatToFullDateWithTime(this.selectedSession?.created_at)
      });
    }
    this.is_summary_available = false;
    this.ngZone.run(() => {
      this.isTranscriptGenerated = true;
      this.conversationService.isTranslate.set(false);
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
          this.transcriptOption = "original";
          this.optimized_transcrip_value = "";
          this.summaryToggaled = false;
          this.optimizeTranscriptFailed = false;
          this.summaryDataValue = [];
          this.is_summary_available = false;
          this.handleOptimizeTranscript();
        }
      }
    });
  }
  showDownloadAudio(AudioBlob) {
    this.isTranscriptGenerated = false;
    this.downloadableFileUrl = AudioBlob;
    this.toasterService.showToaster({
      title: "Error",
      message: "Unfortunately, we couldn't upload your file due to a temporary issue. Please download the recording to keep it safe and avoid any data loss."
    }, "error-light");
  }
  handleOptimizeTranscript() {
    if (+this.selectedSession?.id && this.transcripttion_id) {
      this.optimizeTranscriptFailed = false;
      this.retryCount++;
      this.toasterService.showToaster({
        title: "In Progress",
        message: "Optimize Transcript is Generating"
      }, "info-light");
      this.conversationService.optimiseTranscript({ session_model_id: +this.selectedSession?.id, transcription_id: this.transcripttion_id }).subscribe({
        next: (response) => {
          if (response && response?.status === 200) {
            if (response?.data?.optimized_transcript) {
              this.postPatientHistory();
              this.toasterService.showToaster({
                title: "Success",
                message: "Optimized Transcript generated successfully"
              }, "success-light");
              this.optimizeTranscriptBackup = response?.data?.optimized_transcript;
              this.update_optimized_transcript(response?.data?.optimized_transcript);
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
  getSelectedTemp(item) {
    const index = this.templateList.indexOf(item);
    this.templateList.forEach((el, i) => {
      if (index === i) {
        el.selected = true;
      } else {
        el.selected = false;
      }
    });
    this.seletedData();
  }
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
    const selectedTemplateId = this.selectedTemplateList.length;
    const lastSessionId = this.selectedSessionList.length;
    return !!selectedTemplateId && !!lastSessionId;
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
    if (this.selectedSessionList.length >= 5) {
      this.isCitationOff = false;
      this.toasterService.showToaster({
        title: "Error",
        message: "Please select fewer sessions to generate the summary."
      }, "error-light");
      return;
    }
    const payload = {
      prompt_id: this.templateList.filter((data) => data?.selected)[0]?.id,
      session_model_id: this.sessionList[this.sessionList.length - 1].id,
      transcription_id: this.transcripttion_id || this.selectedSession?.transcription_id,
      selected_sessions: this.selectedSessionList.map((el) => el?.id).join()
    };
    this.selectedPromptId = this.templateList.filter((data) => data?.selected)[0]?.id;
    if (this.selectedPromptId) {
      localStorage.setItem("lastselectedPrompt", this.selectedPromptId.toString());
    }
    this.isreferralLetter = false;
    this.referralLetterData = null;
    this.commonService.showLoader();
    this.toasterService.showToaster({
      title: "In Progress",
      message: "Summary is Generating"
    }, "info-light");
    this.conversationService.createSummary(payload).pipe(takeUntil(this.destroy$)).subscribe({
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
            this.notesValue = "";
            this.is_addNote = false;
            this.processHighlightCitations();
            this.removeExistingHighlights();
          }
        }
      },
      error: (error) => {
        if (error) {
          this.toasterService.showToaster({
            title: "Error",
            message: error?.error?.message
          }, "error-light");
          this.is_summary_available = false;
          this.summaryToggaled = false;
          this.transcriptToggaled = false;
        }
      },
      complete: () => {
        this.hideSuggestionBox();
        this.summaryToggaled = true;
        this.removeHighlightAfterSummary();
        this.commonService.hideLoader();
      }
    });
  }
  startWebSocketTask(taskId, isAudioRecorded) {
    this.commonService.showLoader();
    this.wsService.initializeWebSocketConnection();
    this.wsService.startTask(taskId);
    this.wsService.onTaskStatus((data) => {
      console.log("Task status:", data.status);
      switch (data.status) {
        case "pending":
          this.toasterService.showToaster({
            title: data?.status,
            message: data?.message
          }, "info-light");
          break;
        case "success":
          this.commonService.hideLoader();
          this.isTaskCompleted = true;
          console.log("Summary generation completed successfully:", data);
          ;
          this.toasterService.showToaster({
            title: data?.status,
            message: "Transcript generation completed successfully"
            // message:data?.message
          }, "success-light");
          this.fetchTaskDetails(data, isAudioRecorded);
          break;
        case "unknown":
          this.commonService.hideLoader();
          this.showDownloadAudio(isAudioRecorded);
          this.toasterService.showToaster({
            title: "Unknown Error",
            message: "An unknown error occured. Please try again"
          }, "error-light");
          break;
      }
    });
    this.wsService.onError((error) => {
      console.error("WebSocket Error:", error.message);
      this.toasterService.showToaster({
        title: "Error",
        message: "WebSocket Error: " + error.message
      }, "error-light");
    });
  }
  fetchTaskDetails(data, isAudioRecorded) {
    console.log("Fetching details for task:", data.taskId);
    const payload = {
      task_id: this.taskId
    };
    this.conversationService.getResultBasedOnTaskId(payload).subscribe({
      next: (response) => {
        if (response) {
          console.log(response);
          this.handleTranscriptResponse(response, isAudioRecorded);
        }
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
  /* ********************** Process Citation for highlighting matching content ************************** ******* */
  processHighlightCitations() {
    setTimeout(() => {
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
    }, 0);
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
    const payload = __spreadProps(__spreadValues({}, this.pagination), { type: 1 });
    this.patientService.getPromptData(payload).pipe(takeUntil(this.$destroy)).subscribe({
      next: (res) => {
        if (res) {
          this.templateList = res?.data?.map((data) => {
            return __spreadProps(__spreadValues({}, data), { selected: false });
          });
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
          const conversationType = this.encryptionService.getDecryptedData("session_type") || this.conversationService.conversationType();
          if (conversationType !== conversationOptions.Follow_Up_Conversation) {
            this.handleComplete();
          }
        }
      });
    });
  }
  setPatientData(data) {
    this.consultationData = data?.consultations || null;
    this.currentConsultation = data?.myConsultation || null;
    this.patientData.name = data?.name || null;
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
        if (sessionData.length === 0)
          return;
        this.appendData(sessionData[0]);
        this.sessionList = sessionData.sort((a, b) => (a.id ?? 0) - (b.id ?? 0)).map((session) => __spreadProps(__spreadValues({}, session), {
          created_at: this.dateService.formatToFullDateWithTime(session?.created_at.replace(" ", "T") ?? "")
        }));
        const firstSessionSymptoms = this.sessionList[0]?.symptoms ?? "";
        this.symptomsArray = firstSessionSymptoms.split(",").filter(Boolean);
        const latestSession = sessionData[sessionData.length - 1] ?? {};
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
        this.optimizeTranscriptFailed = !latestSession?.optimized_transcript;
      },
      error: (err) => {
        console.error("Error fetching consultation details:", err);
        this.toasterService.showToaster({ title: "Error", message: "Failed to fetch consultation details. Please try again later." }, "error-light");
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
  }
  compareObjects(o1, o2) {
    return o1.id === o2.id;
  }
  getSelectedSession(data) {
    if (data) {
      this.isCitationOff = false;
      this.selectedSession = data;
      this.conversationService.getSessionData({
        session_id: data?.session_id,
        session_model_id: data?.id
      }).pipe(takeUntil(this.destroy$)).subscribe({
        next: (response) => {
          if (response?.status === 200 && response?.data.length) {
            const data2 = response?.data[0];
            this.transcripttion_id = response?.data[0].transcription_id;
            this.selectedPrompt = response?.data[0]?.prompt;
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
      this.update_optimized_transcript(this.optimizeTranscriptBackup);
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
    this.isCitationOff = false;
    this.Generate_Summary();
  }
  Show_Summary() {
    this.isCitationOff = false;
    this.toggaleSummary();
  }
  Generate_Summary() {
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
    this.sessionList[this.sessionList.length - 1].selected = true;
    this.dialogRef = this.modalService.open(this.CreateSummaryToolbarModel, {
      width: "550px",
      disableClose: true
    });
  }
  Start_New_Session() {
    this.isCitationOff = false;
    this.isTranscriptGenerated = false;
    this.recordingService.audioBlob$.set(void 0);
    this.conversationService.startNewSession$.update((prevValue) => prevValue = "1");
    const encryptSession = this.encryptionService.encrypt(conversationOptions.Follow_Up_Conversation);
    localStorage.setItem("session_type", encryptSession);
    this.conversationService.isTranslate.update((prevValue) => prevValue = true);
  }
  getNotesvalue(event) {
    const inputElement = event.target;
    this.notesInputValue = inputElement.value;
  }
  sendNotes() {
    const notevalue = this.notesInputValue || this.notesValue;
    if (notevalue) {
      const payload = { id: this.transcripttion_id || this.selectedSession?.transcription_id, text: notevalue };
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
        message: "Please give some notes first!"
      }, "error-light");
    }
  }
  update_note(note) {
    if (note) {
      this.notesValue = note;
      this.hideNotesButton = false;
      this.conversationService.isTranslate.update((prevValue) => prevValue = false);
    } else {
      this.notesValue = "";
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
      const jsonTextIndex = optimizedTranscript?.OptimizedTranscription;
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
      for (const key in errorData) {
        if (key.toLowerCase() !== "prescription") {
          this.errors.push(...errorData[key].map((err) => __spreadProps(__spreadValues({}, err), { key })));
        }
      }
      const highlightedTranscript = this.errors.reduce((acc, error, index) => {
        const escapedError = error.error.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const escapedCorrection = error.correction.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const errorRegex = new RegExp(`${escapedError}`, "gi");
        const correctionRegex = new RegExp(`${escapedCorrection}`, "gi");
        return acc.map((sentence) => {
          if (sentence.text) {
            if (sentence.text.toLowerCase() === error.error.toLowerCase()) {
              sentence.text = `<span class="error-highlight error" data-id="${index}" data-key="${error.key}">${sentence.text}</span>`;
            } else {
              sentence.text = sentence.text.replace(errorRegex, (match) => {
                return `<span class="error-highlight error" data-id="${index}" data-key="${error.key}">${error.correction}</span>`;
              }).replace(correctionRegex, (match) => {
                return `<span class="error-highlight correction" data-id="${index}" data-key="${error.key}">${match}</span>`;
              });
            }
          }
          return sentence;
        });
      }, [...jsonTextIndex]);
      resolve(highlightedTranscript);
    });
  }
  addErrorEventListeners() {
    this.transcriptOption = "optimised";
    this.changeDetectionRef.detectChanges();
    setTimeout(() => {
      const errorElements = document.querySelectorAll(".error-highlight");
      this.totalError = errorElements.length;
      errorElements.forEach((element, index) => {
        const target = element;
        target.addEventListener("click", (event) => {
          const errorIndex = event.target.getAttribute("data-id");
          if (errorIndex !== null) {
            this.showSuggestionBox(event, +errorIndex, index);
          }
        });
      });
    }, 1e3);
  }
  handleHighlightBoxMouseOut(event) {
    const errorElements = document.querySelectorAll(".error-highlight");
    if (!Array.from(errorElements).some((el) => el.contains(event.relatedTarget))) {
      this.hideSuggestionBox();
    }
  }
  handleHighlightBoxMouseOver() {
    this.highlightboxWrapper.nativeElement.style.display = "block";
  }
  showSuggestionBox(event, errorIndex, showIndex) {
    this.currentErrorIndex = errorIndex;
    this.showIndex = showIndex;
    const error = this.errors[errorIndex];
    const errorKey = this.errors[errorIndex]?.key;
    this.updateHighlightboxContent(error, errorKey);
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
  updateHighlightboxContent(error, errorKey) {
    const errorTextElement = this.highlightboxWrapper.nativeElement.querySelector(".errorText");
    const correctTextElement = this.highlightboxWrapper.nativeElement.querySelector(".correctText");
    const errorTag = this.highlightboxWrapper.nativeElement.querySelector(".errorTag");
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector(".changesentenceControl");
    if (errorTextElement && correctTextElement && inputElement && errorTag) {
      errorTextElement.textContent = error.error;
      correctTextElement.textContent = error.correction;
      inputElement.value = "";
      errorTag.textContent = errorKey;
      correctTextElement.addEventListener("click", (event) => {
        event.stopPropagation();
        this.replaceErrorWithCorrection(error, correctTextElement);
      });
      errorTextElement.addEventListener("click", (event) => {
        event.stopPropagation();
        this.replaceCorrectionWithError(error, errorTextElement);
      });
    }
  }
  replaceErrorWithCorrection(error, correctTextElement) {
    const errorIndex = this.errors.indexOf(error);
    if (errorIndex !== -1) {
      const newSentence = error.correction || error.corrected;
      if (newSentence) {
        const targetElement = document.querySelector(`.error-highlight[data-id="${errorIndex}"]`);
        targetElement.textContent = newSentence;
        console.log(targetElement, "targetElement");
        if (this.optimiseTranscriptValue) {
          const errorCategory = error.key;
          const errorList = this.optimiseTranscriptValue["JSONText:"][errorCategory] || this.optimiseTranscriptValue[errorCategory];
          const errorObj = errorList.find((err) => err.error === error.error);
          if (errorObj) {
            errorObj.error = newSentence;
          }
        }
        this.hideSuggestionBox();
      }
    }
  }
  replaceCorrectionWithError(correction, errorTextElement) {
    const errorIndex = this.errors.indexOf(correction);
    if (errorIndex !== -1) {
      const newSentence = correction.error || correction.corrected;
      if (newSentence) {
        const targetElement = document.querySelector(`.error-highlight[data-id="${errorIndex}"]`);
        targetElement.textContent = newSentence;
        if (this.optimiseTranscriptValue) {
          const errorCategory = correction.key;
          const errorList = this.optimiseTranscriptValue["JSONText:"][errorCategory] || this.optimiseTranscriptValue[errorCategory];
          const errorObj = errorList.find((err) => err.error === correction.error);
          if (errorObj) {
            errorObj.error = newSentence;
          }
        }
        this.hideSuggestionBox();
      }
    }
  }
  updateTranscriptWithCorrection() {
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector(".changesentenceControl");
    const newSentence = inputElement.value;
    if (newSentence) {
      const error = this.errors[this.currentErrorIndex];
      const errorRegex = new RegExp(`\\b${error.error}\\b`, "g");
      this.errors[this.currentErrorIndex].correction = newSentence;
      const errorElements = document.querySelector(`.error-highlight[data-id="${this.currentErrorIndex}"]`);
      errorElements.textContent = newSentence;
      if (this.optimiseTranscriptValue) {
        const errorCategory = this.errors[this.currentErrorIndex].key;
        const errorList = this.optimiseTranscriptValue["JSONText:"][errorCategory] || this.optimiseTranscriptValue[errorCategory];
        const errorObj = errorList.find((err) => err.error === error.error);
        if (errorObj) {
          errorObj.error = newSentence;
        }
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
    this.updateHighlightboxContent(nextError, errorKey);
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
    this.updateHighlightboxContent(prevError, errorKey);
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
  addNewList(parentIndex) {
    if (!this.backupSummaryData[parentIndex].value) {
      this.backupSummaryData[parentIndex].value = [];
    }
    this.backupSummaryData[parentIndex].value.push(" ");
  }
  addNewSubItem(parentIndex, subIndex) {
    const parent = this.backupSummaryData[parentIndex];
    if (parent && Array.isArray(parent.value)) {
      const subItem = parent.value[subIndex];
      if (subItem && Array.isArray(subItem.value)) {
        subItem.value.push(" ");
      } else {
        parent.value[subIndex].value = [" "];
      }
    }
  }
  addNewItem(parentIndex) {
    const parent = this.backupSummaryData[parentIndex];
    if (parent) {
      if (!Array.isArray(parent.value)) {
        parent.value = [];
      }
      parent.value.push("New Item");
    }
  }
  addSubChildItem(subChildArray) {
    if (subChildArray.length) {
      subChildArray.push("");
    }
  }
  addNewSubChildItem(targetArray) {
    if (targetArray.length) {
      targetArray.push("");
    }
  }
  onListItemBlur(event, parentIndex, subIndex) {
    const inputValue = event.target.textContent.trim();
    if (inputValue) {
      this.backupSummaryData[parentIndex].value[subIndex] = inputValue;
    } else {
      this.backupSummaryData[parentIndex].value.splice(subIndex, 1);
    }
  }
  onSubItemItemBlur(event, parentIndex, subIndex) {
    const inputValue = event.target.innerText.trim();
    if (inputValue) {
      this.backupSummaryData[parentIndex].value[subIndex] = inputValue;
    } else {
      this.backupSummaryData[parentIndex].value.splice(subIndex, 1);
    }
  }
  onSubChildListBlur(event, subChildList, subChildIndex) {
    const inputValue = event.target.textContent.trim();
    if (inputValue) {
      subChildList[subChildIndex] = inputValue;
    } else {
      subChildList.splice(subChildIndex, 1);
    }
  }
  onNewSubChildItem(event, targetList, targetIndex) {
    const inputValue = event.target.textContent.trim();
    if (inputValue) {
      targetList[targetIndex] = inputValue;
    } else {
      targetList.splice(targetIndex, 1);
    }
  }
  onSubChildBlur(event, target) {
    const inputValue = event.target.textContent.trim();
    if (inputValue) {
      target.value = inputValue;
    } else {
      target.value = "";
    }
  }
  saveEditedSummary() {
    this.summaryDataValue = JSON.parse(JSON.stringify(this.backupSummaryData));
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
    this.backupSummaryData = JSON.parse(JSON.stringify(this.summaryDataValue));
    this.dialogRef.close();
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
  ngOnDestroy() {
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
    \u0275\u0275viewQuery(_c02, 7);
    \u0275\u0275viewQuery(_c12, 7);
    \u0275\u0275viewQuery(_c22, 5);
    \u0275\u0275viewQuery(_c3, 5);
    \u0275\u0275viewQuery(_c4, 7);
    \u0275\u0275viewQuery(_c5, 7);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.openAddNote = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.CreateSummaryToolbarModel = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.highlightboxWrapper = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.audioPlayer = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.editForm = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.editSummaryModal = _t.first);
  }
}, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 43, vars: 11, consts: [["CreateSummaryToolbarModel", ""], ["highlightboxWrapper", ""], ["editPatientModal", ""], ["openAddNote", ""], ["editSummaryModal", ""], ["audioPlayer", ""], ["templateMenu", "matMenu"], ["sessionMenu", "matMenu"], ["addNote", ""], [1, "dr-home", "h-100"], [1, "consulation", "d-block", "d-sm-block", "d-md-flex", "d-lg-flex", "d-xl-flex", "justify-content-between", "gap-0", "gap-sm-0", "gap-md-3", "lg-md-3", "flex-wrap", "flex-sm-wrap", "flex-md-nowrap", "flex-lg-nowrap", "flex-xl-nowrap", "h-100"], [1, "position-relative", "patient-profile", 3, "ngStyle"], [1, "dr-patient-profile"], [1, "collapse_btn", 3, "click"], [1, "transcript-generation", "my-2", "my-sm-2", "my-md-0", "my-lg-0", 3, "ngStyle"], [1, "dr-patient-session", "h-100"], [3, "downloadBackupURL"], [1, "patient-session-summary"], [1, "highlightboxWrapper"], [1, "toolBar", "d-flex", "align-items-center", "justify-content-between"], [1, "errorTag", "caption-bold"], [1, "paginationControl", "d-flex", "align-items-center"], [1, "count", "body"], [1, "highlightedCount", "body"], [1, "control"], [1, "controlBtn", 3, "click"], ["src", "../../../assets/icons/arrow-square-left.svg"], ["src", "../../../assets/icons/arrow-square-right.svg"], [1, "dismissbtn", "btn", "d-flex", "align-items-center", 3, "click"], ["src", "../../../assets/icons/close-circle.svg", 1, "me-2"], [1, "errorBody"], [1, "body-medium", "errorText", "m-0"], [1, "body-medium", "correctText", "m-0"], [1, "actionWrapper"], ["type", "text", "name", "changeSentence", "id", "changeSentence", "placeholder", "Change the sentence", 1, "changesentenceControl", "body"], [1, "changeCta", 3, "click"], ["src", "../../../assets/icons/dr-home/patient-session/Vector.svg", "alt", ""], [3, "showDetail", "showEditPatientForm", "patientData", "medicalHistory", "doctorData", "consultationData", "symptomsArray"], [3, "isTranscriptGenerated", "downloadBackupURL"], [1, "session-transcript", "d-flex", "flex-column", "h-100"], [1, "session-summary", "d-flex", "flex-column", "h-100"], [1, "upper-heading", "d-flex", "align-items-center", "justify-content-between"], [1, "transcriptActionWrapper"], [1, "lower-heading", "flex-wrap", "flex-sm-wrap", "flex-md-nowrap", "flex-lg-nowrap"], [1, "summarySelectWrapper"], [3, "valueChange", "value", "matTooltip"], [3, "value"], [1, "summary-btn"], ["id", "scroll_top_for_note", 1, "custom-scroll", "h-100", "overflow-auto"], [1, "text-center", "my-4"], ["class", "note-value", 4, "ngIf"], [1, "mt-auto", "p-2"], [1, "optionList", "p-0"], [1, "optionlistItem"], [1, "optioncta", 3, "click"], ["hidden", "", 1, "optioncta"], [1, "optioncta"], [1, "btn", 3, "click", "disabled"], [1, "headline-medium", "mb-0"], ["src", "assets/icons/dr-summary/summary.svg", "alt", "summary"], [1, "action-btn"], ["src", "assets/icons/rotate-left.svg", "alt", "copy", "matTooltip", "Regenerate Summary", 3, "click"], [1, "action-btn", 3, "click"], ["src", "assets/icons/document-copy.svg", "alt", "copy"], [1, "action-btn", "editSummary", 3, "click"], ["src", "../../../assets/icons/edit.svg", "alt", "editSummary"], ["download", "", "matTooltip", "Download Report", 1, "action-btn", 3, "href"], ["src", "assets/icons/dr-summary/import.svg", "alt", "import", "matTooltip", "Download Report"], ["src", "assets/icons/dr-summary/import.svg", "alt", "import"], [1, "p-3", "summary-wrapper"], [1, "headline-bold", "title", 2, "color", "#A5666C"], [1, "body", "my-2", 3, "innerHTML"], [1, "body-bold", "title", 2, "color", "#A5666C"], [1, "body", "my-2"], [1, "subtitle-medium", "title", 2, "color", "#A5666C"], [1, "subtitle", "title", 2, "color", "#A5666C"], [1, "body", "my-2", 3, "click", "innerHTML"], [1, "note-value"], ["class", "add-notes", 4, "ngIf"], [1, "add-notes"], [1, "header"], [1, "doctor"], [1, "name"], ["name", "add-notes", "cols", "4", 3, "input", "value"], [1, "time"], [1, "savebtn", 3, "click"], [2, "display", "flex", "gap", "16px", "margin-bottom", "12px"], [1, "edit"], ["src", "../../../assets/icons/edit.svg", "alt", "edit", "matTooltip", "Edit Notes", 3, "click"], [1, "delete"], ["src", "assets/icons/dr-home/patient-session/trash.svg", "alt", "trash", "matTooltip", "Remove Notes", 3, "click"], ["name", "add-notes", "cols", "4", "disabled", "", 3, "value"], ["hidden", "", 1, "optioncta", 3, "click"], [1, "lower-heading"], [1, "headline-medium", 2, "color", "#A5666C", "padding", "12px 24px"], [1, "p-3"], ["src", "assets/icons/rotate-left.svg", "alt", "copy", 3, "click"], ["download", "", 1, "action-btn", 3, "href"], [1, "p-3", "followUp-letter", 3, "contentEditable"], [1, "body"], [1, "body", 3, "innerHTML"], [1, "upper-heading", "d-flex", "justify-content-between", "align-items-center"], [1, ""], [1, "d-flex", "align-items-center", "justify-content-center", "me-2"], [1, "action_btn", 3, "click", "disabled"], ["src", "assets/icons/dr-summary/summary_active.svg", "alt", "summary_active"], [1, "sessionSelectWrapper"], [3, "valueChange", "ngModelChange", "compareWith", "ngModel"], [1, "count"], [1, "play-pause"], [1, "transcriptControlWrapper", "d-flex", "align-items-center", "flex-wrap"], [1, "h-100", "overflow-auto", "custom-scroll", "output-container"], [1, "show-transcript", "h-100"], [1, "contentbody", "h-100"], [1, "transcriptWrapper"], [1, "optioncta", 3, "click", "disabled"], [1, "optioncta", 3, "disabled"], ["controls", ""], ["controls", "", 4, "ngIf"], [3, "src"], [1, "audioWrapper", "d-flex", "align-items-center"], ["class", "transcriptBtn", "matTooltip", "Download Audio", 4, "ngIf"], [1, "ctaWrapper", "d-flex", "items-center"], [1, "transcriptBtn", 3, "click", "ngClass"], [1, "subtitle-medium", "m-0", "transcript"], [1, "transcriptBtn", 3, "click", "ngClass", "disabled"], ["diameter", "20"], [1, "subtitle-medium", "m-0"], ["matTooltip", "Download Audio", 1, "transcriptBtn"], ["download", "", 3, "href"], ["src", "assets/icons/dr-summary/import.svg"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "subtitle-medium", "title"], [1, "d-flex", "align-items-center"], [1, "subtitle-medium", "mb-0", "me-3"], ["color", "primary", 3, "change", "checked"], [1, "doctorPatientConversation", "p-0", "custom-scroll"], [1, "doctor", "mb-3"], [1, "speaker", "body", 3, "innerHTML", "hidden"], [1, "speaker", "body", 3, "innerHTML"], [1, "body", "transcript", "Originaltranscript", "custom-scroll"], [1, "btn", "transcriptCopy", 3, "click"], ["src", "assets/icons/document-copy.svg"], [1, "create-summary-model"], [1, "cancel", 3, "click"], ["src", "../../../assets/icons/close.svg"], [1, "sure"], [1, "template-selection"], [1, "template"], [1, "add-btn", 3, "matMenuTriggerFor"], [1, "selected-templete"], ["xPosition", "before", "yPosition", "above", 1, "templeteList"], ["mat-menu-item", ""], [1, "session"], [1, "selected-session"], ["xPosition", "before", 1, "session-menu"], [1, "header", 3, "click"], ["color", "primary", 3, "change", "disableRipple", "indeterminate", "checked"], [2, "max-height", "200px", "overflow-y", "auto"], [1, "footer"], ["type", "button", 1, "cancel", 3, "click"], ["type", "button", 1, "create", "d-flex", "align-items-center", 3, "click", "disabled"], ["src", "../../../assets/icons/generatebtnstar.svg", "alt", ""], [1, "item"], ["src", "../../../assets/icons/close.svg", 3, "click"], ["mat-menu-item", "", 3, "click"], [1, "body", "m-0"], [3, "emitPatientDetails", "componentType", "patientDetails"], ["src", "../../../assets/icons/close.svg", "alt", "trash", "matTooltip", "Remove Notes", 3, "click"], ["color", "primary", 1, "custom-form-field", "w-100", "p-0"], ["name", "add-doctor", "id", "add-doctor", "placeholder", "Type your note here....", "matInput", "", 1, "formControl", "addnotesPlaceholder", "custom-scroll", 3, "ngModelChange", "input", "ngModel"], [1, "d-flex", "justify-content-end", "align-items-center", "gap-3", "mt-2"], ["type", "button", 1, "savebtn", 3, "click", "disabled"], [1, "editSummaryModalWrapper"], [1, "modal-header", "d-flex", "align-items-center", "justify-content-between"], [1, "headline-medium"], [1, "btn", 3, "click"], ["src", "assets/icons/close.svg", "alt", "close"], [1, "modal-body", "custom-scroll"], [1, "contentWrapper"], [1, "instructionWrapper"], [1, "body-bold"], [1, "instructionItem"], [1, "subtitle"], [1, "example"], [1, "modal-footer"], [1, "ctaWrapper"], [1, "btn", "cancel", 3, "click"], [1, "mb-0"], [1, "btn", "savebtn", 3, "click"], [1, "btn"], [1, "body", 3, "editable", "innerHTML", "contentEditable"], [1, "body", 3, "editable", "contentEditable"], [1, "body", 3, "blur", "innerHTML", "contentEditable"], [1, "body", 3, "blur", "contentEditable"]], template: function DrNewConversationComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10)(2, "div", 11);
    \u0275\u0275template(3, DrNewConversationComponent_Conditional_3_Template, 2, 5, "div", 12);
    \u0275\u0275elementStart(4, "button", 13);
    \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.collapse_btn = !ctx.collapse_btn);
    });
    \u0275\u0275template(5, DrNewConversationComponent_Conditional_5_Template, 2, 0, "span")(6, DrNewConversationComponent_Conditional_6_Template, 2, 0, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 14)(8, "div", 15);
    \u0275\u0275template(9, DrNewConversationComponent_Conditional_9_Template, 1, 1, "dr-patient-session", 16)(10, DrNewConversationComponent_Conditional_10_Template, 3, 2, "div", 17);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(11, DrNewConversationComponent_ng_template_11_Template, 46, 8, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(13, "div", 18, 1)(15, "div", 19)(16, "span", 20);
    \u0275\u0275text(17, "Clarity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 21)(19, "div", 22);
    \u0275\u0275text(20);
    \u0275\u0275elementStart(21, "span", 23);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 24)(24, "button", 25);
    \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.prevError());
    });
    \u0275\u0275element(25, "img", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 25);
    \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.nextError());
    });
    \u0275\u0275element(27, "img", 27);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "button", 28);
    \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.hideSuggestionBox());
    });
    \u0275\u0275element(29, "img", 29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 30);
    \u0275\u0275element(31, "p", 31)(32, "p", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 33);
    \u0275\u0275element(34, "input", 34);
    \u0275\u0275elementStart(35, "button", 35);
    \u0275\u0275listener("click", function DrNewConversationComponent_Template_button_click_35_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.updateTranscriptWithCorrection());
    });
    \u0275\u0275element(36, "img", 36);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(37, DrNewConversationComponent_ng_template_37_Template, 1, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(39, DrNewConversationComponent_ng_template_39_Template, 20, 2, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(41, DrNewConversationComponent_ng_template_41_Template, 49, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(7, _c6, ctx.collapse_btn ? "0px" : "400px"));
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx.collapse_btn ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.collapse_btn ? 5 : 6);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(9, _c6, ctx.collapse_btn ? "98%" : "calc(100% - 400px)"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx.isTranscriptGenerated ? 9 : 10);
    \u0275\u0275advance(11);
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
  DrPatientSessionComponent,
  DrPatientProfileComponent,
  PatientFormComponent,
  MatDialogModule
], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .savebtn[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%], \n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .savebtn[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-home[_ngcontent-%COMP%] {\n  background-color: #fff;\n}\n@media screen and (max-width: 576px) {\n  .dr-home[_ngcontent-%COMP%] {\n    overflow-y: auto;\n    overflow-x: hidden;\n  }\n}\n.dr-home[_ngcontent-%COMP%]   .dr-patient-session[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  padding: 24px;\n  background-color: #F2F0F4;\n  height: 637px;\n  position: relative;\n}\n@media screen and (max-width: 568px) {\n  .dr-home[_ngcontent-%COMP%]   .consulation[_ngcontent-%COMP%]   .patient-profile[_ngcontent-%COMP%] {\n    width: 100% !important;\n    margin-top: 40px;\n  }\n}\n@media screen and (max-width: 568px) {\n  .dr-home[_ngcontent-%COMP%]   .consulation[_ngcontent-%COMP%]   .transcript-generation[_ngcontent-%COMP%] {\n    width: 100% !important;\n  }\n}\n.dr-toolbar[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 12px;\n  left: 50%;\n  transform: translate(-50%);\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%] {\n  padding: 4px 8px;\n  border-radius: 8px;\n  background-color: #fff;\n  box-shadow: 0px 6px 12px 0px rgba(0, 0, 0, 0.1294117647);\n  border: 1px solid #e3dfe7;\n  gap: 6px;\n  display: flex;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .toolbarButton[_ngcontent-%COMP%] {\n  all: unset;\n  padding: 6px 8px;\n  cursor: pointer;\n  transition: all ease 0.5s;\n  border-radius: 4px;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .toolbarButton[_ngcontent-%COMP%]:hover {\n  background-color: rgba(185, 185, 185, 0.3019607843);\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {\n  background-color: #592de8;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .footerToolbar[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%]:hover {\n  background-color: #4b1ce6;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%] {\n  box-shadow: 0px 17px 33px -2px rgba(0, 0, 0, 0.1411764706);\n  border: 2px solid #827198;\n  padding: 8px;\n  border-radius: 8px;\n  background-color: #fff;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 18px;\n  font-weight: 400;\n  line-height: 27px;\n  text-align: left;\n  color: #a5666c;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  padding: 0px;\n  border-radius: 4px;\n  border: none;\n  transition: all ease 0.5s;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%]:hover {\n  background: rgba(128, 128, 128, 0.1098039216);\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .sure[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2b2532;\n  margin: 16px 0px;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: #4b26d2;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  border-radius: 8px;\n  padding: 6px 10px;\n  display: flex;\n  background-color: #f2f0f4;\n  border: none;\n  transition: all ease 0.5s;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%]:hover, \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%]:hover {\n  background-color: #592de8;\n  color: #fff;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%] {\n  gap: 4px;\n  display: flex;\n  margin: 8px 0px;\n  flex-wrap: wrap;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  white-space: nowrap;\n  background-color: #fcfcfd;\n  border: 1px solid #dbd6e1;\n  padding: 4px 12px;\n  border-radius: 64px;\n  width: fit-content;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  justify-content: flex-end;\n  margin-top: 8px;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  background: transparent;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121b3;\n}\n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .create[_ngcontent-%COMP%] {\n  background: #4121b3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n}\n  .session-menu .header {\n  padding: 0px 12px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n  .session-menu .header span {\n  font-size: 12px;\n  font-weight: 500;\n  color: #a5666c;\n}\n.templeteList[_ngcontent-%COMP%] {\n  height: 200px;\n  overflow-y: auto;\n}\n.create-summary-model[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 8px 8px 16px;\n  border-bottom: 1px solid #e3dfe7;\n  margin-bottom: 16px;\n}\n.create-summary-model[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 27px;\n  text-align: left;\n  color: #000000;\n}\n.create-summary-model[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  padding: 0px;\n  border-radius: 50%;\n  background-color: transparent;\n  border: none;\n  transition: all ease 0.5s;\n}\n.create-summary-model[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%]:hover {\n  background-color: rgba(0, 0, 0, 0.0784313725);\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%] {\n  padding: 0px 16px;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: #4b26d2;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  border-radius: 8px;\n  padding: 6px 10px;\n  display: flex;\n  background-color: #f2f0f4;\n  border: none;\n  transition: all ease 0.5s;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .session[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%]:hover, \n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%]:hover {\n  background-color: #592de8;\n  color: #fff;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .template[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%], \n.dr-toolbar[_ngcontent-%COMP%]   .create-summary[_ngcontent-%COMP%]   .create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%] {\n  gap: 4px;\n  display: flex;\n  margin: 8px 0px;\n  flex-wrap: wrap;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  white-space: nowrap;\n  background-color: #fcfcfd;\n  border: 1px solid #dbd6e1;\n  padding: 4px 12px;\n  border-radius: 64px;\n  width: fit-content;\n  overflow: auto;\n}\n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-templete[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%], \n.create-summary-model[_ngcontent-%COMP%]   .template-selection[_ngcontent-%COMP%]   .selected-session[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.create-summary-model[_ngcontent-%COMP%]   .sure[_ngcontent-%COMP%] {\n  padding: 0px 16px;\n}\n.create-summary-model[_ngcontent-%COMP%]   .sure[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2b2532;\n}\n.create-summary-model[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  padding: 8px;\n  gap: 8px;\n  border-top: 1px solid #e3dfe7;\n}\n.create-summary-model[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 23.8px;\n  text-align: left;\n  color: #4121b3;\n  border: none;\n  background-color: transparent;\n}\n.create-summary-model[_ngcontent-%COMP%]   .footer[_ngcontent-%COMP%]   .create[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  border-radius: 8px;\n  background-color: #4121b3;\n  color: #fff;\n  gap: 8px;\n  border: none;\n}\n.patient-session-summary[_ngcontent-%COMP%] {\n  background-color: #fff;\n  height: 100%;\n  border-radius: 8px;\n  display: flex;\n}\n@media screen and (max-width: 576px) {\n  .patient-session-summary[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%] {\n  flex: 1 0 50%;\n  border-right: 1px solid #e3dfe7;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e3dfe7;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  text-align: left;\n  color: #a5666c;\n  padding: 12px 24px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   .transcriptActionWrapper[_ngcontent-%COMP%] {\n  border-left: 1px solid #e3dfe7;\n  padding: 12px 24px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   .transcriptActionWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   .transcriptActionWrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-right: 24px;\n  color: #a5666c;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e3dfe7;\n  display: flex;\n  justify-content: space-between;\n  padding: 12px 8px;\n  align-items: center;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summarySelectWrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summarySelectWrapper[_ngcontent-%COMP%]   mat-hint[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 4px;\n  left: 16px;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2b2532;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summarySelectWrapper[_ngcontent-%COMP%]   .count[_ngcontent-%COMP%] {\n  position: absolute;\n  background-color: #df3529;\n  font-size: 1rem;\n  font-weight: 700;\n  color: #fff;\n  padding: 1px 5px 0px 5px;\n  border-radius: 50%;\n  top: -9px;\n  right: -9px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summary-btn[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summary-btn[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  padding: 4px 6px;\n  background-color: #faf9fb;\n  border: none;\n  transition: all ease 0.5s;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .summary-btn[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]:hover {\n  background-color: #f6ecff;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%] {\n  padding: 16px;\n  list-style: none;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%] {\n  padding-bottom: 8px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%]   .optioncta[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4b26d2;\n  text-align: left;\n  border: none;\n  background: transparent;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .summary-value[_ngcontent-%COMP%] {\n  height: 50vh;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .summary-value[_ngcontent-%COMP%]   .summary_data[_ngcontent-%COMP%] {\n  border: none;\n  resize: none;\n  padding: 16px;\n  border-radius: 8px;\n  background-color: #fff;\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .icd-code-value[_ngcontent-%COMP%], \n.patient-session-summary[_ngcontent-%COMP%]   .session-summary[_ngcontent-%COMP%]   .cpt-code-value[_ngcontent-%COMP%] {\n  padding: 16px;\n  border-radius: 8px;\n  background-color: #fff;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%] {\n  flex: 1 0 50%;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e3dfe7;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  text-align: left;\n  color: #a5666c;\n  padding: 12px 24px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .upper-heading[_ngcontent-%COMP%]   .action_btn[_ngcontent-%COMP%] {\n  border: none;\n  padding: 0px;\n  background-color: transparent;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e3dfe7;\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  padding: 12px 8px;\n  align-items: center;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .sessionSelectWrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .sessionSelectWrapper[_ngcontent-%COMP%]   mat-hint[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 4px;\n  left: 16px;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  color: #2b2532;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .sessionSelectWrapper[_ngcontent-%COMP%]   .count[_ngcontent-%COMP%] {\n  position: absolute;\n  background-color: #df3529;\n  font-size: 1rem;\n  font-weight: 700;\n  color: #fff;\n  padding: 1px 5px 0px 5px;\n  border-radius: 50%;\n  top: -9px;\n  right: -9px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 12px 24px;\n}\n@media screen and (max-width: 576px) {\n  .patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%] {\n    width: 100%;\n    display: block !important;\n    padding: 8px 0;\n  }\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .audioWrapper[_ngcontent-%COMP%] {\n  padding-right: 12px;\n  border-right: 1px solid #e3dfe7;\n  margin-right: 12px;\n}\n@media screen and (max-width: 576px) {\n  .patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .audioWrapper[_ngcontent-%COMP%] {\n    border-right: none;\n  }\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .transcriptBtn[_ngcontent-%COMP%] {\n  padding: 8px 18px;\n  border-radius: 64px;\n  border: 1px solid #EAE7EE;\n  color: #000;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .transcriptBtn.active[_ngcontent-%COMP%] {\n  background-color: #554864;\n  border: 1px solid #554864;\n  color: #fff;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .transcriptBtn[_ngcontent-%COMP%]:first-child {\n  margin-right: 6px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .lower-heading[_ngcontent-%COMP%]   .transcriptControlWrapper[_ngcontent-%COMP%]   .transcriptBtn[_ngcontent-%COMP%]:last-child {\n  margin-left: 6px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%] {\n  padding: 24px;\n  height: 100%;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%] {\n  border: 1px solid #eae7ee;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #faf9fb;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%] {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #a5666c;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2b2532;\n  padding: 8px;\n  border: 1px solid #eae7ee;\n  border-radius: 4px;\n  background-color: #faf9fb;\n  outline: none;\n  min-height: 100px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .show-transcript[_ngcontent-%COMP%]   .contentbody[_ngcontent-%COMP%]   .doctorPatientConversation[_ngcontent-%COMP%] {\n  list-style: none;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%] {\n  padding: 16px;\n  list-style: none;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%] {\n  padding-bottom: 8px;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%]   .optioncta[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4b26d2;\n  text-align: left;\n  border: none;\n  background: transparent;\n}\n.patient-session-summary[_ngcontent-%COMP%]   .session-transcript[_ngcontent-%COMP%]   .optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%]   .optioncta[_ngcontent-%COMP%]:disabled {\n  color: #c4c4c4;\n}\n  mat-form-field .mat-mdc-text-field-wrapper {\n  height: 55px !important;\n}\n  mat-form-field .mat-mdc-form-field-infix {\n  padding: 8px 0px !important;\n  width: 220px !important;\n}\n  mat-form-field mat-select {\n  color: #a5666c !important;\n  font-size: 1.8rem !important;\n  font-weight: 500 !important;\n}\n.note-value[_ngcontent-%COMP%] {\n  padding: 16px;\n  border-radius: 8px;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%] {\n  border: 1px solid #eae7ee;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #faf9fb;\n  margin: 16px 0px;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%] {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #a5666c;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .copy[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .edit[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2b2532;\n  padding: 8px;\n  border: 1px solid #eae7ee;\n  border-radius: 4px;\n  background-color: #faf9fb;\n  outline: none;\n  min-height: 100px;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.note-value[_ngcontent-%COMP%]   .add-notes[_ngcontent-%COMP%]   .savebtn[_ngcontent-%COMP%] {\n  border: none;\n  background-color: #4121B3;\n  color: #fff;\n  border-radius: 8px;\n  margin-top: 4px;\n  display: block;\n  margin-left: auto;\n}\n.collapse_btn[_ngcontent-%COMP%] {\n  position: absolute;\n  right: -18px;\n  top: 50%;\n  transform: translate(-50%);\n  background-color: #4121b3;\n  color: #fff;\n  height: 54px;\n  width: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  font-weight: 600;\n  border-top-right-radius: 8px;\n  border-bottom-right-radius: 8px;\n  border: none;\n  z-index: 9;\n}\n.add-notes[_ngcontent-%COMP%] {\n  border: 1px solid #eae7ee;\n  border-radius: 8px;\n  padding: 12px;\n  background-color: #faf9fb;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%] {\n  display: flex;\n  margin-bottom: 12px;\n  gap: 8px;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  object-fit: fill;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .doctor[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1.2rem;\n  font-weight: 500;\n  line-height: 18px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #a5666c;\n}\n.add-notes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.add-notes[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  font-family: Poppins;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 23.8px;\n  text-align: left;\n  color: #2b2532;\n  padding: 8px;\n  border: 1px solid #eae7ee;\n  border-radius: 4px;\n  background-color: #faf9fb;\n  outline: none;\n  min-height: 100px;\n}\n.add-notes[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  font-family: Poppins;\n  font-size: 1rem;\n  font-weight: 400;\n  line-height: 15px;\n  letter-spacing: 0.5px;\n  text-align: left;\n  color: #554864;\n  margin: 0px;\n}\n.addnotesPlaceholder[_ngcontent-%COMP%] {\n  padding: 16px 0px 0px 0px;\n}\n.custom-form-field[_ngcontent-%COMP%] {\n  height: 150px !important;\n}\n.note-timestamp[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #9e9e9e;\n}\n.note-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n}\n.note-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #554864;\n  font-size: 1.4rem;\n  font-weight: 500;\n}\n.add-notes[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  border: none;\n  padding: 12px 0px 0px 0px;\n  margin-top: 22px;\n  resize: none;\n}\n.editable[_ngcontent-%COMP%] {\n  padding: 8px;\n  margin: 8px 0;\n  border: 1px solid #DBD6E1;\n  border-radius: 8px;\n  background: #FCFCFD;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 100%;\n  overflow-y: auto;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%] {\n  display: flex;\n}\n@media screen and (max-width: 576px) {\n  .editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .summary-wrapper[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .contentWrapper[_ngcontent-%COMP%]   .instructionWrapper[_ngcontent-%COMP%] {\n  flex: 0 0 400px;\n  padding: 10px;\n  background-color: #ECE4FC;\n  border-radius: 8px;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .savebtn[_ngcontent-%COMP%] {\n  background: #4121b3;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  color: #fff;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n}\n.editSummaryModalWrapper[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .cancel[_ngcontent-%COMP%] {\n  background: transparent;\n  padding: 8px 16px;\n  border-radius: 8px;\n  border: none;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 23.8px;\n  color: #4121b3;\n}'] });
var DrNewConversationComponent = _DrNewConversationComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrNewConversationComponent, { className: "DrNewConversationComponent", filePath: "src\\app\\doctor-conversation\\dr-new-conversation\\dr.new.conversation.component.ts", lineNumber: 75 });
})();
export {
  DrNewConversationComponent
};
