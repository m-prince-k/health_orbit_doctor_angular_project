import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatIconModule } from '@angular/material/icon';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { of, throwError } from 'rxjs';

import { AuditLogComponent } from './audit-log.component';
import { AuditTrackingService } from '../../service/audit-tracking.service';
import { ToasterService } from '../../../shared/services/toaster.service';
import { CommonService } from '../../../shared/services/common.service';
import { LOGDATA, LOGRESPONSE } from '../../model/audit-tracking.model';

describe('AuditLogComponent', () => {
  let component: AuditLogComponent;
  let fixture: ComponentFixture<AuditLogComponent>;
  let auditService: jasmine.SpyObj<AuditTrackingService>;
  let toasterService: jasmine.SpyObj<ToasterService>;
  let commonService: jasmine.SpyObj<CommonService>;

  const mockLogData: LOGDATA[] = [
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
  ];

  const mockLogResponse: LOGRESPONSE = {
    message: 'Logs retrieved successfully',
    status: 200,
    data: mockLogData,
    meta: {
      total: 1,
      per_page: 10,
      current_page: 1,
      last_page: 1
    }
  };

  beforeEach(async () => {
    const auditServiceSpy = jasmine.createSpyObj('AuditTrackingService', ['getAuditLog', 'exportAuditLog']);
    const toasterServiceSpy = jasmine.createSpyObj('ToasterService', ['showToaster']);
    const commonServiceSpy = jasmine.createSpyObj('CommonService', ['downloadCSV']);

    await TestBed.configureTestingModule({
      imports: [
        AuditLogComponent,
        HttpClientTestingModule,
        ReactiveFormsModule,
        MatTableModule,
        MatPaginatorModule,
        MatIconModule,
        BrowserAnimationsModule
      ],
      providers: [
        { provide: AuditTrackingService, useValue: auditServiceSpy },
        { provide: ToasterService, useValue: toasterServiceSpy },
        { provide: CommonService, useValue: commonServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AuditLogComponent);
    component = fixture.componentInstance;
    auditService = TestBed.inject(AuditTrackingService) as jasmine.SpyObj<AuditTrackingService>;
    toasterService = TestBed.inject(ToasterService) as jasmine.SpyObj<ToasterService>;
    commonService = TestBed.inject(CommonService) as jasmine.SpyObj<CommonService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should initialize component and fetch log activity', () => {
      auditService.getAuditLog.and.returnValue(of(mockLogResponse));
      spyOn(component, 'initForm');

      component.ngOnInit();

      expect(component.initForm).toHaveBeenCalled();
      expect(auditService.getAuditLog).toHaveBeenCalledWith('', 1, 10, '', '', '', '');
    });
  });

  describe('initForm', () => {
    it('should initialize search and filter forms', () => {
      component.initForm();

      expect(component.searchForm).toBeDefined();
      expect(component.filterForm).toBeDefined();
      expect(component.searchForm.get('search')).toBeDefined();
      expect(component.filterForm.get('status')).toBeDefined();
      expect(component.filterForm.get('toDate')).toBeDefined();
      expect(component.filterForm.get('fromDate')).toBeDefined();
      expect(component.filterForm.get('userName')).toBeDefined();
    });
  });

  describe('filterLog', () => {
    it('should filter logs with search value', fakeAsync(() => {
      const mockEvent = { target: { value: 'test search' } };
      auditService.getAuditLog.and.returnValue(of(mockLogResponse));
      component.initForm();

      component.filterLog(mockEvent);
      tick(1500);

      expect(auditService.getAuditLog).toHaveBeenCalledWith('test search', 1, 10, '', '', '', '');
    }));

    it('should filter logs with empty search value', fakeAsync(() => {
      const mockEvent = { target: { value: '' } };
      auditService.getAuditLog.and.returnValue(of(mockLogResponse));
      component.initForm();

      component.filterLog(mockEvent);
      tick(1500);

      expect(auditService.getAuditLog).toHaveBeenCalledWith('', 1, 10, '', '', '', '');
    }));
  });

  describe('applyFilters', () => {
    it('should apply filters and fetch logs', () => {
      auditService.getAuditLog.and.returnValue(of(mockLogResponse));
      component.initForm();
      component.searchForm.patchValue({ search: 'test' });
      component.filterForm.patchValue({
        status: 'success',
        fromDate: '2024-01-01',
        toDate: '2024-01-31',
        userName: 'john'
      });

      component.applyFilters();

      expect(auditService.getAuditLog).toHaveBeenCalledWith('test', 1, 10, 'success', '2024-01-01', '2024-01-31', 'john');
    });
  });

  describe('clearFilters', () => {
    it('should clear all filters and fetch logs', () => {
      auditService.getAuditLog.and.returnValue(of(mockLogResponse));
      component.initForm();
      component.searchForm.patchValue({ search: 'test' });
      component.filterForm.patchValue({
        status: 'success',
        fromDate: '2024-01-01',
        toDate: '2024-01-31',
        userName: 'john'
      });

      component.clearFilters();

      expect(component.searchForm.get('search')?.value).toBe('');
      expect(component.filterForm.get('status')?.value).toBe('');
      expect(component.filterForm.get('fromDate')?.value).toBe('');
      expect(component.filterForm.get('toDate')?.value).toBe('');
      expect(component.filterForm.get('userName')?.value).toBe('');
      expect(auditService.getAuditLog).toHaveBeenCalledWith('', 1, 10, '', '', '', '');
    });
  });

  describe('toggleFilters', () => {
    it('should toggle filters visibility', () => {
      expect(component.showFilters).toBeFalse();

      component.toggleFilters();
      expect(component.showFilters).toBeTrue();

      component.toggleFilters();
      expect(component.showFilters).toBeFalse();
    });
  });

  describe('onPageChange', () => {
    it('should handle page change and fetch logs', () => {
      const mockPageEvent = {
        pageIndex: 1,
        pageSize: 20,
        length: 100
      };
      auditService.getAuditLog.and.returnValue(of(mockLogResponse));
      component.initForm();

      component.onPageChange(mockPageEvent);

      expect(auditService.getAuditLog).toHaveBeenCalledWith('', 2, 20, '', '', '', '');
    });
  });

  describe('exportCSV', () => {
    it('should export CSV successfully', () => {
      const mockResponse: any = new Blob(['csv,data,here'], { type: 'text/csv' });
      auditService.exportAuditLog.and.returnValue(of(mockResponse));
      component.initForm();

      component.exportCSV();

      expect(auditService.exportAuditLog).toHaveBeenCalledWith({
        status: '',
        from_date: '',
        to_date: '',
        user_id: ''
      });
      expect(commonService.exportDataToCSV).toHaveBeenCalledWith(mockResponse, 'auditReport');
    });
  });

  describe('fetchLogActivity', () => {
    it('should fetch logs successfully', () => {
      auditService.getAuditLog.and.returnValue(of(mockLogResponse));

      component.fetchLogAcitivity('test', 1, 10, 'success', '2024-01-01', '2024-01-31', '1');

      expect(auditService.getAuditLog).toHaveBeenCalledWith('test', 1, 10, 'success', '2024-01-01', '2024-01-31', '1');
      expect(component.dataSource).toEqual(mockLogData);
      expect(component.paginationConfig.totalItems).toBe(1);
      expect(toasterService.showToaster).toHaveBeenCalledWith({
        title: 'Success',
        message: 'Logs retrieved successfully'
      }, 'success-light');
    });

    it('should handle error when fetching logs', () => {
      const errorResponse = { error: 'Failed to fetch logs' };
      auditService.getAuditLog.and.returnValue(throwError(() => errorResponse));

      component.fetchLogAcitivity();

      expect(auditService.getAuditLog).toHaveBeenCalled();
      // Error handling would be tested here if implemented
    });
  });

  describe('showDetails', () => {
    it('should show modal with log details', () => {
      const mockLog = mockLogData[0];

      component.showDetails(mockLog);

      expect(component.selectedLog).toEqual(mockLog);
      expect(component.showModal).toBeTrue();
    });
  });

  describe('closeModal', () => {
    it('should close modal and clear selected log', () => {
      component.selectedLog = mockLogData[0];
      component.showModal = true;

      component.closeModal();

      expect(component.selectedLog).toBeNull();
      expect(component.showModal).toBeFalse();
    });
  });

  describe('ngOnDestroy', () => {
    it('should complete and unsubscribe from destroy subject', () => {
      spyOn(component['destroy$'], 'complete');
      spyOn(component['destroy$'], 'unsubscribe');

      component.ngOnDestroy();

      expect(component['destroy$'].complete).toHaveBeenCalled();
      expect(component['destroy$'].unsubscribe).toHaveBeenCalled();
    });
  });

  describe('Template Integration', () => {
    it('should display correct number of activities', () => {
      component.dataSource = mockLogData;
      fixture.detectChanges();

      const activityText = fixture.nativeElement.querySelector('.patientDetails p:last-child');
      expect(activityText.textContent).toContain('Total activity(s) - 1');
    });

    it('should show filters when toggleFilters is called', () => {
      component.showFilters = true;
      fixture.detectChanges();

      const filterSection = fixture.nativeElement.querySelector('.filterSection');
      expect(filterSection).toBeTruthy();
    });

    it('should show modal when showModal is true', () => {
      component.showModal = true;
      component.selectedLog = mockLogData[0];
      fixture.detectChanges();

      const modal = fixture.nativeElement.querySelector('.modal-overlay');
      expect(modal).toBeTruthy();
    });
  });
});
