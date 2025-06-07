import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-BHQEO4K2.js";

// src/app/shared/services/pendo.service.ts
var _PendoService = class _PendoService {
  constructor() {
  }
  checkPendo() {
    return typeof pendo !== void 0 || typeof pendo !== null;
  }
  initializePendo() {
    if (this.checkPendo()) {
      pendo.initialize();
    }
  }
  sendMetaData(user) {
    if (this.checkPendo() && user) {
      pendo.updateOptions({
        visitor: {
          id: user.id,
          // Required: id of the logged-in user
          email: user.email,
          // Optional: email of the logged-in user
          full_name: user.full_name,
          role: user.role
          // Optional: name of the logged-in user
        },
        account: {
          id: user.organization_id || "Individual User",
          // Required: id of the account associated with the user
          name: user.created_by || "Individual User"
          // Optional: name of the account
        }
      });
    }
  }
  clearSession() {
    pendo.clearSession();
  }
};
_PendoService.\u0275fac = function PendoService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PendoService)();
};
_PendoService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PendoService, factory: _PendoService.\u0275fac, providedIn: "root" });
var PendoService = _PendoService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PendoService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  PendoService
};
