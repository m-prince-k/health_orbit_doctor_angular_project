import {
  ConversationMessageComponent,
  ConversationThreadComponent
} from "./chunk-EHTLGVGQ.js";
import {
  ToastrService
} from "./chunk-63A535P5.js";
import {
  DrHeaderComponent,
  DrSidebarComponent
} from "./chunk-UAGJK623.js";
import {
  AskAiService
} from "./chunk-7ZS5SWF6.js";
import "./chunk-72P3C2Y3.js";
import {
  ConversationService
} from "./chunk-G3IF7JRF.js";
import {
  CommonService
} from "./chunk-DI32CTKY.js";
import {
  MatDialog,
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger,
  SharedModule
} from "./chunk-B2CTN77N.js";
import "./chunk-U2OHEHOU.js";
import {
  EncryptionService
} from "./chunk-FIL5LHZH.js";
import {
  RouterOutlet
} from "./chunk-RGVM6YLI.js";
import {
  CommonModule,
  DatePipe,
  NgIf
} from "./chunk-IM4TJEU5.js";
import {
  EventEmitter,
  effect,
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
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
} from "./chunk-5IRMTUZH.js";
import "./chunk-CIDBZ36H.js";

// src/app/shared/enum/askAI.ts
var USERCHOICE;
(function(USERCHOICE2) {
  USERCHOICE2["YES"] = "Yes, Proceed!";
  USERCHOICE2["NO"] = "No, Add more details";
})(USERCHOICE || (USERCHOICE = {}));
var ASKAIFEATURES;
(function(ASKAIFEATURES2) {
  ASKAIFEATURES2["REFERRALLETTER"] = "Referral Letter";
  ASKAIFEATURES2["CORONERrEPORT"] = "Coroner Report";
  ASKAIFEATURES2["DISCHARGESUMMARY"] = "Discharge Summary";
})(ASKAIFEATURES || (ASKAIFEATURES = {}));

