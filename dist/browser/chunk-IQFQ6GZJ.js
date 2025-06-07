import {
  CommonService
} from "./chunk-7BCVM662.js";
import {
  HttpClient,
  environment
} from "./chunk-6I2U4332.js";
import {
  Injectable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-BHQEO4K2.js";

// src/app/shared/services/patient.service.ts
var _PatientService = class _PatientService {
  constructor() {
    this.CREATE_PATIENT_URL = "patient/add";
    this.GENERATE_TRANSCRIPT_URL = "patient/generate-transcript";
    this.PATIENT_LIST = "patients";
    this.PROMPTS_LIST = "prompts";
    this.PROMPTS_DATA = "get-prompt-data";
    this.GENERATE_SUMMARY_URL = "user/generateSummary";
    this.GET_TOTAL = "get-total";
    this.OPTIMISE_TRANSCRIPT = "optimize-transcript";
    this.GENERATE_CODES = "generate-codes";
    this.REVIEW_CODE = "review-save";
    this.DOWNLOAD_REPORT = "get-report";
    this.ADD_CODES = "save-new-codes";
    this.GET_FEATURES_LIST = "user-feature";
    this.PATIENT_ADD_NOTES = "patient/add-notes";
    this.PATIENT_FETCH = "patient/fetch";
    this.REMOVE_PATIENT = "remove-patient";
    this.remove_notes = "delete-note";
    this.fetchPatientHistory = "fetch-patient/medical-history";
    this.postPatientHistory = "patient/medical-history";
    this.http = inject(HttpClient);
    this.loaderService = inject(CommonService);
  }
  getFeaturesList(doctorId) {
    return this.http.get(`${environment.url}${this.GET_FEATURES_LIST}${doctorId ? `/${doctorId}` : ""}`);
  }
  getTotalCount() {
    return this.http.get(`${environment.url}${this.GET_TOTAL}`);
  }
  createPatient(payload) {
    const formData = new FormData();
    formData.append("patient_name", payload.patientName);
    formData.append("patient_id", payload.patientId);
    formData.append("audio_file", payload.audioFile);
    formData.append("type_id", payload.type_id);
    formData.append("prompt_id", payload.promptId);
    formData.append("language", payload.language);
    formData.append("session_type", payload.session_type);
    formData.append("conversation_type", payload.conversation_type);
    this.loaderService.loaderMessage.set("Generating Transcript");
    return this.http.post(`${environment.url}${this.CREATE_PATIENT_URL}`, formData);
  }
  generateTranscript(payload) {
    const formData = new FormData();
    formData.append("patient_id", payload.patientId);
    formData.append("audio_file", payload.audioFile);
    return this.http.post(`${environment.url}${this.GENERATE_TRANSCRIPT_URL}`, formData);
  }
  generateSummary(payload) {
    return this.http.post(`${environment.url}${this.GENERATE_SUMMARY_URL}`, payload);
  }
  retrievePatientHistory(payload, patientId) {
    const formData = new FormData();
    formData.append("key", payload);
    return this.http.post(`${environment.url}${this.PATIENT_LIST}${patientId ? `/${patientId}` : ""}`, payload);
  }
  retrievePrompts(payload) {
    return this.http.post(`${environment.url}${this.PROMPTS_LIST}`, payload);
  }
  optimiseTranscript(payload) {
    return this.http.post(`${environment.url}${this.OPTIMISE_TRANSCRIPT}`, payload);
  }
  generateCode(payload) {
    return this.http.post(`${environment.url}${this.GENERATE_CODES}`, payload);
  }
  reviewPatient(payload) {
    return this.http.post(`${environment.url}${this.REVIEW_CODE}`, payload);
  }
  downloadReport(patientId) {
    return this.http.get(`${environment.url}${this.DOWNLOAD_REPORT}${patientId ? `/${patientId}` : ""}`, {
      headers: {
        "Content-Type": "application/pdf"
      }
    });
  }
  addNewCodes(payload) {
    return this.http.post(`${environment.url}${this.ADD_CODES}`, payload);
  }
  getPromptData(payload) {
    return this.http.post(`${environment.url}${this.PROMPTS_DATA}`, payload);
  }
  addNotes(payload) {
    return this.http.post(`${environment.url}${this.PATIENT_ADD_NOTES}`, payload);
  }
  fetchPatientData(payload) {
    return this.http.post(`${environment.url}${this.PATIENT_FETCH}`, payload);
  }
  removePatient(payload) {
    return this.http.post(`${environment.url}${this.REMOVE_PATIENT}`, payload);
  }
  removeNotes(payload) {
    return this.http.post(`${environment.url}${this.remove_notes}`, payload);
  }
  // removeNotes(payload: any) {
  //   // return this.http.post(`${environment.url}${this.remove_notes}`, payload);
  //   return this.http.post(
  //     `${'https://api.healthorbit.ai/api/'}${this.remove_notes}`,
  //     payload
  //   );
  //   // https://api.healthorbit.ai/api/v1/
  // }
  getPastMedicalHistory(payload) {
    return this.http.post(`${environment.url}${this.fetchPatientHistory}`, payload);
  }
  postMedicalHistory(payload) {
    return this.http.post(`${environment.url}${this.postPatientHistory}`, payload);
  }
};
_PatientService.\u0275fac = function PatientService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PatientService)();
};
_PatientService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PatientService, factory: _PatientService.\u0275fac, providedIn: "root" });
var PatientService = _PatientService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PatientService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  PatientService
};
