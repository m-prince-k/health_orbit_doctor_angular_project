import {
  ɵɵdefinePipe
} from "./chunk-5IRMTUZH.js";

// src/app/shared/pipe/initials.pipe.ts
var _InitialsPipe = class _InitialsPipe {
  transform(value) {
    if (!value)
      return "";
    const parts = value.split(" ");
    if (parts.length > 1) {
      const firstNameInitial = parts[0].charAt(0).toUpperCase();
      const lastNameInitial = parts[parts.length - 1].charAt(0).toUpperCase();
      return firstNameInitial + lastNameInitial;
    } else {
      return parts[0].charAt(0).toUpperCase();
    }
  }
};
_InitialsPipe.\u0275fac = function InitialsPipe_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _InitialsPipe)();
};
_InitialsPipe.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "initials", type: _InitialsPipe, pure: true, standalone: true });
var InitialsPipe = _InitialsPipe;

export {
  InitialsPipe
};
