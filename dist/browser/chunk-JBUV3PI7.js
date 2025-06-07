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

// src/app/template-management/template.service.ts
var _TemplateService = class _TemplateService {
  constructor() {
    this.createTemplateURL = "templates/create";
    this.fetchTemplates = "templates/access";
    this.templateStatus = "templates/visibility";
    this.DELETE_TEMPLATE = "templates/delete";
    this.templatepreview = "templates/preview";
    this.templatePagination = "templates/summary-template-access";
    this.edit_Template = "templates/edit";
    this.http = inject(HttpClient);
  }
  createTemplate(payload) {
    return this.http.post(`${environment.url}${this.createTemplateURL}`, payload);
  }
  editTemplate(payload) {
    return this.http.post(`${environment.url}${this.edit_Template}`, payload);
  }
  fetchTemplateList(page = 1, pageSize) {
    return this.http.get(`${environment.url}${this.fetchTemplates}?page=${page}&per_page=${pageSize}`);
  }
  fetchTemplateWithoutPagination() {
    return this.http.get(`${environment.url}${this.templatePagination}`);
  }
  fetchTemplateSearched(searchKey = "") {
    return this.http.get(`${environment.url}${this.fetchTemplates}?search_key=${encodeURIComponent(searchKey)}`);
  }
  setTemplateStatus(payload) {
    return this.http.post(`${environment.url}${this.templateStatus}`, payload);
  }
  deleteTemplate(payload) {
    return this.http.post(`${environment.url}${this.DELETE_TEMPLATE}`, { template_id: payload });
  }
  getTemplatePreview(templateId) {
    return this.http.get(`${environment.url}${this.templatepreview}/${templateId}`);
  }
};
_TemplateService.\u0275fac = function TemplateService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TemplateService)();
};
_TemplateService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TemplateService, factory: _TemplateService.\u0275fac, providedIn: "root" });
var TemplateService = _TemplateService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TemplateService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  TemplateService
};
