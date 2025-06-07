import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-BHQEO4K2.js";

// src/app/shared/services/date.service.ts
var _DateService = class _DateService {
  constructor() {
  }
  // Returns the current date and time in ISO format
  getCurrentISODate() {
    return (/* @__PURE__ */ new Date()).toISOString();
  }
  // Parse date string to Date object
  parseDateString(dateString) {
    const parsedDate = new Date(dateString);
    return isNaN(parsedDate.getTime()) ? null : parsedDate;
  }
  // Helper method to add leading zero for single-digit values
  pad(value) {
    return value < 10 ? `0${value}` : `${value}`;
  }
  // Handle invalid or missing date
  handleInvalidDate(date) {
    if (!date)
      return null;
    if (typeof date === "string")
      return this.parseDateString(date);
    return isNaN(date.getTime()) ? null : date;
  }
  // Format date to "DD-MM-YYYY"
  formatToDDMMYYYY(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    return `${this.pad(validDate.getDate())}/${this.pad(validDate.getMonth() + 1)}/${validDate.getFullYear()}`;
  }
  // Format date to "MM-DD-YYYY"
  formatToMMDDYYYY(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    return `${this.pad(validDate.getMonth() + 1)}-${this.pad(validDate.getDate())}-${validDate.getFullYear()}`;
  }
  // Format date to "YYYY-MM-DD"
  formatToYYYYMMDD(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    return `${validDate.getFullYear()}-${this.pad(validDate.getMonth() + 1)}-${this.pad(validDate.getDate())}`;
  }
  // Format date and time to "DD-MM-YYYY HH:mm:ss"
  formatToDDMMYYYYHHMMSS(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    return `${this.formatToDDMMYYYY(validDate)} ${this.pad(validDate.getHours())}:${this.pad(validDate.getMinutes())}:${this.pad(validDate.getSeconds())}`;
  }
  // Format date and time to "YYYY-MM-DDTHH:mm:ss"
  formatToISOWithoutTimezone(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    return `${this.formatToYYYYMMDD(validDate)}T${this.pad(validDate.getHours())}:${this.pad(validDate.getMinutes())}:${this.pad(validDate.getSeconds())}`;
  }
  // Returns date in "MMMM d, yyyy" format
  formatToMonthDayYear(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"];
    return `${months[validDate.getMonth()]} ${validDate.getDate()}, ${validDate.getFullYear()}`;
  }
  // Returns date in "EEE, MMM d, yyyy" format
  formatToFullDate(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    const days = ["Sun", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"];
    return `${days[validDate.getDay()]}, ${months[validDate.getMonth()]} ${validDate.getDate()}, ${validDate.getFullYear()}`;
  }
  // Returns date and time in "EEE, MMM d, yyyy, hh:mm a"
  formatToFullDateWithTime(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    const time = this.formatTo12HourTime(validDate);
    return `${this.formatToFullDate(validDate)}, ${time}`;
  }
  // Returns time in "hh:mm:ss a" format
  formatToTime(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    const hours = validDate.getHours();
    const minutes = this.pad(validDate.getMinutes());
    const seconds = this.pad(validDate.getSeconds());
    const ampm = hours >= 12 ? "PM" : "AM";
    return `${this.pad(hours % 12 || 12)}:${minutes}:${seconds} ${ampm}`;
  }
  // Returns time in 24-hour format "HH:mm"
  formatTo24HourTime(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    return `${this.pad(validDate.getHours())}:${this.pad(validDate.getMinutes())}`;
  }
  // Returns time in 12-hour clock format "hh:mm a"
  formatTo12HourTime(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    const hours = validDate.getHours();
    const minutes = this.pad(validDate.getMinutes());
    const ampm = hours >= 12 ? "PM" : "AM";
    return `${this.pad(hours % 12 || 12)}:${minutes} ${ampm}`;
  }
  // Returns date in "MMM d, yyyy" format
  formatToShortMonthDateYear(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${months[validDate.getMonth()]} ${validDate.getDate()}, ${validDate.getFullYear()}`;
  }
  // Returns date in "d MMM, yyyy" format
  formatToDayShortMonthYear(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${validDate.getDate()} ${months[validDate.getMonth()]}, ${validDate.getFullYear()}`;
  }
  // Returns date in "MMMM yyyy" format
  formatToMonthYear(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return `${months[validDate.getMonth()]} ${validDate.getFullYear()}`;
  }
  // Returns date in "yyyy" format
  formatToYear(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    return `${validDate.getFullYear()}`;
  }
  // Returns date in "MM/dd/yyyy, h:mm a" format
  formatToCustomDateTime(date) {
    const validDate = this.handleInvalidDate(date);
    if (!validDate)
      return "Invalid Date";
    const month = this.pad(validDate.getMonth() + 1);
    const day = this.pad(validDate.getDate());
    const year = validDate.getFullYear();
    const time = this.formatTo12HourTime(validDate);
    return `${month}/${day}/${year}, ${time}`;
  }
};
_DateService.\u0275fac = function DateService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DateService)();
};
_DateService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DateService, factory: _DateService.\u0275fac, providedIn: "root" });
var DateService = _DateService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DateService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  DateService
};
