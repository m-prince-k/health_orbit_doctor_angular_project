import {
  HttpClient,
  environment
} from "./chunk-RGVM6YLI.js";
import {
  BehaviorSubject,
  inject,
  signal,
  ɵɵdefineInjectable
} from "./chunk-5IRMTUZH.js";

// src/app/shared/services/conversation.service.ts
var _ConversationService = class _ConversationService {
  constructor() {
    this.patientRegTotalSteps = signal(10);
    this.startstep = signal(1);
    this.userResponse$ = signal("");
    this.botResponse$ = signal("");
    this.userChoice$ = signal("");
    this.conversationMessage$ = signal([]);
    this.patientId$ = signal("");
    this.conversationType = signal("");
    this.existingPatientDetails$ = signal({});
    this.patientDetails$ = signal({});
    this.doctorDetails$ = signal({});
    this.showSummary$ = signal(false);
    this.createSummary$ = signal(false);
    this.selectedLangugae = signal("");
    this.selectConversation$ = signal(1);
    this.currentActiveTab$ = new BehaviorSubject("transcript");
    this.isTranslate = signal(true);
    this.isSummaryCreated = signal(false);
    this.summaryCreatedData$ = signal(null);
    this.disableControl$ = signal(false);
    this.startNewSession$ = signal("0");
    this.inputLanguage$ = signal("en-US");
    this.socketModalUsed$ = signal(0);
    this.httpClient = inject(HttpClient);
    this.ADD_Patient_URL = "add-patient-detail";
    this.Fetch_Patient = "fetch-patient";
    this.Fetch_Conversation = "fetch-conversation";
    this.Generate_Transcript = "generate-transcript";
    this.OPTIMISE_TRANSCRIPT = "optimize-transcript";
    this.Generate_Summary = "generate-summary";
    this.patient_session = "fetch-patient-session";
    this.generate_codes = "generate-codes";
    this.all_consultations = "consultations";
    this.all_consultations_detail = "get-consultation";
    this.session_data = "sessions";
    this.fetch_all_patient = "fetch-all-patient";
    this.process_highlight = "process-highlight";
    this.update_details = "profile/update";
    this.update_password_Details = "profile/update-password";
    this.language_setting = "profile/other-setting";
    this.fetch_setting_details = "profile";
    this.save_cookies = "save-cookie";
    this.start_consultation = "patient/separate-consultation";
    this.template_url = "df/";
    this.refer_letter = "referral-letter";
    this.fetchAdminSdetting = "app-settings";
    this.postAdmin_appSetting = "app-settings";
    this.save_edit_summary = "edit-summary";
  }
  addPatient(payload) {
    return this.httpClient.post(`${environment.url}${this.ADD_Patient_URL}`, payload);
  }
  searchPatient(payload) {
    return this.httpClient.post(`${environment.url}${this.Fetch_Patient}`, payload);
  }
  fetchConversation(payload) {
    return this.httpClient.post(`${environment.url}${this.Fetch_Conversation}`, payload);
  }
  generateTranscript(payload) {
    return this.httpClient.post(`${environment.url}${this.Generate_Transcript}`, payload);
  }
  optimiseTranscript(payload) {
    return this.httpClient.post(`${environment.url}${this.OPTIMISE_TRANSCRIPT}`, payload);
  }
  createSummary(payload) {
    return this.httpClient.post(`${environment.url}${this.Generate_Summary}`, payload);
  }
  patientSession(payload) {
    return this.httpClient.post(`${environment.url}${this.patient_session}`, payload);
  }
  generateCodes(payload) {
    return this.httpClient.post(`${environment.url}${this.generate_codes}`, payload);
  }
  getAllConsultation(payload) {
    return this.httpClient.post(`${environment.url}${this.all_consultations}`, payload);
  }
  getAllConsultationDetail(id) {
    return this.httpClient.get(`${environment.url}${this.all_consultations_detail}/${id}`);
  }
  getSessionData(payload) {
    return this.httpClient.post(`${environment.url}${this.session_data}`, payload);
  }
  getAllPatient(payload) {
    return this.httpClient.post(`${environment.url}${this.fetch_all_patient}`, payload);
  }
  updateDetails(payload) {
    return this.httpClient.post(`${environment.url}${this.update_details}`, payload);
  }
  updatePasswordDetails(payload) {
    return this.httpClient.post(`${environment.url}${this.update_password_Details}`, payload);
  }
  updateLanguageSetting(payload) {
    return this.httpClient.post(`${environment.url}${this.language_setting}`, payload);
  }
  fetchSettingDetails() {
    return this.httpClient.get(`${environment.url}${this.fetch_setting_details}`);
  }
  saveCookies(payload) {
    return this.httpClient.post(`${environment.url}${this.save_cookies}`, payload);
  }
  processHighlightCitation(transciptionId) {
    const payload = {
      id: transciptionId
    };
    return this.httpClient.post(`${environment.url}${this.process_highlight}`, payload);
  }
  startConsultation(payload) {
    return this.httpClient.post(`${environment.url}${this.start_consultation}`, payload);
  }
  pdfTemplate(transciptionId, prompId) {
    return this.httpClient.get(`${environment.url}${this.template_url}${transciptionId}/${prompId}`);
  }
  saveEditSummary(payload) {
    return this.httpClient.post(`${environment.url}${this.save_edit_summary}`, payload);
  }
  refereLetter(payload) {
    return this.httpClient.post(`${environment.url}${this.refer_letter}`, payload);
  }
  appSettingUpdate(payload) {
    return this.httpClient.post(`${environment.url}${this.postAdmin_appSetting}`, payload);
  }
  appSettingFetch() {
    return this.httpClient.get(`${environment.url}${this.fetchAdminSdetting}`);
  }
  getResultBasedOnTaskId(payload) {
    return this.httpClient.post(`${environment.url}getFileDataUsingTaskId`, payload);
  }
};
_ConversationService.\u0275fac = function ConversationService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ConversationService)();
};
_ConversationService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ConversationService, factory: _ConversationService.\u0275fac, providedIn: "root" });
var ConversationService = _ConversationService;

export {
  ConversationService
};
