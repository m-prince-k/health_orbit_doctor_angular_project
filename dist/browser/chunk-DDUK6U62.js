import {
  HttpClient
} from "./chunk-6I2U4332.js";
import {
  Injectable,
  inject,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-BHQEO4K2.js";

// src/app/shared/enum/askAI.ts
var USERCHOICE;
(function(USERCHOICE2) {
  USERCHOICE2["YES"] = "Yes, Proceed!";
  USERCHOICE2["NO"] = "No, Add more details";
})(USERCHOICE || (USERCHOICE = {}));
var ASKAI_TYPE;
(function(ASKAI_TYPE2) {
  ASKAI_TYPE2["patientContext"] = "patient Context";
  ASKAI_TYPE2["globalContext"] = "global Context";
})(ASKAI_TYPE || (ASKAI_TYPE = {}));
var ASKAIFEATURES;
(function(ASKAIFEATURES2) {
  ASKAIFEATURES2["REFERRALLETTER"] = "Referral Letter";
  ASKAIFEATURES2["CORONERrEPORT"] = "Coroner Report";
  ASKAIFEATURES2["DISCHARGESUMMARY"] = "Discharge Summary";
})(ASKAIFEATURES || (ASKAIFEATURES = {}));

// src/app/shared/components/ask-ai/ask-ai.service.ts
var _AskAiService = class _AskAiService {
  constructor() {
    this.isOpenASKAI = signal(false);
    this.isShowAskAi = signal(false);
    this.patientDetails$ = signal(null);
    this.httpClient = inject(HttpClient);
    this.context = ASKAI_TYPE;
    this.askAIContext$ = signal(this.context.globalContext);
    this.activeSessionId$ = signal(0);
    this.isTabEnable$ = signal(false);
    this.base = "https://rag.healthorbit.ai";
    this.Generate_Refer_letter = "upload_and_query";
    this.userChoice$ = signal("");
    this.askAiChatProcesss = signal([]);
    this.chatThreadMessage = signal([
      {
        type: null,
        message: null,
        isLoading: false
      }
    ]);
  }
  closeAskAi() {
    this.isOpenASKAI.update((isAskAiOpen) => isAskAiOpen = false);
  }
  toggleAskAi() {
    this.isOpenASKAI.update((isAskAiopen) => isAskAiopen = !isAskAiopen);
  }
  uploadFilesAndQuery(payload, threadId) {
    return this.httpClient.post(`${this.base}/api/threads/${threadId}/continue-chat/`, payload);
  }
  uploadQueryWithoutFile(payload, threadId) {
    return this.httpClient.post(`${this.base}/api/threads/${threadId}/query/`, payload);
  }
  createThread(payload) {
    return this.httpClient.post(`${this.base}/api/threads/`, payload, {
      headers: { "Content-Type": "application/json" }
    });
  }
  getThread(id) {
    return this.httpClient.get(`${this.base}/api/threads/?doctor_id=${id}}`);
  }
  deleteThread(thread_id) {
    return this.httpClient.delete(`${this.base}/api/threads/${thread_id}/`, {
      headers: { Accept: "application/json" }
    });
  }
  createCorneryReport(payload) {
    return this.httpClient.post(`${this.base}/api/api/upload_and_query/`, payload);
  }
  sendOnlyQuery(payload) {
    return this.httpClient.post(`${this.base}/api/api/query/`, payload);
  }
  sendPatientQuery(payload) {
    return this.httpClient.post(`${this.base}/api/api/doctor-query/`, payload);
  }
  generateReferalLetter(payload) {
    return this.httpClient.post(`${this.base}/api/api/referral-summary/`, payload, {
      headers: { "Content-Type": "application/json" }
    });
  }
  generateDischargeSummary(payload) {
    return this.httpClient.post(`${this.base}/api/api/discharge-summary/ `, payload, {
      headers: { "Content-Type": "application/json" }
    });
  }
  saveThread(threadId, payload) {
    return this.httpClient.post(`${this.base}/api/threads/${threadId}/text-question-answer`, payload);
  }
};
_AskAiService.\u0275fac = function AskAiService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AskAiService)();
};
_AskAiService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AskAiService, factory: _AskAiService.\u0275fac, providedIn: "root" });
var AskAiService = _AskAiService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AskAiService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  USERCHOICE,
  ASKAI_TYPE,
  ASKAIFEATURES,
  AskAiService
};
