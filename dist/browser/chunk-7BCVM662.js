import {
  ConfirmComponent
} from "./chunk-2GICYEBV.js";
import {
  MatDialog,
  ToasterService
} from "./chunk-6KKJVXVL.js";
import {
  AuthService
} from "./chunk-HMEL6CAM.js";
import {
  HttpClient,
  Router,
  environment
} from "./chunk-6I2U4332.js";
import {
  Component,
  Injectable,
  Subject,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext
} from "./chunk-BHQEO4K2.js";
import {
  __async
} from "./chunk-CIDBZ36H.js";

// src/app/shared/services/translation.service.ts
var _TranslationService = class _TranslationService {
  constructor() {
    this.TRANSLATION_HTML_API_URL = "https://translation.googleapis.com/language/translate/v2";
    this.GET_SUPPORTED_LANGUAGE = "https://translation.googleapis.com/language/translate/v2/languages";
    this.GET_LANGUAGE = "get-language";
    this.headers = {
      "X-goog-api-key": `${environment.GOOGLE_TRANSLATE_API_KEY}`
    };
    this.httpClient = inject(HttpClient);
  }
  getSupportedLangugae() {
    return this.httpClient.get(`${environment.url}${this.GET_LANGUAGE}`);
  }
  translate(payload) {
    return this.httpClient.post(this.TRANSLATION_HTML_API_URL, payload, { headers: this.headers });
  }
};
_TranslationService.\u0275fac = function TranslationService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TranslationService)();
};
_TranslationService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TranslationService, factory: _TranslationService.\u0275fac, providedIn: "root" });
var TranslationService = _TranslationService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TranslationService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/shared/components/session-out/session-out.component.ts
var _SessionOutComponent = class _SessionOutComponent {
  constructor() {
    this.commonService = inject(CommonService);
  }
};
_SessionOutComponent.\u0275fac = function SessionOutComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SessionOutComponent)();
};
_SessionOutComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SessionOutComponent, selectors: [["app-session-out"]], decls: 16, vars: 0, consts: [[1, "sessionOutWrapper"], [1, "btn", "closeBtn", 3, "click"], ["src", "assets/icons/close.svg"], [1, "headline-medium"], [1, "body-medium"], [1, "actionWrapper"], [1, "btn", "logoutCta", 3, "click"], [1, "mb-0", "body-medium"], [1, "btn", "continueSession", 3, "click"]], template: function SessionOutComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "button", 1);
    \u0275\u0275listener("click", function SessionOutComponent_Template_button_click_1_listener() {
      return ctx.commonService.continueSession();
    });
    \u0275\u0275element(2, "img", 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 3);
    \u0275\u0275text(4, "You will be logged out soon.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 4);
    \u0275\u0275text(6, "For your security, we log out automatically when ");
    \u0275\u0275element(7, "br");
    \u0275\u0275text(8, " you have not been active for a certain period of time.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 5)(10, "button", 6);
    \u0275\u0275listener("click", function SessionOutComponent_Template_button_click_10_listener() {
      return ctx.commonService.logoutIfInActive();
    });
    \u0275\u0275elementStart(11, "p", 7);
    \u0275\u0275text(12, "Log out now");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "button", 8);
    \u0275\u0275listener("click", function SessionOutComponent_Template_button_click_13_listener() {
      return ctx.commonService.continueSession();
    });
    \u0275\u0275elementStart(14, "p", 7);
    \u0275\u0275text(15, "Continue session");
    \u0275\u0275elementEnd()()()();
  }
}, styles: ["\n\n.sessionOutWrapper[_ngcontent-%COMP%] {\n  text-align: center;\n  position: relative;\n  max-width: 1140px;\n  border-radius: 8px;\n  padding: 24px;\n}\n.sessionOutWrapper[_ngcontent-%COMP%]   .closeBtn[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  right: 0;\n  z-index: 999;\n}\n.sessionOutWrapper[_ngcontent-%COMP%]   .actionWrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 24px;\n}\n.sessionOutWrapper[_ngcontent-%COMP%]   .actionWrapper[_ngcontent-%COMP%]   .logoutCta[_ngcontent-%COMP%] {\n  border: 1px solid #E3DFE7;\n  padding: 12px;\n  flex: 1;\n}\n.sessionOutWrapper[_ngcontent-%COMP%]   .actionWrapper[_ngcontent-%COMP%]   .continueSession[_ngcontent-%COMP%] {\n  background-color: #361B90;\n  color: #fff;\n  padding: 12px;\n  flex: 1;\n}"] });
var SessionOutComponent = _SessionOutComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SessionOutComponent, [{
    type: Component,
    args: [{ selector: "app-session-out", imports: [], template: '<div class="sessionOutWrapper">\r\n\r\n    <button class="btn closeBtn" (click)="commonService.continueSession()">\r\n        <img src="assets/icons/close.svg"/>\r\n    </button>\r\n\r\n    <p class="headline-medium">You will be logged out soon.</p>\r\n    <p class="body-medium">For your security, we log out automatically when <br> you have not been active for a certain period of time.</p>\r\n\r\n\r\n    <div class="actionWrapper">\r\n        <button class="btn logoutCta" (click)="commonService.logoutIfInActive()">\r\n        <p class="mb-0 body-medium">Log out now</p>\r\n        </button>\r\n        <button class="btn continueSession" (click)="commonService.continueSession()">\r\n            <p class="mb-0 body-medium">Continue session</p>\r\n        </button>\r\n    </div>\r\n</div>', styles: ["/* src/app/shared/components/session-out/session-out.component.scss */\n.sessionOutWrapper {\n  text-align: center;\n  position: relative;\n  max-width: 1140px;\n  border-radius: 8px;\n  padding: 24px;\n}\n.sessionOutWrapper .closeBtn {\n  position: absolute;\n  top: 0;\n  right: 0;\n  z-index: 999;\n}\n.sessionOutWrapper .actionWrapper {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 24px;\n}\n.sessionOutWrapper .actionWrapper .logoutCta {\n  border: 1px solid #E3DFE7;\n  padding: 12px;\n  flex: 1;\n}\n.sessionOutWrapper .actionWrapper .continueSession {\n  background-color: #361B90;\n  color: #fff;\n  padding: 12px;\n  flex: 1;\n}\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SessionOutComponent, { className: "SessionOutComponent", filePath: "src/app/shared/components/session-out/session-out.component.ts", lineNumber: 10 });
})();

// src/app/shared/services/common.service.ts
var _CommonService = class _CommonService {
  constructor() {
    this.activeRequests = 0;
    this.idlePreventRoutes = ["/login"];
    this.isLoading = signal(false);
    this.ongoingRequests = /* @__PURE__ */ new Set();
    this.$onCloseConfirm = new Subject();
    this.loaderMessage = signal("");
    this.isRecording = false;
    this.audioChunks = [];
    this.modalService = inject(MatDialog);
    this.translationService = inject(TranslationService);
    this.authService = inject(AuthService);
    this.router = inject(Router);
    this.toasterService = inject(ToasterService);
    this.http = inject(HttpClient);
    this.dialogService = inject(MatDialog);
    this.VERSION_STORE_URL = "store/web/version";
    this.VERSION_GET_URL = "get/web/version";
  }
  logoutOnIdle() {
    let time = null;
    let warningTimeout = null;
    let resetIntraction = null;
    const timeoutDuration = 6 * 60 * 60 * 1e3;
    const warningDuration = 1 * 60 * 60 * 1e3;
    let userActive = false;
    let mediaRecorder;
    const currentURL = this.router.url;
    if (this.idlePreventRoutes.includes(currentURL)) {
      return;
    }
    const showWarning = () => {
      if (!userActive) {
        this.dialogRef = this.dialogService.open(SessionOutComponent, {
          panelClass: "logout-modal"
        });
        resetIntraction = setTimeout(() => {
          this.dialogRef.close();
          logoutUser();
        }, 10 * 1e3);
      }
    };
    const logoutUser = () => {
      this.authService.logoutUser().subscribe(() => {
        stopIdleTimer();
        this.dialogRef.close();
        this.logoutIfInActive();
      });
    };
    const resetTimers = () => {
      if (mediaRecorder && mediaRecorder?.state === "recording") {
        this.toasterService.showToaster({
          title: "Notification",
          message: "Recording is in progress"
        }, "info-light");
        if (time)
          clearTimeout(time);
        if (warningTimeout)
          clearTimeout(warningTimeout);
        if (resetIntraction)
          clearTimeout(resetIntraction);
        return;
      }
      userActive = true;
      if (time)
        clearTimeout(time);
      if (warningTimeout)
        clearTimeout(warningTimeout);
      warningTimeout = setTimeout(() => {
        userActive = false;
        showWarning();
      }, timeoutDuration - warningDuration);
      time = setTimeout(logoutUser, timeoutDuration);
    };
    const manageEventListeners = (action) => {
      ["mousemove", "click", "keydown"].forEach((event) => {
        document[`${action}EventListener`](event, resetTimers);
      });
    };
    const startIdleTimer = () => {
      stopIdleTimer();
      manageEventListeners("add");
      resetTimers();
    };
    const stopIdleTimer = () => {
      if (time)
        clearTimeout(time);
      if (warningTimeout)
        clearTimeout(warningTimeout);
      manageEventListeners("remove");
    };
    startIdleTimer();
    return () => stopIdleTimer();
  }
  continueSession() {
    this.toasterService.showToaster({
      title: "Success",
      message: "Session continued successfully."
    }, "success-light");
    this.dialogRef.close();
  }
  logoutIfInActive() {
    this.modalService.closeAll();
    this.authService.logoutUser();
    this.authService.clearSessionData();
    this.authService.clearLocalStorage();
    this.router.navigateByUrl("login");
    window.location.href = "/login";
  }
  showLoader(requestId) {
    this.ongoingRequests.add(requestId);
    this.updateLoaderState();
  }
  hideLoader(requestId) {
    this.ongoingRequests.delete(requestId);
    this.updateLoaderState();
  }
  updateLoaderState() {
    this.isLoading.set(this.ongoingRequests.size > 0);
  }
  get AudioFile() {
    return this.audioURL;
  }
  reloadApplication() {
    window.location.reload();
  }
  parseLocalDate(targetDate) {
    return new Date(targetDate);
  }
  translateLanguage(objectsArray, targetLanguage, summaryBackup) {
    let collectionOfPromises = objectsArray.map((obj) => {
      const payload = {
        target: targetLanguage,
        q: [""]
      };
      const valuesToPush = [
        obj.transcript,
        obj.optimized_transcript,
        summaryBackup,
        ...obj.citation.map((citation) => citation.text)
      ];
      payload.q = valuesToPush;
      return this.translationService.translate(payload).toPromise().then((response) => {
        if (response) {
          const translations = response?.data?.translations;
          if (translations) {
            obj.translatedTranscript = translations[0]?.translatedText || null;
            obj.translatedOptimizedTranscript = translations[1]?.translatedText || null;
            obj.transaltedSummary = translations[2]?.translatedText || "No Data Available";
            obj.translatedCitation = obj.citation.map((citation, index) => {
              return { start: citation.start, text: translations[3 + index]?.translatedText || null };
            });
          }
        }
        return obj;
      }).catch((error) => {
        return obj;
      });
    });
    return collectionOfPromises;
  }
  openAlert(data) {
    const dialogRef = this.modalService.open(ConfirmComponent, {
      width: "400px",
      height: "auto",
      data,
      disableClose: true
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.$onCloseConfirm.next({ type: data?.type, confirmed: result });
      }
    });
  }
  padToTwoDigits(number) {
    return number.toString().padStart(2, "0");
  }
  getFormattedDateTime(date) {
    const now = new Date(date);
    const year = now.getFullYear();
    const month = this.padToTwoDigits(now.getMonth() + 1);
    const day = this.padToTwoDigits(now.getDate());
    const hours = this.padToTwoDigits(now.getHours());
    const minutes = this.padToTwoDigits(now.getMinutes());
    const seconds = this.padToTwoDigits(now.getSeconds());
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  }
  getLocaleDateFormat(date, options) {
    const convertedDate = new Date(date);
    return convertedDate.toLocaleString("en-US", options);
  }
  parseSOAPNoteDynamic(summaryNote) {
    const obj = {};
    const regex = /\*\*(.*?)\*\*/g;
    let currentKey = "";
    let currentObj = obj;
    const parts = summaryNote.split(/(\*\*.*?\*\*)/).filter(Boolean);
    parts.forEach((part) => {
      if (part.match(regex)) {
        currentKey = part.replace(/\*\*/g, "").trim();
        currentObj[currentKey] = "";
      } else {
        if (currentKey) {
          currentObj[currentKey] += part.trim();
        }
      }
    });
    return obj;
  }
  processCitations(timeString) {
    let formatedTime;
    const [hours, minute, seconds] = timeString.split(":").map(Number);
    if (hours || minute || seconds) {
      if (hours > 0) {
        formatedTime = `${hours}h ${minute}m ${seconds}s`;
      } else {
        formatedTime = `${minute}m ${seconds}s`;
      }
    } else {
      formatedTime = timeString;
    }
    return formatedTime;
  }
  convertFileObjectFromUrl(fileUrl) {
    return __async(this, null, function* () {
      const response = yield fetch(fileUrl);
      const blob = yield response.blob();
      const file = new File([blob], "retryAudioFile", { type: blob.type });
      return file;
    });
  }
  // Function to convert JSON data to CSV format
  convertToCSV(data) {
    const headers = Object.keys(data[0]);
    const csvRows = [headers.join(",")];
    for (const row of data) {
      const values = headers.map((header) => {
        const value = row[header];
        return `"${value}"`;
      });
      csvRows.push(values.join(","));
    }
    return csvRows.join("\n");
  }
  // Function to trigger CSV download
  downloadCSV(csvData, fileName) {
    const blob = new Blob([csvData], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.setAttribute("href", url);
    a.setAttribute("download", `${fileName}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
  // Function to be called when you want to export data
  exportDataToCSV(data, fileName) {
    const csvData = this.convertToCSV(data);
    this.downloadCSV(csvData, fileName);
  }
  // save web version 
  saveWebVersion(payload) {
    return this.http.post(`${environment.url}${this.VERSION_STORE_URL}`, payload);
  }
  // Get web Version
  getWebVersion() {
    return this.http.get(`${environment.url}${this.VERSION_GET_URL}`);
  }
  // delayUserResponse
  delayUserResponse() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve();
      }, 500);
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
  // helper function to fix invalid JSON to Valid JSON
  // 1. Single Quotes Instead of Double Quotes
  // 2. Missing Quotes Around Keys
  // 3. Trailing Commas
  // 4. Missing Closing Braces or Brackets
  // 5. Comments in JSON
  // 6. Invalid Nested Structures
  // 7. Unfixable JSON Structures
  handleAIResponse(aiResponse) {
    function isValidJSON(jsonString) {
      try {
        JSON.parse(jsonString);
        return true;
      } catch {
        return false;
      }
    }
    function sanitizeJSON(jsonString) {
      let sanitized2 = jsonString;
      sanitized2 = sanitized2.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, "");
      sanitized2 = sanitized2.replace(/'([^']*?)'/g, '"$1"');
      sanitized2 = sanitized2.replace(/([{,]\s*)([a-zA-Z0-9_]+)(\s*:)/g, '$1"$2"$3');
      sanitized2 = sanitized2.replace(/,(\s*[}\]])/g, "$1");
      return sanitized2;
    }
    function fixMissingBracesOrBrackets(jsonString) {
      const stack = [];
      const braceMap = { "{": "}", "[": "]" };
      const openers = Object.keys(braceMap);
      const closers = Object.values(braceMap);
      for (const char of jsonString) {
        if (openers.includes(char)) {
          stack.push(char);
        } else if (closers.includes(char)) {
          if (stack.length === 0 || braceMap[stack.pop()] !== char) {
            return null;
          }
        }
      }
      let missingClosures = "";
      while (stack.length > 0) {
        missingClosures += braceMap[stack.pop()];
      }
      return jsonString + missingClosures;
    }
    if (isValidJSON(aiResponse)) {
      return JSON.parse(aiResponse);
    }
    const sanitized = sanitizeJSON(aiResponse);
    if (isValidJSON(sanitized)) {
      return JSON.parse(sanitized);
    }
    const fixed = fixMissingBracesOrBrackets(sanitized);
    if (fixed && isValidJSON(fixed)) {
      return JSON.parse(fixed);
    }
    console.error("Unable to parse AI response:", aiResponse);
    return { error: "Invalid JSON structure", rawResponse: aiResponse };
  }
  parseOptimizeTranscriptForSave(optimizeTranscript) {
    let payload;
    if (optimizeTranscript.length) {
      payload = optimizeTranscript.map((item) => {
        return {
          start: item.start,
          text: item.text.changingThisBreaksApplicationSecurity?.replaceAll(/<span[^>]*?>/g, "").replaceAll(/<\/span>/g, "").trim()
        };
      });
      return payload;
    }
    return void 0;
  }
};
_CommonService.\u0275fac = function CommonService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CommonService)();
};
_CommonService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CommonService, factory: _CommonService.\u0275fac, providedIn: "root" });
var CommonService = _CommonService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CommonService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  TranslationService,
  CommonService
};
