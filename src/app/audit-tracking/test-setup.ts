import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatIconModule } from '@angular/material/icon';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { of, throwError } from 'rxjs';

import { AuditTrackingService } from './service/audit-tracking.service';
import { ToasterService } from '../shared/services/toaster.service';
import { CommonService } from '../shared/services/common.service';
import { 
  LOGDATA, 
  LOGRESPONSE, 
  ACTIVITYLOGCOUNT, 
  ACTIVITYCOUNT, 
  STARTRECORDINGLOG, 
  STOPRECORINGLOG 
} from './model/audit-tracking.model';

// Mock Data
export const mockUser = {
  id: 1,
  full_name: 'John Doe',
  email: 'john@example.com'
};

export const mockTrace = {
  function: 'login',
  file: 'AuthController.php',
  line: 45,
  type: 'function',
  class: 'AuthController'
};

export const mockMeta = {
  ip: '192.168.1.1',
  url: 'http://localhost:3000/api/v1/login',
  file: 'AuthController.php',
  line: 45,
  trace: [mockTrace],
  device: 'Chrome',
  message: 'User logged in successfully',
  user_id: 1
};

export const mockLogData: LOGDATA = {
  id: 1,
  user: mockUser,
  action: 'login',
  event: 'User Login',
  before: [],
  after: [],
  meta: mockMeta,
  created_at: '2024-01-01T10:00:00Z',
  ip: '192.168.1.1',
  url: 'http://localhost:3000/api/v1/login',
  file: 'AuthController.php',
  line: 45,
  trace: [mockTrace],
  device: 'Chrome',
  message: 'User logged in successfully',
  user_id: 1
};

export const mockLogResponse: LOGRESPONSE = {
  message: 'Logs retrieved successfully',
  status: 200,
  data: [mockLogData],
  meta: {
    total: 1,
    per_page: 10,
    current_page: 1,
    last_page: 1
  }
};

export const mockActivityCount: ACTIVITYCOUNT = {
  login_count: 150,
  summary_generated: 89,
  transcription_generated: 45
};

export const mockActivityLogCount: ACTIVITYLOGCOUNT = {
  message: 'Activity count retrieved successfully',
  status: 200,
  data: mockActivityCount
};

export const mockStartRecordingLog: STARTRECORDINGLOG = {
  session_id: 'session123',
  start_timer: '2024-01-01T10:00:00Z'
};

export const mockStopRecordingLog: STOPRECORINGLOG = {
  session_id: 'session123',
  stop_time: '2024-01-01T11:00:00Z'
};

// Mock Services
export const createMockAuditTrackingService = () => {
  return jasmine.createSpyObj('AuditTrackingService', [
    'getAuditLog',
    'getActivityCount',
    'exportAuditLog',
    'recordingLog',
    'recordingStop'
  ]);
};

export const createMockToasterService = () => {
  return jasmine.createSpyObj('ToasterService', ['showToaster']);
};

export const createMockCommonService = () => {
  return jasmine.createSpyObj('CommonService', ['downloadCSV']);
};

// Test Configuration
export const configureAuditTrackingTestModule = (additionalProviders: any[] = []) => {
  return TestBed.configureTestingModule({
    imports: [
      HttpClientTestingModule,
      ReactiveFormsModule,
      MatTableModule,
      MatPaginatorModule,
      MatIconModule,
      BrowserAnimationsModule
    ],
    providers: [
      { provide: AuditTrackingService, useValue: createMockAuditTrackingService() },
      { provide: ToasterService, useValue: createMockToasterService() },
      { provide: CommonService, useValue: createMockCommonService() },
      ...additionalProviders
    ]
  });
};

// Test Utilities
export const setupAuditTrackingServiceMocks = (auditService: jasmine.SpyObj<AuditTrackingService>) => {
  auditService.getAuditLog.and.returnValue(of(mockLogResponse));
  auditService.getActivityCount.and.returnValue(of(mockActivityLogCount));
  auditService.exportAuditLog.and.returnValue(of('csv,data,here'));
  auditService.recordingLog.and.returnValue(of({ message: 'Recording started successfully' }));
  auditService.recordingStop.and.returnValue(of({ message: 'Recording stopped successfully' }));
};

export const setupAuditTrackingServiceErrorMocks = (auditService: jasmine.SpyObj<AuditTrackingService>) => {
  const errorResponse = { error: 'Test error message' };
  auditService.getAuditLog.and.returnValue(throwError(() => errorResponse));
  auditService.getActivityCount.and.returnValue(throwError(() => errorResponse));
  auditService.exportAuditLog.and.returnValue(throwError(() => errorResponse));
  auditService.recordingLog.and.returnValue(throwError(() => errorResponse));
  auditService.recordingStop.and.returnValue(throwError(() => errorResponse));
};

// Form Test Utilities
export const createMockFormEvent = (value: string) => {
  return { target: { value } };
};

export const createMockPageEvent = (pageIndex: number, pageSize: number, length: number) => {
  return { pageIndex, pageSize, length };
};

// Async Test Utilities
export const waitForAsync = (callback: () => void, timeout: number = 1000) => {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      callback();
      resolve();
    }, timeout);
  });
};

// Validation Utilities
export const validateLogDataStructure = (logData: LOGDATA) => {
  expect(logData.id).toBeDefined();
  expect(logData.user).toBeDefined();
  expect(logData.user.id).toBeDefined();
  expect(logData.user.full_name).toBeDefined();
  expect(logData.user.email).toBeDefined();
  expect(logData.action).toBeDefined();
  expect(logData.event).toBeDefined();
  expect(logData.created_at).toBeDefined();
  expect(logData.ip).toBeDefined();
  expect(logData.url).toBeDefined();
  expect(logData.device).toBeDefined();
  expect(logData.message).toBeDefined();
};

export const validateActivityCountStructure = (activityCount: ACTIVITYCOUNT) => {
  expect(activityCount.login_count).toBeDefined();
  expect(activityCount.summary_generated).toBeDefined();
  expect(activityCount.transcription_generated).toBeDefined();
  expect(typeof activityCount.login_count).toBe('number');
  expect(typeof activityCount.summary_generated).toBe('number');
  expect(typeof activityCount.transcription_generated).toBe('number');
};

// HTTP Test Utilities
export const expectHttpRequest = (httpMock: any, method: string, url: string, body?: any) => {
  const req = httpMock.expectOne(url);
  expect(req.request.method).toBe(method);
  if (body) {
    expect(req.request.body).toEqual(body);
  }
  return req;
};

// Component Test Utilities
export const createComponentWithMocks = (componentClass: any) => {
  const auditService = createMockAuditTrackingService();
  const toasterService = createMockToasterService();
  const commonService = createMockCommonService();

  TestBed.configureTestingModule({
    imports: [
      HttpClientTestingModule,
      ReactiveFormsModule,
      MatTableModule,
      MatPaginatorModule,
      MatIconModule,
      BrowserAnimationsModule
    ],
    providers: [
      { provide: AuditTrackingService, useValue: auditService },
      { provide: ToasterService, useValue: toasterService },
      { provide: CommonService, useValue: commonService }
    ]
  });

  const fixture = TestBed.createComponent(componentClass);
  const component = fixture.componentInstance;

  return {
    fixture,
    component,
    auditService,
    toasterService,
    commonService
  };
}; 