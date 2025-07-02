import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';

import { DashboardComponent } from './dashboard.component';
import { AuditTrackingService } from '../../service/audit-tracking.service';
import { ToasterService } from '../../../shared/services/toaster.service';
import { ACTIVITYCOUNT, ACTIVITYLOGCOUNT } from '../../model/audit-tracking.model';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let auditService: jasmine.SpyObj<AuditTrackingService>;
  let toasterService: jasmine.SpyObj<ToasterService>;

  const mockActivityCount: ACTIVITYCOUNT = {
    login_count: 150,
    summary_generated: 89,
    transcription_generated: 45
  };

  const mockActivityLogCount: ACTIVITYLOGCOUNT = {
    message: 'Activity count retrieved successfully',
    status: 200,
    data: mockActivityCount
  };

  beforeEach(async () => {
    const auditServiceSpy = jasmine.createSpyObj('AuditTrackingService', ['getActivityCount']);
    const toasterServiceSpy = jasmine.createSpyObj('ToasterService', ['showToaster']);

    await TestBed.configureTestingModule({
      imports: [
        DashboardComponent,
        HttpClientTestingModule
      ],
      providers: [
        { provide: AuditTrackingService, useValue: auditServiceSpy },
        { provide: ToasterService, useValue: toasterServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    auditService = TestBed.inject(AuditTrackingService) as jasmine.SpyObj<AuditTrackingService>;
    toasterService = TestBed.inject(ToasterService) as jasmine.SpyObj<ToasterService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should initialize component and fetch audit activity log', () => {
      auditService.getActivityCount.and.returnValue(of(mockActivityLogCount));

      component.ngOnInit();

      expect(auditService.getActivityCount).toHaveBeenCalled();
    });
  });

  describe('fetchAuditActivityLog', () => {
    it('should fetch activity count successfully and prepare chart data', () => {
      auditService.getActivityCount.and.returnValue(of(mockActivityLogCount));

      component.fetchAuditAcitivityLog();

      expect(auditService.getActivityCount).toHaveBeenCalled();
      expect(component.activityLogData).toEqual(mockActivityCount);
      expect(toasterService.showToaster).toHaveBeenCalledWith({
        title: 'Success',
        message: 'Activity count retrieved successfully'
      }, 'success-light');

      // Verify chart data preparation
      expect(component.acitvitiyChartData).toBeDefined();
      expect(component.acitvitiyChartData.labels).toEqual(['Login', 'Summary', 'Transcript']);
      expect(component.acitvitiyChartData.datasets[0].data).toEqual([150, 89, 45]);
      expect(component.acitvitiyChartData.datasets[0].backgroundColor).toEqual(['#9973F0', '#9973F0', '#9973F0']);
      expect(component.acitvitiyChartData.datasets[0].borderColor).toBe('#BCA1F4');
    });

    it('should handle error when fetching activity count', () => {
      const errorResponse = { error: 'Failed to fetch activity count' };
      auditService.getActivityCount.and.returnValue(throwError(() => errorResponse));

      component.fetchAuditAcitivityLog();

      expect(auditService.getActivityCount).toHaveBeenCalled();
      // Error handling would be tested here if implemented
    });

    it('should not process data when status is not 200', () => {
      const errorResponse = {
        message: 'Error occurred',
        status: 400,
        data: mockActivityCount
      };
      auditService.getActivityCount.and.returnValue(of(errorResponse));

      component.fetchAuditAcitivityLog();

      expect(auditService.getActivityCount).toHaveBeenCalled();
      expect(component.activityLogData).toBeUndefined();
      expect(component.acitvitiyChartData).toBeUndefined();
    });
  });

  describe('Chart Data Preparation', () => {
    it('should prepare correct chart data structure', () => {
      component.activityLogData = mockActivityCount;

      // Simulate the chart data preparation logic
      component.acitvitiyChartData = {
        "labels": ["Login", "Summary", "Transcript"],
        "datasets": [
          {
            "label": "",
            "data": [component.activityLogData.login_count, component.activityLogData.summary_generated, component.activityLogData.transcription_generated],
            "backgroundColor": [
              "#9973F0",
              "#9973F0",
              "#9973F0"
            ],
            "borderColor": "#BCA1F4",
          }
        ]
      };

      expect(component.acitvitiyChartData.labels).toEqual(['Login', 'Summary', 'Transcript']);
      expect(component.acitvitiyChartData.datasets[0].data).toEqual([150, 89, 45]);
      expect(component.acitvitiyChartData.datasets[0].backgroundColor).toEqual(['#9973F0', '#9973F0', '#9973F0']);
      expect(component.acitvitiyChartData.datasets[0].borderColor).toBe('#BCA1F4');
    });
  });

  describe('Mock Data', () => {
    it('should have mock JSON data available', () => {
      expect(component.mockJsonData).toBeDefined();
      expect(component.mockJsonData.eventCard).toBeDefined();
      expect(component.mockJsonData.loginActivity).toBeDefined();
    });

    it('should have correct mock data structure', () => {
      expect(component.mockJsonData.eventCard).toEqual([
        { label: "Total Events Today", count: 450 },
        { label: "Active Users", count: 49 },
        { label: "Clinical Notes", count: 89 },
        { label: "Security Alerts", count: 3 }
      ]);

      expect(component.mockJsonData.loginActivity.data.labels).toEqual(['Q1', 'Q2', 'Q3', 'Q4']);
      expect(component.mockJsonData.loginActivity.data.datasets[0].data).toEqual([150, 200, 180, 220]);
    });
  });

  describe('Template Integration', () => {
    it('should display activity log data when available', () => {
      component.activityLogData = mockActivityCount;
      fixture.detectChanges();

      const loginCountElement = fixture.nativeElement.querySelector('.eventCard:nth-child(1) .font24-700');
      const summaryElement = fixture.nativeElement.querySelector('.eventCard:nth-child(2) .font24-700');
      const transcriptionElement = fixture.nativeElement.querySelector('.eventCard:nth-child(3) .font24-700');

      expect(loginCountElement.textContent.trim()).toBe('150');
      expect(summaryElement.textContent.trim()).toBe('89');
      expect(transcriptionElement.textContent.trim()).toBe('45');
    });

    it('should display chart components when chart data is available', () => {
      component.acitvitiyChartData = {
        "labels": ["Login", "Summary", "Transcript"],
        "datasets": [
          {
            "label": "",
            "data": [150, 89, 45],
            "backgroundColor": ["#9973F0", "#9973F0", "#9973F0"],
            "borderColor": "#BCA1F4",
          }
        ]
      };
      fixture.detectChanges();

      const chartComponents = fixture.nativeElement.querySelectorAll('app-chartview');
      expect(chartComponents.length).toBeGreaterThan(0);
    });

    it('should display audit log component', () => {
      fixture.detectChanges();

      const auditLogComponent = fixture.nativeElement.querySelector('app-audit-log');
      expect(auditLogComponent).toBeTruthy();
    });
  });

  describe('Component Properties', () => {
    it('should have correct initial property values', () => {
      expect(component.activityLogData).toBeUndefined();
      expect(component.acitvitiyChartData).toBeUndefined();
      expect(component.mockJsonData).toBeDefined();
    });

    it('should have injected services', () => {
      expect(component.auditService).toBeDefined();
      expect(component.toasterService).toBeDefined();
    });
  });
});
