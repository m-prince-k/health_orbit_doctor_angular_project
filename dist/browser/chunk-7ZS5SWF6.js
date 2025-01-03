import {
  HttpClient
} from "./chunk-RGVM6YLI.js";
import {
  inject,
  signal,
  ɵɵdefineInjectable
} from "./chunk-5IRMTUZH.js";

// src/app/shared/components/ask-ai/ask-ai.service.ts
var _AskAiService = class _AskAiService {
  constructor() {
    this.isOpenASKAI = signal(false);
    this.isShowAskAi = signal(false);
    this.httpClient = inject(HttpClient);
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
    return this.httpClient.get(`${this.base}/api/threads/?doctor_id=${id}`);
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

export {
  AskAiService
};
