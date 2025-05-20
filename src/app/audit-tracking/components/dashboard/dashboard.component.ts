import { Component } from '@angular/core';

import * as mockData from '../../audit-tracking.mock.json';
import { ChartviewComponent } from "../../../shared/components/chartview/chartview.component";
import { SharedModule } from '../../../shared/shared.module';
import { AuditLogComponent } from "../audit-log/audit-log.component";

@Component({
  selector: 'app-dashboard',
  imports: [SharedModule, AuditLogComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  mockJsonData = mockData;
} 
