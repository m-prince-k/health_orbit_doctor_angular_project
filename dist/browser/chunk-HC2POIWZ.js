import {
  InitialsPipe
} from "./chunk-AH3SGFVH.js";
import {
  ConversationService
} from "./chunk-RTGDCVZP.js";
import {
  MatTooltip,
  SharedModule
} from "./chunk-6KKJVXVL.js";
import {
  DatePipe,
  DomSanitizer,
  NgClass,
  NgForOf,
  NgTemplateOutlet
} from "./chunk-6I2U4332.js";
import {
  ChangeDetectorRef,
  Component,
  Input,
  ViewChild,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainer,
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
  ɵɵsanitizeHtml,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵviewQuery
} from "./chunk-BHQEO4K2.js";

// src/app/doctor-conversation/conversation-thread/conversation-thread.component.ts
var _c0 = ["*"];
var _ConversationThreadComponent = class _ConversationThreadComponent {
};
_ConversationThreadComponent.\u0275fac = function ConversationThreadComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ConversationThreadComponent)();
};
_ConversationThreadComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConversationThreadComponent, selectors: [["app-conversation-thread"]], ngContentSelectors: _c0, decls: 2, vars: 0, consts: [[1, "conversationWraperr"]], template: function ConversationThreadComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projectionDef();
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275projection(1);
    \u0275\u0275elementEnd();
  }
}, styles: ["\n\n.conversationWraperr[_ngcontent-%COMP%] {\n  margin-bottom: 40px;\n}"] });
var ConversationThreadComponent = _ConversationThreadComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConversationThreadComponent, [{
    type: Component,
    args: [{ selector: "app-conversation-thread", imports: [], template: '<div class="conversationWraperr">\n    <ng-content></ng-content>\n</div>', styles: ["/* src/app/doctor-conversation/conversation-thread/conversation-thread.component.scss */\n.conversationWraperr {\n  margin-bottom: 40px;\n}\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConversationThreadComponent, { className: "ConversationThreadComponent", filePath: "src/app/doctor-conversation/conversation-thread/conversation-thread.component.ts", lineNumber: 9 });
})();

// src/app/doctor-conversation/conversation-thread/conversation-message/conversation-message.component.ts
var _c02 = ["patientDetailsPrompt"];
var _c1 = ["patientProfile"];
var _c2 = ["defaultTemplate"];
var _c3 = ["successTemplate"];
var _c4 = ["botSuccessTemplate"];
var _c5 = ["botErrorTemplate"];
var _c6 = ["question"];
var _c7 = ["answer"];
var _c8 = ["aiLoading"];
var _c9 = (a0) => ({ $implicit: a0 });
function ConversationMessageComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275elementContainer(1, 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const message_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.getTemplate(message_r1.type))("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c9, message_r1));
  }
}
function ConversationMessageComponent_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "p", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(message_r3.message);
  }
}
function ConversationMessageComponent_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "p", 14)(2, "span", 15);
    \u0275\u0275text(3, "Success! ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r4 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(message_r4.message);
  }
}
function ConversationMessageComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "p", 16)(2, "span", 15);
    \u0275\u0275text(3, "Error! ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r5 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(message_r5.message);
  }
}
function ConversationMessageComponent_ng_template_7_li_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 21)(1, "button", 22);
    \u0275\u0275listener("click", function ConversationMessageComponent_ng_template_7_li_10_Template_button_click_1_listener() {
      const option_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.emitUserOption(option_r7));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r7 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r7);
  }
}
function ConversationMessageComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "p");
    \u0275\u0275text(2, "Sure! It seems like there is no patient registered with this ID ");
    \u0275\u0275elementStart(3, "span", 18);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, ". To \u201C");
    \u0275\u0275elementStart(6, "span", 18);
    \u0275\u0275text(7, " Add New Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, "\u201D, please enter the patient details. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "ul", 19);
    \u0275\u0275template(10, ConversationMessageComponent_ng_template_7_li_10_Template, 3, 1, "li", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r8 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(message_r8.patientId);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", message_r8.optionList);
  }
}
function ConversationMessageComponent_ng_template_9_Conditional_36_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    const \u0275$index_144_r10 = ctx.$index;
    const \u0275$count_144_r11 = ctx.$count;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", item_r9, "", \u0275$index_144_r10 === \u0275$count_144_r11 - 1 ? "" : ",", " ");
  }
}
function ConversationMessageComponent_ng_template_9_Conditional_36_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 42);
    \u0275\u0275repeaterCreate(1, ConversationMessageComponent_ng_template_9_Conditional_36_Conditional_11_For_2_Template, 2, 2, "span", 29, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const message_r12 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("matTooltip", message_r12 == null ? null : message_r12.doctorSpel.join(", "));
    \u0275\u0275advance();
    \u0275\u0275repeater(message_r12 == null ? null : message_r12.doctorSpel);
  }
}
function ConversationMessageComponent_ng_template_9_Conditional_36_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43)(1, "p", 45);
    \u0275\u0275text(2, "Last Visit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 29);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r12 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", (message_r12 == null ? null : message_r12.lastvisit) ? \u0275\u0275pipeBind2(5, 1, message_r12 == null ? null : message_r12.lastvisit, "MMMM d, y") : "---", " ");
  }
}
function ConversationMessageComponent_ng_template_9_Conditional_36_Conditional_18_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 50);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r13);
  }
}
function ConversationMessageComponent_ng_template_9_Conditional_36_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47)(1, "p", 48);
    \u0275\u0275text(2, "Symptoms");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 49);
    \u0275\u0275repeaterCreate(4, ConversationMessageComponent_ng_template_9_Conditional_36_Conditional_18_For_5_Template, 2, 1, "span", 50, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r12 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275repeater(message_r12.symptoms);
  }
}
function ConversationMessageComponent_ng_template_9_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 37)(2, "div", 38)(3, "div", 39)(4, "div", 26)(5, "span", 15);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 40)(9, "p", 41);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, ConversationMessageComponent_ng_template_9_Conditional_36_Conditional_11_Template, 3, 1, "p", 42);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(12, ConversationMessageComponent_ng_template_9_Conditional_36_Conditional_12_Template, 6, 4, "div", 43);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(13, "div", 44);
    \u0275\u0275elementStart(14, "p", 45);
    \u0275\u0275text(15, "Patient-Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 46);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, ConversationMessageComponent_ng_template_9_Conditional_36_Conditional_18_Template, 6, 0, "div", 47);
  }
  if (rf & 2) {
    const message_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", (message_r12 == null ? null : message_r12.lastvisit) ? "col-6" : "col-12");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 7, message_r12.doctorName));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(message_r12.doctorName);
    \u0275\u0275advance();
    \u0275\u0275conditional((message_r12 == null ? null : message_r12.doctorSpel) ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((message_r12 == null ? null : message_r12.lastvisit) ? 12 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(message_r12.patientType === 1 ? "In-Patient" : "Out-Patient");
    \u0275\u0275advance();
    \u0275\u0275conditional(message_r12.symptoms && message_r12.symptoms.length ? 18 : -1);
  }
}
function ConversationMessageComponent_ng_template_9_Conditional_38_li_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 34)(1, "button", 52);
    \u0275\u0275listener("click", function ConversationMessageComponent_ng_template_9_Conditional_38_li_0_Template_button_click_1_listener() {
      const option_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.emitUserOption(option_r15));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r15 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.conversationService.disableControl$());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(option_r15);
  }
}
function ConversationMessageComponent_ng_template_9_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ConversationMessageComponent_ng_template_9_Conditional_38_li_0_Template, 3, 2, "li", 51);
  }
  if (rf & 2) {
    const message_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngForOf", message_r12.profileOption);
  }
}
function ConversationMessageComponent_ng_template_9_Conditional_39_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "button", 52);
    \u0275\u0275listener("click", function ConversationMessageComponent_ng_template_9_Conditional_39_Conditional_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.emitUserOption("Add Patient Details"));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r12 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.conversationService.disableControl$());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Add Patient Details ", message_r12.isEdited, "");
  }
}
function ConversationMessageComponent_ng_template_9_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, ConversationMessageComponent_ng_template_9_Conditional_39_Conditional_0_Template, 3, 2, "div");
    \u0275\u0275elementStart(1, "div")(2, "button", 22);
    \u0275\u0275listener("click", function ConversationMessageComponent_ng_template_9_Conditional_39_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.emitUserOption("Set an Appointment"));
    });
    \u0275\u0275text(3, "Start new consultation");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275conditional(!message_r12.isEdited ? 0 : -1);
  }
}
function ConversationMessageComponent_ng_template_9_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function ConversationMessageComponent_ng_template_9_Conditional_40_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.emitUserOption("submit followup"));
    });
    \u0275\u0275text(1, "Start Followup consultation");
    \u0275\u0275elementEnd();
  }
}
function ConversationMessageComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 24)(2, "div", 25)(3, "div", 26)(4, "span", 15);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "initials");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 27)(8, "p", 28);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 29);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 29);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 30)(15, "div", 31)(16, "div", 32)(17, "span");
    \u0275\u0275text(18, "Blood");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 33)(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 31)(23, "div", 32)(24, "span");
    \u0275\u0275text(25, "Height");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 33)(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 31)(30, "div", 32)(31, "span");
    \u0275\u0275text(32, "Weight");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 33)(34, "span");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(36, ConversationMessageComponent_ng_template_9_Conditional_36_Template, 19, 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "ul", 19);
    \u0275\u0275template(38, ConversationMessageComponent_ng_template_9_Conditional_38_Template, 1, 1, "li", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275template(39, ConversationMessageComponent_ng_template_9_Conditional_39_Template, 4, 1)(40, ConversationMessageComponent_ng_template_9_Conditional_40_Template, 2, 0, "button", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const message_r12 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 13, message_r12.patientName));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(message_r12.patientName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", message_r12.gender, ", ", message_r12.age ? message_r12.age : "0", " Yrs, ", message_r12.location, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("ID : ", message_r12.patientId, "");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate((message_r12 == null ? null : message_r12.blood) ? message_r12 == null ? null : message_r12.blood : "--");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", (message_r12 == null ? null : message_r12.height) ? message_r12 == null ? null : message_r12.height : "-- ", "cm");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", (message_r12 == null ? null : message_r12.weight) ? message_r12 == null ? null : message_r12.weight : "-- ", "kg");
    \u0275\u0275advance();
    \u0275\u0275conditional(message_r12.doctorName ? 36 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(message_r12.profileOption && message_r12.profileOption.length ? 38 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!message_r12.followUp ? 39 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(message_r12.doctorName && message_r12.symptoms && message_r12.symptoms.length && message_r12.submitFollowUp ? 40 : -1);
  }
}
function ConversationMessageComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53)(1, "div", 25)(2, "div", 54);
    \u0275\u0275element(3, "img", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "p", 56);
    \u0275\u0275text(6, "Success!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 29);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const message_r19 = ctx.$implicit;
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("Appointment for ", message_r19.patientName, " has been saved.");
  }
}
function ConversationMessageComponent_ng_template_13_Conditional_3_Conditional_0_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57)(1, "p", 58);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r20 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r20);
  }
}
function ConversationMessageComponent_ng_template_13_Conditional_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ConversationMessageComponent_ng_template_13_Conditional_3_Conditional_0_For_1_Template, 3, 1, "div", 57, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const message_r21 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275repeater(message_r21.fileName);
  }
}
function ConversationMessageComponent_ng_template_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ConversationMessageComponent_ng_template_13_Conditional_3_Conditional_0_Template, 2, 0);
  }
  if (rf & 2) {
    const message_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275conditional(message_r21.fileName.length > 0 ? 0 : -1);
  }
}
function ConversationMessageComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "p", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ConversationMessageComponent_ng_template_13_Conditional_3_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const message_r21 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(message_r21.message);
    \u0275\u0275advance();
    \u0275\u0275conditional(message_r21.isFile ? 3 : -1);
  }
}
function ConversationMessageComponent_ng_template_15_Conditional_3_li_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 34)(1, "button", 22);
    \u0275\u0275listener("click", function ConversationMessageComponent_ng_template_15_Conditional_3_li_1_Template_button_click_1_listener() {
      const option_r23 = \u0275\u0275restoreView(_r22).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.emitUserOption(option_r23));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r23 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r23);
  }
}
function ConversationMessageComponent_ng_template_15_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 19);
    \u0275\u0275template(1, ConversationMessageComponent_ng_template_15_Conditional_3_li_1_Template, 3, 1, "li", 51);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const message_r24 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", message_r24.options);
  }
}
function ConversationMessageComponent_ng_template_15_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 61);
    \u0275\u0275element(1, "img", 62);
    \u0275\u0275elementEnd();
  }
}
function ConversationMessageComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59)(1, "div");
    \u0275\u0275element(2, "p", 60);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ConversationMessageComponent_ng_template_15_Conditional_3_Template, 2, 1, "ul", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ConversationMessageComponent_ng_template_15_Conditional_4_Template, 2, 0, "button", 61);
  }
  if (rf & 2) {
    const message_r24 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("innerHTML", ctx_r1.domSanitizer.bypassSecurityTrustHtml(message_r24.message), \u0275\u0275sanitizeHtml);
    \u0275\u0275advance();
    \u0275\u0275conditional(message_r24.options ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(message_r24.isEdit ? 4 : -1);
  }
}
function ConversationMessageComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275element(1, "img", 64);
    \u0275\u0275elementStart(2, "p", 65);
    \u0275\u0275text(3, "AI is generating......");
    \u0275\u0275elementEnd()();
  }
}
var _ConversationMessageComponent = class _ConversationMessageComponent {
  getTemplate(type) {
    switch (type) {
      case "patientDetailsPrompt":
        return this.patientDetailsPrompt;
      case "patientProfile":
        return this.patientProfile;
      case "success":
        return this.successTemplate;
      case "botSuccess":
        return this.botSuccessTemplate;
      case "question":
        return this.questionTemplate;
      case "answer":
        return this.answerTemplate;
      case "aiLoading":
        return this.askAILoadingTemplate;
      case "botError":
        return this.botErrorTemplate;
      default:
        return this.defaultTemplate;
    }
  }
  constructor(cdr) {
    this.cdr = cdr;
    this.messages = [];
    this.conversationService = inject(ConversationService);
    this.domSanitizer = inject(DomSanitizer);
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
  set botSuccess(template) {
    this.botSuccessTemplate = template;
  }
  set botError(template) {
    this.botErrorTemplate = template;
  }
  set question(template) {
    this.questionTemplate = template;
  }
  set askAI(template) {
    this.answerTemplate = template;
  }
  set askAILoading(template) {
    this.askAILoadingTemplate = template;
  }
};
_ConversationMessageComponent.\u0275fac = function ConversationMessageComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ConversationMessageComponent)(\u0275\u0275directiveInject(ChangeDetectorRef));
};
_ConversationMessageComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConversationMessageComponent, selectors: [["app-conversation-message"]], viewQuery: function ConversationMessageComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c02, 7);
    \u0275\u0275viewQuery(_c1, 7);
    \u0275\u0275viewQuery(_c2, 7);
    \u0275\u0275viewQuery(_c3, 7);
    \u0275\u0275viewQuery(_c4, 7);
    \u0275\u0275viewQuery(_c5, 7);
    \u0275\u0275viewQuery(_c6, 7);
    \u0275\u0275viewQuery(_c7, 7);
    \u0275\u0275viewQuery(_c8, 7);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.detailsPrompt = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.profile = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.default = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.success = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.botSuccess = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.botError = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.question = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.askAI = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.askAILoading = _t.first);
  }
}, inputs: { messages: "messages" }, features: [\u0275\u0275NgOnChangesFeature], decls: 19, vars: 1, consts: [["defaultTemplate", ""], ["botSuccessTemplate", ""], ["botErrorTemplate", ""], ["patientDetailsPrompt", ""], ["patientProfile", ""], ["successTemplate", ""], ["question", ""], ["answer", ""], ["aiLoading", ""], [4, "ngFor", "ngForOf"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "user-message"], [1, "body", "m-0"], [1, "botSuccess"], [1, "successMessage", "m-0", "body"], [1, "body-medium"], [1, "errorMessage", "m-0", "body"], ["id", "step2", 1, "aiChatWrapper"], [1, "body-bold"], [1, "optionList"], ["class", "optionlistItem", 4, "ngFor", "ngForOf"], [1, "optionlistItem"], [1, "optioncta", "body-medium", 3, "click"], [1, "aiChatWrapper", "profile"], [1, "patientProfile"], [1, "d-flex"], [1, "patientProfileImg"], [1, "patientDetails"], [1, "patientName", "headline-medium", "m-0"], [1, "subtitle", "m-0"], [1, "meta-data"], [1, "meta"], [1, "meta-name"], [1, "meta-value"], [1, "optionlistItem", "mb-0"], [1, "optioncta", "body-medium"], [1, "d-flex", "doctorCard"], [1, "row", "align-items-center", "w-100"], [3, "ngClass"], [1, "patientDetails", "d-flex"], [1, "w-100", "overflow-hidden"], [1, "patientName", "truncate", "headline-medium", "m-0"], [1, "patientSymptoms", "m-0", 3, "matTooltip"], [1, "col-6", "d-flex", "align-items-end", "flex-column"], [1, "row"], [1, "subtitle-medium", "m-0"], [1, "patientTypePill", "subtitle-medium"], [1, "symptomsWrapper"], [1, "subtitle-medium"], [1, "symptomsPillWrapper"], [1, "symptomspil", "subtitle-medium"], ["class", "optionlistItem mb-0", 4, "ngFor", "ngForOf"], [1, "optioncta", "body-medium", 3, "click", "disabled"], [1, "successTemaplate"], [1, "successIcon"], ["src", "../../../../assets/icons/tick-circle.svg", "alt", "success"], [1, "body-medium", "m-0"], [1, "fileWrapper"], [1, "body"], [1, "askAiResponse"], [1, "body", 3, "innerHTML"], [1, "btn"], ["src", "../../../../assets/icons/edit.svg", "alt", "edit"], [1, "d-flex", "align-items-center"], ["src", "../../../../assets/icons/askAIGenerating.svg", "alt", "ailoading"], [1, "body-bold", "aiLoading"]], template: function ConversationMessageComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ConversationMessageComponent_div_0_Template, 2, 4, "div", 9)(1, ConversationMessageComponent_ng_template_1_Template, 3, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(3, ConversationMessageComponent_ng_template_3_Template, 5, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(5, ConversationMessageComponent_ng_template_5_Template, 5, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(7, ConversationMessageComponent_ng_template_7_Template, 11, 2, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(9, ConversationMessageComponent_ng_template_9_Template, 41, 15, "ng-template", null, 4, \u0275\u0275templateRefExtractor)(11, ConversationMessageComponent_ng_template_11_Template, 9, 1, "ng-template", null, 5, \u0275\u0275templateRefExtractor)(13, ConversationMessageComponent_ng_template_13_Template, 4, 2, "ng-template", null, 6, \u0275\u0275templateRefExtractor)(15, ConversationMessageComponent_ng_template_15_Template, 5, 3, "ng-template", null, 7, \u0275\u0275templateRefExtractor)(17, ConversationMessageComponent_ng_template_17_Template, 4, 0, "ng-template", null, 8, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    \u0275\u0275property("ngForOf", ctx.messages);
  }
}, dependencies: [NgClass, NgForOf, SharedModule, NgTemplateOutlet, MatTooltip, DatePipe, InitialsPipe], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.aiChatWrapper[_ngcontent-%COMP%] {\n  text-align: left;\n  width: 75%;\n  background: #fff;\n  padding: 24px;\n  border-radius: 12px;\n  position: relative;\n  margin: 24px 0;\n}\n.aiChatWrapper[_ngcontent-%COMP%]::before {\n  content: "";\n  display: block;\n  background: url("./media/aibotlogo.svg") no-repeat;\n  background-size: cover;\n  width: 44px;\n  height: 44px;\n  position: absolute;\n  left: -52px;\n  bottom: 0;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%] {\n  width: 55%;\n  margin-bottom: 24px;\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .aiChatWrapper.profile[_ngcontent-%COMP%] {\n    width: 75%;\n  }\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n  background: #F2F0F4;\n  border-top-left-radius: 12px;\n  border-top-right-radius: 12px;\n  border: 1px solid #EAE7EE;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .patientProfileImg[_ngcontent-%COMP%] {\n  margin-right: 8px;\n  width: 50px;\n  height: 50px;\n  flex: 0 0 50px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  border: 2px solid #FCFCFD;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .symptomsWrapper[_ngcontent-%COMP%] {\n  padding-top: 18px;\n  border-top: 1px solid #E3DFE7;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .symptomsWrapper[_ngcontent-%COMP%]   .symptomsPillWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-bottom: 18px;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .symptomsWrapper[_ngcontent-%COMP%]   .symptomsPillWrapper[_ngcontent-%COMP%]   .symptomspil[_ngcontent-%COMP%] {\n  background: #FAE4E4;\n  border: 1px solid #F5C6C5;\n  flex: 0 0 auto;\n  padding: 8px 18px;\n  border-radius: 64px;\n  text-wrap: nowrap;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .patientDetails[_ngcontent-%COMP%] {\n  word-break: break-all;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .patientDetails[_ngcontent-%COMP%]   .patientSymptoms[_ngcontent-%COMP%] {\n  overflow: hidden;\n  width: 80%;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .patientTypePill[_ngcontent-%COMP%] {\n  border: 1px solid #DDB035;\n  flex: 0 0 70px;\n  padding: 8px 18px;\n  border-radius: 64px;\n  background: #FCECB2;\n  margin-top: 12px;\n  margin-bottom: 18px;\n  display: inline-block;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .doctorCard[_ngcontent-%COMP%] {\n  margin: 18px 0;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n  justify-content: center;\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%] {\n  padding: 10px;\n  width: 110px;\n  border-radius: 12px;\n  background-color: #fff;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%]   .meta-name[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%]   .meta-data[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%]   .meta-value[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n}\n.aiChatWrapper.profile[_ngcontent-%COMP%]   .appoitnmentOption[_ngcontent-%COMP%] {\n  border-top: 1px solid #E3DFE7;\n  padding: 12px;\n  background: #F2F0F4;\n  border-bottom-left-radius: 12px;\n  border-bottom-right-radius: 12px;\n  text-align: right;\n}\n.successTemaplate[_ngcontent-%COMP%] {\n  background: #E0F8C4;\n  border: 1px solid #95E848;\n  border-radius: 12px;\n  width: 300px;\n  padding: 6px 10px;\n  margin: 24px 0;\n  position: fixed;\n  right: 24px;\n  top: 60px;\n  z-index: 999;\n}\n.successTemaplate[_ngcontent-%COMP%]   .successIcon[_ngcontent-%COMP%] {\n  margin-right: 8px;\n}\n.user-message[_ngcontent-%COMP%] {\n  text-align: left;\n  padding: 24px;\n  border-radius: 12px;\n  width: fit-content;\n  background: #FFFBEF;\n  margin-left: auto;\n  margin-top: 24px;\n  margin-bottom: 24px;\n}\n.user-message[_ngcontent-%COMP%]   .fileWrapper[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\n.botSuccess[_ngcontent-%COMP%] {\n  padding: 12px;\n  border-radius: 12px;\n  width: 60%;\n  background: #fff;\n  margin-top: 24px;\n  margin-bottom: 24px;\n  margin-right: auto;\n}\n.botSuccess[_ngcontent-%COMP%]   .successMessage[_ngcontent-%COMP%] {\n  padding: inherit;\n  border-radius: inherit;\n  background: #E0F8C4;\n}\n.botSuccess[_ngcontent-%COMP%]   .errorMessage[_ngcontent-%COMP%] {\n  padding: inherit;\n  border-radius: inherit;\n  background: #F5C6C5;\n  color: #000;\n}\n.askAiResponse[_ngcontent-%COMP%] {\n  background-color: #fff;\n  padding: 24px;\n  border-radius: 12px;\n  width: 100%;\n  max-width: 600px;\n  overflow: auto;\n  margin-bottom: 24px;\n  position: relative;\n}\n.askAiResponse[_ngcontent-%COMP%]::before {\n  content: "";\n  display: block;\n  background: url("./media/aibotlogo.svg") no-repeat;\n  background-size: cover;\n  width: 44px;\n  height: 44px;\n  position: absolute;\n  left: -52px;\n  bottom: 0;\n}\n.optionList[_ngcontent-%COMP%] {\n  padding: 0;\n  list-style: none;\n}\n.optionList[_ngcontent-%COMP%]   .optionlistItem[_ngcontent-%COMP%] {\n  margin: 9px 0;\n}\n.optioncta[_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  background: none;\n  padding: 0;\n  color: #4B26D2;\n}\n.truncate[_ngcontent-%COMP%] {\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  overflow: hidden;\n}\n.aiLoading[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      #AFA3BC,\n      #696073,\n      #C8BFD1,\n      #6B6275);\n  background-clip: text;\n  -webkit-text-fill-color: transparent;\n}'] });
var ConversationMessageComponent = _ConversationMessageComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConversationMessageComponent, [{
    type: Component,
    args: [{ selector: "app-conversation-message", imports: [NgClass, NgForOf, SharedModule, InitialsPipe], template: `<div *ngFor="let message of messages">\r
  <ng-container [ngTemplateOutlet]="getTemplate(message.type)"\r
    [ngTemplateOutletContext]="{ $implicit: message }"></ng-container>\r
</div>\r
<!-- User Tempalate -->\r
\r
<ng-template #defaultTemplate let-message>\r
  <div class="user-message">\r
    <p class="body m-0">{{message.message}}</p>\r
  </div>\r
</ng-template>\r
\r
<ng-template #botSuccessTemplate let-message>\r
  <div class="botSuccess">\r
    <p class="successMessage m-0 body"> <span class="body-medium">Success! </span>{{message.message}}</p>\r
  </div>\r
</ng-template>\r
\r
<ng-template #botErrorTemplate let-message>\r
  <div class="botSuccess">\r
    <p class="errorMessage m-0 body"> <span class="body-medium">Error! </span>{{message.message}}</p>\r
  </div>\r
</ng-template>\r
<!-- Template for message with patient details prompt -->\r
\r
<ng-template #patientDetailsPrompt let-message>\r
  <div class="aiChatWrapper" id="step2">\r
    <p>Sure! It seems like there is no patient registered with this ID <span\r
        class="body-bold">{{message.patientId}}</span>.\r
      To \u201C<span class="body-bold"> Add New Patient</span>\u201D, please enter the patient details. </p>\r
\r
    <ul class="optionList">\r
      <li class="optionlistItem" *ngFor="let option of message.optionList">\r
        <button class="optioncta body-medium" (click)="emitUserOption(option)">{{option}}</button>\r
      </li>\r
    </ul>\r
  </div>\r
</ng-template>\r
\r
<!-- Template for patient profile message -->\r
<ng-template #patientProfile let-message>\r
  <div class="aiChatWrapper profile">\r
    <div class="patientProfile">\r
      <div class="d-flex">\r
        <div class="patientProfileImg">\r
          <span class="body-medium">{{message.patientName | initials}}</span>\r
        </div>\r
        <div class="patientDetails">\r
          <p class="patientName headline-medium m-0">{{message.patientName}}</p>\r
          <p class="subtitle m-0">{{message.gender}}, {{message.age?message.age:'0'}} Yrs, {{message.location}}</p>\r
          <p class="subtitle m-0">ID : {{message.patientId}}</p>\r
        </div>\r
      </div>\r
      <div class="meta-data">\r
        <div class="meta">\r
          <div class="meta-name"><span>Blood</span></div>\r
          <div class="meta-value"><span>{{message?.blood?message?.blood:'--'}}</span></div>\r
        </div>\r
        <div class="meta">\r
          <div class="meta-name"><span>Height</span></div>\r
          <div class="meta-value"><span>{{message?.height?message?.height:'-- '}}cm</span></div>\r
        </div>\r
        <div class="meta">\r
          <div class="meta-name"><span>Weight</span></div>\r
          <div class="meta-value"><span>{{message?.weight?message?.weight:'-- '}}kg</span></div>\r
        </div>\r
      </div>\r
\r
      @if(message.doctorName){\r
      <div class="d-flex doctorCard">\r
        <div class="row align-items-center w-100">\r
          <div [ngClass]="message?.lastvisit ? 'col-6' : 'col-12'">\r
            <div class="patientDetails d-flex">\r
              <div class="patientProfileImg">\r
                <span class="body-medium">{{message.doctorName | initials}}</span>\r
              </div>\r
              <div class="w-100 overflow-hidden">\r
                <p class="patientName truncate headline-medium m-0">{{message.doctorName}}</p>\r
                @if(message?.doctorSpel){\r
                <p class="patientSymptoms m-0" [matTooltip]="message?.doctorSpel.join(', ')">\r
                  @for (item of message?.doctorSpel; track $index;let last = $last) {\r
                  <span class="subtitle m-0">{{item}}{{last?'':','}} </span>\r
                  }\r
                </p>\r
                }\r
              </div>\r
            </div>\r
          </div>\r
\r
          @if(message?.lastvisit){\r
          <div class="col-6 d-flex align-items-end flex-column">\r
            <p class="subtitle-medium m-0">Last Visit</p>\r
            <p class="subtitle m-0">\r
              {{message?.lastvisit ? (message?.lastvisit | date:'MMMM d, y'):'---' }}\r
            </p>\r
          </div>\r
          }\r
        </div>\r
\r
      </div>\r
      <div class="row">\r
\r
      </div>\r
      <p class="subtitle-medium m-0">Patient-Type</p>\r
      <span class="patientTypePill subtitle-medium">{{message.patientType === 1 ? 'In-Patient' : 'Out-Patient'}}</span>\r
\r
      @if(message.symptoms && message.symptoms.length){\r
      <div class="symptomsWrapper">\r
        <p class="subtitle-medium">Symptoms</p>\r
        <div class="symptomsPillWrapper">\r
          @for (item of message.symptoms; track $index;) {\r
          <span class="symptomspil subtitle-medium">{{item}}</span>\r
          }\r
        </div>\r
      </div>\r
      }\r
      }\r
    </div>\r
    <ul class="optionList">\r
      @if(message.profileOption && message.profileOption.length){\r
      <li class="optionlistItem mb-0" *ngFor="let option of message.profileOption">\r
        <button class="optioncta body-medium" (click)="emitUserOption(option)"\r
          [disabled]="conversationService.disableControl$()">{{option}}</button>\r
      </li>\r
      }\r
    </ul>\r
\r
    @if(!message.followUp){\r
    @if(!message.isEdited){\r
    <div>\r
      <button class="optioncta body-medium" (click)="emitUserOption('Add Patient Details')"\r
        [disabled]="conversationService.disableControl$()">Add Patient\r
        Details {{message.isEdited}}</button>\r
    </div>\r
    }\r
    <div>\r
      <button class="optioncta body-medium" (click)="emitUserOption('Set an Appointment')">Start new\r
        consultation</button>\r
    </div>\r
    }\r
    <!-- @if(message.doctorName && message.symptoms && message.symptoms.length && !message.followUp){\r
      } -->\r
    @if(message.doctorName && message.symptoms && message.symptoms.length && message.submitFollowUp){\r
    <button class="optioncta body-medium" (click)="emitUserOption('submit followup')">Start Followup\r
      consultation</button>\r
    }\r
  </div>\r
</ng-template>\r
\r
<ng-template #successTemplate let-message>\r
  <div class="successTemaplate">\r
    <div class="d-flex">\r
      <div class="successIcon">\r
        <img src="../../../../assets/icons/tick-circle.svg" alt="success">\r
      </div>\r
      <div>\r
        <p class="body-medium m-0">Success!</p>\r
        <p class="subtitle m-0">Appointment for {{message.patientName}} has been saved.</p>\r
      </div>\r
    </div>\r
  </div>\r
</ng-template>\r
\r
\r
<!-- ASK AI Conversation Thread -->\r
\r
<ng-template #question let-message>\r
  <div class="user-message">\r
    <p class="body m-0">{{message.message}}</p>\r
    @if(message.isFile){\r
      @if(message.fileName.length > 0){\r
\r
        @for (item of message.fileName; track $index) {\r
          <div class="fileWrapper">\r
            <p class="body">{{item}}</p>\r
          </div>\r
        }\r
\r
      }\r
    }\r
  </div>\r
</ng-template>\r
\r
<ng-template #answer let-message>\r
  <div class="askAiResponse">\r
    <div>\r
      <p class="body" [innerHTML]="domSanitizer.bypassSecurityTrustHtml(message.message)"></p>\r
    </div>\r
\r
    @if(message.options){\r
    <ul class="optionList">\r
      <li class="optionlistItem mb-0" *ngFor="let option of message.options">\r
        <button class="optioncta body-medium" (click)="emitUserOption(option)">{{option}}</button>\r
      </li>\r
    </ul>\r
    }\r
  </div>\r
  @if(message.isEdit){\r
  <button class="btn">\r
    <img src="../../../../assets/icons/edit.svg" alt="edit">\r
  </button>\r
  }\r
</ng-template>\r
\r
<ng-template #aiLoading let-message>\r
  <div class="d-flex align-items-center">\r
      <img src="../../../../assets/icons/askAIGenerating.svg" alt="ailoading"/>\r
      <p class="body-bold aiLoading">AI is generating......</p>\r
  </div>\r
</ng-template>`, styles: ['/* src/app/doctor-conversation/conversation-thread/conversation-message/conversation-message.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.aiChatWrapper {\n  text-align: left;\n  width: 75%;\n  background: #fff;\n  padding: 24px;\n  border-radius: 12px;\n  position: relative;\n  margin: 24px 0;\n}\n.aiChatWrapper::before {\n  content: "";\n  display: block;\n  background: url("./media/aibotlogo.svg") no-repeat;\n  background-size: cover;\n  width: 44px;\n  height: 44px;\n  position: absolute;\n  left: -52px;\n  bottom: 0;\n}\n.aiChatWrapper.profile {\n  width: 55%;\n  margin-bottom: 24px;\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .aiChatWrapper.profile {\n    width: 75%;\n  }\n}\n.aiChatWrapper.profile .patientProfile {\n  padding: 20px 24px;\n  background: #F2F0F4;\n  border-top-left-radius: 12px;\n  border-top-right-radius: 12px;\n  border: 1px solid #EAE7EE;\n}\n.aiChatWrapper.profile .patientProfile .patientProfileImg {\n  margin-right: 8px;\n  width: 50px;\n  height: 50px;\n  flex: 0 0 50px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      163deg,\n      rgb(215, 166, 227) 0%,\n      rgb(164, 148, 242) 23%,\n      #592DE8 94%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  border: 2px solid #FCFCFD;\n}\n.aiChatWrapper.profile .patientProfile .symptomsWrapper {\n  padding-top: 18px;\n  border-top: 1px solid #E3DFE7;\n}\n.aiChatWrapper.profile .patientProfile .symptomsWrapper .symptomsPillWrapper {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-bottom: 18px;\n}\n.aiChatWrapper.profile .patientProfile .symptomsWrapper .symptomsPillWrapper .symptomspil {\n  background: #FAE4E4;\n  border: 1px solid #F5C6C5;\n  flex: 0 0 auto;\n  padding: 8px 18px;\n  border-radius: 64px;\n  text-wrap: nowrap;\n}\n.aiChatWrapper.profile .patientProfile .patientDetails {\n  word-break: break-all;\n}\n.aiChatWrapper.profile .patientProfile .patientDetails .patientSymptoms {\n  overflow: hidden;\n  width: 80%;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.aiChatWrapper.profile .patientProfile .patientTypePill {\n  border: 1px solid #DDB035;\n  flex: 0 0 70px;\n  padding: 8px 18px;\n  border-radius: 64px;\n  background: #FCECB2;\n  margin-top: 12px;\n  margin-bottom: 18px;\n  display: inline-block;\n}\n.aiChatWrapper.profile .patientProfile .doctorCard {\n  margin: 18px 0;\n}\n.aiChatWrapper.profile .patientProfile .meta-data {\n  display: flex;\n  gap: 10px;\n  margin-top: 12px;\n  justify-content: center;\n}\n@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape) {\n  .aiChatWrapper.profile .patientProfile .meta-data {\n    justify-content: flex-start;\n  }\n}\n.aiChatWrapper.profile .patientProfile .meta-data .meta {\n  padding: 10px;\n  width: 110px;\n  border-radius: 12px;\n  background-color: #fff;\n}\n.aiChatWrapper.profile .patientProfile .meta-data .meta .meta-name {\n  font-size: 1.2rem;\n  font-weight: 500;\n}\n.aiChatWrapper.profile .patientProfile .meta-data .meta .meta-value {\n  font-size: 1.8rem;\n  font-weight: 500;\n}\n.aiChatWrapper.profile .appoitnmentOption {\n  border-top: 1px solid #E3DFE7;\n  padding: 12px;\n  background: #F2F0F4;\n  border-bottom-left-radius: 12px;\n  border-bottom-right-radius: 12px;\n  text-align: right;\n}\n.successTemaplate {\n  background: #E0F8C4;\n  border: 1px solid #95E848;\n  border-radius: 12px;\n  width: 300px;\n  padding: 6px 10px;\n  margin: 24px 0;\n  position: fixed;\n  right: 24px;\n  top: 60px;\n  z-index: 999;\n}\n.successTemaplate .successIcon {\n  margin-right: 8px;\n}\n.user-message {\n  text-align: left;\n  padding: 24px;\n  border-radius: 12px;\n  width: fit-content;\n  background: #FFFBEF;\n  margin-left: auto;\n  margin-top: 24px;\n  margin-bottom: 24px;\n}\n.user-message .fileWrapper {\n  margin-bottom: 8px;\n}\n.botSuccess {\n  padding: 12px;\n  border-radius: 12px;\n  width: 60%;\n  background: #fff;\n  margin-top: 24px;\n  margin-bottom: 24px;\n  margin-right: auto;\n}\n.botSuccess .successMessage {\n  padding: inherit;\n  border-radius: inherit;\n  background: #E0F8C4;\n}\n.botSuccess .errorMessage {\n  padding: inherit;\n  border-radius: inherit;\n  background: #F5C6C5;\n  color: #000;\n}\n.askAiResponse {\n  background-color: #fff;\n  padding: 24px;\n  border-radius: 12px;\n  width: 100%;\n  max-width: 600px;\n  overflow: auto;\n  margin-bottom: 24px;\n  position: relative;\n}\n.askAiResponse::before {\n  content: "";\n  display: block;\n  background: url("./media/aibotlogo.svg") no-repeat;\n  background-size: cover;\n  width: 44px;\n  height: 44px;\n  position: absolute;\n  left: -52px;\n  bottom: 0;\n}\n.optionList {\n  padding: 0;\n  list-style: none;\n}\n.optionList .optionlistItem {\n  margin: 9px 0;\n}\n.optioncta {\n  border: none;\n  outline: none;\n  background: none;\n  padding: 0;\n  color: #4B26D2;\n}\n.truncate {\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  overflow: hidden;\n}\n.aiLoading {\n  background:\n    linear-gradient(\n      #AFA3BC,\n      #696073,\n      #C8BFD1,\n      #6B6275);\n  background-clip: text;\n  -webkit-text-fill-color: transparent;\n}\n'] }]
  }], () => [{ type: ChangeDetectorRef }], { messages: [{
    type: Input
  }], detailsPrompt: [{
    type: ViewChild,
    args: ["patientDetailsPrompt", { static: true }]
  }], profile: [{
    type: ViewChild,
    args: ["patientProfile", { static: true }]
  }], default: [{
    type: ViewChild,
    args: ["defaultTemplate", { static: true }]
  }], success: [{
    type: ViewChild,
    args: ["successTemplate", { static: true }]
  }], botSuccess: [{
    type: ViewChild,
    args: ["botSuccessTemplate", { static: true }]
  }], botError: [{
    type: ViewChild,
    args: ["botErrorTemplate", { static: true }]
  }], question: [{
    type: ViewChild,
    args: ["question", { static: true }]
  }], askAI: [{
    type: ViewChild,
    args: ["answer", { static: true }]
  }], askAILoading: [{
    type: ViewChild,
    args: ["aiLoading", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConversationMessageComponent, { className: "ConversationMessageComponent", filePath: "src/app/doctor-conversation/conversation-thread/conversation-message/conversation-message.component.ts", lineNumber: 14 });
})();

export {
  ConversationThreadComponent,
  ConversationMessageComponent
};
