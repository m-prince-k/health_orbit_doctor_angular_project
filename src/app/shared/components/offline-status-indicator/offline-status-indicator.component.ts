import { Component, computed, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NetworkConnectivityService } from '../../services/network-connectivity.service';
import { AudioWebSocketService } from '../../services/audio-websocket.service';

/**
 * OfflineStatusIndicatorComponent
 * 
 * Optional UI component to display:
 * - Network connectivity status (online/offline)
 * - Number of queued audio chunks waiting to be sent
 * - Visual feedback when chunks are being uploaded
 * 
 * Usage:
 * Add this component to your recording UI template:
 * <app-offline-status-indicator />
 */
@Component({
  selector: 'app-offline-status-indicator',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="offline-status-container" *ngIf="showIndicator()">
      <div class="status-badge" [ngClass]="statusClass()">
        <span class="status-icon">{{ statusIcon() }}</span>
        <span class="status-text">{{ statusText() }}</span>
      </div>
      
      <div class="queued-chunks" *ngIf="queuedCount() > 0">
        <span class="chunk-icon">📦</span>
        <span class="chunk-text">{{ queuedCount() }} chunk(s) queued</span>
      </div>
    </div>
  `,
  styles: [`
    .offline-status-container {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 1000;
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    .status-badge {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
      transition: all 0.3s ease;
    }

    .status-badge.online {
      background-color: #4caf50;
      color: white;
    }

    .status-badge.offline {
      background-color: #f44336;
      color: white;
      animation: pulse 2s ease-in-out infinite;
    }

    .status-badge.reconnecting {
      background-color: #ff9800;
      color: white;
    }

    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.7;
      }
    }

    .status-icon {
      font-size: 16px;
    }

    .queued-chunks {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border-radius: 8px;
      font-size: 13px;
      background-color: #2196f3;
      color: white;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    }

    .chunk-icon {
      font-size: 14px;
    }

    .chunk-text {
      font-weight: 500;
    }
  `]
})
export class OfflineStatusIndicatorComponent {
  private networkService = inject(NetworkConnectivityService);
  private audioWebSocketService = inject(AudioWebSocketService);

  // Signals
  isOnline = this.networkService.isOnlineSignal$;
  queuedCount = this.audioWebSocketService.queuedChunksCount$;
  isConnected = this.audioWebSocketService.isConnected$;

  // Computed values
  showIndicator = computed(() => {
    // Show indicator if offline OR if there are queued chunks
    return !this.isOnline() || this.queuedCount() > 0;
  });

  statusClass = computed(() => {
    if (!this.isOnline()) {
      return 'offline';
    }
    if (this.queuedCount() > 0) {
      return 'reconnecting';
    }
    return 'online';
  });

  statusIcon = computed(() => {
    if (!this.isOnline()) {
      return '📡';
    }
    if (this.queuedCount() > 0) {
      return '🔄';
    }
    return '✓';
  });

  statusText = computed(() => {
    if (!this.isOnline()) {
      return 'Offline - Saving locally';
    }
    if (this.queuedCount() > 0) {
      return 'Uploading queued chunks...';
    }
    return 'Connected';
  });

  constructor() {
    // Log status changes for debugging
    effect(() => {
      const online = this.isOnline();
      const queued = this.queuedCount();
      console.log(`[OfflineIndicator] Status: ${online ? 'Online' : 'Offline'}, Queued: ${queued}`);
    });
  }
}

