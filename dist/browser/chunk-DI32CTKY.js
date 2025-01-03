import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
  MatIcon,
  MatIconModule,
  ToasterService
} from "./chunk-B2CTN77N.js";
import {
  AuthService
} from "./chunk-FIL5LHZH.js";
import {
  HttpClient,
  Router,
  environment
} from "./chunk-RGVM6YLI.js";
import {
  BehaviorSubject,
  Subject,
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-5IRMTUZH.js";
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

// src/app/shared/components/confirm/confirm.component.ts
var _ConfirmComponent = class _ConfirmComponent {
  constructor(confirmData) {
    this.confirmData = confirmData;
    this.dialogRef = inject(MatDialogRef, { optional: true });
  }
  ngOnInit() {
  }
  closeModel(value) {
    this.dialogRef?.close(value);
  }
};
_ConfirmComponent.\u0275fac = function ConfirmComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ConfirmComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA, 8));
};
_ConfirmComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConfirmComponent, selectors: [["app-confirm"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 21, vars: 1, consts: [[1, "confirm-alt"], [1, "close", 3, "click"], [1, "info"], [1, "message"], [1, "action"], [1, "calcel", 3, "click"], [1, "delete", 3, "click"]], template: function ConfirmComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "mat-icon", 1);
    \u0275\u0275listener("click", function ConfirmComponent_Template_mat_icon_click_1_listener() {
      return ctx.closeModel(false);
    });
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 2)(4, "span")(5, "mat-icon");
    \u0275\u0275text(6, "info");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 3)(8, "h2");
    \u0275\u0275text(9);
    \u0275\u0275elementStart(10, "p");
    \u0275\u0275text(11, "This action cannot be undone.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 4)(13, "button", 5);
    \u0275\u0275listener("click", function ConfirmComponent_Template_button_click_13_listener() {
      return ctx.closeModel(false);
    });
    \u0275\u0275elementStart(14, "mat-icon");
    \u0275\u0275text(15, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275text(16, " Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 6);
    \u0275\u0275listener("click", function ConfirmComponent_Template_button_click_17_listener() {
      return ctx.closeModel(true);
    });
    \u0275\u0275elementStart(18, "mat-icon");
    \u0275\u0275text(19, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275text(20, " Delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(' Are you sure you want to delete this "', ctx.confirmData.name, '" ? ');
  }
}, dependencies: [MatIconModule, MatIcon], styles: ["\n\n.confirm-alt[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  position: relative;\n}\n.confirm-alt[_ngcontent-%COMP%]   .close[_ngcontent-%COMP%] {\n  position: absolute;\n  border-radius: 2px;\n  transition: all ease 0.5s;\n  top: 6px;\n  right: 6px;\n}\n.confirm-alt[_ngcontent-%COMP%]   .close[_ngcontent-%COMP%]:hover {\n  color: rgba(255, 0, 0, 0.8);\n  background-color: rgba(255, 0, 0, 0.349);\n  cursor: pointer;\n}\n.confirm-alt[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.confirm-alt[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: rgba(255, 0, 0, 0.1294117647);\n  padding: 7px 7px 1px 8px;\n  border-radius: 50%;\n}\n.confirm-alt[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 36px;\n  width: 36px;\n  height: 36px;\n  color: rgba(244, 67, 54, 0.9215686275);\n}\n.confirm-alt[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%] {\n  margin: 20px 0px;\n  text-align: center;\n}\n.confirm-alt[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.confirm-alt[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.confirm-alt[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 4px 8px;\n  border: 1px solid;\n  border-radius: 4px;\n  font-size: 14px;\n}\n.confirm-alt[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  margin-right: 6px;\n}\n.confirm-alt[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .calcel[_ngcontent-%COMP%] {\n  transition: all ease 0.5s;\n  background-color: #fff;\n  color: grey;\n  border-color: grey;\n}\n.confirm-alt[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .calcel[_ngcontent-%COMP%]:hover {\n  background-color: grey;\n  color: #fff;\n}\n.confirm-alt[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%] {\n  transition: all ease 0.5s;\n  background-color: #fff;\n  color: red;\n  border-color: red;\n}\n.confirm-alt[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]   .delete[_ngcontent-%COMP%]:hover {\n  background-color: red;\n  color: #fff;\n}"] });
var ConfirmComponent = _ConfirmComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConfirmComponent, { className: "ConfirmComponent", filePath: "src\\app\\shared\\components\\confirm\\confirm.component.ts", lineNumber: 16 });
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
_SessionOutComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SessionOutComponent, selectors: [["app-session-out"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 16, vars: 0, consts: [[1, "sessionOutWrapper"], [1, "btn", "closeBtn", 3, "click"], ["src", "assets/icons/close.svg"], [1, "headline-medium"], [1, "body-medium"], [1, "actionWrapper"], [1, "btn", "logoutCta", 3, "click"], [1, "mb-0", "body-medium"], [1, "btn", "continueSession", 3, "click"]], template: function SessionOutComponent_Template(rf, ctx) {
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SessionOutComponent, { className: "SessionOutComponent", filePath: "src\\app\\shared\\components\\session-out\\session-out.component.ts", lineNumber: 11 });
})();

// src/app/shared/services/common.service.ts
var _CommonService = class _CommonService {
  constructor() {
    this.activeRequests = 0;
    this.idlePreventRoutes = ["/login"];
    this.isLoading = new BehaviorSubject(false);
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
      console.log("True");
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
  showLoader() {
    this.activeRequests++;
    if (this.activeRequests === 1) {
      return this.isLoading.next(true);
    }
  }
  hideLoader() {
    this.activeRequests = Math.max(0, this.activeRequests - 1);
    if (this.activeRequests === 0) {
      return this.isLoading.next(false);
    }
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
    const [minutes, seconds] = timeString.split(":").map(Number);
    const totalTime = minutes + seconds / 60;
    const cminutes = Math.floor(totalTime);
    const mseconds = Math.round((totalTime - minutes) * 60);
    return `${cminutes}m:${mseconds}s`;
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
};
_CommonService.\u0275fac = function CommonService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CommonService)();
};
_CommonService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CommonService, factory: _CommonService.\u0275fac, providedIn: "root" });
var CommonService = _CommonService;

export {
  TranslationService,
  CommonService
};