// src/app/shared/components/ask-ai/ask-ai.component.ts
var _c0 = ["inputMessage"];
var _c1 = ["fileInput"];
var _c2 = ["coronerfileInput"];
var _c3 = ["fileUploadModal"];
function AskAiComponent_Conditional_21_div_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r2);
  }
}
function AskAiComponent_Conditional_21_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "ul", 25);
    \u0275\u0275repeaterCreate(2, AskAiComponent_Conditional_21_div_0_For_3_Template, 2, 1, "li", 25, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.queryList);
  }
}
function AskAiComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AskAiComponent_Conditional_21_div_0_Template, 4, 0, "div", 24);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngIf", ctx_r2.queryList && !ctx_r2.onlyGenerateQuery);
  }
}
function AskAiComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "app-conversation-thread");
    \u0275\u0275element(2, "app-conversation-message", 26);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("messages", ctx_r2.chatMessage);
  }
}
function AskAiComponent_Conditional_23_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 31)(1, "button", 32);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_23_For_9_Template_button_click_1_listener() {
      const features_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.iniiateFeatures(features_r5));
    });
    \u0275\u0275elementStart(2, "p", 33);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 12, 0);
    \u0275\u0275listener("change", function AskAiComponent_Conditional_23_For_9_Template_input_change_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onSelectedCoronerReported($event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const features_r5 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(features_r5);
  }
}
function AskAiComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275element(1, "img", 27);
    \u0275\u0275elementStart(2, "p", 28);
    \u0275\u0275text(3, "Let Healthorbit.ai help you with your tasks today!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 28);
    \u0275\u0275text(5, "Select any option below to get started!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 29)(7, "ul", 30);
    \u0275\u0275repeaterCreate(8, AskAiComponent_Conditional_23_For_9_Template, 6, 1, "li", 31, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx_r2.availableFeatures);
  }
}
function AskAiComponent_Conditional_24_Conditional_5_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 46)(1, "p", 47);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "img", 48);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_24_Conditional_5_For_1_Template_img_click_3_listener() {
      const $index_r8 = \u0275\u0275restoreView(_r7).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.deleteSelectedFile($index_r8));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const file_r9 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(file_r9);
  }
}
function AskAiComponent_Conditional_24_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, AskAiComponent_Conditional_24_Conditional_5_For_1_Template, 4, 1, "div", 46, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r2.selectedFileName);
  }
}
function AskAiComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 34)(2, "div", 35);
    \u0275\u0275element(3, "textarea", 36, 2);
    \u0275\u0275template(5, AskAiComponent_Conditional_24_Conditional_5_Template, 2, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 37)(7, "div", 38)(8, "button", 39);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_24_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openUploadModal());
    });
    \u0275\u0275element(9, "img", 40);
    \u0275\u0275elementStart(10, "p", 41);
    \u0275\u0275text(11, "Upload");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "input", 42, 3);
    \u0275\u0275listener("change", function AskAiComponent_Conditional_24_Template_input_change_12_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onFileSelected($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 43)(15, "button", 44);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_24_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r6);
      const inputMessage_r10 = \u0275\u0275reference(4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.startAiConversation(inputMessage_r10.value));
    });
    \u0275\u0275element(16, "img", 45);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.selectedFileName.length ? 5 : -1);
  }
}
function AskAiComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 49);
    \u0275\u0275element(2, "textarea", 50, 4);
    \u0275\u0275elementStart(4, "div", 37);
    \u0275\u0275element(5, "img", 51);
    \u0275\u0275elementStart(6, "div", 43)(7, "img", 52);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_25_Template_img_click_7_listener() {
      \u0275\u0275restoreView(_r11);
      const inputQueryMessage_r12 = \u0275\u0275reference(3);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.sendOnlyQuery(inputQueryMessage_r12.value));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementContainerEnd();
  }
}
function AskAiComponent_Conditional_26_Conditional_7_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 57)(1, "button", 58);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_26_Conditional_7_For_1_Template_button_click_1_listener() {
      const thread_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.selectThread(thread_r14));
    });
    \u0275\u0275elementStart(2, "p", 59);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 60);
    \u0275\u0275element(8, "img", 61);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-menu", 62, 5)(11, "button", 63);
    \u0275\u0275listener("click", function AskAiComponent_Conditional_26_Conditional_7_For_1_Template_button_click_11_listener() {
      const thread_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.removeThread(thread_r14));
    });
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13, "Remove");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const thread_r14 = ctx.$implicit;
    const threadMoreOption_r15 = \u0275\u0275reference(10);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(thread_r14 == null ? null : thread_r14.thread_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 3, thread_r14 == null ? null : thread_r14.created_date, "dd/MM/YYYY"));
    \u0275\u0275advance(2);
    \u0275\u0275property("matMenuTriggerFor", threadMoreOption_r15);
  }
}
function AskAiComponent_Conditional_26_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, AskAiComponent_Conditional_26_Conditional_7_For_1_Template, 14, 6, "li", 57, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r2.threadsData);
  }
}
function AskAiComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 53)(2, "p", 54);
    \u0275\u0275text(3, "History");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 55);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "ul", 56);
    \u0275\u0275template(7, AskAiComponent_Conditional_26_Conditional_7_Template, 2, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r2.threadsData.length, " Items");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.threadsData && ctx_r2.threadsData.length > 0 ? 7 : -1);
  }
}
function AskAiComponent_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 64)(1, "div", 65)(2, "p", 66);
    \u0275\u0275text(3, "Upload File");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 67);
    \u0275\u0275listener("click", function AskAiComponent_ng_template_27_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.modalRef.close());
    });
    \u0275\u0275element(5, "img", 68);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 69)(7, "p", 66);
    \u0275\u0275text(8, "Drag & Drop a File");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 70);
    \u0275\u0275text(10, "or, click to browse and upload a file (4 MB max)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 71, 3);
    \u0275\u0275listener("change", function AskAiComponent_ng_template_27_Template_input_change_11_listener($event) {
      \u0275\u0275restoreView(_r16);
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
    this.valueChange = new EventEmitter();
    this.sendData = new EventEmitter();
    effect(() => {
      const isOpenASKAI = this.askAIservice.isOpenASKAI();
      console.log(isOpenASKAI);
      if (isOpenASKAI) {
        this.threadId = "";
        this.clearThread();
      }
    });
    effect(() => {
      const featureChoice = this.askAIservice.userChoice$();
      console.log(featureChoice);
      if (featureChoice === ASKAIFEATURES.REFERRALLETTER) {
        this.showUserResponse("Generate Referral Letter");
        this.showAIResponse("Sure! Referral Letter for Jenny Wilson \u2018s Consultation 9 with all the recordings will be generated. Let me know if I can proceed or would you like to add any details? ", ["Yes, Proceed!", "No, Add more details"]);
      } else if (featureChoice === ASKAIFEATURES.DISCHARGESUMMARY) {
        this.showUserResponse("Generate Discharge Summary");
        this.showAIResponse("Sure! Discharge Summary for Jenny Wilson \u2018s Consultation 9 with all the recordings will be generated. Let me know if I can proceed or would you like to add any details? ", ["Yes, Proceed!", "No, Add more details"]);
      } else if (featureChoice === ASKAIFEATURES.CORONERrEPORT) {
        this.showUserResponse("Generate Coroner Report");
        this.showAIResponse("Sure! Coroner Report for Jenny Wilson \u2018s Consultation 9 with all the recordings will be generated. Please provide me some data to generate report. ", ["Yes, Proceed!", "No, Add more details"]);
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
    console.log(this.conversationService.userChoice$());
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
    this.loadMessagesForThread();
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
    this.askAIservice.userChoice$.set(featureName);
  }
  generateCoronalReport() {
    console.log(this.coronerfileInput, "coroner file input");
    this.coronerfileInput.nativeElement.click();
  }
  parseDynamicReport(response) {
    const report = {};
    const sections = response.split(/##\s*\d+\.\s*/).filter((section) => section.trim() !== "");
    sections.forEach((section) => {
      const lines = section.split("\n").map((line) => line.trim()).filter((line) => line);
      const title = lines[0].replace(/[\*\-]/g, "").trim();
      report[title] = {};
      lines.slice(1).forEach((line) => {
        if (line.startsWith("- ")) {
          const item = line.replace(/^\-\s*/, "").trim();
          if (!report[title].items) {
            report[title].items = [];
          }
          report[title].items.push(item);
        } else if (line.includes(":")) {
          const [key, value] = line.split(":").map((part) => part.trim());
          report[title][key] = value;
        } else {
          if (!report[title].other) {
            report[title].other = [];
          }
          report[title].other.push(line);
        }
      });
    });
    return report;
  }
  generateReferLetter() {
    const session_modal_id = this.encryptionService.getDecryptedData("last_session_modal_id");
    const doctorId = localStorage.getItem("doctorId");
    console.log(session_modal_id, doctorId);
    if (session_modal_id && doctorId) {
      const payload = {
        "created_by_id": +doctorId,
        "session_model_id": session_modal_id
      };
      this.askAIservice.generateReferalLetter(payload).subscribe({
        next: (response) => {
          if (response) {
            console.log(response, "responseeeee");
            this.commonService.delayBotResponse().then(() => {
              this.chatMessage.pop();
              this.showAISuccess("Success! Referral letter is successfully generated");
              this.showAIResponse(this.extractHTMLFromMarkdown(`${response?.summary}`), [], true);
            });
          }
        },
        error: (error) => {
          this.toasterService.error(error?.error?.message);
          this.showAIResponse(error?.error?.message);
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
    console.log(session_modal_id, doctorId);
    if (session_modal_id && doctorId) {
      const payload = {
        "created_by_id": +doctorId,
        "session_model_id": session_modal_id
      };
      this.askAIservice.generateDischargeSummary(payload).subscribe({
        next: (response) => {
          if (response) {
            console.log(response, this.parseDynamicReport(response?.summary));
            this.chatMessage.pop();
            this.showAIResponse(this.parseDynamicReport(response?.summary), [], true);
          }
        },
        error: (error) => {
          this.toasterService.error(error?.error?.message);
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
      console.log(this.chatMessages, "aaaaaaaa");
    }
  }
  editMsg(index) {
    console.log(index);
    if (index) {
      this.editIndex = true;
    }
  }
  getMatchedChat(threads, SelectedthreadId, SelectedthreadName) {
    const matchedThread = threads.find((thread) => thread.thread_id === SelectedthreadId && thread.thread_name === SelectedthreadName);
    console.log(matchedThread);
    return matchedThread ? matchedThread.messages : [];
  }
  loadMessagesForThread() {
    this.askAIservice.getThread(this.doctorID).subscribe((response) => {
      if (response) {
        this.threadsData = response?.results;
        console.log(this.threadsData, "aaaaaaaa");
        this.threads = this.threadsData.map((thread) => ({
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
        console.log("Messages loaded:", this.chatMessages);
      } else {
        console.error("Failed to load messages:", response.message);
      }
    }, (error) => {
      this.toasterService.error(error?.error?.message);
    });
  }
  onFileSelected(event) {
    if (event.target.files && event.target.files.length > 0) {
      const newFiles = Array.from(event.target.files);
      this.selectedFiles = [...this.selectedFiles, ...newFiles];
      this.selectedFileName = this.selectedFiles.map((file) => file.name);
      console.log("Files selected:", this.selectedFiles);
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
          console.log("Thread created:", response);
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
        console.log("Thread created:", response);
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
      console.log(messageText, "asdfg", this.threadId, "thread id");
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
      this.clearInputFields();
      this.clearInput();
      this.showUserResponse(messageText);
      this.showAILoading();
      this.askAIservice.uploadFilesAndQuery(formData, this.threadId).subscribe((response) => {
        this.chatMessage.pop();
        this.showAIResponse(this.extractHTMLFromMarkdown(`${response?.answer}`), [], true);
        this.loadMessagesForThread();
      }, (error) => {
        this.toasterService.error(error?.error?.message);
      });
    } else {
      const payload = {
        query: messageText
      };
      this.clearInputFields();
      this.clearInput();
      this.showUserResponse(messageText);
      this.askAIservice.uploadQueryWithoutFile(payload, this.threadId).subscribe((response) => {
        this.showAIResponse(this.extractHTMLFromMarkdown(`${response?.answer}`), [], true);
        this.loadMessagesForThread();
      }, (error) => {
        this.toasterService.error(error?.error?.message);
      });
    }
  }
  showUserResponse(userMessage) {
    this.commonService.delayUserResponse().then(() => {
      this.chatMessage.push({
        type: "question",
        message: userMessage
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
    console.log("Thread deleted:", data.id);
    this.askAIservice.deleteThread(data.id).subscribe((response) => {
      if (response?.success) {
        this.threads = this.threads.filter((t) => t.id !== data.id);
        this.threadId = "";
        this.clearThread();
      }
    }, (error) => {
      this.toasterService.error(error?.error?.message);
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
      this.toasterService.error(error?.error?.message);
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
      console.log(this.chatMessages);
      this.clearInputFields();
      this.clearInput();
    }, (error) => {
      this.toasterService.error(error?.error?.message);
    });
  }
  checkResponseArray(data) {
    return Array.isArray(data);
  }
  removeThread(thread) {
    console.log(thread, "thread history");
    this.askAIservice.deleteThread(thread?.thread_id).subscribe({
      next: (response) => {
        if (response) {
          console.log(response);
          this.loadMessagesForThread();
        }
      },
      complete: () => {
        this.loadMessagesForThread();
      }
    });
  }
  saveThreadMessage() {
    console.log(this.chatMessage);
    if (this.chatMessage.length) {
      this.chatMessage.forEach((message) => console.log(message));
    }
  }
  showChatHistory() {
    this.isShowHistory = !this.isShowHistory;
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
}, outputs: { valueChange: "valueChange", sendData: "sendData" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 29, vars: 10, consts: [["coronerfileInput", ""], ["fileUploadModal", ""], ["inputMessage", ""], ["fileInput", ""], ["inputQueryMessage", ""], ["threadMoreOption", "matMenu"], [1, "askAiContainerOverlay"], [1, "askAiContainer"], [1, "header", "d-flex", "align-items-center", "justify-content-between"], [1, "headline-medium", "title", "mb-0"], [1, "ctaWrapper", "d-flex", "gap-4"], [1, "mt-2"], ["type", "file", "multiple", "", 2, "display", "none", 3, "change"], ["id", "addNewThread", 1, "askAiOption", 3, "click"], [1, "subtitle", "d-flex", "align-items-center", "mb-0"], ["src", "assets/icons/add.svg"], ["id", "history", 1, "historyToggle", 3, "click"], ["src", "../../../../assets/icons/togglebtn.svg"], ["id", "close", 1, "closeBtn", 3, "click"], ["src", "assets/icons/close.svg"], [1, "askAiChatWrapper"], [1, "initialChatWrapper"], [1, ""], [1, "chat-messages-container", "custom-scroll"], ["class", "", 4, "ngIf"], [2, "list-style", "none"], [3, "messages"], ["src", "../../../../assets/askAiGraphic.svg"], [1, "body", "text-center", "mb-0"], [1, "availableFeaturesListWrapper"], [1, "availableFeaturesList", "d-flex", "justify-content-between", "align-items-center", "gap-3"], [1, "availableFeaturesListItem"], [1, "availableFeaturesBtn", 3, "click"], [1, "mb-0", "subtitle"], [1, "promptBox", "input-field"], [1, "userInputWrapper"], ["name", "userInput", "id", "userInput", "rows", "2", "placeholder", "Select any option to get started", 1, "userInputControl", "body"], [1, "toolBar", "d-flex", "align-items-center", "justify-content-between"], [1, "leftWrapper", "d-flex", "align-items-center"], [1, "uploadBtn", "btn", "d-flex", "align-items-center", 3, "click"], ["src", "../../../../assets/icons/document-upload.svg"], [1, "mb-0", "subtitle", "ms-2"], ["type", "file", "accept", ".pdf", "multiple", "", 2, "display", "none", 3, "change"], [1, "rightWrapper", "go"], [1, "sendCta", "btn", 3, "click"], ["src", "../../../assets/icons/dr-home/patient-session/go-active.svg", "alt", "go"], [1, "uploadedFile"], [1, "subtitle-medium", "mb-0"], ["src", "../../../../assets/icons/close.svg", "alt", "remove", 3, "click"], [1, "userInputWrapper", "input-field"], ["name", "userInput", "id", "userInput", "rows", "3", "placeholder", "Give me patient name", 1, "userInputControl", "body"], ["src", "../../../assets/icons/dr-home/patient-session/artificial-intelligence.svg", "alt", "ai", 1, "ai", 2, "height", "30px"], ["src", "../../../assets/icons/dr-home/patient-session/go-active.svg", "alt", "go", 1, "go", 3, "click"], [1, "askAIHistoryWrapper"], [1, "body-medium", "title"], [1, "subtitle"], [1, "chatHistoryList", "custom-scroll"], [1, "chatHistoryListItem"], [1, "charHistoryBtn", 3, "click"], [1, "body-medium"], ["id", "menuOptions", 1, "moreOption", 3, "matMenuTriggerFor"], ["src", "../../../../assets/icons/sidebar/more.svg", "alt", "more"], ["yPosition", "below", "xPosition", "after", 1, "showMoreMenu"], ["mat-menu-item", "", "id", "removePatient", 1, "removePatient", 3, "click"], [1, "fileUploadModalWrapper"], [1, "header"], [1, "headline-medium"], [1, "btn", 3, "click"], ["src", "../../../../assets/icons/close.svg"], [1, "fileUploadArea"], [1, "body"], ["type", "file", "accept", ".pdf", "multiple", "", 1, "fileuploadControl", 3, "change"]], template: function AskAiComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 6)(2, "div", 7)(3, "div", 8)(4, "p", 9);
    \u0275\u0275text(5, "Ask AI");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 10)(7, "div", 11)(8, "input", 12, 0);
    \u0275\u0275listener("change", function AskAiComponent_Template_input_change_8_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onSelectedCoronerReported($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 13);
    \u0275\u0275listener("click", function AskAiComponent_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.clearThread());
    });
    \u0275\u0275elementStart(11, "p", 14);
    \u0275\u0275element(12, "img", 15);
    \u0275\u0275text(13, " New Chat ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "button", 16);
    \u0275\u0275listener("click", function AskAiComponent_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.showChatHistory());
    });
    \u0275\u0275element(15, "img", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 18);
    \u0275\u0275listener("click", function AskAiComponent_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.askAIservice.closeAskAi());
    });
    \u0275\u0275element(17, "img", 19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerStart(18);
    \u0275\u0275elementStart(19, "div", 20)(20, "div", 21);
    \u0275\u0275template(21, AskAiComponent_Conditional_21_Template, 1, 1, "div", 22)(22, AskAiComponent_Conditional_22_Template, 3, 1, "div", 23)(23, AskAiComponent_Conditional_23_Template, 10, 0, "div")(24, AskAiComponent_Conditional_24_Template, 17, 1, "ng-container")(25, AskAiComponent_Conditional_25_Template, 8, 0, "ng-container");
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, AskAiComponent_Conditional_26_Template, 8, 2, "ng-container");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(27, AskAiComponent_ng_template_27_Template, 13, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275classProp("show", ctx.askAIservice.isOpenASKAI());
    \u0275\u0275advance();
    \u0275\u0275classProp("show", ctx.askAIservice.isOpenASKAI())("showHistory", ctx.isShowHistory);
    \u0275\u0275advance(19);
    \u0275\u0275conditional(ctx.queryList && !ctx.onlyGenerateQuery ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.chatMessage.length ? 22 : 23);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.onlyGenerateQuery ? 24 : 25);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.isShowHistory ? 26 : -1);
  }
}, dependencies: [CommonModule, NgIf, DatePipe, MatMenuModule, MatMenu, MatMenuItem, MatMenuTrigger, ConversationThreadComponent, ConversationMessageComponent], styles: ['\n\n.askAiContainerOverlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 999;\n  background-color: rgba(43, 37, 50, 0.25);\n  display: none;\n}\n.askAiContainerOverlay.show[_ngcontent-%COMP%] {\n  display: block;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%] {\n  position: fixed;\n  width: 100%;\n  max-width: 930px;\n  right: -100%;\n  top: 0;\n  bottom: 0;\n  z-index: 999;\n  background-color: #fff;\n  transition: all 0.3s ease-in;\n  z-index: 999;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer.show[_ngcontent-%COMP%] {\n  right: 0;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer.showHistory[_ngcontent-%COMP%] {\n  max-width: 1220px !important;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .createThread[_ngcontent-%COMP%] {\n  font-size: 10px;\n  background-color: #574bfa;\n  color: white;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .main-content[_ngcontent-%COMP%] {\n  padding-left: 6px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  padding: 12px;\n  border-bottom: 1px solid #E3DFE7;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .askAiOption[_ngcontent-%COMP%], \n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .historyToggle[_ngcontent-%COMP%], \n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .closeBtn[_ngcontent-%COMP%] {\n  background-color: #FAF9FB;\n  border-radius: 8px;\n  margin-right: 12px;\n  border: none;\n  padding: 10px 12px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .historyToggle[_ngcontent-%COMP%] {\n  border-right: 1px solid #FAF9FB !important;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .closeBtn[_ngcontent-%COMP%], \n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .ctaWrapper[_ngcontent-%COMP%]   .historyToggle[_ngcontent-%COMP%] {\n  margin-right: 0;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  height: calc(100% - 70px);\n  padding: 12px;\n  display: flex;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  background-color: #F2F0F4;\n  flex-direction: column;\n  height: 100%;\n  position: relative;\n  margin-right: 12px;\n  border-radius: 12px;\n  flex: 1;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .availableFeaturesListWrapper[_ngcontent-%COMP%] {\n  margin-top: 50px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .availableFeaturesListWrapper[_ngcontent-%COMP%]   .availableFeaturesList[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .availableFeaturesListWrapper[_ngcontent-%COMP%]   .availableFeaturesListItem[_ngcontent-%COMP%]   .availableFeaturesBtn[_ngcontent-%COMP%] {\n  border: none;\n  padding: 10px 18px;\n  border: 1px solid #554864;\n  border-radius: 64px;\n  background-color: #fff;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%] {\n  background-color: #fff;\n  border-radius: 8px;\n  padding: 12px;\n  width: 100%;\n  max-width: 740px;\n  margin: auto auto 40px auto;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .userInputWrapper[_ngcontent-%COMP%] {\n  background-color: #F2F0F4;\n  padding: 8px 12px;\n  border-radius: inherit;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .userInputWrapper[_ngcontent-%COMP%]   .uploadedFile[_ngcontent-%COMP%] {\n  padding: 9px 6px;\n  border-radius: inherit;\n  border: 1px solid #DBD6E1;\n  background-color: #EAE7EE;\n  width: fit-content;\n  display: flex;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .initialChatWrapper[_ngcontent-%COMP%]   .promptBox[_ngcontent-%COMP%]   .userInputControl[_ngcontent-%COMP%] {\n  width: 100%;\n  border: none;\n  resize: none;\n  border-radius: inherit;\n  padding: 8px 12px;\n  background-color: transparent;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .createThread[_ngcontent-%COMP%] {\n  font-size: 14px;\n  background-color: #574bfa;\n  color: white;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .letterHeader[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  background-color: #FAF9FB;\n  color: #A5666C;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .askAIHistoryWrapper[_ngcontent-%COMP%] {\n  height: calc(100% - 30px);\n  display: flex;\n  flex-direction: column;\n  flex: 0 0 290px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .askAIHistoryWrapper[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #A5666C;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .askAIHistoryWrapper[_ngcontent-%COMP%]   .chatHistoryList[_ngcontent-%COMP%] {\n  padding: 0;\n  list-style: none;\n  border: 1px solid #F2F0F4;\n  background-color: #FCFCFD;\n  border-radius: 12px;\n  overflow-y: auto;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .askAIHistoryWrapper[_ngcontent-%COMP%]   .chatHistoryList[_ngcontent-%COMP%]   .chatHistoryListItem[_ngcontent-%COMP%] {\n  padding: 12px;\n  border-bottom: 1px solid #F2F0F4;\n  position: relative;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .askAIHistoryWrapper[_ngcontent-%COMP%]   .chatHistoryList[_ngcontent-%COMP%]   .chatHistoryListItem[_ngcontent-%COMP%]:hover {\n  background-color: #F2F0F4;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .askAIHistoryWrapper[_ngcontent-%COMP%]   .chatHistoryList[_ngcontent-%COMP%]   .chatHistoryListItem[_ngcontent-%COMP%]   .moreOption[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  border: none;\n  background-color: transparent;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .askAIHistoryWrapper[_ngcontent-%COMP%]   .chatHistoryList[_ngcontent-%COMP%]   .charHistoryBtn[_ngcontent-%COMP%] {\n  border: none;\n  background-color: transparent;\n  width: 100%;\n  height: 100%;\n  text-align: left;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .askAiChatWrapper[_ngcontent-%COMP%]   .askAIHistoryWrapper[_ngcontent-%COMP%]   .clearAllHistory[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px;\n  text-align: center;\n  margin-bottom: 12px;\n  color: #DF3529;\n  background-color: #FAF9FB;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .user-message[_ngcontent-%COMP%] {\n  background-color: #5953ca;\n  align-self: flex-end;\n  border-radius: 10px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .system-message[_ngcontent-%COMP%] {\n  background-color: #f5f5f5;\n  color: #a5666c;\n  align-self: flex-start;\n  border-radius: 10px;\n  margin-right: 10px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .chat-messages-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%] {\n  padding: 10px;\n  border-radius: 15px;\n  word-wrap: break-word;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .user-message[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%] {\n  border-radius: 15px 15px 15px 0;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .system-message[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%] {\n  border-radius: 15px 15px 15px 0;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .closebutton[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -9px;\n  right: -10px;\n  background: none;\n  border: none;\n  cursor: pointer;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .closebutton[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 35px;\n  height: 35px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .chat-message[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  padding: 10px;\n  margin-bottom: 20px;\n  margin-left: auto;\n  width: fit-content;\n  padding: 12px 24px;\n  background-color: #FCECB2;\n  border-radius: 12px;\n  position: relative;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .chat-message.system-message[_ngcontent-%COMP%] {\n  margin-right: auto;\n  background-color: #fff;\n  margin-left: unset;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .chat-message.system-message[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  background: url("./media/askAI.svg") no-repeat;\n  display: block;\n  width: 40px;\n  height: 40px;\n  left: -40px;\n  bottom: 0;\n  z-index: 99;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .chat-message[_ngcontent-%COMP%]   .editMessageBTN[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: -40px;\n  left: 0;\n  z-index: 999;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .message-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .AI-avatar[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  margin-right: 10px;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .user-avatar[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  margin-right: 10px;\n  border-radius: 50%;\n  border: 1px solid gray;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .user-message[_ngcontent-%COMP%]   .message-text[_ngcontent-%COMP%] {\n  color: #000;\n  align-self: flex-end;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .system-message[_ngcontent-%COMP%]   .message-text[_ngcontent-%COMP%] {\n  color: #000;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .chat-messages-container[_ngcontent-%COMP%] {\n  overflow-y: auto;\n  margin-bottom: 15px;\n  padding: 60px;\n  width: 100%;\n}\n.askAiContainerOverlay[_ngcontent-%COMP%]   .askAiContainer[_ngcontent-%COMP%]   .go[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\ntextarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border: none;\n}\n.removeFocus[_ngcontent-%COMP%] {\n  outline: none;\n  border: none;\n}\n.thread-list[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {\n  background-color: #e0e0e0;\n  border: 0.5px solid #e0e0e0;\n  border-radius: 7px;\n}\n.selected-file[_ngcontent-%COMP%] {\n  width: 270px;\n  font-size: 10px;\n  color: #333;\n  overflow-x: auto;\n  overflow-y: auto;\n  height: 40px;\n}\n.fileUploadModalWrapper[_ngcontent-%COMP%] {\n  padding: 12px;\n  height: 100%;\n}\n.fileUploadModalWrapper[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.fileUploadModalWrapper[_ngcontent-%COMP%]   .fileUploadArea[_ngcontent-%COMP%] {\n  border: 1px dashed #AFA3BC;\n  background-color: #F2F0F4;\n  height: calc(100% - 40px);\n  position: relative;\n  display: flex;\n  justify-content: center;\n  flex-direction: column;\n  align-items: center;\n  border-radius: 12px;\n}\n.fileUploadModalWrapper[_ngcontent-%COMP%]   .fileUploadArea[_ngcontent-%COMP%]   .fileuploadControl[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  opacity: 0;\n  z-index: 999;\n}'] });
var AskAiComponent = _AskAiComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AskAiComponent, { className: "AskAiComponent", filePath: "src\\app\\shared\\components\\ask-ai\\ask-ai.component.ts", lineNumber: 25 });
})();

// src/app/doctor-conversation/doctor.conversation.component.ts
var _DoctorConversationComponent = class _DoctorConversationComponent {
};
_DoctorConversationComponent.\u0275fac = function DoctorConversationComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DoctorConversationComponent)();
};
_DoctorConversationComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorConversationComponent, selectors: [["app-doctor-conversation"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 10, vars: 0, consts: [[1, "doctorWrapper"], [1, "mainLayoutWrapper"], [1, "sideBar"], [1, "routerWrapper"], [1, "mobileSideBar"]], template: function DoctorConversationComponent_Template(rf, ctx) {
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorConversationComponent, { className: "DoctorConversationComponent", filePath: "src\\app\\doctor-conversation\\doctor.conversation.component.ts", lineNumber: 15 });
})();
export {
  DoctorConversationComponent
};
