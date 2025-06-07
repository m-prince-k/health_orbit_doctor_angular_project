import {
  ConversationMessageComponent,
  ConversationThreadComponent
} from "./chunk-HC2POIWZ.js";
import {
  ToastrService
} from "./chunk-WAUKGH4F.js";
import {
  DrHeaderComponent,
  DrSidebarComponent
} from "./chunk-APPYLIFS.js";
import {
  ASKAIFEATURES,
  ASKAI_TYPE,
  AskAiService,
  USERCHOICE
} from "./chunk-DDUK6U62.js";
import {
  InitialsPipe
} from "./chunk-AH3SGFVH.js";
import {
  ConversationService
} from "./chunk-RTGDCVZP.js";
import {
  CommonService
} from "./chunk-7BCVM662.js";
import "./chunk-2GICYEBV.js";
import {
  MatDialog,
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger,
  SharedModule
} from "./chunk-6KKJVXVL.js";
import "./chunk-V7IHUSW6.js";
import {
  EncryptionService
} from "./chunk-HMEL6CAM.js";
import {
  CommonModule,
  DatePipe,
  NgIf,
  RouterOutlet
} from "./chunk-6I2U4332.js";
import {
  Component,
  EventEmitter,
  Output,
  ViewChild,
  effect,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-BHQEO4K2.js";
import "./chunk-CIDBZ36H.js";

// src/app/shared/components/ask-ai/ask-ai.component.ts
var _c0 = ["inputMessage"];
var _c1 = ["fileInput"];
var _c2 = ["coronerfileInput"];
var _c3 = ["fileUploadModal"];
function AskAiComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleContext(ctx_r2.askAIservice.context.globalContext));
    });
    \u0275\u0275text(1, "Global");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 28);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_12_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleContext(ctx_r2.askAIservice.context.patientContext));
    });
    \u0275\u0275text(3, "Patient Specific");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.askAIservice.askAIContext$() === ctx_r2.askAIservice.context.globalContext);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r2.askAIservice.askAIContext$() === ctx_r2.askAIservice.context.patientContext);
  }
}
function AskAiComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "div", 29)(2, "div", 30);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "initials");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 31)(6, "p", 32);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 33);
    \u0275\u0275text(9);
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11, "|");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 4, (tmp_3_0 = ctx_r2.askAIservice.patientDetails$()) == null ? null : tmp_3_0.name), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", (tmp_4_0 = ctx_r2.askAIservice.patientDetails$()) == null ? null : tmp_4_0.name, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_5_0 = ctx_r2.askAIservice.patientDetails$()) == null ? null : tmp_5_0.gender) || "--", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ((tmp_6_0 = ctx_r2.askAIservice.patientDetails$()) == null ? null : tmp_6_0.age) || "--", " ");
  }
}
function AskAiComponent_Conditional_30_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 35)(1, "button", 41);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_30_For_2_Template_button_click_1_listener() {
      const thread_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selectThread(thread_r5));
    });
    \u0275\u0275elementStart(2, "p", 42);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 43);
    \u0275\u0275element(8, "img", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-menu", 45, 2)(11, "button", 46);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_30_For_2_Template_button_click_11_listener() {
      const thread_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.removeThread(thread_r5));
    });
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13, "Remove");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const thread_r5 = ctx.$implicit;
    const threadMoreOption_r6 = \u0275\u0275reference(10);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(thread_r5 == null ? null : thread_r5.thread_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 3, thread_r5 == null ? null : thread_r5.created_date, "dd/MM/YYYY"));
    \u0275\u0275advance(2);
    \u0275\u0275property("matMenuTriggerFor", threadMoreOption_r6);
  }
}
function AskAiComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 34);
    \u0275\u0275repeaterCreate(1, AskAiComponent_Conditional_30_For_2_Template, 14, 6, "li", 35, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 36)(4, "button", 37);
    \u0275\u0275element(5, "img", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 39);
    \u0275\u0275element(7, "img", 40);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.threadsData);
  }
}
function AskAiComponent_Conditional_32_div_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r7);
  }
}
function AskAiComponent_Conditional_32_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "ul", 48);
    \u0275\u0275repeaterCreate(2, AskAiComponent_Conditional_32_div_0_For_3_Template, 2, 1, "li", 48, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.queryList);
  }
}
function AskAiComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AskAiComponent_Conditional_32_div_0_Template, 4, 0, "div", 47);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngIf", ctx_r2.queryList && !ctx_r2.onlyGenerateQuery);
  }
}
function AskAiComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "app-conversation-thread");
    \u0275\u0275element(2, "app-conversation-message", 49);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("messages", ctx_r2.chatMessage);
  }
}
function AskAiComponent_Conditional_34_Conditional_6_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 54)(1, "button", 55);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_34_Conditional_6_For_3_Template_button_click_1_listener() {
      const features_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.iniiateFeatures(features_r9));
    });
    \u0275\u0275elementStart(2, "p", 56);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const features_r9 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(features_r9);
  }
}
function AskAiComponent_Conditional_34_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "ul", 53);
    \u0275\u0275repeaterCreate(2, AskAiComponent_Conditional_34_Conditional_6_For_3_Template, 4, 1, "li", 54, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.availableFeatures);
  }
}
function AskAiComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275element(1, "img", 50);
    \u0275\u0275elementStart(2, "p", 51);
    \u0275\u0275text(3, "Let Healthorbit.ai help you with your tasks today!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 51);
    \u0275\u0275text(5, "Select any option below to get started!");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, AskAiComponent_Conditional_34_Conditional_6_Template, 4, 0, "div", 52);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r2.askAIservice.askAIContext$() !== ctx_r2.ASKAI_Context.globalContext ? 6 : -1);
  }
}
function AskAiComponent_Conditional_35_Conditional_5_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 68)(1, "p", 69);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "img", 70);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_35_Conditional_5_For_1_Template_img_click_3_listener() {
      const $index_r12 = \u0275\u0275restoreView(_r11).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.deleteSelectedFile($index_r12));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const file_r13 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(file_r13);
  }
}
function AskAiComponent_Conditional_35_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, AskAiComponent_Conditional_35_Conditional_5_For_1_Template, 4, 1, "div", 68, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r2.selectedFileName);
  }
}
function AskAiComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 57)(2, "div", 58);
    \u0275\u0275element(3, "textarea", 59, 3);
    \u0275\u0275template(5, AskAiComponent_Conditional_35_Conditional_5_Template, 2, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 60)(7, "div", 61)(8, "button", 62);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_35_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openUploadModal());
    });
    \u0275\u0275element(9, "img", 63);
    \u0275\u0275elementStart(10, "p", 64);
    \u0275\u0275text(11, "Upload");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "input", 65, 4);
    \u0275\u0275listener("change", function AskAiComponent_Conditional_35_Template_input_change_12_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onFileSelected($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "button", 66);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_35_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r10);
      const inputMessage_r14 = \u0275\u0275reference(4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.startAiConversation(inputMessage_r14.value));
    });
    \u0275\u0275element(15, "img", 67);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const inputMessage_r14 = \u0275\u0275reference(4);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.selectedFileName.length ? 5 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", !inputMessage_r14.value);
  }
}
function AskAiComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 71);
    \u0275\u0275element(2, "textarea", 72, 5);
    \u0275\u0275elementStart(4, "div", 60);
    \u0275\u0275element(5, "img", 73);
    \u0275\u0275elementStart(6, "div", 74)(7, "img", 75);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_36_Template_img_click_7_listener() {
      \u0275\u0275restoreView(_r15);
      const inputQueryMessage_r16 = \u0275\u0275reference(3);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.sendOnlyQuery(inputQueryMessage_r16.value));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementContainerEnd();
  }
}
function AskAiComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "div", 76);
    \u0275\u0275elementContainerEnd();
  }
}
function AskAiComponent_ng_template_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 77)(1, "div", 78)(2, "p", 79);
    \u0275\u0275text(3, "Upload File");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 80);
    \u0275\u0275listener("click", function AskAiComponent_ng_template_38_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.modalRef.close());
    });
    \u0275\u0275element(5, "img", 81);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 82)(7, "p", 79);
    \u0275\u0275text(8, "Drag & Drop a File");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 83);
    \u0275\u0275text(10, "or, click to browse and upload a file (4 MB max)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 84, 4);
    \u0275\u0275listener("change", function AskAiComponent_ng_template_38_Template_input_change_11_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onFileSelected($event));
    });
    \u0275\u0275elementEnd()()();
  }
}
var _AskAiComponent = class _AskAiComponent {
  constructor() {
    this.availableFeatures = ["Coroner Report", "Discharge Summary", "Referral Letter"];
    this.selectedOption = "Ask AI";
    this.dataToSend = "Hello from Standalone Component!";
    this.chatMessages = [];
    this.selectedFiles = [];
    this.selectedFileName = [];
    this.userName = "User";
    this.consultationName = "Consultation 1";
    this.threadName = "";
    this.selectedThread = null;
    this.threads = [];
    this.threadId = "";
    this.threadCount = 1;
    this.doctorID = 0;
    this.selectedCoronerFile = [];
    this.getToggledValue = "AskAI";
    this.chatMessage = [];
    this.askAiMsg = [];
    this.threadPagination = {
      page: 1,
      page_size: 10,
      totelItems: 0
    };
    this.askAIservice = inject(AskAiService);
    this.toasterService = inject(ToastrService);
    this.encryptionService = inject(EncryptionService);
    this.commonService = inject(CommonService);
    this.conversationService = inject(ConversationService);
    this.askAiService = inject(AskAiService);
    this.matDialoge = inject(MatDialog);
    this.isShowHistory = false;
    this.editIndex = false;
    this.onlyGenerateQuery = true;
    this.isThreadStarted = false;
    this.ASKAI_Context = ASKAI_TYPE;
    this.valueChange = new EventEmitter();
    this.sendData = new EventEmitter();
    effect(() => {
      const isOpenASKAI = this.askAIservice.isOpenASKAI();
      if (isOpenASKAI) {
        this.loadMessagesForThread();
        this.threadId = "";
        this.clearThread();
      }
    });
    effect(() => {
      const featureChoice = this.askAIservice.userChoice$();
      if (featureChoice === ASKAIFEATURES.REFERRALLETTER) {
        this.showUserResponse("Generate Referral Letter");
        this.showAIResponse(`Sure! Referral Letter for ${this.askAIservice.patientDetails$()?.name} will be generated.`, ["Yes, Proceed!"]);
      } else if (featureChoice === ASKAIFEATURES.DISCHARGESUMMARY) {
        this.showUserResponse("Generate Discharge Summary");
        this.showAIResponse(`Sure! Discharge Summary for ${this.askAIservice.patientDetails$()?.name} will be generated.`, ["Yes, Proceed!"]);
      } else if (featureChoice === ASKAIFEATURES.CORONERrEPORT) {
        this.showUserResponse("Generate Coroner Report");
        this.showAIResponse(`Sure! Coroner Report for ${this.askAIservice.patientDetails$()?.name} will be generated. `, ["Yes, Proceed!"]);
      }
    });
    effect(() => {
      const userChoice = this.conversationService.userChoice$();
      const featureChoice = this.askAIservice.userChoice$();
      if (featureChoice === ASKAIFEATURES.REFERRALLETTER && userChoice === USERCHOICE.YES) {
        this.showUserResponse(USERCHOICE.YES);
        this.showAILoading();
        this.generateReferLetter();
      } else if (featureChoice === ASKAIFEATURES.DISCHARGESUMMARY && userChoice === USERCHOICE.YES) {
        this.showUserResponse(USERCHOICE.YES);
        this.showAILoading();
        this.generateDischargeLetter();
      } else if (featureChoice === ASKAIFEATURES.CORONERrEPORT && userChoice === USERCHOICE.YES) {
        this.showUserResponse(USERCHOICE.YES);
        this.generateCoronalReport();
      }
    });
  }
  startThread() {
  }
  toggleAskAI() {
    this.askAIservice.toggleAskAi();
  }
  ngOnInit() {
    this.chatMessages = [];
    const storedDoctorID = localStorage.getItem("doctorId");
    this.doctorID = storedDoctorID ? Number(storedDoctorID) : 0;
    this.clearThread();
    this.doctorData = this.encryptionService.getDecryptedData("userData");
  }
  toggleContext(context) {
    this.clearThread();
    this.askAIservice.askAIContext$.update((prevValue) => prevValue = context);
  }
  // Initialize Thread for new conversation 
  // Create thread on click of new chat or on init
  clearThread() {
    this.isThreadStarted = false;
    this.clearInputFields();
    this.clearInput();
    this.chatMessage = [];
    this.selectedFiles = [];
  }
  iniiateFeatures(featureName) {
    this.askAIservice.userChoice$.update((prevValue) => prevValue = "");
    this.askAIservice.userChoice$.update((prevValue) => prevValue = featureName);
  }
  generateCoronalReport() {
    this.coronerfileInput.nativeElement.click();
  }
  parseDynamicReport(response) {
    const report = {};
    const parser = new DOMParser();
    const doc = parser.parseFromString(response, "text/html");
    const sections = doc.querySelectorAll("h2");
    sections.forEach((section) => {
      const title = section.textContent?.trim();
      if (!title)
        return;
      report[title] = {};
      let currentElement = section.nextElementSibling;
      while (currentElement && currentElement.tagName !== "H2") {
        if (currentElement.tagName === "UL") {
          const items = Array.from(currentElement.querySelectorAll("li")).map((li) => {
            const keyValue = li.innerHTML.split(/<strong>|<\/strong>/).map((part) => part.trim());
            if (keyValue.length > 1) {
              return { [keyValue[1]]: keyValue[2] };
            }
            return li.textContent?.trim();
          });
          report[title].items = items;
        }
        currentElement = currentElement.nextElementSibling;
      }
    });
    return report;
  }
  generateReferLetter() {
    const session_modal_id = this.encryptionService.getDecryptedData("last_session_modal_id");
    const doctorId = localStorage.getItem("doctorId");
    if (session_modal_id && doctorId) {
      const payload = {
        "created_by_id": +doctorId,
        "session_model_id": this.askAIservice.activeSessionId$()
      };
      this.askAIservice.generateReferalLetter(payload).subscribe({
        next: (response) => {
          if (response) {
            this.commonService.delayBotResponse().then(() => {
              this.chatMessage.pop();
              this.showAISuccess("Success! Referral letter is successfully generated");
              this.showAIResponse(this.extractHTMLFromMarkdown(`${response?.summary}`), [], true);
            });
          }
        },
        error: (error) => {
          this.chatMessage.pop();
          if (error.status === 404) {
            this.showAIError("No SOAP notes found for the specified patient.");
          }
        },
        complete: () => {
          this.saveThreadMessage();
        }
      });
    }
  }
  extractHTMLTemplate(inputString) {
    const htmlMatch = inputString.match(/<html>[\s\S]*<\/html>/);
    return htmlMatch ? htmlMatch[0].replaceAll(/\\n/g, "") : "";
  }
  extractHTMLFromMarkdown(inputString) {
    const htmlMatch = inputString.match(/```html\n([\s\S]*?)\n```/);
    if (htmlMatch) {
      return htmlMatch[1].replace(/\\n/g, "").replace(/\\"/g, '"');
    }
    return inputString;
  }
  openUploadModal() {
    this.modalRef = this.matDialoge.open(this.uploadModal, {
      width: "720px",
      height: "400px",
      panelClass: "fileUploadModal"
    });
  }
  generateDischargeLetter() {
    const session_modal_id = this.encryptionService.getDecryptedData("last_session_modal_id");
    const doctorId = localStorage.getItem("doctorId");
    if (session_modal_id && doctorId) {
      const payload = {
        "created_by_id": +doctorId,
        "session_model_id": this.askAIservice.activeSessionId$()
      };
      this.askAIservice.generateDischargeSummary(payload).subscribe({
        next: (response) => {
          if (response) {
            this.chatMessage.pop();
            this.showAIResponse(this.extractHTMLFromMarkdown(response?.summary), [], true);
          }
        },
        error: (error) => {
          if (error.status === 404) {
            this.showAIError("No SOAP notes found for the specified patient.");
          }
        }
      });
    }
  }
  selectThread(thread) {
    this.chatMessage = [];
    const chatMessages = thread?.messages;
    if (chatMessages.length) {
      for (let i = 0; i < chatMessages.length; i++) {
        this.chatMessage.push({
          type: "question",
          message: chatMessages[i].question
        });
        this.chatMessage.push({
          type: "answer",
          message: chatMessages[i].answer
        });
      }
      this.isShowHistory = false;
    }
  }
  editMsg(index) {
    if (index) {
      this.editIndex = true;
    }
  }
  getMatchedChat(threads, SelectedthreadId, SelectedthreadName) {
    const matchedThread = threads.find((thread) => thread.thread_id === SelectedthreadId && thread.thread_name === SelectedthreadName);
    return matchedThread ? matchedThread.messages : [];
  }
  loadMessagesForThread() {
    this.askAIservice.getThread(this.doctorID).subscribe((response) => {
      if (response) {
        this.threadPagination.page = response?.page;
        this.threadPagination.page_size = response?.page_size, this.threadPagination.totelItems = response?.total;
        this.threadsData = response?.results;
        this.threads = this.threadsData.sort((a, b) => a.id - b.id).map((thread) => ({
          id: thread.thread_id,
          name: thread.thread_name
        }));
        if (this.threads.length > 0) {
          this.selectedThread = this.threads[0];
          this.threadId = this.selectedThread?.id;
        } else {
          this.chatMessages = [];
          this.selectedFiles = [];
        }
      }
    }, (error) => {
      this.toasterService.error(error?.error?.message || error.error);
    });
  }
  onFileSelected(event) {
    if (event.target.files && event.target.files.length > 0) {
      const newFiles = Array.from(event.target.files);
      this.selectedFiles = [...this.selectedFiles, ...newFiles];
      this.selectedFileName = this.selectedFiles.map((file) => file.name);
    }
    event.target.value = "";
    this.modalRef.close();
  }
  sendMessage(messageText) {
    if (messageText) {
      this.commonService.delayUserResponse().then(() => {
        this.chatMessage.push({
          type: "",
          message: messageText
        });
        this.clearInput();
        this.clearInputFields();
      });
      if (!this.isThreadStarted) {
        if (this.threads?.length > 5) {
          this.toasterService.error("You have reached the maximum limit of threads");
          return;
        }
        const threadData = {
          doctor_name: this.doctorData?.full_name,
          doctor_id: this.doctorID,
          thread_name: messageText,
          content: messageText
        };
        this.askAIservice.createThread(threadData).subscribe((response) => {
          this.threadId = response.thread_id;
          this.threadName = response.threadName;
          this.chatMessage = [];
          this.selectedFiles = [];
          this.threadCount += 1;
        }, (error) => {
          console.error("Error creating thread:", error);
        });
      } else {
      }
    }
  }
  intializeThread(messageText) {
    if (!this.threadId) {
      const threadData = {
        doctor_name: this.doctorData?.full_name,
        doctor_id: this.doctorID,
        thread_name: messageText,
        content: messageText
      };
      this.askAIservice.createThread(threadData).subscribe((response) => {
        this.threadId = response.thread_id;
        this.threadName = response.threadName;
        const featureChoice = this.askAIservice.userChoice$();
        this.sendMessageAfterThreadCreate(messageText);
      }, (error) => {
        console.error("Error creating thread:", error);
      });
    } else {
      this.sendMessageAfterThreadCreate(messageText);
    }
  }
  startAiConversation(messageText) {
    if (messageText) {
      this.intializeThread(messageText);
    }
  }
  sendMessageAfterThreadCreate(messageText) {
    this.isThreadStarted = true;
    messageText = messageText.trim();
    if (!messageText && this.selectedFiles.length === 0) {
      this.toasterService.error("Please Upload a File or Enter Text");
      return;
    }
    if (this.selectedFiles.length > 0) {
      const formData = new FormData();
      if (messageText) {
        formData.append("query", messageText);
      }
      this.selectedFiles.forEach((file) => {
        formData.append("files", file, file.name);
      });
      if (this.threadId) {
        formData.append("thread_id", this.threadId);
      } else {
        console.error("No thread ID available. Please create a thread first.");
        return;
      }
      this.showUserResponse(messageText, true);
      this.showAILoading();
      this.clearInputFields();
      this.clearInput();
      this.askAIservice.uploadFilesAndQuery(formData, this.threadId).subscribe((response) => {
        this.chatMessage.pop();
        this.showAIResponse(this.extractHTMLFromMarkdown(`${response?.answer}`), [], true);
        this.loadMessagesForThread();
      }, (error) => {
        this.toasterService.error(error?.error?.message || error.error);
      });
    } else {
      if (this.askAIservice.askAIContext$() === this.askAIservice.context.globalContext) {
        const payload = {
          query: messageText
        };
        this.showUserResponse(messageText);
        this.clearInputFields();
        this.clearInput();
        this.askAIservice.uploadQueryWithoutFile(payload, this.threadId).subscribe((response) => {
          this.showAIResponse(this.extractHTMLFromMarkdown(`${response?.answer}`), [], true);
          this.loadMessagesForThread();
        }, (error) => {
          this.toasterService.error(error?.error?.message || error.error);
        });
      } else {
        const payload = {
          question: messageText,
          doctor_id: this.doctorID.toString(),
          patient_id: this.askAIservice.patientDetails$()?.id?.toString()
        };
        this.showUserResponse(messageText);
        this.clearInputFields();
        this.clearInput();
        this.showAILoading();
        this.askAIservice.sendPatientQuery(payload).subscribe({
          next: (response) => {
            const aiData = response?.response.replace(/^```html\n/, "").replace(/\n```$/, "");
            ;
            if (aiData) {
              this.chatMessage.pop();
              this.showAIResponse(aiData);
            }
          },
          error: (error) => {
            if (error.status === 404) {
              this.chatMessage.pop();
              this.showAIError("No Record Found");
            }
          },
          complete: () => {
            this.loadMessagesForThread();
          }
        });
      }
    }
  }
  showUserResponse(userMessage, isFile = false) {
    let fileName = [];
    if (isFile && this.selectedFiles.length > 0) {
      fileName = this.selectedFiles.map((file) => file.name);
    }
    this.commonService.delayUserResponse().then(() => {
      this.chatMessage.push({
        type: "question",
        message: userMessage,
        isFile,
        fileName
      });
    });
  }
  showAIResponse(aiMessage, options, isEditResponse = false) {
    this.commonService.delayBotResponse().then(() => {
      this.chatMessage.push({
        type: "answer",
        message: aiMessage,
        options: options || [],
        isEdit: isEditResponse
      });
    });
  }
  showAILoading() {
    this.commonService.delayBotResponse().then(() => {
      this.chatMessage.push({
        type: "aiLoading",
        message: ""
      });
    });
  }
  showAISuccess(successMessage) {
    this.chatMessage.push({
      type: "botSuccess",
      message: successMessage
    });
  }
  showAIError(successMessage) {
    this.commonService.delayBotResponse().then(() => {
      this.chatMessage.push({
        type: "botError",
        message: successMessage
      });
    });
  }
  clearInputFields() {
    this.selectedFiles = [];
    this.selectedFileName = [];
    const inputElement = this.fileInput?.nativeElement;
    if (inputElement) {
      inputElement.value = "";
    }
  }
  clearInput() {
    if (this.inputMessage) {
      this.inputMessage.nativeElement.value = "";
    }
  }
  deleteThread(data) {
    this.threads = this.threads.filter((t) => t.id !== data.id);
    this.askAIservice.deleteThread(data.id).subscribe((response) => {
      if (response?.success) {
        this.threads = this.threads.filter((t) => t.id !== data.id);
        this.threadId = "";
        this.clearThread();
      }
    }, (error) => {
      this.toasterService.error(error?.error?.message || error.error);
    });
  }
  deleteSelectedFile(index) {
    this.selectedFiles.splice(index, 1);
    this.selectedFileName.splice(index, 1);
  }
  onSelectedCoronerReported(event) {
    if (event.target.files && event.target.files.length > 0) {
      const newFiles = Array.from(event.target.files);
      this.selectedCoronerFile = [...this.selectedCoronerFile, ...newFiles];
    }
    event.target.value = "";
    this.createCoronerReport("Generate coroner's report");
  }
  createCoronerReport(messageText) {
    this.clearInputFields();
    this.clearInput();
    this.chatMessages = [];
    this.selectedFiles = [];
    messageText = messageText.trim();
    const formData = new FormData();
    formData.append("query", messageText);
    this.selectedCoronerFile.forEach((file) => {
      formData.append("files", file, file.name);
    });
    this.showAILoading();
    this.askAIservice.createCorneryReport(formData).subscribe((response) => {
      this.chatMessage.pop();
      this.showAIResponse(response.answer, [], true);
      this.clearInputFields();
      this.clearInput();
    }, (error) => {
      if (error.status === 404) {
        this.showAIError("No SOAP notes found for the specified patient.");
      }
    });
  }
  onToggleChange(event) {
    this.clearInputFields();
    this.clearInput();
    this.chatMessages = [];
    this.selectedFiles = [];
    this.getToggledValue = event;
    if (this.getToggledValue === "AskAI") {
      this.onlyGenerateQuery = true;
    } else {
      this.onlyGenerateQuery = false;
    }
  }
  sendOnlyQuery(messageText) {
    messageText = messageText.trim();
    if (!messageText && this.selectedFiles.length === 0) {
      this.toasterService.error("Please upload a file or enter text.");
      return;
    }
    const formData = new FormData();
    if (messageText) {
      formData.append("question", messageText);
    }
    if (this.doctorID) {
      formData.append("doctor_id", this.doctorID.toString());
    }
    this.askAIservice.sendOnlyQuery(formData).subscribe((response) => {
      this.chatMessages = [];
      this.chatMessages?.push({
        userName: this.userName,
        text: messageText
      });
      this.chatMessages?.push({
        userName: "System",
        text: response.response
      });
      this.clearInputFields();
      this.clearInput();
    }, (error) => {
      this.toasterService.error(error?.error?.message || error.error);
    });
  }
  checkResponseArray(data) {
    return Array.isArray(data);
  }
  removeThread(thread) {
    this.askAIservice.deleteThread(thread?.thread_id).subscribe({
      next: (response) => {
        if (response) {
          this.loadMessagesForThread();
        }
      },
      complete: () => {
        this.loadMessagesForThread();
      }
    });
  }
  saveThreadMessage() {
    if (this.chatMessage.length) {
      this.chatMessage.forEach((message) => message);
    }
  }
};
_AskAiComponent.\u0275fac = function AskAiComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AskAiComponent)();
};
_AskAiComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AskAiComponent, selectors: [["app-ask-ai"]], viewQuery: function AskAiComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5);
    \u0275\u0275viewQuery(_c1, 5);
    \u0275\u0275viewQuery(_c2, 5);
    \u0275\u0275viewQuery(_c3, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.inputMessage = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.fileInput = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.coronerfileInput = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.uploadModal = _t.first);
  }
}, outputs: { valueChange: "valueChange", sendData: "sendData" }, decls: 40, vars: 12, consts: [["coronerfileInput", ""], ["fileUploadModal", ""], ["threadMoreOption", "matMenu"], ["inputMessage", ""], ["fileInput", ""], ["inputQueryMessage", ""], [1, "askAiContainerOverlay"], [1, "askAiContainer"], [1, "header", "d-flex", "align-items-center", "justify-content-between"], [1, "headline-medium", "title", "mb-0"], [1, "ctaWrapper", "d-flex", "gap-4"], [1, "mt-2"], ["type", "file", "multiple", "", 2, "display", "none", 3, "change"], ["id", "close", 1, "closeBtn", 3, "click"], ["src", "assets/icons/close.svg"], [1, "askAiChatWrapper"], [1, "chatMain", "h-100"], [1, "leftPannel"], [1, "activePatientDetailsWrapper"], [1, "histroyWrapper"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "body-medium", "title", "mb-0"], [1, "subtitle", "mb-0"], [1, "btn", "newChat", 3, "click"], ["src", "assets/icons/add.svg", "alt", "new chat"], [1, "initialChatWrapper", "w-100"], [1, ""], [1, "chat-messages-container", "custom-scroll"], [1, "btn", "toggleswitch", "subtitle-medium", 3, "click"], [1, "patientDetails", "d-flex", "align-items-center"], [1, "patientProfile", "d-flex", "align-items-center", "justify-content-center", "body-bold"], [1, "details"], [1, "patientName", "body-medium", "ms-2", "mb-0"], [1, "patientName", "body", "ms-2", "mb-0"], [1, "chatHistoryList", "mt-3", "custom-scroll"], [1, "chatHistoryListItem"], [1, "historyPagination", "d-flex", "align-items-center", "justify-content-between"], [1, "prev", "btn"], ["src", "assets/icons/backbtn.svg"], [1, "next", "btn"], ["src", "assets/icons/forward.svg"], [1, "charHistoryBtn", 3, "click"], [1, "body-medium"], ["id", "menuOptions", 1, "moreOption", 3, "matMenuTriggerFor"], ["src", "../../../../assets/icons/sidebar/more.svg", "alt", "more"], ["yPosition", "below", "xPosition", "after", 1, "showMoreMenu"], ["mat-menu-item", "", "id", "removePatient", 1, "removePatient", 3, "click"], ["class", "", 4, "ngIf"], [2, "list-style", "none"], [3, "messages"], ["src", "../../../../assets/askAiGraphic.svg"], [1, "body", "text-center", "mb-0"], [1, "availableFeaturesListWrapper"], [1, "availableFeaturesList", "d-flex", "justify-content-between", "align-items-center", "gap-3"], [1, "availableFeaturesListItem"], [1, "availableFeaturesBtn", 3, "click"], [1, "mb-0", "subtitle"], [1, "promptBox", "input-field"], [1, "userInputWrapper"], ["name", "userInput", "id", "userInput", "rows", "2", "placeholder", "Select any option to get started", 1, "userInputControl", "body"], [1, "toolBar", "d-flex", "align-items-center", "justify-content-between"], [1, "leftWrapper", "d-flex", "align-items-center"], [1, "uploadBtn", "btn", "d-flex", "align-items-center", 3, "click"], ["src", "../../../../assets/icons/document-upload.svg"], [1, "mb-0", "subtitle", "ms-2"], ["type", "file", "accept", ".pdf", "multiple", "", 2, "display", "none", 3, "change"], [1, "sendCta", "btn", 3, "click", "disabled"], ["src", "../../../assets/icons/dr-home/patient-session/go-active.svg", "alt", "go"], [1, "uploadedFile"], [1, "subtitle-medium", "mb-0"], ["src", "../../../../assets/icons/close.svg", "alt", "remove", 3, "click"], [1, "userInputWrapper", "input-field"], ["name", "userInput", "id", "userInput", "rows", "3", "placeholder", "Give me patient name", 1, "userInputControl", "body"], ["src", "../../../assets/icons/dr-home/patient-session/artificial-intelligence.svg", "alt", "ai", 1, "ai", 2, "height", "30px"], [1, "rightWrapper", "go"], ["src", "../../../assets/icons/dr-home/patient-session/go-active.svg", "alt", "go", 1, "go", 3, "click"], [1, "askAIHistoryWrapper"], [1, "fileUploadModalWrapper"], [1, "header"], [1, "headline-medium"], [1, "btn", 3, "click"], ["src", "../../../../assets/icons/close.svg"], [1, "fileUploadArea"], [1, "body"], ["type", "file", "accept", ".pdf", "multiple", "", 1, "fileuploadControl", 3, "change"]], template: function AskAiComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 6)(2, "div", 7)(3, "div", 8);
    \u0275\u0275elementContainerStart(4);
    \u0275\u0275elementStart(5, "div")(6, "p", 9);
    \u0275\u0275text(7, "Ask AI");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 10)(9, "div", 11)(10, "input", 12, 0);
    \u0275\u0275listener("change", function AskAiComponent_Template_input_change_10_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onSelectedCoronerReported($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, AskAiComponent_Conditional_12_Template, 4, 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 13);
    \u0275\u0275listener("click", function AskAiComponent_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.askAIservice.closeAskAi());
    });
    \u0275\u0275element(14, "img", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerStart(15);
    \u0275\u0275elementStart(16, "div", 15)(17, "main", 16);
    \u0275\u0275elementContainerStart(18);
    \u0275\u0275elementStart(19, "div", 17);
    \u0275\u0275template(20, AskAiComponent_Conditional_20_Template, 13, 6, "div", 18);
    \u0275\u0275elementStart(21, "div", 19)(22, "header", 20)(23, "div")(24, "p", 21);
    \u0275\u0275text(25, "History");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "p", 22);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "button", 23);
    \u0275\u0275listener("click", function AskAiComponent_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.clearThread());
    });
    \u0275\u0275element(29, "img", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(30, AskAiComponent_Conditional_30_Template, 8, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementStart(31, "div", 25);
    \u0275\u0275template(32, AskAiComponent_Conditional_32_Template, 1, 1, "div", 26)(33, AskAiComponent_Conditional_33_Template, 3, 1, "div", 27)(34, AskAiComponent_Conditional_34_Template, 7, 1, "div")(35, AskAiComponent_Conditional_35_Template, 16, 2, "ng-container")(36, AskAiComponent_Conditional_36_Template, 8, 0, "ng-container");
    \u0275\u0275elementEnd();
    \u0275\u0275template(37, AskAiComponent_Conditional_37_Template, 2, 0, "ng-container");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(38, AskAiComponent_ng_template_38_Template, 13, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275classProp("show", ctx.askAIservice.isOpenASKAI());
    \u0275\u0275advance();
    \u0275\u0275classProp("show", ctx.askAIservice.isOpenASKAI());
    \u0275\u0275advance(10);
    \u0275\u0275conditional(ctx.askAIservice.isTabEnable$() ? 12 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx.askAIservice.patientDetails$() && ctx.askAIservice.askAIContext$() !== ctx.ASKAI_Context.globalContext ? 20 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", ctx.threadPagination.totelItems, " Items");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.threadsData && ctx.threadsData.length > 0 ? 30 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.queryList && !ctx.onlyGenerateQuery ? 32 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.chatMessage.length ? 33 : 34);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.onlyGenerateQuery ? 35 : 36);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.isShowHistory ? 37 : -1);
  }
}, dependencies: [CommonModule, NgIf, DatePipe, MatMenuModule, MatMenu, MatMenuItem, MatMenuTrigger, ConversationThreadComponent, ConversationMessageComponent, InitialsPipe], styles: ['\n\n.askAiContainerOverlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 999;\n  background-color: rgba(43, 37, 50, 0.25);\n  display: none;\n}\n.askAiContainerOverlay.show[_ngcontent-%COMP%] {\n  display: block;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%] {\n  position: fixed;\n  width: 100%;\n  max-width: 1220px;\n  right: -100%;\n  top: 0;\n  bottom: 0;\n  background-color: #fff;\n  transition: all 0.3s ease-in;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer.show[_ngcontent-%COMP%] {\n  right: 0;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  padding: 12px;\n  border-bottom: 1px solid #E3DFE7;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .askAiOption[_ngcontent-%COMP%], \n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .historyToggle[_ngcontent-%COMP%], \n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .closeBtn[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  border: none;\n  padding: 10px 12px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .historyToggle[_ngcontent-%COMP%] {\n  border-right: 1px solid #FAF9FB;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .closeBtn[_ngcontent-%COMP%] {\n  margin-right: 0;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%] {\n  height: calc(100% - 70px);\n  padding: 12px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .chatMain[_ngcontent-%COMP%] {\n  display: flex;\n  height: 100%;\n  gap: 24px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .chatMain[_ngcontent-%COMP%]   .newChat[_ngcontent-%COMP%] {\n  background-color: #4B26D2;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .chatMain[_ngcontent-%COMP%]   .leftPannel[_ngcontent-%COMP%] {\n  flex: 0 0 310px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .chatMain[_ngcontent-%COMP%]   .activePatientDetailsWrapper[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n  border: 1px solid #EAE7EE;\n  border-radius: 8px;\n  padding: 12px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .chatMain[_ngcontent-%COMP%]   .activePatientDetailsWrapper[_ngcontent-%COMP%]   .patientProfile[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n  border-radius: 50%;\n  color: #fff;\n  background:\n    linear-gradient(\n      142.13deg,\n      #D7A6E3 14.78%,\n      #A494F2 33.06%,\n      #592DE8 90.34%);\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .chatMain[_ngcontent-%COMP%]   .histroyWrapper[_ngcontent-%COMP%] {\n  margin-top: 24px;\n  height: calc(100% - 200px);\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .chatMain[_ngcontent-%COMP%]   .histroyWrapper[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .chatMain[_ngcontent-%COMP%]   .histroyWrapper[_ngcontent-%COMP%]   .chatHistoryList[_ngcontent-%COMP%] {\n  padding: 0;\n  list-style: none;\n  border: 1px solid #F2F0F4;\n  background-color: #FCFCFD;\n  border-radius: 12px;\n  overflow-y: auto;\n  height: 100%;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .chatMain[_ngcontent-%COMP%]   .histroyWrapper[_ngcontent-%COMP%]   .chatHistoryList[_ngcontent-%COMP%]   .chatHistoryListItem[_ngcontent-%COMP%] {\n  padding: 12px;\n  border-bottom: 1px solid #F2F0F4;\n  position: relative;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .chatMain[_ngcontent-%COMP%]   .histroyWrapper[_ngcontent-%COMP%]   .chatHistoryList[_ngcontent-%COMP%]   .chatHistoryListItem[_ngcontent-%COMP%]:hover {\n  background-color: #F2F0F4;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .chatMain[_ngcontent-%COMP%]   .histroyWrapper[_ngcontent-%COMP%]   .chatHistoryList[_ngcontent-%COMP%]   .chatHistoryListItem[_ngcontent-%COMP%]   .moreOption[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  background: none;\n  border: none;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .chatMain[_ngcontent-%COMP%]   .histroyWrapper[_ngcontent-%COMP%]   .chatHistoryList[_ngcontent-%COMP%]   .charHistoryBtn[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  width: 100%;\n  height: 100%;\n  text-align: left;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .chatMain[_ngcontent-%COMP%]   .histroyWrapper[_ngcontent-%COMP%]   .clearAllHistory[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px;\n  text-align: center;\n  margin-bottom: 12px;\n  color: #DF3529;\n  background-color: #FAF9FB;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  flex: 1;\n  padding: 12px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .chat-messages-container[_ngcontent-%COMP%] {\n  overflow-y: auto;\n  width: 80%;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .availableFeaturesListWrapper[_ngcontent-%COMP%] {\n  margin-top: 50px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .availableFeaturesListWrapper[_ngcontent-%COMP%]   .availableFeaturesList[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .availableFeaturesListWrapper[_ngcontent-%COMP%]   .availableFeaturesList[_ngcontent-%COMP%]   .availableFeaturesListItem[_ngcontent-%COMP%]   .availableFeaturesBtn[_ngcontent-%COMP%] {\n  border: 1px solid #554864;\n  border-radius: 64px;\n  background-color: #fff;\n  padding: 10px 18px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%] {\n  background-color: #fff;\n  border-radius: 8px;\n  padding: 12px;\n  width: 100%;\n  max-width: 740px;\n  margin: auto auto 40px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .userInputWrapper[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n  padding: 8px 12px;\n  border-radius: inherit;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .userInputWrapper[_ngcontent-%COMP%]   .uploadedFile[_ngcontent-%COMP%] {\n  padding: 9px 6px;\n  border: 1px solid #DBD6E1;\n  background-color: #EAE7EE;\n  display: flex;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .userInputControl[_ngcontent-%COMP%] {\n  width: 100%;\n  border: none;\n  resize: none;\n  padding: 8px 12px;\n  background-color: transparent;\n  border-radius: inherit;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .chat-message[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  padding: 12px 24px;\n  background-color: #FCECB2;\n  border-radius: 12px;\n  position: relative;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .chat-message.system-message[_ngcontent-%COMP%] {\n  margin-right: auto;\n  background-color: #fff;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .chat-message.system-message[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  background: url("./media/askAI.svg") no-repeat;\n  width: 40px;\n  height: 40px;\n  left: -40px;\n  bottom: 0;\n}\n.toggleswitch[_ngcontent-%COMP%] {\n  background-color: #EAE7EE;\n  padding: 10px 12px;\n}\n.toggleswitch.active[_ngcontent-%COMP%] {\n  background-color: #4B26D2;\n  color: #fff;\n}\ntextarea[_ngcontent-%COMP%]:focus, \n.removeFocus[_ngcontent-%COMP%] {\n  outline: none;\n  border: none;\n}\n.fileUploadModalWrapper[_ngcontent-%COMP%] {\n  padding: 12px;\n  height: 100%;\n}\n.fileUploadModalWrapper[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.fileUploadModalWrapper[_ngcontent-%COMP%]   .fileUploadArea[_ngcontent-%COMP%] {\n  border: 1px dashed #AFA3BC;\n  background-color: #F2F0F4;\n  height: calc(100% - 40px);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  flex-direction: column;\n  border-radius: 12px;\n}\n.fileUploadModalWrapper[_ngcontent-%COMP%]   .fileUploadArea[_ngcontent-%COMP%]   .fileuploadControl[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  opacity: 0;\n}'] });
var AskAiComponent = _AskAiComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AskAiComponent, [{
    type: Component,
    args: [{ selector: "app-ask-ai", imports: [CommonModule, MatMenuModule, ConversationThreadComponent, ConversationMessageComponent, InitialsPipe], template: `<ng-container>\r
    <div class="askAiContainerOverlay" [class.show]="askAIservice.isOpenASKAI()">\r
        <div class="askAiContainer" [class.show]="askAIservice.isOpenASKAI()">\r
            <div class="header d-flex align-items-center justify-content-between">\r
                <ng-container>\r
                    <div>\r
                        <p class="headline-medium title mb-0">Ask AI</p>\r
                    </div>\r
                    <div class="ctaWrapper d-flex gap-4">\r
                        <div class="mt-2">\r
                            <!-- <button class="btn createThread" (click)="coronerfileInput.click()">Create Coroner\r
                                Report</button> -->\r
                            <input type="file" #coronerfileInput (change)="onSelectedCoronerReported($event)" multiple\r
                                style="display: none;">\r
                                @if(askAIservice.isTabEnable$()){\r
                                    <button class="btn toggleswitch subtitle-medium"\r
                                        [class.active]="askAIservice.askAIContext$() === askAIservice.context.globalContext"\r
                                        (click)="toggleContext(askAIservice.context.globalContext)">Global</button>\r
                                    <button class="btn toggleswitch subtitle-medium"\r
                                        [class.active]="askAIservice.askAIContext$() === askAIservice.context.patientContext"\r
                                        (click)="toggleContext(askAIservice.context.patientContext)">Patient\r
                                        Specific</button>\r
                                    }\r
\r
                        </div>\r
                        <button class="closeBtn" id="close" (click)="askAIservice.closeAskAi()">\r
                            <img src="assets/icons/close.svg" />\r
                        </button>\r
                    </div>\r
                </ng-container>\r
\r
            </div>\r
\r
\r
\r
\r
\r
            <!-- Chat Container -->\r
            <ng-container>\r
\r
\r
                <div class="askAiChatWrapper">\r
                   \r
                    <main class="chatMain h-100">\r
                        <ng-container>\r
                            <div class="leftPannel">\r
                                @if(askAIservice.patientDetails$() && askAIservice.askAIContext$() !== ASKAI_Context.globalContext){\r
                                    <div class="activePatientDetailsWrapper">\r
                                        <div class="patientDetails d-flex align-items-center">\r
                                            <div class="patientProfile d-flex align-items-center justify-content-center body-bold">\r
                                                {{askAIservice.patientDetails$()?.name! | initials}}\r
                                            </div>\r
                                            <div class="details">\r
                                                <p class="patientName body-medium ms-2 mb-0">\r
                                                    {{askAIservice.patientDetails$()?.name!}}</p>\r
                                                <p class="patientName body ms-2 mb-0">\r
                                                    {{askAIservice.patientDetails$()?.gender!||'--'}}\r
                                                    <span>|</span> {{askAIservice.patientDetails$()?.age! || '--'}}\r
                                                </p>\r
                                            </div>\r
                                        </div>\r
                                    </div>\r
                                }\r
                                <div class="histroyWrapper">\r
                                    <header class="d-flex align-items-center justify-content-between">\r
                                        <div>\r
                                            <p class="body-medium title mb-0">History</p>\r
                                            <p class="subtitle mb-0">{{this.threadPagination.totelItems}} Items</p>\r
                                        </div>\r
                                        <button class="btn newChat" (click)="clearThread()">\r
                                            <img src="assets/icons/add.svg" alt="new chat">\r
                                        </button>\r
\r
                                    </header>\r
                                    @if(threadsData && threadsData.length > 0){\r
                                    <ul class="chatHistoryList mt-3 custom-scroll">\r
                                        @for (thread of threadsData; track $index) {\r
                                        <li class="chatHistoryListItem">\r
                                            <button class="charHistoryBtn" (click)="selectThread(thread)">\r
                                                <p class="body-medium">{{thread?.thread_name}}</p>\r
                                                <span>{{thread?.created_date | date:'dd/MM/YYYY'}}</span>\r
                                            </button>\r
                                            <button class="moreOption" id="menuOptions"\r
                                                [matMenuTriggerFor]="threadMoreOption">\r
                                                <img src="../../../../assets/icons/sidebar/more.svg" alt="more" />\r
                                            </button>\r
\r
                                            <mat-menu #threadMoreOption="matMenu" yPosition="below" xPosition="after"\r
                                                class="showMoreMenu">\r
                                                <button mat-menu-item id="removePatient" class="removePatient"\r
                                                    (click)="removeThread(thread)">\r
                                                    <span>Remove</span>\r
                                                </button>\r
                                            </mat-menu>\r
                                        </li>\r
\r
                                        }\r
                                    </ul>\r
                                    <div class="historyPagination d-flex align-items-center justify-content-between">\r
                                        <button class="prev btn">\r
                                            <img src="assets/icons/backbtn.svg" />\r
                                        </button>\r
                                        <button class="next btn">\r
                                            <img src="assets/icons/forward.svg" />\r
                                        </button>\r
                                    </div>\r
                                }\r
                                </div>\r
                            </div>\r
                        </ng-container>\r
                        <div class="initialChatWrapper w-100">\r
                            <!-- History new Design -->\r
                            @if(queryList && !onlyGenerateQuery){\r
                            <div *ngIf="queryList && !onlyGenerateQuery" class="">\r
                                <ul style="list-style:none">\r
                                    @for (item of queryList; track $index) {\r
                                    <li style="list-style:none">{{item}}</li>\r
                                    }\r
                                </ul>\r
\r
                            </div>\r
                            }\r
                            @if(chatMessage.length){\r
                            <div class="chat-messages-container custom-scroll">\r
                                <app-conversation-thread>\r
                                    <app-conversation-message [messages]="chatMessage"></app-conversation-message>\r
                                </app-conversation-thread>\r
                            </div>\r
                            }@else {\r
                            <div>\r
                                <img src="../../../../assets/askAiGraphic.svg" />\r
                                <p class="body text-center mb-0">Let Healthorbit.ai help you with your tasks today!</p>\r
                                <p class="body text-center mb-0">Select any option below to get started!</p>\r
\r
                                @if(askAIservice.askAIContext$() !== ASKAI_Context.globalContext){\r
                                <div class="availableFeaturesListWrapper">\r
                                    <ul\r
                                        class="availableFeaturesList d-flex justify-content-between align-items-center gap-3">\r
                                        @for (features of availableFeatures; track $index) {\r
                                        <li class="availableFeaturesListItem">\r
                                            <button class="availableFeaturesBtn" (click)="iniiateFeatures(features)">\r
                                                <p class="mb-0 subtitle">{{features}}</p>\r
                                                <!-- <input type="file" #coronerfileInput\r
                                                    (change)="onSelectedCoronerReported($event)" multiple\r
                                                    style="display: none;"> -->\r
                                            </button>\r
                                        </li>\r
                                        }\r
                                    </ul>\r
                                </div>\r
                                }\r
\r
                            </div>\r
                            }\r
\r
                            @if(onlyGenerateQuery){\r
                            <ng-container>\r
                                <div class="promptBox input-field">\r
                                    <div class="userInputWrapper">\r
                                        <textarea name="userInput" id="userInput" class="userInputControl body" rows="2"\r
                                            #inputMessage placeholder="Select any option to get started"></textarea>\r
\r
                                        @if(selectedFileName.length){\r
                                        @for (file of selectedFileName; track $index) {\r
                                        <div class="uploadedFile">\r
                                            <p class="subtitle-medium mb-0">{{file}}</p>\r
                                            <img src="../../../../assets/icons/close.svg" alt="remove"\r
                                                (click)="deleteSelectedFile($index)" />\r
                                        </div>\r
                                        }\r
                                        }\r
                                    </div>\r
                                    <div class="toolBar d-flex align-items-center justify-content-between">\r
\r
                                        <div class="leftWrapper d-flex align-items-center">\r
                                            <button class="uploadBtn btn d-flex align-items-center "\r
                                                (click)="openUploadModal()">\r
                                                <img src="../../../../assets/icons/document-upload.svg">\r
                                                <p class="mb-0 subtitle ms-2">Upload</p>\r
                                            </button>\r
                                            <input #fileInput type="file" (change)="onFileSelected($event)"\r
                                                accept=".pdf" multiple style="display: none;" />\r
                                        </div>\r
\r
                                        <button class="sendCta btn" (click)="startAiConversation(inputMessage.value)"\r
                                            [disabled]="!inputMessage.value">\r
                                            <img src="../../../assets/icons/dr-home/patient-session/go-active.svg"\r
                                                alt="go">\r
                                        </button>\r
                                    </div>\r
                                </div>\r
                            </ng-container>\r
                            }@else {\r
                            <ng-container>\r
                                <div class="userInputWrapper input-field">\r
                                    <textarea name="userInput" id="userInput" class="userInputControl body" rows="3"\r
                                        #inputQueryMessage placeholder="Give me patient name"></textarea>\r
                                    <div class="toolBar d-flex align-items-center justify-content-between">\r
                                        <img style="height:30px"\r
                                            src="../../../assets/icons/dr-home/patient-session/artificial-intelligence.svg"\r
                                            alt="ai" class="ai">\r
                                        <div class="rightWrapper go">\r
                                            <img src="../../../assets/icons/dr-home/patient-session/go-active.svg"\r
                                                alt="go" class="go" (click)="sendOnlyQuery(inputQueryMessage.value)">\r
                                        </div>\r
                                    </div>\r
                                </div>\r
                            </ng-container>\r
                            }\r
                        </div>\r
                        @if(isShowHistory){\r
                        <ng-container>\r
                            <div class="askAIHistoryWrapper">\r
\r
                            </div>\r
                        </ng-container>\r
                        }\r
                    </main>\r
                </div>\r
            </ng-container>\r
        </div>\r
    </div>\r
</ng-container>\r
\r
\r
<ng-template #fileUploadModal>\r
    <div class="fileUploadModalWrapper">\r
        <div class="header">\r
            <p class="headline-medium">Upload File</p>\r
            <button class="btn" (click)="modalRef.close()">\r
                <img src="../../../../assets/icons/close.svg" />\r
            </button>\r
        </div>\r
        <div class="fileUploadArea">\r
            <p class="headline-medium">Drag & Drop a File</p>\r
            <p class="body">or, click to browse and upload a file (4 MB max)</p>\r
            <input #fileInput type="file" class="fileuploadControl" (change)="onFileSelected($event)" accept=".pdf"\r
                multiple />\r
        </div>\r
    </div>\r
</ng-template>`, styles: ['/* src/app/shared/components/ask-ai/ask-ai.component.scss */\n.askAiContainerOverlay {\n  position: fixed;\n  inset: 0;\n  z-index: 999;\n  background-color: rgba(43, 37, 50, 0.25);\n  display: none;\n}\n.askAiContainerOverlay.show {\n  display: block;\n}\n.askAiContainerOverlay .askAiContainer {\n  position: fixed;\n  width: 100%;\n  max-width: 1220px;\n  right: -100%;\n  top: 0;\n  bottom: 0;\n  background-color: #fff;\n  transition: all 0.3s ease-in;\n}\n.askAiContainerOverlay .askAiContainer.show {\n  right: 0;\n}\n.askAiContainerOverlay .askAiContainer .header {\n  padding: 12px;\n  border-bottom: 1px solid #E3DFE7;\n}\n.askAiContainerOverlay .askAiContainer .header .title {\n  color: #A5666C;\n}\n.askAiContainerOverlay .askAiContainer .header .ctaWrapper {\n  display: flex;\n  gap: 12px;\n}\n.askAiContainerOverlay .askAiContainer .header .ctaWrapper .askAiOption,\n.askAiContainerOverlay .askAiContainer .header .ctaWrapper .historyToggle,\n.askAiContainerOverlay .askAiContainer .header .ctaWrapper .closeBtn {\n  border-radius: 8px;\n  border: none;\n  padding: 10px 12px;\n}\n.askAiContainerOverlay .askAiContainer .header .ctaWrapper .historyToggle {\n  border-right: 1px solid #FAF9FB;\n}\n.askAiContainerOverlay .askAiContainer .header .ctaWrapper .closeBtn {\n  margin-right: 0;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper {\n  height: calc(100% - 70px);\n  padding: 12px;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .chatMain {\n  display: flex;\n  height: 100%;\n  gap: 24px;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .chatMain .newChat {\n  background-color: #4B26D2;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .chatMain .leftPannel {\n  flex: 0 0 310px;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .chatMain .activePatientDetailsWrapper {\n  background-color: #F2F0F4;\n  border: 1px solid #EAE7EE;\n  border-radius: 8px;\n  padding: 12px;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .chatMain .activePatientDetailsWrapper .patientProfile {\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n  border-radius: 50%;\n  color: #fff;\n  background:\n    linear-gradient(\n      142.13deg,\n      #D7A6E3 14.78%,\n      #A494F2 33.06%,\n      #592DE8 90.34%);\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .chatMain .histroyWrapper {\n  margin-top: 24px;\n  height: calc(100% - 200px);\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .chatMain .histroyWrapper .title {\n  color: #A5666C;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .chatMain .histroyWrapper .chatHistoryList {\n  padding: 0;\n  list-style: none;\n  border: 1px solid #F2F0F4;\n  background-color: #FCFCFD;\n  border-radius: 12px;\n  overflow-y: auto;\n  height: 100%;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .chatMain .histroyWrapper .chatHistoryList .chatHistoryListItem {\n  padding: 12px;\n  border-bottom: 1px solid #F2F0F4;\n  position: relative;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .chatMain .histroyWrapper .chatHistoryList .chatHistoryListItem:hover {\n  background-color: #F2F0F4;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .chatMain .histroyWrapper .chatHistoryList .chatHistoryListItem .moreOption {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  background: none;\n  border: none;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .chatMain .histroyWrapper .chatHistoryList .charHistoryBtn {\n  border: none;\n  background: none;\n  width: 100%;\n  height: 100%;\n  text-align: left;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .chatMain .histroyWrapper .clearAllHistory {\n  width: 100%;\n  padding: 12px;\n  text-align: center;\n  margin-bottom: 12px;\n  color: #DF3529;\n  background-color: #FAF9FB;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .initialChatWrapper {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  background-color: #F2F0F4;\n  border-radius: 12px;\n  flex: 1;\n  padding: 12px;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .initialChatWrapper .chat-messages-container {\n  overflow-y: auto;\n  width: 80%;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .initialChatWrapper .availableFeaturesListWrapper {\n  margin-top: 50px;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .initialChatWrapper .availableFeaturesListWrapper .availableFeaturesList {\n  list-style: none;\n  padding: 0;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .initialChatWrapper .availableFeaturesListWrapper .availableFeaturesList .availableFeaturesListItem .availableFeaturesBtn {\n  border: 1px solid #554864;\n  border-radius: 64px;\n  background-color: #fff;\n  padding: 10px 18px;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .initialChatWrapper .promptBox {\n  background-color: #fff;\n  border-radius: 8px;\n  padding: 12px;\n  width: 100%;\n  max-width: 740px;\n  margin: auto auto 40px;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .initialChatWrapper .promptBox .userInputWrapper {\n  background-color: #F2F0F4;\n  padding: 8px 12px;\n  border-radius: inherit;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .initialChatWrapper .promptBox .userInputWrapper .uploadedFile {\n  padding: 9px 6px;\n  border: 1px solid #DBD6E1;\n  background-color: #EAE7EE;\n  display: flex;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.askAiContainerOverlay .askAiContainer .askAiChatWrapper .initialChatWrapper .promptBox .userInputControl {\n  width: 100%;\n  border: none;\n  resize: none;\n  padding: 8px 12px;\n  background-color: transparent;\n  border-radius: inherit;\n}\n.askAiContainerOverlay .askAiContainer .chat-message {\n  display: flex;\n  align-items: flex-start;\n  padding: 12px 24px;\n  background-color: #FCECB2;\n  border-radius: 12px;\n  position: relative;\n}\n.askAiContainerOverlay .askAiContainer .chat-message.system-message {\n  margin-right: auto;\n  background-color: #fff;\n}\n.askAiContainerOverlay .askAiContainer .chat-message.system-message::after {\n  content: "";\n  position: absolute;\n  background: url("./media/askAI.svg") no-repeat;\n  width: 40px;\n  height: 40px;\n  left: -40px;\n  bottom: 0;\n}\n.toggleswitch {\n  background-color: #EAE7EE;\n  padding: 10px 12px;\n}\n.toggleswitch.active {\n  background-color: #4B26D2;\n  color: #fff;\n}\ntextarea:focus,\n.removeFocus {\n  outline: none;\n  border: none;\n}\n.fileUploadModalWrapper {\n  padding: 12px;\n  height: 100%;\n}\n.fileUploadModalWrapper .header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.fileUploadModalWrapper .fileUploadArea {\n  border: 1px dashed #AFA3BC;\n  background-color: #F2F0F4;\n  height: calc(100% - 40px);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  flex-direction: column;\n  border-radius: 12px;\n}\n.fileUploadModalWrapper .fileUploadArea .fileuploadControl {\n  position: absolute;\n  inset: 0;\n  opacity: 0;\n}\n'] }]
  }], () => [], { valueChange: [{
    type: Output
  }], sendData: [{
    type: Output
  }], inputMessage: [{
    type: ViewChild,
    args: ["inputMessage"]
  }], fileInput: [{
    type: ViewChild,
    args: ["fileInput"]
  }], coronerfileInput: [{
    type: ViewChild,
    args: ["coronerfileInput"]
  }], uploadModal: [{
    type: ViewChild,
    args: ["fileUploadModal"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AskAiComponent, { className: "AskAiComponent", filePath: "src/app/shared/components/ask-ai/ask-ai.component.ts", lineNumber: 24 });
})();

// src/app/doctor-conversation/doctor.conversation.component.ts
var _DoctorConversationComponent = class _DoctorConversationComponent {
};
_DoctorConversationComponent.\u0275fac = function DoctorConversationComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DoctorConversationComponent)();
};
_DoctorConversationComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorConversationComponent, selectors: [["app-doctor-conversation"]], decls: 10, vars: 0, consts: [[1, "doctorWrapper"], [1, "mainLayoutWrapper"], [1, "sideBar"], [1, "routerWrapper"], [1, "mobileSideBar"]], template: function DoctorConversationComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275element(1, "app-dr-header");
    \u0275\u0275elementStart(2, "main", 1)(3, "div", 2);
    \u0275\u0275element(4, "app-dr-sidebar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 3);
    \u0275\u0275element(6, "router-outlet")(7, "app-ask-ai");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 4);
    \u0275\u0275element(9, "app-dr-sidebar");
    \u0275\u0275elementEnd()();
  }
}, dependencies: [SharedModule, RouterOutlet, DrHeaderComponent, DrSidebarComponent, AskAiComponent], styles: ['\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons[_ngcontent-%COMP%] {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700[_ngcontent-%COMP%] {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400[_ngcontent-%COMP%], \n.font42-500[_ngcontent-%COMP%], \n.font42-700[_ngcontent-%COMP%] {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font42-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font35-400[_ngcontent-%COMP%], \n.font35-500[_ngcontent-%COMP%], \n.font35-700[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font35-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font29-400[_ngcontent-%COMP%], \n.font29-500[_ngcontent-%COMP%], \n.font29-700[_ngcontent-%COMP%] {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font29-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.font24-400[_ngcontent-%COMP%], \n.font24-500[_ngcontent-%COMP%], \n.font24-700[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.font24-500[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.headline[_ngcontent-%COMP%], \n.headline-medium[_ngcontent-%COMP%], \n.headline-bold[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.headline-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.body[_ngcontent-%COMP%], \n.body-medium[_ngcontent-%COMP%], \n.body-bold[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.body-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.subtitle[_ngcontent-%COMP%], \n.subtitle-medium[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.subtitle-medium[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.caption[_ngcontent-%COMP%], \n.caption-bold[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.doctorWrapper[_ngcontent-%COMP%] {\n  height: 100%;\n}\n@media screen and (max-width: 568px) {\n  .doctorWrapper[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n  }\n}\n.doctorWrapper[_ngcontent-%COMP%]   .mainLayoutWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  overflow: unset;\n  height: calc(100% - 110px);\n}\n@media screen and (max-width: 568px) {\n  .doctorWrapper[_ngcontent-%COMP%]   .mainLayoutWrapper[_ngcontent-%COMP%] {\n    overflow-y: auto;\n  }\n}\n.doctorWrapper[_ngcontent-%COMP%]   .mainLayoutWrapper[_ngcontent-%COMP%]   .sideBar[_ngcontent-%COMP%] {\n  flex: 0 0 110px;\n}\n@media screen and (max-width: 576px) {\n  .doctorWrapper[_ngcontent-%COMP%]   .mainLayoutWrapper[_ngcontent-%COMP%]   .sideBar[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.doctorWrapper[_ngcontent-%COMP%]   .mainLayoutWrapper[_ngcontent-%COMP%]   .routerWrapper[_ngcontent-%COMP%] {\n  flex: 1 1 100%;\n}\n@media (max-width: 576px) {\n  .doctorWrapper[_ngcontent-%COMP%]   .mainLayoutWrapper[_ngcontent-%COMP%]   .routerWrapper[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.doctorWrapper[_ngcontent-%COMP%]   .mobileSideBar[_ngcontent-%COMP%] {\n  display: none;\n}\n@media screen and (max-width: 576px) {\n  .doctorWrapper[_ngcontent-%COMP%]   .mobileSideBar[_ngcontent-%COMP%] {\n    display: block;\n    padding: 0 0 20px 0;\n  }\n}'] });
var DoctorConversationComponent = _DoctorConversationComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorConversationComponent, [{
    type: Component,
    args: [{ selector: "app-doctor-conversation", imports: [SharedModule, DrHeaderComponent, DrSidebarComponent, AskAiComponent], template: '<div class="doctorWrapper">\r\n    <app-dr-header></app-dr-header>\r\n    <main class="mainLayoutWrapper">\r\n        <div class="sideBar">\r\n            <app-dr-sidebar></app-dr-sidebar>\r\n        </div>\r\n        <div class="routerWrapper">\r\n            <router-outlet></router-outlet>\r\n            <app-ask-ai></app-ask-ai>\r\n        </div>\r\n    </main>\r\n    <div class="mobileSideBar">\r\n        <app-dr-sidebar></app-dr-sidebar>\r\n    </div>\r\n</div>', styles: ['/* src/app/doctor-conversation/doctor.conversation.component.scss */\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  src: url("./media/meterial-fonts.woff2") format("woff2");\n}\n.material-icons {\n  font-family: "Material Icons";\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: "liga";\n  -webkit-font-smoothing: antialiased;\n}\n.font72-700 {\n  font-size: 7.2rem;\n  font-weight: 700;\n}\n.font42-400,\n.font42-500,\n.font42-700 {\n  font-size: 4.2rem;\n  font-weight: 400;\n}\n.font42-700 {\n  font-weight: 700;\n}\n.font42-500 {\n  font-weight: 500;\n}\n.font35-400,\n.font35-500,\n.font35-700 {\n  font-size: 3.5rem;\n  font-weight: 400;\n}\n.font35-700 {\n  font-weight: 700;\n}\n.font35-500 {\n  font-weight: 500;\n}\n.font29-400,\n.font29-500,\n.font29-700 {\n  font-size: 2.9rem;\n  font-weight: 400;\n}\n.font29-700 {\n  font-weight: 700;\n}\n.font29-500 {\n  font-weight: 500;\n}\n.font24-400,\n.font24-500,\n.font24-700 {\n  font-size: 2.4rem;\n  font-weight: 400;\n}\n.font24-700 {\n  font-weight: 700;\n}\n.font24-500 {\n  font-weight: 500;\n}\n.headline,\n.headline-medium,\n.headline-bold {\n  font-size: 1.8rem;\n  font-weight: 400;\n}\n.headline-bold {\n  font-weight: 700;\n}\n.headline-medium {\n  font-weight: 500;\n}\n.body,\n.body-medium,\n.body-bold {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n.body-bold {\n  font-weight: 700;\n}\n.body-medium {\n  font-weight: 500;\n}\n.subtitle,\n.subtitle-medium {\n  font-size: 1.2rem;\n  font-weight: 400;\n}\n.subtitle-bold {\n  font-weight: 700;\n}\n.subtitle-medium {\n  font-weight: 500;\n}\n.caption,\n.caption-bold {\n  font-size: 1rem;\n  font-weight: 400;\n}\n.caption-bold {\n  font-weight: 700;\n}\n.doctorWrapper {\n  height: 100%;\n}\n@media screen and (max-width: 568px) {\n  .doctorWrapper {\n    display: flex;\n    flex-direction: column;\n  }\n}\n.doctorWrapper .mainLayoutWrapper {\n  display: flex;\n  overflow: unset;\n  height: calc(100% - 110px);\n}\n@media screen and (max-width: 568px) {\n  .doctorWrapper .mainLayoutWrapper {\n    overflow-y: auto;\n  }\n}\n.doctorWrapper .mainLayoutWrapper .sideBar {\n  flex: 0 0 110px;\n}\n@media screen and (max-width: 576px) {\n  .doctorWrapper .mainLayoutWrapper .sideBar {\n    display: none;\n  }\n}\n.doctorWrapper .mainLayoutWrapper .routerWrapper {\n  flex: 1 1 100%;\n}\n@media (max-width: 576px) {\n  .doctorWrapper .mainLayoutWrapper .routerWrapper {\n    width: 100%;\n  }\n}\n.doctorWrapper .mobileSideBar {\n  display: none;\n}\n@media screen and (max-width: 576px) {\n  .doctorWrapper .mobileSideBar {\n    display: block;\n    padding: 0 0 20px 0;\n  }\n}\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorConversationComponent, { className: "DoctorConversationComponent", filePath: "src/app/doctor-conversation/doctor.conversation.component.ts", lineNumber: 14 });
})();
export {
  DoctorConversationComponent
};
