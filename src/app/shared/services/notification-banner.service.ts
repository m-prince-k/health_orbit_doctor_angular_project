import { Injectable, signal } from '@angular/core';
import { single, Subject } from 'rxjs';

export interface NotificationBannerConfig {
  title?: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationBannerService {
  isShowNotification = signal(false);

  notificationConfig = signal<NotificationBannerConfig | null>(null);

  showNotification(config: NotificationBannerConfig) {
    this.isShowNotification.update((prevValue)=>prevValue = true);
    this.notificationConfig.update((prevValue)=>prevValue = config);
  }

  hideNotification() {
    this.isShowNotification.update((prevValue)=>prevValue = false);
    this.notificationConfig.update((prevValue)=>prevValue = null);
  }
}