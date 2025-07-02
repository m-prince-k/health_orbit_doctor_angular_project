import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ACTIVITYLOGCOUNT, LOGRESPONSE, STARTRECORDINGLOG, STOPRECORINGLOG } from '../model/audit-tracking.model';

@Injectable({
  providedIn: 'root'
})
export class AuditTrackingService {
  private GETAUDITLOG_URL = 'audit-logs';
  private EXPORTAUDITLOG_URL = 'audit-logs/export-csv';
  private RECORDINGSTART = 'recording/start';
  private RECORDINGSTOP = 'recording/stop';
  private ACTIVITYCOUNT = 'audit-logs/users/activity-today-count';


  httpClient = inject(HttpClient);


  constructor() { }


  getAuditLog(
    searchkey: string = '',
    page: number = 1,
    perPage: number = 15,
    status: string = '',
    fromDate: string = '',
    toDate: string = '',
    userId: string = ''
  ) {
    let url = `${environment.url}${this.GETAUDITLOG_URL}?search_key=${searchkey}&page=${page}&per_page=${perPage}`;
    
    if (status) {
      url += `&status=${status}`;
    }
    if (fromDate) {
      url += `&from_date=${fromDate}`;
    }
    if (toDate) {
      url += `&to_date=${toDate}`;
    }
    if (userId) {
      url += `&user_id=${userId}`;
    }
    
    return this.httpClient.get<LOGRESPONSE>(url);
  }

  getActivityCount() {
    return this.httpClient.get<ACTIVITYLOGCOUNT>(`${environment.url}${this.ACTIVITYCOUNT}`)
  }

  exportAuditLog(payload: { status: string, from_date: string, to_date: string, user_id: string }) {
    return this.httpClient.post(`${environment.url}${this.EXPORTAUDITLOG_URL}`, payload, { responseType: 'blob' });
  }

  recordingLog(payload: STARTRECORDINGLOG) {
    return this.httpClient.post(`${environment.url}${this.RECORDINGSTART}`, payload);
  }

  recordingStop(payload: STOPRECORINGLOG) {
    return this.httpClient.post(`${environment.url}${this.RECORDINGSTOP}`, payload);
  }
}
