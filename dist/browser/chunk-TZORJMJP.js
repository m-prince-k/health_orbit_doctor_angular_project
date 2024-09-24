import {
  DrConsultationComponent
} from "./chunk-EDKZ5IZ6.js";
import {
  ToastrService
} from "./chunk-UA3TCM6P.js";
import {
  ConversationService,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  InitialsPipe,
  MatDialog,
  MatFormField,
  MatLabel,
  MatOption,
  MatSelect,
  MatTooltip,
  NgControlStatus,
  NgControlStatusGroup,
  SearchDropdownComponent,
  SharedModule,
  SuggestionBoxComponent,
  Validators,
  conversationOptions,
  optionValue,
  userOptions,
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
  NgForOf,
  NgTemplateOutlet
} from "./chunk-QGOMQCPU.js";
import {
  ChangeDetectorRef,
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
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainer,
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
  ɵɵpipeBind2,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵviewQuery
} from "./chunk-IAZ5COUM.js";
import "./chunk-KBUIKKCC.js";

// src/app/doctor-conversation/dr-history/dr.history.component.ts
function DrHistoryComponent_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 6);
    \u0275\u0275element(5, "img", 7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const history_r1 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(history_r1 == null ? null : history_r1.name);
  }
}
var DrHistoryComponent = class _DrHistoryComponent {
  constructor() {
    this.historyList = [
      { id: 1, name: "Show today\u2019s appointments " },
      { id: 2, name: "Show medical history of patientID " },
      { id: 3, name: "Consultation summary of patient ID GP-10023-HPRSC Consultation summary of patient ID GP-10023-HPRSC " },
      { id: 4, name: "Add new appointment for ID GP-0103-HPRSC Add new appointment for ID GP-0103-HPRSC " },
      { id: 5, name: "Show all the active inpatients " },
      { id: 6, name: "Add new appointment for ID GP-0103-HPRSC " }
    ];
  }
  ngOnInit() {
  }
  static {
    this.\u0275fac = function DrHistoryComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DrHistoryComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrHistoryComponent, selectors: [["app-dr-history"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 8, vars: 0, consts: [[1, "dr-history"], [1, "header"], [1, "name"], [1, "content"], [1, "info-text"], [1, "text"], [1, "info"], ["src", "assets/icons/sidebar/more.svg", "alt", "more"]], template: function DrHistoryComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span");
        \u0275\u0275text(4, "History");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(5, "div", 3);
        \u0275\u0275repeaterCreate(6, DrHistoryComponent_For_7_Template, 6, 1, "div", 4, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275repeater(ctx.historyList);
      }
    }, dependencies: [SharedModule], styles: ["\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.dr-history[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  color: #17121B;\n  margin-top: 12px;\n}\n.dr-history[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%] {\n  margin-top: 12px;\n}\n.dr-history[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .info-text[_ngcontent-%COMP%] {\n  display: flex;\n  width: 216px;\n  border: 1px solid #EAE7EE;\n  padding: 10px 14px;\n  border-radius: 12px;\n  margin-bottom: 8px;\n}\n.dr-history[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .info-text[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  margin-right: 8px;\n  white-space: nowrap;\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.dr-history[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .info-text[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n/*# sourceMappingURL=dr.history.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrHistoryComponent, { className: "DrHistoryComponent", filePath: "src\\app\\doctor-conversation\\dr-history\\dr.history.component.ts", lineNumber: 11 });
})();

// src/app/doctor-conversation/conversation-thread/conversation-thread.component.ts
var _c0 = ["*"];
var ConversationThreadComponent = class _ConversationThreadComponent {
  static {
    this.\u0275fac = function ConversationThreadComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ConversationThreadComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConversationThreadComponent, selectors: [["app-conversation-thread"]], standalone: true, features: [\u0275\u0275StandaloneFeature], ngContentSelectors: _c0, decls: 2, vars: 0, consts: [[1, "conversationWraperr"]], template: function ConversationThreadComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275projection(1);
        \u0275\u0275elementEnd();
      }
    } });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConversationThreadComponent, { className: "ConversationThreadComponent", filePath: "src\\app\\doctor-conversation\\conversation-thread\\conversation-thread.component.ts", lineNumber: 10 });
})();

