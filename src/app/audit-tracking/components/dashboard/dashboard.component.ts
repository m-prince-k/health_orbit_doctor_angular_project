import { Component, inject } from '@angular/core';

import * as mockData from '../../audit-tracking.mock.json';
import { ChartviewComponent } from "../../../shared/components/chartview/chartview.component";
import { SharedModule } from '../../../shared/shared.module';
import { AuditLogComponent } from "../audit-log/audit-log.component";
import { AuditTrackingService } from '../../service/audit-tracking.service';
import { ACTIVITYCOUNT, ACTIVITYLOGCOUNT } from '../../model/audit-tracking.model';
import { ToasterService } from '../../../shared/services/toaster.service';

@Component({
  selector: 'app-dashboard',
  imports: [SharedModule, AuditLogComponent, ChartviewComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  mockJsonData = mockData;
  activityLogData!: ACTIVITYCOUNT;

  auditService = inject(AuditTrackingService);
  toasterService = inject(ToasterService);

  acitvitiyChartData!: any;

  ngOnInit() {
    this.fetchAuditAcitivityLog();
  }

  fetchAuditAcitivityLog() {
    this.auditService.getActivityCount().subscribe({
      next: (response: ACTIVITYLOGCOUNT) => {
        console.log(response);
        if (response.status === 200) {
          this.toasterService.showToaster({
            title: 'Success',
            message: response?.message,
          }, 'success-light');
          this.activityLogData = response?.data;
          this.acitvitiyChartData = {
            "labels": ["Login", "Summary", "Transcript"],
            "datasets": [
              {
                "label": "",
                "data": [this.activityLogData.login_count, this.activityLogData.summary_generated, this.activityLogData.transcription_generated],
                "backgroundColor": [
                  "#9973F0",
                  "#9973F0",
                  "#9973F0"
                ],
                "borderColor": "#BCA1F4",
              }
            ]
          }
          console.log(this.acitvitiyChartData);
        }
      }
    })
  }
} 
