import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { LOGRESPONSE, STARTRECORDINGLOG, STOPRECORINGLOG } from '../model/audit-tracking.model';

@Injectable({
  providedIn: 'root'
})
export class AuditTrackingService {
  private GETAUDITLOG_URL = 'audit-logs';
  private EXPORTAUDITLOG_URL = 'audit-logs/export';
  private RECORDINGSTART = 'recording/start';
  private RECORDINGSTOP = 'recording/stop';


  httpClient = inject(HttpClient);


  constructor() { }


  getAuditLog() {
    return this.httpClient.get<LOGRESPONSE>(`${environment.url}${this.GETAUDITLOG_URL}`);
  }

  exportAuditLog() {
    return this.httpClient.get(`${environment.url}${this.EXPORTAUDITLOG_URL}`,{responseType:'blob'});
  }

  recordingLog(payload: STARTRECORDINGLOG) {
    return this.httpClient.post(`${environment.url}${this.RECORDINGSTART}`, payload);
  }

  recordingStop(payload: STOPRECORINGLOG) {
    return this.httpClient.post(`${environment.url}${this.RECORDINGSTOP}`, payload);
  }
}
