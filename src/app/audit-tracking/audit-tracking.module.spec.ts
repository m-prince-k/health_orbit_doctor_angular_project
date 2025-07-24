import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatIconModule } from '@angular/material/icon';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AuditLogComponent } from './components/audit-log/audit-log.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AuditTrackingService } from './service/audit-tracking.service';

describe('Audit Tracking Module', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        ReactiveFormsModule,
        MatTableModule,
        MatPaginatorModule,
        MatIconModule,
        BrowserAnimationsModule
      ],
      providers: [AuditTrackingService]
    });
  });

  it('should create AuditLogComponent', () => {
    const component = TestBed.createComponent(AuditLogComponent);
    expect(component.componentInstance).toBeTruthy();
  });

  it('should create DashboardComponent', () => {
    const component = TestBed.createComponent(DashboardComponent);
    expect(component.componentInstance).toBeTruthy();
  });

  it('should provide AuditTrackingService', () => {
    const service = TestBed.inject(AuditTrackingService);
    expect(service).toBeTruthy();
  });

  it('should have all required Angular Material modules', () => {
    const matTableModule = TestBed.inject(MatTableModule);
    const matPaginatorModule = TestBed.inject(MatPaginatorModule);
    const matIconModule = TestBed.inject(MatIconModule);

    expect(matTableModule).toBeTruthy();
    expect(matPaginatorModule).toBeTruthy();
    expect(matIconModule).toBeTruthy();
  });

  it('should have ReactiveFormsModule for form handling', () => {
    const reactiveFormsModule = TestBed.inject(ReactiveFormsModule);
    expect(reactiveFormsModule).toBeTruthy();
  });

  it('should have HttpClientTestingModule for HTTP testing', () => {
    const httpClientTestingModule = TestBed.inject(HttpClientTestingModule);
    expect(httpClientTestingModule).toBeTruthy();
  });
}); 