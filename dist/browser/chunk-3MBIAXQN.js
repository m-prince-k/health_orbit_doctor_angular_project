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

// src/app/shared/services/doctor.service.ts
var _DoctorService = class _DoctorService {
  constructor() {
    this.CREATE_DOCTOR_URL = "user/add";
    this.UPDATE_DOCTOR_URL = "user/update";
    this.USER_LIST_URL = "users";
    this.SPECIALIZATION_URL = "specializations";
    this.PROMPT_LIST = "prompts";
    this.PROMPT_LIST_ORG = "get-prompt-data";
    this.ADD_PROMPT = "prompts/add";
    this.GETSTATS = "get-stats";
    this.CREATESPECIALIZATION = "specialization/add";
    this.UPDATESPECIALIZATION = "specialization/update";
    this.DELETESPECIALIZATION = "specialization/delete";
    this.UPDATE_PROMPT = "prompts/update";
    this.PROMPT_TYPE = "prompt-type";
    this.ENABLEDISABLE = "prompts/toggle";
    this.SPECIALIZATION_ENABLE_DISABLE = "specialization/toggle";
    this.ORGANIZATION_ENABLE_DISABLE = "organization/toggle";
    this.FEATURE_LIST = "features";
    this.DOCTOR_REPORT = "doctor-report";
    this.FETCH_MODAL = "all-model";
    this.STORE_MODAL = "store/model";
    this.GET_SAVE_MODAL = "model";
    this.httpClient = inject(HttpClient);
  }
  createUser(payload) {
    return this.httpClient.post(`${environment.url}${this.CREATE_DOCTOR_URL}`, payload);
  }
  updateUser(payload, id) {
    return this.httpClient.post(`${environment.url}${this.UPDATE_DOCTOR_URL}${id ? `/${id}` : ""}`, payload);
  }
  retrieveDoctorHistory(payload, patientId) {
    const formData = new FormData();
    formData.append("key", payload);
    return this.httpClient.post(`${environment.url}${this.USER_LIST_URL}${patientId ? `/${patientId}` : ""}`, payload);
  }
  retrievePromptList(payload) {
    return this.httpClient.post(`${environment.url}${this.PROMPT_LIST}`, payload);
  }
  retrievePromptforOrg(payload) {
    return this.httpClient.post(`${environment.url}${this.PROMPT_LIST_ORG}`, payload);
  }
  createPrompt(payload) {
    return this.httpClient.post(`${environment.url}${this.ADD_PROMPT}`, payload);
  }
  updatePrompt(promptId, payload) {
    return this.httpClient.post(`${environment.url}${this.UPDATE_PROMPT}${promptId ? `/${promptId}` : ""}`, payload);
  }
  retrievePromptType() {
    return this.httpClient.get(`${environment.url}${this.PROMPT_TYPE}`);
  }
  retrieveSpecialization(payload, id) {
    return this.httpClient.post(`${environment.url}${this.SPECIALIZATION_URL}${id ? id : ""}`, payload);
  }
  createSpecialization(payload) {
    return this.httpClient.post(`${environment.url}${this.CREATESPECIALIZATION}`, payload);
  }
  updateSpecialization(payload, id) {
    return this.httpClient.patch(`${environment.url}${this.UPDATESPECIALIZATION}/${id}`, payload);
  }
  deleteSpecialization(id) {
    return this.httpClient.delete(`${environment.url}${this.DELETESPECIALIZATION}/${id}`);
  }
  getChartData() {
    return this.httpClient.get(`${environment.url}${this.GETSTATS}`);
  }
  enableDisable(id, payload) {
    return this.httpClient.post(`${environment.url}${this.ENABLEDISABLE}/${id}`, payload);
  }
  getFeatures(payload, id) {
    return this.httpClient.post(`${environment.url}${this.FEATURE_LIST}${id ? `/${id}` : ""}`, payload);
  }
  specializationEnableDisable(id, payload) {
    return this.httpClient.patch(`${environment.url}${this.SPECIALIZATION_ENABLE_DISABLE}/${id}`, payload);
  }
  organizationEnableDisable(id, payload) {
    return this.httpClient.patch(`${environment.url}${this.ORGANIZATION_ENABLE_DISABLE}/${id}`, payload);
  }
  downloadDoctorReport() {
    return this.httpClient.get(`${environment.url}${this.DOCTOR_REPORT}`);
  }
  fetchSavedModal() {
    return this.httpClient.get(`${environment.url}${this.GET_SAVE_MODAL}`);
  }
  fetchAIModal() {
    return this.httpClient.get(`${environment.url}${this.FETCH_MODAL}`);
  }
  storeModal(payload) {
    return this.httpClient.post(`${environment.url}${this.STORE_MODAL}`, payload);
  }
};
_DoctorService.\u0275fac = function DoctorService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DoctorService)();
};
_DoctorService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DoctorService, factory: _DoctorService.\u0275fac, providedIn: "root" });
var DoctorService = _DoctorService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  DoctorService
};
