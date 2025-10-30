import { Injectable, signal, WritableSignal } from '@angular/core';
import { BehaviorSubject, fromEvent, merge, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

/**
 * NetworkConnectivityService
 * 
 * Monitors browser online/offline status and provides reactive signals
 * for tracking network connectivity changes.
 * 
 * Features:
 * - Detects online/offline events via navigator.onLine
 * - Provides reactive observable for connection status
 * - Callback registration for connection changes
 * - Helper methods to check current connectivity status
 */
@Injectable({
  providedIn: 'root'
})
export class NetworkConnectivityService {
  // Observable for online/offline status
  public isOnline$: Observable<boolean>;
  
  // Signal for reactive state
  public isOnlineSignal$: WritableSignal<boolean>;
  
  // Callbacks for connection changes
  private connectionChangeCallbacks: Array<(isOnline: boolean) => void> = [];

  constructor() {
    // Initialize with current online status
    this.isOnlineSignal$ = signal(navigator.onLine);
    
    // Create observable from online/offline events
    const online$ = fromEvent(window, 'online').pipe(map(() => true));
    const offline$ = fromEvent(window, 'offline').pipe(map(() => false));
    
    this.isOnline$ = merge(online$, offline$);
    
    // Subscribe to changes and update signal
    this.isOnline$.subscribe(isOnline => {
      console.log(`[NetworkConnectivity] Network status changed: ${isOnline ? 'ONLINE' : 'OFFLINE'}`);
      this.isOnlineSignal$.set(isOnline);
      
      // Notify all registered callbacks
      this.connectionChangeCallbacks.forEach(callback => callback(isOnline));
    });
    
    console.log(`[NetworkConnectivity] Service initialized. Current status: ${navigator.onLine ? 'ONLINE' : 'OFFLINE'}`);
  }

  /**
   * Check if currently online
   */
  isOnline(): boolean {
    return navigator.onLine;
  }

  /**
   * Check if currently offline
   */
  isOffline(): boolean {
    return !navigator.onLine;
  }

  /**
   * Register a callback for connection changes
   * @param callback Function to call when connection status changes
   */
  onConnectionChange(callback: (isOnline: boolean) => void): void {
    this.connectionChangeCallbacks.push(callback);
  }

  /**
   * Wait for online connection
   * @param timeoutMs Maximum time to wait in milliseconds (default: 0 = wait indefinitely)
   * @returns Promise that resolves when online or rejects on timeout
   */
  waitForOnline(timeoutMs: number = 0): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.isOnline()) {
        resolve();
        return;
      }

      let timeoutId: any = null;
      
      const onlineHandler = () => {
        if (timeoutId) clearTimeout(timeoutId);
        window.removeEventListener('online', onlineHandler);
        resolve();
      };

      window.addEventListener('online', onlineHandler);

      if (timeoutMs > 0) {
        timeoutId = setTimeout(() => {
          window.removeEventListener('online', onlineHandler);
          reject(new Error('Timeout waiting for online connection'));
        }, timeoutMs);
      }
    });
  }
}

