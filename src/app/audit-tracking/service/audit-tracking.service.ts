import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ACTIVITYLOGCOUNT, LOGRESPONSE, STARTRECORDINGLOG, STOPRECORINGLOG } from '../model/audit-tracking.model';

@Injectable({
  providedIn: 'root'
})
export class AuditTrackingService {
  private GETAUDITLOG_URL = 'audit-logs';
  private EXPORTAUDITLOG_URL = 'audit-logs/export';
  private RECORDINGSTART = 'recording/start';
  private RECORDINGSTOP = 'recording/stop';
  private ACTIVITYCOUNT = 'audit-logs/users/activity-today-count';


  httpClient = inject(HttpClient);


  constructor() { }


  getAuditLog(searchkey: string = '', page: number = 1, perPage: number = 15) {
    return this.httpClient.get<LOGRESPONSE>(`${environment.url}${this.GETAUDITLOG_URL}?search_key=${searchkey}&page=${page}&per_page=${perPage}`);
  }

  getActivityCount() {
    return this.httpClient.get<ACTIVITYLOGCOUNT>(`${environment.url}${this.ACTIVITYCOUNT}`)
  }

  exportAuditLog() {
    return this.httpClient.get(`${environment.url}${this.EXPORTAUDITLOG_URL}`, { responseType: 'blob' });
  }

  recordingLog(payload: STARTRECORDINGLOG) {
    return this.httpClient.post(`${environment.url}${this.RECORDINGSTART}`, payload);
  }

  recordingStop(payload: STOPRECORINGLOG) {
    return this.httpClient.post(`${environment.url}${this.RECORDINGSTOP}`, payload);
  }
}
