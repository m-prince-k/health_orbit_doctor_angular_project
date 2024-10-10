import { NativeDateAdapter, DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { Injectable, Inject, Optional } from '@angular/core';

export const CUSTOM_DATE_FORMATS = {
  parse: {
    dateInput: 'YYYY/MM/DD',  // Default format
  },
  display: {
    dateInput: 'YYYY/MM/DD',  // Default format
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

@Injectable()
export class CustomDateAdapter extends NativeDateAdapter {
  
  constructor(@Optional() @Inject(MAT_DATE_LOCALE) matDateLocale: string) {
    super(matDateLocale);
    console.log(matDateLocale,"mat data locale")
  }

  override format(date: Date, displayFormat: Object): string {
    const year = date.getFullYear();
    const month = ('00' + (date.getMonth() + 1)).slice(-2);  // Add leading zero
    const day = ('00' + date.getDate()).slice(-2);  // Add leading zero
    return `${year}/${month}/${day}`;

    // Define format based on the locale will enable when implementing region based
    switch (this.locale) {
      case 'en-US':  // US Region
        return `${month}/${day}/${year}`;
      case 'en-GB':  // UK/Europe Region
        return `${day}/${month}/${year}`;
      case 'jp-JP':  // Japan/ISO Format
      default:       // Default to ISO (YYYY/MM/DD)
        return `${year}/${month}/${day}`;
    }
  }
}