// src/app/doctor-conversation/conversation-thread/conversation-message/conversation-message.component.ts
var _c02 = ["patientDetailsPrompt"];
var _c1 = ["patientProfile"];
var _c2 = ["defaultTemplate"];
var _c3 = ["successTemplate"];
var _c4 = (a0) => ({ $implicit: a0 });
function ConversationMessageComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275elementContainer(1, 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const message_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.getTemplate(message_r1.type))("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c4, message_r1));
  }
}
function ConversationMessageComponent_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "p", 7);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(message_r3.message);
  }
}
function ConversationMessageComponent_ng_template_3_li_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 12)(1, "button", 13);
    \u0275\u0275listener("click", function ConversationMessageComponent_ng_template_3_li_10_Template_button_click_1_listener() {
      const option_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.emitUserOption(option_r5));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r5);
  }
}
function ConversationMessageComponent_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "p");
    \u0275\u0275text(2, "Sure! It seems like there is no patient registered with this ID ");
    \u0275\u0275elementStart(3, "span", 9);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, ". To \u201C");
    \u0275\u0275elementStart(6, "span", 9);
    \u0275\u0275text(7, " Add New Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, "\u201D, please enter the patient details. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "ul", 10);
    \u0275\u0275template(10, ConversationMessageComponent_ng_template_3_li_10_Template, 3, 1, "li", 11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r6 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(message_r6.patientId);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", message_r6.optionList);
  }
}
function ConversationMessageComponent_ng_template_5_Conditional_36_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const \u0275$index_124_r8 = ctx.$index;
    const \u0275$count_124_r9 = ctx.$count;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", item_r7, "", \u0275$index_124_r8 === \u0275$count_124_r9 - 1 ? "" : ",", " ");
  }
}
function ConversationMessageComponent_ng_template_5_Conditional_36_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35);
    \u0275\u0275repeaterCreate(1, ConversationMessageComponent_ng_template_5_Conditional_36_Conditional_11_For_2_Template, 2, 2, "span", 21, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const message_r10 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("matTooltip", message_r10 == null ? null : message_r10.doctorSpel.join(", "));
    \u0275\u0275advance();
    \u0275\u0275repeater(message_r10 == null ? null : message_r10.doctorSpel);
  }
}
function ConversationMessageComponent_ng_template_5_Conditional_36_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "p", 38);
    \u0275\u0275text(2, "Last Visit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 21);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r10 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", (message_r10 == null ? null : message_r10.lastvisit) ? \u0275\u0275pipeBind2(5, 1, message_r10 == null ? null : message_r10.lastvisit, "MMMM d, y") : "---", " ");
  }
}
function ConversationMessageComponent_ng_template_5_Conditional_36_Conditional_18_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r11);
  }
}
function ConversationMessageComponent_ng_template_5_Conditional_36_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "p", 41);
    \u0275\u0275text(2, "Symptoms");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 42);
    \u0275\u0275repeaterCreate(4, ConversationMessageComponent_ng_template_5_Conditional_36_Conditional_18_For_5_Template, 2, 1, "span", 43, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r10 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275repeater(message_r10.symptoms);
  }
}
function ConversationMessageComponent_ng_template_5_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29)(1, "div", 30)(2, "div", 31)(3, "div", 32)(4, "div", 17)(5, "span", 18);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 33)(9, "p", 34);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, ConversationMessageComponent_ng_template_5_Conditional_36_Conditional_11_Template, 3, 1, "p", 35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(12, ConversationMessageComponent_ng_template_5_Conditional_36_Conditional_12_Template, 6, 4, "div", 36);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(13, "div", 37);
    \u0275\u0275elementStart(14, "p", 38);
    \u0275\u0275text(15, "Patient-Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 39);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, ConversationMessageComponent_ng_template_5_Conditional_36_Conditional_18_Template, 6, 0, "div", 40);
  }
  if (rf & 2) {
    const message_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", (message_r10 == null ? null : message_r10.lastvisit) ? "col-6" : "col-12");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 7, message_r10.doctorName));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(message_r10.doctorName);
    \u0275\u0275advance();
    \u0275\u0275conditional((message_r10 == null ? null : message_r10.doctorSpel) ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((message_r10 == null ? null : message_r10.lastvisit) ? 12 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(message_r10.patientType === 1 ? "In-Patient" : "Out-Patient");
    \u0275\u0275advance();
    \u0275\u0275conditional(message_r10.symptoms && message_r10.symptoms.length ? 18 : -1);
  }
}
function ConversationMessageComponent_ng_template_5_Conditional_38_li_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 26)(1, "button", 45);
    \u0275\u0275listener("click", function ConversationMessageComponent_ng_template_5_Conditional_38_li_0_Template_button_click_1_listener() {
      const option_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.emitUserOption(option_r13));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r13 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.conversationService.disableControl$());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(option_r13);
  }
}
function ConversationMessageComponent_ng_template_5_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ConversationMessageComponent_ng_template_5_Conditional_38_li_0_Template, 3, 2, "li", 44);
  }
  if (rf & 2) {
    const message_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngForOf", message_r10.profileOption);
  }
}
function ConversationMessageComponent_ng_template_5_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 45);
    \u0275\u0275listener("click", function ConversationMessageComponent_ng_template_5_Conditional_39_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.emitUserOption("Set an Appointment"));
    });
    \u0275\u0275text(1, "Start new consultation");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.conversationService.disableControl$());
  }
}
function ConversationMessageComponent_ng_template_5_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275listener("click", function ConversationMessageComponent_ng_template_5_Conditional_40_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.emitUserOption("submit followup"));
    });
    \u0275\u0275text(1, "Start Followup consultation");
    \u0275\u0275elementEnd();
  }
}
function ConversationMessageComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 15)(2, "div", 16)(3, "div", 17)(4, "span", 18);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 19)(8, "p", 20);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 21);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 21);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 22)(15, "div", 23)(16, "div", 24)(17, "span");
    \u0275\u0275text(18, "Blood");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 25)(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 23)(23, "div", 24)(24, "span");
    \u0275\u0275text(25, "Height");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 25)(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 23)(30, "div", 24)(31, "span");
    \u0275\u0275text(32, "Weight");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 25)(34, "span");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(36, ConversationMessageComponent_ng_template_5_Conditional_36_Template, 19, 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "ul", 10);
    \u0275\u0275template(38, ConversationMessageComponent_ng_template_5_Conditional_38_Template, 1, 1, "li", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275template(39, ConversationMessageComponent_ng_template_5_Conditional_39_Template, 2, 1, "button", 27)(40, ConversationMessageComponent_ng_template_5_Conditional_40_Template, 2, 0, "button", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const message_r10 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 13, message_r10.patientName));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(message_r10.patientName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", message_r10.gender, ", ", message_r10.age ? message_r10.age : "0", " Yrs, ", message_r10.location, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("ID : ", message_r10.patientId, "");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate((message_r10 == null ? null : message_r10.blood) ? message_r10 == null ? null : message_r10.blood : "--");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", (message_r10 == null ? null : message_r10.height) ? message_r10 == null ? null : message_r10.height : "-- ", "cm");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", (message_r10 == null ? null : message_r10.weight) ? message_r10 == null ? null : message_r10.weight : "-- ", "kg");
    \u0275\u0275advance();
    \u0275\u0275conditional(message_r10.doctorName ? 36 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(message_r10.profileOption && message_r10.profileOption.length ? 38 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(message_r10.doctorName && message_r10.symptoms && message_r10.symptoms.length && !message_r10.followUp ? 39 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(message_r10.doctorName && message_r10.symptoms && message_r10.symptoms.length && message_r10.submitFollowUp ? 40 : -1);
  }
}
function ConversationMessageComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "div", 16)(2, "div", 47);
    \u0275\u0275element(3, "img", 48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "p", 49);
    \u0275\u0275text(6, "Success!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 21);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const message_r16 = ctx.$implicit;
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("Appointment for ", message_r16.patientName, " has been saved.");
  }
}
var ConversationMessageComponent = class _ConversationMessageComponent {
  getTemplate(type) {
    switch (type) {
      case "patientDetailsPrompt":
        return this.patientDetailsPrompt;
      case "patientProfile":
        return this.patientProfile;
      case "success":
        return this.successTemplate;
      default:
        return this.defaultTemplate;
    }
  }
  constructor(cdr) {
    this.cdr = cdr;
    this.messages = [];
    this.conversationService = inject(ConversationService);
  }
  ngOnChanges() {
  }
  ngOnInit() {
  }
  emitUserOption(option) {
    this.conversationService.userChoice$.set("");
    this.conversationService.userChoice$.set(option);
    this.conversationService.disableControl$.set(true);
  }
  set detailsPrompt(template) {
    this.patientDetailsPrompt = template;
  }
  set profile(template) {
    this.patientProfile = template;
  }
  set default(template) {
    this.defaultTemplate = template;
  }
  set success(template) {
    this.successTemplate = template;
  }
  static {
    this.\u0275fac = function ConversationMessageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ConversationMessageComponent)(\u0275\u0275directiveInject(ChangeDetectorRef));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConversationMessageComponent, selectors: [["app-conversation-message"]], viewQuery: function ConversationMessageComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 7);
        \u0275\u0275viewQuery(_c1, 7);
        \u0275\u0275viewQuery(_c2, 7);
        \u0275\u0275viewQuery(_c3, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.detailsPrompt = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.profile = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.default = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.success = _t.first);
      }
    }, inputs: { messages: "messages" }, standalone: true, features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature], decls: 9, vars: 1, consts: [["defaultTemplate", ""], ["patientDetailsPrompt", ""], ["patientProfile", ""], ["successTemplate", ""], [4, "ngFor", "ngForOf"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "user-message"], [1, "body", "m-0"], ["id", "step2", 1, "aiChatWrapper"], [1, "body-bold"], [1, "optionList"], ["class", "optionlistItem", 4, "ngFor", "ngForOf"], [1, "optionlistItem"], [1, "optioncta", "body-medium", 3, "click"], [1, "aiChatWrapper", "profile"], [1, "patientProfile"], [1, "d-flex"], [1, "patientProfileImg"], [1, "body-medium"], [1, "patientDetails"], [1, "patientName", "headline-medium", "m-0"], [1, "subtitle", "m-0"], [1, "meta-data"], [1, "meta"], [1, "meta-name"], [1, "meta-value"], [1, "optionlistItem", "mb-0"], [1, "optioncta", "body-medium", 3, "disabled"], [1, "optioncta", "body-medium"], [1, "d-flex", "doctorCard"], [1, "row", "align-items-center", "w-100"], [3, "ngClass"], [1, "patientDetails", "d-flex"], [1, "w-100", "overflow-hidden"], [1, "patientName", "truncate", "headline-medium", "m-0"], [1, "patientSymptoms", "m-0", 3, "matTooltip"], [1, "col-6", "d-flex", "align-items-center", "flex-column"], [1, "row"], [1, "subtitle-medium", "m-0"], [1, "patientTypePill", "subtitle-medium"], [1, "symptomsWrapper"], [1, "subtitle-medium"], [1, "symptomsPillWrapper"], [1, "symptomspil", "subtitle-medium"], ["class", "optionlistItem mb-0", 4, "ngFor", "ngForOf"], [1, "optioncta", "body-medium", 3, "click", "disabled"], [1, "successTemaplate"], [1, "successIcon"], ["src", "../../../../assets/icons/tick-circle.svg", "alt", "success"], [1, "body-medium", "m-0"]], template: function ConversationMessageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, ConversationMessageComponent_div_0_Template, 2, 4, "div", 4)(1, ConversationMessageComponent_ng_template_1_Template, 3, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(3, ConversationMessageComponent_ng_template_3_Template, 11, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(5, ConversationMessageComponent_ng_template_5_Template, 41, 15, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(7, ConversationMessageComponent_ng_template_7_Template, 9, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275property("ngForOf", ctx.messages);
      }
    }, dependencies: [NgClass, NgForOf, SharedModule, NgTemplateOutlet, MatTooltip, DatePipe, InitialsPipe], styles: ['\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.aiChatWrapper[_ngcontent-%COMP%] {\n  text-align: left;\n  width: 75%;\n  background: #fff;\n  padding: 24px;\n  border-radius: 12px;\n  position: relative;\n  margin: 24px 0;\n}\n.aiChatWrapper[_ngcontent-%COMP%]::before {\n  content: "";\n  display: block;\n  background: url("./media/aibotlogo.svg") no-repeat;\n  background-size: cover;\n  width: 44px;\n  height: 44px;\n  position: absolute;\n  left: -52px;\n  bottom: 0;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%] {\n  width: 55%;\n  margin-bottom: 24px;\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .aiChatWrapper.profile[_ngcontent-%COMP%] {\n    width: 75%;\n  }\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n  background: #F2F0F4;\n  border-top-left-radius: 12px;\n  border-top-right-radius: 12px;\n  border: 1px solid #EAE7EE;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .patientProfileImg[_ngcontent-%COMP%] {\n  margin-right: 8px;\n  width: 50px;\n  height: 50px;\n  flex: 0 0 50px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  border: 2px solid #FCFCFD;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .symptomsWrapper[_ngcontent-%COMP%] {\n  padding-top: 18px;\n  border-top: 1px solid #E3DFE7;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .symptomsWrapper[_ngcontent-%COMP%]   .symptomsPillWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-bottom: 18px;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .symptomsWrapper[_ngcontent-%COMP%]   .symptomsPillWrapper[_ngcontent-%COMP%]   .symptomspil[_ngcontent-%COMP%] {\n  background: #FAE4E4;\n  border: 1px solid #F5C6C5;\n  flex: 0 0 auto;\n  padding: 8px 18px;\n  border-radius: 64px;\n  text-wrap: nowrap;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .patientDetails[_ngcontent-%COMP%] {\n  word-break: break-all;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .patientDetails[_ngcontent-%COMP%]   .patientSymptoms[_ngcontent-%COMP%] {\n  overflow: hidden;\n  width: 80%;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .patientTypePill[_ngcontent-%COMP%] {\n  border: 1px solid #DDB035;\n  flex: 0 0 70px;\n  padding: 8px 18px;\n  border-radius: 64px;\n  background: #FCECB2;\n  margin-top: 12px;\n  margin-bottom: 18px;\n  display: inline-block;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .doctorCard[_ngcontent-%COMP%] {\n  margin: 18px 0;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n  justify-content: center;\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%] {\n  padding: 10px;\n  width: 110px;\n  border-radius: 12px;\n  background-color: #fff;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%]   .meta-name[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%]   .meta-value[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .appoitnmentOption[_ngcontent-%COMP%] {\n  border-top: 1px solid #E3DFE7;\n  padding: 12px;\n  background: #F2F0F4;\n  border-bottom-left-radius: 12px;\n  border-bottom-right-radius: 12px;\n  text-align: right;\n}\n.successTemaplate[_ngcontent-%COMP%] {\n  background: #E0F8C4;\n  border: 1px solid #95E848;\n  border-radius: 12px;\n  width: 300px;\n  padding: 6px 10px;\n  margin: 24px 0;\n  position: fixed;\n  right: 24px;\n  top: 60px;\n  z-index: 999;\n}\n.successTemaplate[_ngcontent-%COMP%]   .successIcon[_ngcontent-%COMP%] {\n  margin-right: 8px;\n}\n.user-message[_ngcontent-%COMP%] {\n  text-align: right;\n  padding: 24px;\n  border-radius: 12px;\n  width: fit-content;\n  background: #FFFBEF;\n  margin-left: auto;\n  margin-top: 24px;\n  margin-bottom: 24px;\n}\n.optionList[_ngcontent-%COMP%] {\n  padding: 0;\n  list-style: none;\n}\n.optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%] {\n  margin: 9px 0;\n}\n.optioncta[_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  background: none;\n  color: #4B26D2;\n}\n.truncate[_ngcontent-%COMP%] {\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  overflow: hidden;\n}\n/*# sourceMappingURL=conversation-message.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConversationMessageComponent, { className: "ConversationMessageComponent", filePath: "src\\app\\doctor-conversation\\conversation-thread\\conversation-message\\conversation-message.component.ts", lineNumber: 14 });
})();

// src/app/doctor-conversation/create-conversation/create-conversation.component.ts
function CreateConversationComponent_Conditional_4_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 12);
    \u0275\u0275listener("click", function CreateConversationComponent_Conditional_4_For_8_Template_button_click_0_listener() {
      const $index_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startSession($index_r2));
    });
    \u0275\u0275elementStart(1, "p", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 14);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r4 = ctx.$implicit;
    const $index_r2 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("highlight", ctx_r2.isHighlightOption)("active", ctx_r2.activeIndex === $index_r2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r4.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r4.description);
  }
}
function CreateConversationComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h1", 7);
    \u0275\u0275text(1, "Hi ");
    \u0275\u0275elementStart(2, "span", 8);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 9);
    \u0275\u0275text(5, "How can I help you, today?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 10);
    \u0275\u0275repeaterCreate(7, CreateConversationComponent_Conditional_4_For_8_Template, 5, 6, "button", 11, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.doctorName);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r2.userOption);
  }
}
function CreateConversationComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-conversation-thread", 3);
    \u0275\u0275element(1, "app-conversation-message", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("messages", ctx_r2.dummyMessages);
  }
}
function CreateConversationComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "app-suggestion-box", 16);
    \u0275\u0275listener("emitoption", function CreateConversationComponent_Conditional_6_Template_app_suggestion_box_emitoption_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectOption($event));
    })("close", function CreateConversationComponent_Conditional_6_Template_app_suggestion_box_close_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeSession($event));
    });
    \u0275\u0275elementEnd()();
  }
}
function CreateConversationComponent_Conditional_7_Conditional_1_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function CreateConversationComponent_Conditional_7_Conditional_1_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.clearAll());
    });
    \u0275\u0275text(1, "Clear All");
    \u0275\u0275elementEnd();
  }
}
function CreateConversationComponent_Conditional_7_Conditional_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 27);
  }
}
function CreateConversationComponent_Conditional_7_Conditional_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 28);
  }
}
function CreateConversationComponent_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "form", 18)(2, "div", 19)(3, "mat-form-field", 20)(4, "mat-label");
    \u0275\u0275text(5, "Patient Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-select", 21)(7, "mat-option", 22);
    \u0275\u0275text(8, "In-Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-option", 22);
    \u0275\u0275text(10, "Out-Patient");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(11, "div", 19);
    \u0275\u0275element(12, "app-search-dropdown", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 24);
    \u0275\u0275template(14, CreateConversationComponent_Conditional_7_Conditional_1_Conditional_14_Template, 2, 0, "button", 25);
    \u0275\u0275elementStart(15, "button", 26);
    \u0275\u0275listener("click", function CreateConversationComponent_Conditional_7_Conditional_1_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.createFollowUpCard());
    });
    \u0275\u0275template(16, CreateConversationComponent_Conditional_7_Conditional_1_Conditional_16_Template, 1, 0, "img", 27)(17, CreateConversationComponent_Conditional_7_Conditional_1_Conditional_17_Template, 1, 0, "img", 28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.followUpForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 2);
    \u0275\u0275advance(3);
    \u0275\u0275property("formgroup", ctx_r2.followUpForm)("formcontrolname", "symptoms");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.hasAnyValue() ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.isFollowUpConversation);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.followUpForm.valid ? 16 : 17);
  }
}
function CreateConversationComponent_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275listener("click", function CreateConversationComponent_Conditional_7_Conditional_2_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startConversation());
    });
    \u0275\u0275elementStart(1, "p", 31);
    \u0275\u0275text(2, "Select any option to get started");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "button", 32);
    \u0275\u0275element(4, "img", 33);
    \u0275\u0275elementEnd();
  }
}
function CreateConversationComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275template(1, CreateConversationComponent_Conditional_7_Conditional_1_Template, 18, 8, "ng-container")(2, CreateConversationComponent_Conditional_7_Conditional_2_Template, 5, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("display", ctx_r2.isFollowUpForm ? "block" : "flex");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isFollowUpForm ? 1 : 2);
  }
}
function CreateConversationComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "app-dr-history");
    \u0275\u0275elementEnd();
  }
}
var CreateConversationComponent = class _CreateConversationComponent {
  constructor() {
    this.doctorName = "Esther";
    this.isHistory = false;
    this.isSessionStart = false;
    this.isThreadStart = false;
    this.totalSteps = 10;
    this.startStep = 1;
    this.patientDetails = {};
    this.isFollowUpForm = false;
    this.isHighlightOption = false;
    this.isFollowUpConversation = false;
    this.symtomsArray = [
      "Acid and chemical burns",
      "Allergies",
      "Animal and human bites",
      "Ankle problems",
      "Back problems",
      "Blisters",
      "Bowel incontinence",
      "Breast pain",
      "Breast swelling in men",
      "Breathlessness and cancer",
      "Burns and scalds",
      "Calf problems",
      "Cancer-related fatigue",
      "Catarrh",
      "Chronic pain",
      "Constipation",
      "Cold sore",
      "Cough",
      "Cuts and grazes",
      "Chest pain",
      "Dehydration",
      "Diarrhoea",
      "Dizziness (lightheadedness)",
      "Dry mouth",
      "Earache",
      "Eating and digestion with cancer",
      "Elbow problems",
      "Farting",
      "Feeling of something in your throat (Globus)",
      "Fever in adults",
      "Fever in children",
      "Flu",
      "Foot problems",
      "Genital symptoms",
      "Hair loss and cancer",
      "Hay fever",
      "Headaches",
      "Hearing loss",
      "Hip problems",
      "Indigestion",
      "Insect bites and stings",
      "Itchy bottom",
      "Itching",
      "Knee problems",
      "Living well with COPD",
      "Living with chronic pain",
      "Migraine",
      "Mouth ulcer",
      "Neck problems",
      "Nipple discharge",
      "Nipple inversion (inside out nipple)",
      "Nosebleed",
      "Pain and cancer",
      "Skin rashes in children",
      "Shortness of breath",
      "Shoulder problems",
      "Skin rashes in children",
      "Soft tissue injury advice",
      "Sore throat",
      "Stomach ache and abdominal pain",
      "Sunburn",
      "Swollen glands",
      "Testicular lumps and swellings",
      "Thigh problems",
      "Tick bites",
      "Tinnitus",
      "Toothache",
      "Urinary incontinence",
      "Urinary incontinence in women",
      "Urinary tract infection (UTI)",
      "Urinary tract infection (UTI) in children",
      "Vaginal discharge",
      "Vertigo",
      "Vomiting in adults",
      "Vomiting in children and babies",
      "Warts and verrucas",
      "Warts and verrucas",
      "Wrist, hand and finger problems"
    ];
    this.conversationService = inject(ConversationService);
    this.encryptionService = inject(EncryptionService);
    this.router = inject(Router);
    this.modalService = inject(MatDialog);
    this.ngZone = inject(NgZone);
    this.toasterService = inject(ToastrService);
    this.dummyMessages = [];
    this.userSymtopms = [];
    this.userOption = [
      {
        label: "Start New Consultation?",
        description: "Get started with daily patient consultations easily while our AI assistant will\xA0take notes"
      }
      // {
      //   label: 'Follow-Up Recommendations',
      //   description: 'Get AI recommendations for follow-up actions after consultations.'
      // }
    ];
    this.destroy$ = new Subject();
    this.resetConversation();
    this.setupUserOptionEffect();
    this.setupConversationEffect();
    this.conversationService.existingPatientDetails$.set(null);
  }
  setupUserOptionEffect() {
    effect(() => {
      const userSelectedOption = this.conversationService.userChoice$();
      if (!userSelectedOption)
        return;
      const textAreaElement = document.querySelector(".promptinput");
      switch (userSelectedOption) {
        case userOptions.Add_Patient:
        case userOptions.Add_Symptoms:
        case userOptions.Add_Appointment:
          const optionValueMap = {
            [userOptions.Add_Patient]: optionValue.Add_Patient_value,
            [userOptions.Add_Symptoms]: optionValue.Add_Symtomps,
            [userOptions.Add_Appointment]: optionValue.Add_Appointment
          };
          if (textAreaElement) {
            textAreaElement.innerHTML = optionValueMap[userSelectedOption];
            this.adjustHeight(textAreaElement);
          }
          break;
        case userOptions.Show_HIstory:
          this.handleShowHistory();
          break;
        case userOptions.Follow_UP:
          this.delayUserResponse().then(() => {
            this.dummyMessages.push({
              sender: "user",
              type: "",
              message: "Start Followup Consultation for " + this.conversationService.existingPatientDetails$()?.name
            });
            this.isFollowUpForm = true;
          }).then(() => this.scrollToBottom());
          break;
        case userOptions.Set_Appointment:
          this.conversationService.disableControl$();
          this.delayBotResponse().then(() => {
            const decryptDoctorDetails = this.encryptionService.getDecryptedData("userData");
            const p_detail = this.conversationService.patientDetails$();
            const patientId = p_detail?.patientId;
            this.submitPatient = {
              patient_id: patientId,
              name: p_detail?.patientName,
              gender: p_detail?.gender,
              age: p_detail?.age,
              location: "",
              symptoms: p_detail?.symptoms.join(","),
              patient_type: p_detail?.patientType,
              doctor_id: decryptDoctorDetails?.id,
              time_slot: "",
              height: p_detail?.height,
              weight: p_detail?.weight,
              blood: p_detail?.bloodGroup,
              avatar: null,
              current_medication: null,
              policy_enrolled: false,
              assign_to: null,
              session_type: this.conversationService.conversationType() === conversationOptions.Start_New_Conversation ? 1 : 2,
              disableValidation: 1
            };
            if (patientId) {
              this.savePatientDetails(patientId);
              this.conversationService.selectedLangugae.update((prevValue) => prevValue = "en");
              this.submitPatientWithDetails(this.submitPatient);
              return;
            }
          });
          break;
        case userOptions.submit_Followup:
          this.delayBotResponse().then(() => {
            const decryptDoctorDetails = this.encryptionService.getDecryptedData("userData");
            const patientId = this.conversationService.existingPatientDetails$()?.patientId;
            this.submitPatient = {
              patient_id: patientId,
              name: this.conversationService.existingPatientDetails$()?.patientName,
              gender: this.conversationService.existingPatientDetails$()?.gender,
              age: this.conversationService.existingPatientDetails$()?.age,
              location: "",
              symptoms: this.conversationService.existingPatientDetails$()?.symptoms.join(","),
              patient_type: this.conversationService.existingPatientDetails$()?.patientType,
              doctor_id: decryptDoctorDetails?.id,
              time_slot: "",
              height: this.conversationService.existingPatientDetails$()?.height,
              weight: this.conversationService.existingPatientDetails$()?.weight,
              blood: this.conversationService.existingPatientDetails$()?.bloodGroup,
              avatar: null,
              current_medication: null,
              policy_enrolled: false,
              assign_to: null,
              session_type: this.conversationService.conversationType() === conversationOptions.Start_New_Conversation ? 1 : 2,
              disableValidation: 0
            };
            if (patientId) {
              this.savePatientDetails(patientId);
              this.submitPatientWithDetails(this.submitPatient);
              return;
            }
          });
          break;
        default:
          console.warn("Unexpected Error");
          break;
      }
    });
  }
  setupConversationEffect() {
    effect(() => {
      if (this.conversationService.startstep() && this.conversationService.conversationType() === conversationOptions.Start_New_Conversation) {
        this.startNewConversation();
      } else if (this.conversationService.startstep() && this.conversationService.conversationType() === conversationOptions.Follow_Up_Conversation) {
        this.followConversation();
      }
    });
  }
  savePatientDetails(patientId) {
    const encryptedPatientId = this.encryptionService.encrypt(patientId);
    localStorage.setItem("patientId", encryptedPatientId);
    const encryptedSessionType = this.encryptionService.encrypt(this.conversationService.conversationType());
    localStorage.setItem("session_type", encryptedSessionType);
  }
  handleShowHistory() {
    const dialogRef = this.modalService.open(DrConsultationComponent, {
      width: "80vw",
      height: "80vh",
      disableClose: true,
      data: { modalType: "follow-up", id: this.conversationService.existingPatientDetails$()?.id }
    });
    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res) => {
      this.conversationService.disableControl$.update((prevValue) => prevValue = false);
      const patientId = this.conversationService.existingPatientDetails$()?.patient_id;
      this.conversationService.userChoice$.update((prevValue) => prevValue = "");
      if (res) {
        this.router.navigateByUrl(`/doctor/new-conversation/${patientId}`);
      }
    });
  }
  startNewConversation() {
    switch (this.conversationService.startstep()) {
      case 2:
        this.delayBotResponse().then(() => {
          const decryptDoctorDetails = this.encryptionService.getDecryptedData("userData");
          const p_detail = this.conversationService.patientDetails$();
          this.dummyMessages.push({
            sender: "bot",
            type: "patientProfile",
            patientId: p_detail?.patientId,
            patientName: p_detail?.patientName,
            gender: p_detail?.gender,
            age: p_detail?.age,
            height: p_detail?.height,
            weight: p_detail?.weight,
            patientType: p_detail?.patientType,
            blood: p_detail?.bloodGroup,
            symptoms: p_detail?.symptoms,
            doctorName: decryptDoctorDetails?.full_name && decryptDoctorDetails?.full_name,
            doctorSpel: decryptDoctorDetails?.specialities && decryptDoctorDetails?.specialities.map((data) => data?.name),
            followUp: false
          });
        });
        break;
      case 3:
        this.delayUserResponse().then(() => {
          this.dummyMessages.push({
            sender: "user",
            type: "",
            message: this.retrievePatientDetails()
          });
          this.resetTextArea();
          this.resetTextAreaHeight();
          this.conversationService.startstep.update((prevValue) => prevValue + 1);
        });
        break;
      case 4:
        this.delayBotResponse().then(() => {
          this.dummyMessages.push({
            sender: "bot",
            type: "patientProfile",
            profileImg: "",
            patientName: this.patientDetails.patientName,
            gender: this.patientDetails.gender,
            age: this.patientDetails.age,
            location: this.patientDetails.location,
            patientId: this.conversationService.patientId$(),
            profileOption: ["Add symptoms"]
          });
        });
        break;
      case 5:
        this.delayUserResponse().then(() => {
          this.dummyMessages.push({
            sender: "user",
            type: "",
            message: this.retireveSympotms()
          });
          this.resetTextArea();
          this.resetTextAreaHeight();
          this.conversationService.startstep.update((prevValue) => prevValue + 1);
        });
        break;
      case 6:
        this.delayBotResponse().then(() => {
          this.dummyMessages.push({
            sender: "bot",
            type: "patientProfile",
            profileImg: "",
            patientName: this.patientDetails.patientName,
            gender: this.patientDetails.gender,
            age: this.patientDetails.age,
            location: this.patientDetails.location,
            patientId: this.conversationService.patientId$(),
            symptoms: this.userSymtopms
          });
          this.resetTextArea();
          this.resetTextAreaHeight();
        });
        break;
      default:
        return;
    }
  }
  followConversation() {
    const existingPatientDetail = this.conversationService.existingPatientDetails$();
    if (existingPatientDetail) {
      switch (this.conversationService.startstep()) {
        case 2:
          this.delayBotResponse().then(() => {
            this.dummyMessages.push({
              sender: "bot",
              type: "patientProfile",
              profileImg: "",
              patientName: existingPatientDetail.name,
              gender: existingPatientDetail.gender,
              age: existingPatientDetail.age,
              location: existingPatientDetail.location,
              patientId: existingPatientDetail.patient_id,
              doctorName: existingPatientDetail?.doctor_name,
              patientType: existingPatientDetail?.patient_type,
              doctorSpel: existingPatientDetail?.specialization,
              height: existingPatientDetail?.height,
              weight: existingPatientDetail?.weight,
              blood: existingPatientDetail?.blood,
              symptoms: existingPatientDetail?.symptoms && existingPatientDetail?.symptoms?.split(","),
              lastvisit: existingPatientDetail?.lastvisit,
              followUp: true,
              profileOption: ["Show Consultation History", "Start Followup Consultation"]
            });
          }).then(() => this.scrollToBottom());
          ;
          break;
        case 3:
          break;
      }
    }
  }
  ngOnInit() {
    this.doctorName = this.encryptionService.getDecryptedData("userData")?.full_name;
    this.isFollowUpForm = false;
    this.initFollowUpForm();
  }
  resetConversation() {
    this.conversationService.startstep.set(1);
    this.isFollowUpForm = false;
    this.dummyMessages = [];
    this.conversationService.startNewSession$.set("0");
    this.conversationService.disableControl$.set(false);
    this.conversationService.patientDetails$.set({});
    this.conversationService.conversationMessage$.set([]);
    this.conversationService.conversationType.set("");
    this.conversationService.showSummary$.set(false);
    this.conversationService.createSummary$.set(false);
    this.conversationService.selectedLangugae.set("en");
    this.conversationService.selectConversation$.set(1);
    this.conversationService.isTranslate.set(false);
    this.conversationService.isTranslate.set(true);
    this.conversationService.userChoice$.set(null);
    const encryptedSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
    localStorage.setItem("session_type", encryptedSession);
  }
  initFollowUpForm() {
    this.followUpForm = new FormGroup({
      patientType: new FormControl("", [Validators.required]),
      symptoms: new FormControl("", [Validators.required])
    });
  }
  startSession(index) {
    this.activeIndex = index;
    this.isSessionStart = true;
    this.isHighlightOption = false;
  }
  closeSession(isClose) {
    this.isSessionStart = isClose;
    this.activeIndex = null;
  }
  selectOption(option) {
    if (option === conversationOptions.Start_New_Conversation) {
      this.conversationService.userChoice$.set(option);
      this.isSessionStart = false;
      this.isThreadStart = true;
      this.delayUserResponse().then(() => {
        this.dummyMessages.push({ sender: "user", message: `Add patient Detail & Start New Consultation for Patient ID : ${this.conversationService.patientDetails$()?.patientId}`, type: "" });
        this.conversationService.startstep.update((prevValue) => prevValue + 1);
      });
    } else if (option === conversationOptions.Follow_Up_Conversation) {
      this.conversationService.userChoice$.set(option);
      this.isSessionStart = false;
      this.isThreadStart = true;
      this.delayUserResponse().then(() => {
        this.dummyMessages.push({ sender: "user", message: `Start New Consultation for ${this.conversationService.existingPatientDetails$()?.name}`, type: "" });
        this.conversationService.startstep.update((prevValue) => prevValue + 1);
      });
    } else if (option === userOptions.Show_HIstory) {
    }
  }
  startConversation() {
    this.isHighlightOption = true;
  }
  // adjust scroll area height 
  adjustTextareaSize(event) {
    const textarea = event.target;
    this.adjustHeight(textarea);
  }
  adjustHeight(target) {
    target.style.height = "auto";
    target.style.height = `${target.scrollHeight}px`;
  }
  resetTextArea() {
    document.querySelector(".promptinput").innerHTML = "";
  }
  resetTextAreaHeight() {
    document.querySelector(".promptinput").style.height = "auto";
  }
  retrievePatientDetails() {
    const formControl = document.querySelectorAll(".hiddenFormControl");
    formControl.forEach((control, index) => {
      const key = control.getAttribute("id");
      if (key) {
        this.patientDetails[key] = control?.value;
      }
    });
    return `
          Patient Personal details :
          Patient Name - ${this.patientDetails.patientName}

          Gender - ${this.patientDetails.gender}

          Age - ${this.patientDetails.age}

          Location - ${this.patientDetails.location}
          Patient Type - ${this.patientDetails.patientType}
    `;
  }
  retireveSympotms() {
    const formValue = document.querySelector(".hiddenFormControl")?.value;
    if (formValue) {
      this.userSymtopms = formValue.split(",");
    }
    this.patientDetails["symptoms"] = this.userSymtopms;
    return `Add symptoms (separated by comma) - ${formValue}`;
  }
  retrieveDoctorDetails() {
    const formControl = document.querySelectorAll(".hiddenFormControl");
    formControl.forEach((control, index) => {
      const key = control.getAttribute("id");
      if (key) {
        this.patientDetails[key] = control?.value;
      }
    });
    return `
          Patient appointment details :
          Patient Type - ${this.patientDetails.patientType}

          Doctor Name - ${this.patientDetails.docterName}

          Time Slot - ${this.patientDetails.timeSlot}

    `;
  }
  showSuccessMsg() {
    this.conversationService.startstep.update((prevValue) => prevValue + 1);
  }
  // delayUserResponse
  delayUserResponse() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve();
      }, 1e3);
    });
  }
  // delay bot response
  delayBotResponse() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve();
      }, 2e3);
    });
  }
  // Submit Patient 
  submitPatientWithDetails(submitPatientPayload) {
    const patientId = this.encryptionService.getDecryptedData("patientId");
    this.conversationService.addPatient(this.submitPatient).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        if (response) {
          if (response?.status === 200) {
            localStorage.removeItem("last_consultation_id");
            const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
            localStorage.setItem("last_consultation_id", last_consultation_id);
          }
        }
      },
      error: (error) => {
        console.error(error);
        this.toasterService.error(error?.error?.message);
        window.location.reload();
      },
      complete: () => {
        this.dummyMessages.push({
          sender: "bot",
          type: "success",
          message: "",
          patientName: this.patientDetails.patientName
        });
        this.router.navigateByUrl(`/doctor/new-conversation/${patientId}`);
        this.conversationService.startstep.set(1);
        this.conversationService.userChoice$.set("");
        this.conversationService.isTranslate.set(true);
        this.conversationService.disableControl$.set(false);
      }
    });
  }
  hasAnyValue() {
    return Object.values(this.followUpForm.controls).some((control) => control.value);
  }
  clearAll() {
    this.followUpForm.reset();
  }
  scrollToBottom() {
    this.ngZone.runOutsideAngular(() => {
      setTimeout(() => {
        const scrollWrapperHeight = document.querySelector(".startWrapper")?.scrollHeight;
        const scrollWrapper = document.querySelector(".startWrapper");
        if (scrollWrapperHeight && scrollWrapper) {
          scrollWrapper.scrollTop = scrollWrapperHeight;
          this.ngZone.run(() => {
          });
        }
      }, 1e3);
    });
  }
  createFollowUpCard() {
    if (this.followUpForm.valid) {
      this.isFollowUpConversation = true;
      this.conversationService.conversationType.update((prevValue) => prevValue = conversationOptions.Follow_Up_Conversation);
      const existingPatientDetails = this.conversationService.existingPatientDetails$();
      if (existingPatientDetails) {
        this.delayBotResponse().then(() => {
          const existingPatientCard = {
            sender: "bot",
            type: "patientProfile",
            profileImg: "",
            patientName: existingPatientDetails.name,
            gender: existingPatientDetails.gender,
            age: existingPatientDetails.age,
            location: existingPatientDetails.location,
            patientId: existingPatientDetails.patient_id,
            doctorName: existingPatientDetails?.doctor_name,
            patientType: this.followUpForm.get("patientType")?.value,
            doctorSpel: existingPatientDetails?.specialization,
            height: existingPatientDetails?.height,
            weight: existingPatientDetails?.weight,
            blood: existingPatientDetails?.blood,
            symptoms: this.followUpForm.get("symptoms")?.value,
            followUp: true,
            submitFollowUp: true
          };
          this.dummyMessages.push(existingPatientCard);
          this.conversationService.existingPatientDetails$.update((prevValue) => prevValue = existingPatientCard);
          this.isFollowUpForm = false;
          this.scrollToBottom();
        });
      }
    }
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.destroy$.unsubscribe();
  }
  static {
    this.\u0275fac = function CreateConversationComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CreateConversationComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CreateConversationComponent, selectors: [["app-create-conversation"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 9, vars: 3, consts: [[1, "startWrapper-history"], [1, "startWrapper", "custom-scroll"], [1, "welcomeScreen"], [2, "width", "100%"], [1, "suggestionBox"], [1, "promptBox", 3, "display"], [1, "history"], [1, "welcomeMsg", "font72-700", "m-0", "pb-1", "pt-4"], [1, "doctorName"], [1, "welcomeDescription", "font35-500", "m-0"], [1, "optionsWrapper"], [1, "optionBtn", 3, "highlight", "active"], [1, "optionBtn", 3, "click"], [1, "body-medium", "optionTitle"], [1, "subtitle", "m-0"], [3, "messages"], [3, "emitoption", "close"], [1, "promptBox"], [3, "formGroup"], [1, "form-group"], ["color", "primary", 1, "custom-form-field", "w-100", "p-0"], ["placeholder", "e.g In-patient *", "formControlName", "patientType", 1, "selectSymptomes"], [3, "value"], [3, "formgroup", "formcontrolname"], [1, "clear-all-inputs"], [1, "clear-all"], [1, "start-consultation", 3, "click", "disabled"], ["src", "../../../../assets/icons/dr-home/patient-session/go-active.svg", "alt", "go"], ["src", "../../../../assets/icons/dr-home/patient-session/go.svg", "alt", "go"], [1, "clear-all", 3, "click"], ["id", "promptinput", 1, "promptinput", 3, "click"], [1, "m-0", "body"], [1, "btn", "p-0"], ["src", "../../../assets/icons/dr-home/patient-session/go.svg", "alt", "generatebtn", 1, "btnimg"]], template: function CreateConversationComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275elementContainerStart(2);
        \u0275\u0275elementStart(3, "div", 2);
        \u0275\u0275template(4, CreateConversationComponent_Conditional_4_Template, 9, 1)(5, CreateConversationComponent_Conditional_5_Template, 2, 1, "app-conversation-thread", 3)(6, CreateConversationComponent_Conditional_6_Template, 2, 0, "div", 4)(7, CreateConversationComponent_Conditional_7_Template, 3, 3, "div", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementContainerEnd();
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, CreateConversationComponent_Conditional_8_Template, 2, 0, "div", 6);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275conditional(!ctx.isThreadStart ? 4 : 5);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.isSessionStart ? 6 : 7);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.isHistory ? 8 : -1);
      }
    }, dependencies: [SharedModule, \u0275NgNoValidate, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatFormField, MatLabel, SuggestionBoxComponent, MatSelect, MatOption, DrHistoryComponent, ConversationThreadComponent, ConversationMessageComponent, SearchDropdownComponent], styles: ["\n\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.startWrapper-history[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%] {\n  flex: 1;\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  height: calc(100vh - 100px);\n  position: relative;\n  overflow-y: auto;\n  scroll-behavior: smooth;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .welcomeScreen[_ngcontent-%COMP%] {\n  max-width: 873px;\n  margin: 0 auto;\n  display: flex;\n  align-items: center;\n  flex-direction: column;\n  height: 100%;\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .welcomeScreen[_ngcontent-%COMP%] {\n    max-width: 100%;\n    padding: 0 100px;\n  }\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .welcomeMsg[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      to right,\n      #592DE8,\n      #B8858A);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  margin-bottom: 4px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .welcomeDescription[_ngcontent-%COMP%] {\n  color: #827198;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .optionsWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 24px;\n  margin-top: 50px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .optionsWrapper[_ngcontent-%COMP%]   .optionBtn[_ngcontent-%COMP%] {\n  border: none;\n  background: #FCFCFD;\n  padding: 24px;\n  border-radius: 12px;\n  border: 1px solid #EAE7EE;\n  text-align: left;\n  max-width: 273px;\n  transition: all 0.3s ease-in-out;\n  border: 3px solid transparent;\n  color: #000;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .optionsWrapper[_ngcontent-%COMP%]   .optionBtn.active[_ngcontent-%COMP%] {\n  background-color: #592DE8;\n  color: #fff;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .optionsWrapper[_ngcontent-%COMP%]   .optionBtn.highlight[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_highlightoption 1s ease-in infinite;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .optionsWrapper[_ngcontent-%COMP%]   .optionBtn[_ngcontent-%COMP%]   .optionTitle[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%] {\n  border: 2px solid #827198;\n  width: 100%;\n  background: #fff;\n  border-radius: 8px;\n  padding: 10px;\n  display: flex;\n  align-items: flex-end;\n  margin-right: 8px;\n  margin-top: auto;\n  margin-bottom: 24px;\n  position: sticky;\n  bottom: 24px;\n  z-index: 999;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .promptinput[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  width: 100%;\n  padding: 8px 12px;\n  margin-right: 8px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .promptinput[_ngcontent-%COMP%]:focus {\n  border: none;\n  outline: none;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .generateButton[_ngcontent-%COMP%] {\n  right: 10px;\n  border: none;\n  border-radius: 8px;\n  background: #4121B3;\n  color: #fff;\n  flex: 0 0 auto;\n  display: flex;\n  align-items: center;\n  padding: 10px 20px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .generateButton[_ngcontent-%COMP%]:disabled {\n  filter: grayscale(1);\n  opacity: 0.2;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .generateButton[_ngcontent-%COMP%]   .btnimg[_ngcontent-%COMP%] {\n  margin-right: 8px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .startWrapper[_ngcontent-%COMP%]   .suggestionBox[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 999;\n  left: 50%;\n  transform: translateX(-50%);\n  bottom: 24px;\n  max-width: 873px;\n  width: 100%;\n  height: 453px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .history[_ngcontent-%COMP%] {\n  flex: 0 0 240px;\n  padding: 0px 0px 0px 16px;\n  background: #fff;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .clear-all-inputs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n  justify-content: flex-end;\n  margin-top: 16px;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .clear-all-inputs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 0px;\n  border: none;\n  background: transparent;\n}\n.startWrapper-history[_ngcontent-%COMP%]   .clear-all-inputs[_ngcontent-%COMP%]   .clear-all[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 600;\n  line-height: 23.8px;\n  color: #4121B3;\n  text-align: left;\n}\n@keyframes _ngcontent-%COMP%_highlightoption {\n  from {\n    border: 3px solid transparent;\n  }\n  to {\n    border: 3px solid #592DE8;\n  }\n}\n/*# sourceMappingURL=create-conversation.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CreateConversationComponent, { className: "CreateConversationComponent", filePath: "src\\app\\doctor-conversation\\create-conversation\\create-conversation.component.ts", lineNumber: 27 });
})();
export {
  CreateConversationComponent
};
//# sourceMappingURL=chunk-TZORJMJP.js.map
