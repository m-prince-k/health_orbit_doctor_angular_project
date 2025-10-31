import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { environment } from '../../../environments/environment';

import { AuditTrackingService } from './audit-tracking.service';
import { LOGRESPONSE, ACTIVITYLOGCOUNT, STARTRECORDINGLOG, STOPRECORINGLOG } from '../model/audit-tracking.model';

describe('AuditTrackingService', () => {
  let service: AuditTrackingService;
  let httpMock: HttpTestingController;

  const mockLogResponse: LOGRESPONSE = {
    message: 'Logs retrieved successfully',
    status: 200,
    data: [
      {
        id: 1,
        user: { id: 1, full_name: 'John Doe', email: 'john@example.com' },
        action: 'login',
        event: 'User Login',
        before: [],
        after: [],
        meta: {
          ip: '192.168.1.1',
          url: 'http://localhost:3000/api/v1/login',
          file: 'AuthController.php',
          line: 45,
          trace: [],
          device: 'Chrome',
          message: 'User logged in successfully',
          user_id: 1
        },
        created_at: '2024-01-01T10:00:00Z',
        ip: '192.168.1.1',
        url: 'http://localhost:3000/api/v1/login',
        file: 'AuthController.php',
        line: 45,
        trace: [],
        device: 'Chrome',
        message: 'User logged in successfully',
        user_id: 1
      }
    ],
    meta: {
      total: 1,
      per_page: 10,
      current_page: 1,
      last_page: 1
    }
  };

  const mockActivityLogCount: ACTIVITYLOGCOUNT = {
    message: 'Activity count retrieved successfully',
    status: 200,
    data: {
      login_count: 150,
      summary_generated: 89,
      transcription_generated: 45
    }
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuditTrackingService]
    });
    service = TestBed.inject(AuditTrackingService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAuditLog', () => {
    it('should get audit logs with default parameters', () => {
      service.getAuditLog().subscribe(response => {
        expect(response).toEqual(mockLogResponse);
      });

      const req = httpMock.expectOne(`${environment.url}audit-logs?search_key=&page=1&per_page=15`);
      expect(req.request.method).toBe('GET');
      req.flush(mockLogResponse);
    });

    it('should get audit logs with all parameters', () => {
      const searchKey = 'test';
      const page = 2;
      const perPage = 20;
      const status = 'success';
      const fromDate = '2024-01-01';
      const toDate = '2024-01-31';
      const userId = '123';

      service.getAuditLog(searchKey, page, perPage, status, fromDate, toDate, userId).subscribe(response => {
        expect(response).toEqual(mockLogResponse);
      });

      const expectedUrl = `${environment.url}audit-logs?search_key=${searchKey}&page=${page}&per_page=${perPage}&status=${status}&from_date=${fromDate}&to_date=${toDate}&user_id=${userId}`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockLogResponse);
    });

    it('should get audit logs with partial parameters', () => {
      const searchKey = 'test';
      const status = 'error';

      service.getAuditLog(searchKey, 1, 15, status).subscribe(response => {
        expect(response).toEqual(mockLogResponse);
      });

      const expectedUrl = `${environment.url}audit-logs?search_key=${searchKey}&page=1&per_page=15&status=${status}`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockLogResponse);
    });
  });

  describe('getActivityCount', () => {
    it('should get activity count', () => {
      service.getActivityCount().subscribe(response => {
        expect(response).toEqual(mockActivityLogCount);
      });

      const req = httpMock.expectOne(`${environment.url}audit-logs/users/activity-today-count`);
      expect(req.request.method).toBe('GET');
      req.flush(mockActivityLogCount);
    });
  });

  describe('exportAuditLog', () => {
    it('should export audit log to CSV', () => {
      const payload = {
        status: 'success',
        from_date: '2024-01-01',
        to_date: '2024-01-31',
        user_id: '123'
      };
      const mockCsvResponse = 'csv,data,here';

      service.exportAuditLog(payload).subscribe(response => {
        expect(response).toEqual(mockCsvResponse);
      });

      const req = httpMock.expectOne(`${environment.url}audit-logs/export-csv`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(payload);
      req.flush(mockCsvResponse);
    });

    it('should export audit log with empty payload', () => {
      const payload = {
        status: '',
        from_date: '',
        to_date: '',
        user_id: ''
      };
      const mockCsvResponse = 'csv,data,here';

      service.exportAuditLog(payload).subscribe(response => {
        expect(response).toEqual(mockCsvResponse);
      });

      const req = httpMock.expectOne(`${environment.url}audit-logs/export-csv`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(payload);
      req.flush(mockCsvResponse);
    });
  });

  describe('recordingLog', () => {
    it('should start recording log', () => {
      const payload: STARTRECORDINGLOG = {
        session_id: 'session123',
        start_timer: '2024-01-01T10:00:00Z'
      };
      const mockResponse = { message: 'Recording started successfully' };

      service.recordingLog(payload).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${environment.url}recording/start`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(payload);
      req.flush(mockResponse);
    });
  });

  describe('recordingStop', () => {
    it('should stop recording log', () => {
      const payload: STOPRECORINGLOG = {
        session_id: 'session123',
        stop_time: '2024-01-01T11:00:00Z'
      };
      const mockResponse = { message: 'Recording stopped successfully' };

      service.recordingStop(payload).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${environment.url}recording/stop`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(payload);
      req.flush(mockResponse);
    });
  });

  describe('URL Construction', () => {
    it('should construct correct base URLs', () => {
      expect(service['GETAUDITLOG_URL']).toBe('audit-logs');
      expect(service['EXPORTAUDITLOG_URL']).toBe('audit-logs/export-csv');
      expect(service['RECORDINGSTART']).toBe('recording/start');
      expect(service['RECORDINGSTOP']).toBe('recording/stop');
      expect(service['ACTIVITYCOUNT']).toBe('audit-logs/users/activity-today-count');
    });

    it('should use environment URL for API calls', () => {
      service.getAuditLog().subscribe();

      const req = httpMock.expectOne(`${environment.url}audit-logs?search_key=&page=1&per_page=15`);
      expect(req.request.url).toContain(environment.url);
      req.flush(mockLogResponse);
    });
  });

  describe('Error Handling', () => {
    it('should handle HTTP errors gracefully', () => {
      const errorMessage = 'Internal Server Error';
      
      service.getAuditLog().subscribe({
        next: () => fail('should have failed with 500 error'),
        error: (error) => {
          expect(error.status).toBe(500);
          expect(error.statusText).toBe(errorMessage);
        }
      });

      const req = httpMock.expectOne(`${environment.url}audit-logs?search_key=&page=1&per_page=15`);
      req.flush(errorMessage, { status: 500, statusText: errorMessage });
    });

    it('should handle network errors', () => {
      service.getAuditLog().subscribe({
        next: () => fail('should have failed with network error'),
        error: (error) => {
          expect(error).toBeTruthy();
        }
      });

      const req = httpMock.expectOne(`${environment.url}audit-logs?search_key=&page=1&per_page=15`);
      req.error(new ErrorEvent('Network error'));
    });
  });

  describe('Service Dependencies', () => {
    it('should have HttpClient injected', () => {
      expect(service.httpClient).toBeDefined();
    });
  });
}); 