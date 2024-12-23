import { formatDate } from '@angular/common';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DateService {

  constructor() { }

  // Returns current date and time in ISO format
  getCurrentISODate(): string {
    return new Date().toISOString();
  }

  // Parse date string to Date object
  parseDateString(dateString: string): Date {
    return new Date(dateString);
  }

  // Format date to "DD-MM-YYYY"
  formatToDDMMYYYY(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'dd/MM/yyyy', locale);
  }

  // Format date to "MM-DD-YYYY"
  formatToMMDDYYYY(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'MM-dd-yyyy', locale);
  }

  // Format date to "YYYY-MM-DD"
  formatToYYYYMMDD(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'yyyy-MM-dd', locale);
  }

  // Format date and time to "DD-MM-YYYY HH:mm:ss"
  formatToDDMMYYYYHHMMSS(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'dd-MM-yyyy HH:mm:ss', locale);
  }

  // Format date and time to "YYYY-MM-DDTHH:mm:ss"
  formatToISOWithoutTimezone(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, "yyyy-MM-dd'T'HH:mm:ss", locale);
  }

  // Returns date in "EEEE, MMMM d, y" format (e.g., "Monday, January 1, 2024")
  formatToFullDate(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'EEEE, MMMM d, y', locale);
  }
   // Returns date in "EEEE, MMMM d, y" format (e.g., "Monday, January 1, 2024")
   formatToFullDateWithTime(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'EEEE, MMM d, y, hh:mm a', locale);
  }

  // Returns time in "HH:mm:ss a" format (e.g., "03:45:22 PM")
  formatToTime(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'hh:mm:ss a', locale);
  }

  // Returns date in "MMMM d, y" format (e.g., "January 1, 2024")
  formatToMonthDayYear(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'MMMM d, y', locale);
  }

  // Returns date in "MMM d, y" format (e.g., "Jan 1, 2024")
  formatToShortMonthDayYear(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'MMM d, y', locale);
  }

  // Returns date in "d MMM, y" format (e.g., "1 Jan, 2024")
  formatToDayShortMonthYear(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'd MMM, y', locale);
  }

  // Returns only month and year in "MMMM yyyy" format (e.g., "January 2024")
  formatToMonthYear(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'MMMM yyyy', locale);
  }

  // Returns only year in "yyyy" format
  formatToYear(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'yyyy', locale);
  }

  // Returns only time in "HH:mm" format (24-hour clock)
  formatTo24HourTime(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'HH:mm', locale);
  }

  // Returns time in 12-hour clock format "hh:mm a" (e.g., "03:45 PM")
  formatTo12HourTime(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'hh:mm a', locale);
  }

   // Returns date and time in "MM/DD/YYYY, h:mm a" format (e.g., "09/24/2024, 9:30 am")
   formatToCustomDateTime(date: string | Date, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, 'MM/dd/yyyy, h:mm a', locale);
  }

  // Generic date formatter for custom formats
  formatDateCustom(date: string | Date, format: string, locale: string = 'en-US'): string {
    const parsedDate = typeof date === 'string' ? this.parseDateString(date) : date;
    return formatDate(parsedDate, format, locale);
  }
}
