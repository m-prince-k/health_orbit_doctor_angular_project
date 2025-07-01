import { Component, inject } from '@angular/core';
import { NotificationBannerService } from '../../services/notification-banner.service';

@Component({
  selector: 'app-notification-banner',
  imports: [],
  templateUrl: './notification-banner.component.html',
  styleUrl: './notification-banner.component.scss'
})
export class NotificationBannerComponent {
 notificationService = inject(NotificationBannerService);
}
