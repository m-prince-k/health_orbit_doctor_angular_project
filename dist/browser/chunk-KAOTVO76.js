// src/app/shared/regex-pattern.ts
var EMAIL_REGEX = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
var SPECHAR = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;
var UP = /[A-Z]/;
var LOW = /[a-z]/;
var NUM = /[0-9]/;

// src/app/shared/Validators/Validators.ts
var emailValidator = (control) => {
  const regularExp = EMAIL_REGEX;
  let cValue = control.value;
  cValue = (cValue || "").toString().trim();
  if (!cValue)
    return { required: true };
  return regularExp.test(cValue) ? null : {
    email: true
  };
};
var passStrenValidator = (control) => {
  const value = control.value || "";
  const upp = UP, lowe = LOW, numb = NUM, speci = SPECHAR;
  if (!value) {
    return null;
  }
  const errors = {};
  if (!upp.test(value)) {
    errors["upp"] = true;
  }
  if (!lowe.test(value)) {
    errors["lowe"] = true;
  }
  if (!numb.test(value)) {
    errors["numb"] = true;
  }
  if (!speci.test(value)) {
    errors["speci"] = true;
  }
  return Object.keys(errors).length ? errors : null;
};
var onlyNumAllowed = (control) => {
  const value = control.value || "", upp = UP, lowe = LOW, speci = SPECHAR;
  if (!value) {
    return null;
  }
  if (upp.test(value) === true) {
    return { notNum: true };
  }
  if (lowe.test(value) === true) {
    return { notNum: true };
  }
  if (speci.test(value) === true) {
    return { notNum: true };
  }
  return null;
};
var numNotAllowed = (control) => {
  const value = control.value || "", numb = NUM;
  if (!value) {
    return null;
  }
  if (numb.test(value) === true) {
    return { numb: true };
  }
  return null;
};
var spaceNotAllowed = (control) => {
  if (control.value?.indexOf(" ") >= 0) {
    return { space: true };
  }
  return null;
};
var speCharNotAllowed = (control) => {
  const value = control.value || "", speChar = SPECHAR;
  if (value && speChar.test(value)) {
    return { speChar: true };
  }
  return null;
};
function mustMatch(controlName, matchingControlName) {
  return (control) => {
    const formGroup = control;
    const mainControl = formGroup.controls[controlName];
    const matchingControl = formGroup.controls[matchingControlName];
    if (!mainControl || !matchingControl) {
      return null;
    }
    if (matchingControl.errors && !matchingControl.errors["mustMatch"]) {
      return null;
    }
    if (mainControl.value !== matchingControl.value) {
      matchingControl.setErrors({ mustMatch: true });
    } else {
      matchingControl.setErrors(null);
    }
    return null;
  };
}
function capitalizeValidator() {
  return (control) => {
    if (control.value && typeof control.value === "string") {
      const capitalizedValue = control.value.replace(/\b\w/g, (l) => l.toUpperCase());
      if (control.value !== capitalizedValue) {
        control.setValue(capitalizedValue, { emitEvent: false });
      }
    }
    return null;
  };
}

export {
  emailValidator,
  passStrenValidator,
  onlyNumAllowed,
  numNotAllowed,
  spaceNotAllowed,
  speCharNotAllowed,
  mustMatch,
  capitalizeValidator
};
