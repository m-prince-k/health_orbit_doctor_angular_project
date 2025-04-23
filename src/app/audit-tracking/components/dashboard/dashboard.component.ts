import { Component } from '@angular/core';

import * as mockData from '../../audit-tracking.mock.json';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  mockJsonData = mockData;
} 
