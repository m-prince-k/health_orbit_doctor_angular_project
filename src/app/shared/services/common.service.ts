import { Injectable, Signal, WritableSignal, inject, signal } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { BehaviorSubject, Subject } from 'rxjs';
import { ConfirmComponent } from '../components/confirm/confirm.component';
import { TranslationService } from './translation.service';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { ToasterService } from './toaster.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { SessionOutComponent } from '../components/session-out/session-out.component';
import { TranscriptionLimitResponse, TranscriptionPayload } from '../modal/transcription-limit.modal';
interface cnfModel {
  type: string
  confirmed: boolean
};

interface cnfModelData {
  type: string
  name: string
};

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  private activeRequests: number = 0;

  idlePreventRoutes = ['/login']



  isLoading: WritableSignal<boolean> = signal<boolean>(false);
  private ongoingRequests = new Set<string>();
  $onCloseConfirm: Subject<cnfModel> = new Subject<cnfModel>;

  loaderMessage = signal<string>('')

  // audio variables
  isRecording: boolean = false;
  audioChunks: any[] = [];
  mediaRecorder!: MediaRecorder;
  audioURL: any;
  modalService = inject(MatDialog);
  translationService = inject(TranslationService)
  authService = inject(AuthService);
  router = inject(Router);
  toasterService = inject(ToasterService);
  http = inject(HttpClient);
  dialogService = inject(MatDialog);

  dialogRef!: MatDialogRef<any>;

  private VERSION_STORE_URL = 'store/web/version';
  private VERSION_GET_URL = 'get/web/version';
  private commonSetting = "user/common-setting";
  private setTranscriptionLimitURL = "admin/daily-transcript-limit";
  private checkTranscriptionRestrictionURL = "check-transcription-restriction";

  logoutOnIdle() {
    let time: ReturnType<typeof setTimeout> | null = null;
    let warningTimeout: ReturnType<typeof setTimeout> | null = null;
    let resetIntraction: ReturnType<typeof setTimeout> | null = null;

    const timeoutDuration = 6 * 60 * 60 * 1000; // 6 hours
    const warningDuration = 1 * 60 * 60 * 1000; // 1 hour

    let userActive = false;

    let mediaRecorder!: MediaRecorder;


    const currentURL = this.router.url;
    if (this.idlePreventRoutes.includes(currentURL)) {
      return;
    }

    const showWarning = () => {
      if (!userActive) {
        this.dialogRef = this.dialogService.open(SessionOutComponent, {
          panelClass: 'logout-modal'
        });
        resetIntraction = setTimeout(() => {
          this.dialogRef.close()
          logoutUser()
        }, 10 * 1000)
      }
    };

    const logoutUser = () => {
      this.authService.logoutUser().subscribe(() => {
        stopIdleTimer();
        this.dialogRef.close();
        this.logoutIfInActive();
        // Optionally redirect or perform other actions after logout
      });
    };

    const resetTimers = () => {
      if (mediaRecorder && mediaRecorder?.state === "recording") {
        this.toasterService.showToaster({
          title: 'Notification',
          message: 'Recording is in progress'
        }, 'info-light');
        if (time) clearTimeout(time);
        if (warningTimeout) clearTimeout(warningTimeout);
        if (resetIntraction) clearTimeout(resetIntraction);
        return;
      }
      userActive = true; // Mark user as active
      if (time) clearTimeout(time);
      if (warningTimeout) clearTimeout(warningTimeout);

      warningTimeout = setTimeout(() => {
        userActive = false; // Mark user as inactive after warning duration
        showWarning();
      }, timeoutDuration - warningDuration);

      time = setTimeout(logoutUser, timeoutDuration);
    };

    const manageEventListeners = (action: "add" | "remove") => {
      ["mousemove", "click", "keydown"].forEach((event) => {
        document[`${action}EventListener`](event, resetTimers);
      });
    };

    const startIdleTimer = () => {
      stopIdleTimer(); // Clean up any existing timers or listeners
      manageEventListeners("add");
      resetTimers(); // Initialize the timers
    };

    const stopIdleTimer = () => {
      if (time) clearTimeout(time);
      if (warningTimeout) clearTimeout(warningTimeout);
      manageEventListeners("remove");
    };

    startIdleTimer();

    // Ensure cleanup when logging out
    return () => stopIdleTimer();
  }



  continueSession() {
    this.toasterService.showToaster({
      title: 'Success',
      message: 'Session continued successfully.'
    }, 'success-light')
    this.dialogRef.close();
  }




  logoutIfInActive() {
    this.modalService.closeAll();
    this.authService.logoutUser();
    this.authService.clearSessionData();
    this.authService.clearLocalStorage();
    this.router.navigateByUrl('login');
    window.location.href = '/login';
  }



  showLoader(requestId?: string) {
    this.ongoingRequests.add(requestId!);
    this.updateLoaderState();
  }

  hideLoader(requestId?: string) {
    this.ongoingRequests.delete(requestId!);
    this.updateLoaderState();
  }

  private updateLoaderState() {
    this.isLoading.set(this.ongoingRequests.size > 0);
  }



  get AudioFile() {
    return this.audioURL;
  }


  reloadApplication() {
    window.location.reload();
  }


  parseLocalDate(targetDate: string) {
    return new Date(targetDate);

  }


  translateLanguage(objectsArray: any[], targetLanguage: string, summaryBackup: string): Promise<any>[] {
    let collectionOfPromises = objectsArray.map(obj => {
      const payload = {
        target: targetLanguage,
        q: ['']
      };

      // Extract values to translate
      const valuesToPush = [
        obj.transcript,
        obj.optimized_transcript,
        summaryBackup,
        ...obj.citation.map((citation: any) => citation.text)
      ];
      // Push non-empty values into the payload.q array
      payload.q = valuesToPush;

      // Return a promise for the translation service
      return this.translationService.translate(payload).toPromise().then((response: any) => {
        if (response) {
          const translations = response?.data?.translations;
          if (translations) {
            obj.translatedTranscript = translations[0]?.translatedText || null;
            obj.translatedOptimizedTranscript = translations[1]?.translatedText || null;
            obj.transaltedSummary = translations[2]?.translatedText || "No Data Available";

            // Update the citations with their translations
            obj.translatedCitation = obj.citation.map((citation: any, index: number) => {
              return { start: citation.start, text: translations[3 + index]?.translatedText || null }
            });
          }
        }
        return obj;
      }).catch(error => {
        return obj;
      });
    });
    return collectionOfPromises;
  }

  openAlert(data: cnfModelData) {
    const dialogRef = this.modalService.open(ConfirmComponent, {
      width: '400px',
      height: 'auto',
      data: data,
      disableClose: true
    });
    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.$onCloseConfirm.next({ type: data?.type, confirmed: result });
      }
    });
  }

  padToTwoDigits(number: number) {
    return number.toString().padStart(2, '0');
  }

  getFormattedDateTime(date: string) {
    const now = new Date(date);

    const year = now.getFullYear();
    const month = this.padToTwoDigits(now.getMonth() + 1); // Months are zero-based
    const day = this.padToTwoDigits(now.getDate());
    const hours = this.padToTwoDigits(now.getHours());
    const minutes = this.padToTwoDigits(now.getMinutes());
    const seconds = this.padToTwoDigits(now.getSeconds());

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  }



  getLocaleDateFormat(date: string, options: any) {
    const convertedDate = new Date(date);
    return convertedDate.toLocaleString('en-US', options);
  }
  parseSOAPNoteDynamic(summaryNote: string) {
    const obj = {};
    const regex = /\*\*(.*?)\*\*/g;
    let currentKey = '';
    let currentObj: any = obj;

    const parts = summaryNote.split(/(\*\*.*?\*\*)/).filter(Boolean);

    parts.forEach(part => {
      if (part.match(regex)) {
        currentKey = part.replace(/\*\*/g, '').trim();
        currentObj[currentKey] = '';
      } else {
        if (currentKey) {
          currentObj[currentKey] += part.trim();
        }
      }
    });

    return obj;
  }

  processCitations(timeString: string) {
    let formatedTime;
    const [hours, minute, seconds] = timeString.split(':').map(Number);
    if (hours || minute || seconds) {
      if (hours > 0) {
        formatedTime = `${hours}h ${minute}m ${seconds}s`;
      } else {
        formatedTime = `${minute}m ${seconds}s`;
      }
    } else {
      formatedTime = timeString;
    }
    return formatedTime;
  }


  async convertFileObjectFromUrl(fileUrl: string) {

    const response = await fetch(fileUrl);
    const blob = await response.blob();
    const file = new File([blob], 'retryAudioFile', { type: blob.type });
    return file;
  }


  // Function to convert JSON data to CSV format
  convertToCSV(data: any[]): string {
    const headers = Object.keys(data[0]);  // Get the keys (column names)
    const csvRows = [headers.join(',')];   // Create CSV header

    // Loop over the data and format it as CSV
    for (const row of data) {
      const values = headers.map(header => {
        const value = row[header];
        return `"${value}"`;   // Add double quotes to handle commas in values
      });
      csvRows.push(values.join(','));
    }

    return csvRows.join('\n');  // Join each row with a newline character
  }

  // Function to trigger CSV download
  downloadCSV(csvData: string, fileName?: string) {
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `${new Date().toISOString()}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);  // Cleanup
  }

  // Function to be called when you want to export data
  exportDataToCSV(data: any[], fileName: string) {
    const csvData = this.convertToCSV(data);
    this.downloadCSV(csvData, fileName);
  }


  // save web version 
  saveWebVersion(payload: { version: string, type: string }) {
    return this.http.post(`${environment.url}${this.VERSION_STORE_URL}`, payload)
  }


  // Get web Version
  getWebVersion() {
    return this.http.get(`${environment.url}${this.VERSION_GET_URL}`);
  }

  // delayUserResponse
  delayUserResponse(): Promise<void> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve();
      }, 500)
    })
  }
  // delay bot response

  delayBotResponse(): Promise<void> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve();
      }, 2000)
    })
  }


  // helper function to fix invalid JSON to Valid JSON
  // 1. Single Quotes Instead of Double Quotes
  // 2. Missing Quotes Around Keys
  // 3. Trailing Commas
  // 4. Missing Closing Braces or Brackets
  // 5. Comments in JSON
  // 6. Invalid Nested Structures
  // 7. Unfixable JSON Structures

  handleAIResponse(aiResponse: string) {
    // Helper function: Validate JSON
    function isValidJSON(jsonString: string) {
      try {
        JSON.parse(jsonString);
        return true;
      } catch {
        return false;
      }
    }

    function sanitizeJSON(jsonString: string): string {
      let sanitized = jsonString.trim();

      // Remove ```json and ``` if present
      if (sanitized.startsWith('```json')) {
        sanitized = sanitized.slice(7); // remove ```json
      } else if (sanitized.startsWith('```')) {
        sanitized = sanitized.slice(3); // remove ```
      }

      if (sanitized.endsWith('```')) {
        sanitized = sanitized.slice(0, -3); // remove trailing ```
      }

      sanitized = sanitized.trim();

      // Remove comments
      sanitized = sanitized.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '');

      // Replace single quotes with double quotes
      sanitized = sanitized.replace(/'([^']*?)'/g, '"$1"');

      // Quote unquoted keys
      sanitized = sanitized.replace(/([{,]\s*)([a-zA-Z0-9_]+)(\s*:)/g, '$1"$2"$3');

      // Remove trailing commas
      sanitized = sanitized.replace(/,(\s*[}\]])/g, '$1');

      return sanitized;
    }


    // Helper function: Fix structural issues
    function fixMissingBracesOrBrackets(jsonString: string) {
      const stack: any[] = [];
      const braceMap: any = { '{': '}', '[': ']' };
      const openers = Object.keys(braceMap);
      const closers = Object.values(braceMap);

      // Track braces and brackets
      for (const char of jsonString) {
        if (openers.includes(char)) {
          stack.push(char);
        } else if (closers.includes(char)) {
          if (stack.length === 0 || braceMap[stack.pop()] !== char) {
            return null; // Cannot fix invalid structure
          }
        }
      }

      // Add missing closers
      let missingClosures = '';
      while (stack.length > 0) {
        missingClosures += braceMap[stack.pop()];
      }

      return jsonString + missingClosures;
    }

    // Step 1: Validate JSON
    if (isValidJSON(aiResponse)) {
      return JSON.parse(aiResponse);
    }

    // Step 2: Sanitize response
    const sanitized = sanitizeJSON(aiResponse);

    // Step 3: Validate or fix structure
    if (isValidJSON(sanitized)) {
      return JSON.parse(sanitized);
    }

    const fixed = fixMissingBracesOrBrackets(sanitized);
    if (fixed && isValidJSON(fixed)) {
      return JSON.parse(fixed);
    }

    // Step 4: Fallback
    return { error: { primary_key: "Error", value: aiResponse } };
  }



  parseOptimizeTranscriptForSave(optimizeTranscript: Array<{ start: string, text: any }>): Array<{ start: string, text: string }> | undefined {
    let payload;
    if (optimizeTranscript.length) {
      payload = optimizeTranscript.map((item: { start: string, text: { changingThisBreaksApplicationSecurity: string } }) => {
        return {
          start: item.start,
          text: item.text.changingThisBreaksApplicationSecurity
            ?.replaceAll(/<span[^>]*?>/g, '') // Remove opening <span>
            .replaceAll(/<\/span>/g, '') // Remove closing </span>
            .trim()
        }
      });
      return payload;
    }
    return undefined;
  }

  fetchCommonSetting() {
    return this.http.get(`${environment.url}${this.commonSetting}`);
  }

  detectBrowser(userAgent: string): { name: string; version: string } {
    const browsers = [
      { name: 'Edge', regex: /Edg\/([\d.]+)/ },
      { name: 'Chrome', regex: /Chrome\/([\d.]+)/ },
      { name: 'Firefox', regex: /Firefox\/([\d.]+)/ },
      { name: 'Safari', regex: /Version\/([\d.]+).*Safari/ },
      { name: 'Opera', regex: /OPR\/([\d.]+)/ },
    ];
  
    for (const browser of browsers) {
      const match = userAgent.match(browser.regex);
      if (match) {
        return { name: browser.name, version: match[1] };
      }
    }
  
    return { name: 'Unknown', version: '0.0.0' };
  }


  setTranscriptionLimit(payload: TranscriptionPayload){
    return this.http.post<TranscriptionLimitResponse>(`${environment.url}${this.setTranscriptionLimitURL}`, payload)
  }

  checkTranscriptionRestriction(){
    return this.http.get<TranscriptionLimitResponse>(`${environment.url}${this.checkTranscriptionRestrictionURL}`)
  }






}
