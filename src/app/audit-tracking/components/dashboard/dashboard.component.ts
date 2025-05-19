import { Component } from '@angular/core';

import * as mockData from '../../audit-tracking.mock.json';
import { ChartviewComponent } from "../../../shared/components/chartview/chartview.component";
import { SharedModule } from '../../../shared/shared.module';

@Component({
  selector: 'app-dashboard',
  imports: [ChartviewComponent, SharedModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  mockJsonData = mockData;
} 
