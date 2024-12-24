import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DateService {

  constructor() { }

  // Returns the current date and time in ISO format
  getCurrentISODate(): string {
    return new Date().toISOString();
  }

  // Parse date string to Date object
  parseDateString(dateString: string): Date | null {
    const parsedDate = new Date(dateString);
    return isNaN(parsedDate.getTime()) ? null : parsedDate;
  }

  // Helper method to add leading zero for single-digit values
  private pad(value: number): string {
    return value < 10 ? `0${value}` : `${value}`;
  }

  // Handle invalid or missing date
  private handleInvalidDate(date: string | Date): Date | null {
    console.log(date, "dateeee");
    if (!date) return null;
    if (typeof date === 'string') return this.parseDateString(date);
    return isNaN(date.getTime()) ? null : date;
  }

  // Format date to "DD-MM-YYYY"
  formatToDDMMYYYY(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    return `${this.pad(validDate.getDate())}/${this.pad(validDate.getMonth() + 1)}/${validDate.getFullYear()}`;
  }

  // Format date to "MM-DD-YYYY"
  formatToMMDDYYYY(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    return `${this.pad(validDate.getMonth() + 1)}-${this.pad(validDate.getDate())}-${validDate.getFullYear()}`;
  }

  // Format date to "YYYY-MM-DD"
  formatToYYYYMMDD(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    return `${validDate.getFullYear()}-${this.pad(validDate.getMonth() + 1)}-${this.pad(validDate.getDate())}`;
  }

  // Format date and time to "DD-MM-YYYY HH:mm:ss"
  formatToDDMMYYYYHHMMSS(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    return `${this.formatToDDMMYYYY(validDate)} ${this.pad(validDate.getHours())}:${this.pad(validDate.getMinutes())}:${this.pad(validDate.getSeconds())}`;
  }

  // Format date and time to "YYYY-MM-DDTHH:mm:ss"
  formatToISOWithoutTimezone(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    return `${this.formatToYYYYMMDD(validDate)}T${this.pad(validDate.getHours())}:${this.pad(validDate.getMinutes())}:${this.pad(validDate.getSeconds())}`;
  }

  // Returns date in "MMMM d, yyyy" format
  formatToMonthDayYear(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"];
    return `${months[validDate.getMonth()]} ${validDate.getDate()}, ${validDate.getFullYear()}`;
  }

  // Returns date in "EEE, MMM d, yyyy" format
  formatToFullDate(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    const days = ["Sun", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"];
    return `${days[validDate.getDay()]}, ${months[validDate.getMonth()]} ${validDate.getDate()}, ${validDate.getFullYear()}`;
  }

  // Returns date and time in "EEE, MMM d, yyyy, hh:mm a"
  formatToFullDateWithTime(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    const time = this.formatTo12HourTime(validDate);
    return `${this.formatToFullDate(validDate)}, ${time}`;
  }

  // Returns time in "hh:mm:ss a" format
  formatToTime(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    const hours = validDate.getHours();
    const minutes = this.pad(validDate.getMinutes());
    const seconds = this.pad(validDate.getSeconds());
    const ampm = hours >= 12 ? 'PM' : 'AM';
    return `${this.pad(hours % 12 || 12)}:${minutes}:${seconds} ${ampm}`;
  }

  // Returns time in 24-hour format "HH:mm"
  formatTo24HourTime(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    return `${this.pad(validDate.getHours())}:${this.pad(validDate.getMinutes())}`;
  }

  // Returns time in 12-hour clock format "hh:mm a"
  formatTo12HourTime(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    const hours = validDate.getHours();
    const minutes = this.pad(validDate.getMinutes());
    const ampm = hours >= 12 ? 'PM' : 'AM';
    return `${this.pad(hours % 12 || 12)}:${minutes} ${ampm}`;
  }

  // Returns date in "MMM d, yyyy" format
  formatToShortMonthDateYear(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${months[validDate.getMonth()]} ${validDate.getDate()}, ${validDate.getFullYear()}`;
  }

  // Returns date in "d MMM, yyyy" format
  formatToDayShortMonthYear(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${validDate.getDate()} ${months[validDate.getMonth()]}, ${validDate.getFullYear()}`;
  }

  // Returns date in "MMMM yyyy" format
  formatToMonthYear(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return `${months[validDate.getMonth()]} ${validDate.getFullYear()}`;
  }

  // Returns date in "yyyy" format
  formatToYear(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    return `${validDate.getFullYear()}`;
  }

  // Returns date in "MM/dd/yyyy, h:mm a" format
  formatToCustomDateTime(date: string | Date): string {
    const validDate = this.handleInvalidDate(date);
    if (!validDate) return 'Invalid Date';
    const month = this.pad(validDate.getMonth() + 1);
    const day = this.pad(validDate.getDate());
    const year = validDate.getFullYear();
    const time = this.formatTo12HourTime(validDate);
    return `${month}/${day}/${year}, ${time}`;
  }
}
