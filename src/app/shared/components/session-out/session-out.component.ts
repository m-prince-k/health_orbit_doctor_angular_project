import { Component, inject } from '@angular/core';
import { CommonService } from '../../services/common.service';

@Component({
  selector: 'app-session-out',
  standalone: true,
  imports: [],
  templateUrl: './session-out.component.html',
  styleUrl: './session-out.component.scss'
})
export class SessionOutComponent {
  commonService = inject(CommonService);
} 
