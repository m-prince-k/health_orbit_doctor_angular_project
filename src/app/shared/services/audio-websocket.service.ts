import { Injectable, signal, WritableSignal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { NetworkConnectivityService } from './network-connectivity.service';
import { AudioOfflineStorageService } from './audio-offline-storage.service';

/**
 * Message types for WebSocket communication with transcription backend
 */
export interface WSMessage {
  type: 'connection_established' | 'chunk_received' | 'status_update' | 'recording_stopped_ack' | 'final_transcript' | 'error' | 'pong';
  message?: string;
  session_id:string;
  chunk_id?: number;
  filename?: string;
  size_kb?: number;
  status?: 'in_queue' | 'processing' | 'completed';
  progress_percent?: number;
  processed_count?: number;
  chunk_count?: number;
  transcription?: TranscriptionChunk[];
  final_transcript?: string;
  error?: string;
}

export interface TranscriptionChunk {
  start_time: number;
  data: TranscriptionLine[];
}

export interface TranscriptionLine {
  speaker: string;
  text: string;
  start_time: string;
  end_time: string;
}

/**
 * Socket error information for comprehensive error monitoring
 */
export interface SocketError {
  type: 'connection_error' | 'server_error' | 'parse_error' | 'timeout' | 'reconnection_failed' | 'unexpected_close' | 'send_failed' | 'unknown';
  message: string;
  code?: number;
  reason?: string;
  timestamp: number;
  originalError?: any;
}

/**
 * AudioWebSocketService
 * 
 * Handles native WebSocket communication for audio chunk streaming
 * and real-time transcription updates from the transcription backend.
 * 
 * This is separate from the existing socket.io-based WebSocketService
 * to avoid conflicts and maintain clean separation of concerns.
 * 
 * Enhanced with offline support:
 * - Detects network connectivity status
 * - Stores chunks locally in IndexedDB when offline
 * - Automatically uploads queued chunks when connection is restored
 * - Maintains sequential chunk order during upload
 */
@Injectable({
  providedIn: 'root'
})
export class AudioWebSocketService {
  private websocket: WebSocket | null = null;
  private reconnectAttempts = 0;
  private readonly maxReconnectAttempts = 5;
  private sessionId: string | null = null;
  private isProcessingQueue = false;

  // Signals for reactive state management
  public isConnected$: WritableSignal<boolean> = signal(false);
  public connectionError$: WritableSignal<string | null> = signal(null);
  public chunksSent$: WritableSignal<number> = signal(0);
  public transcriptionStatus$: WritableSignal<WSMessage | null> = signal(null);
  public transcriptionData$: WritableSignal<TranscriptionChunk[]> = signal([]);
  public finalTranscript$: WritableSignal<string | null> = signal(null);
  public queuedChunksCount$: WritableSignal<number> = signal(0);
  
  // Unified socket error monitoring - use this for fallback logic
  public socketError$: WritableSignal<SocketError | null> = signal(null);

  constructor(
    private networkService: NetworkConnectivityService,
    private offlineStorage: AudioOfflineStorageService
  ) {
    // Listen for network changes
    this.networkService.onConnectionChange((isOnline) => {
      this.handleNetworkChange(isOnline);
    });
  }

  /**
   * Set socket error - unified error monitoring
   * @param type Error type
   * @param message Error message
   * @param code Optional error code
   * @param reason Optional reason
   * @param originalError Optional original error object
   */
  private setSocketError(
    type: SocketError['type'],
    message: string,
    code?: number,
    reason?: string,
    originalError?: any
  ): void {
    const error: SocketError = {
      type,
      message,
      code,
      reason,
      timestamp: Date.now(),
      originalError
    };
    this.socketError$.set(error);
    // Also update connectionError$ for backward compatibility
    this.connectionError$.set(message);
    console.error(`[AudioWebSocket] Socket Error [${type}]:`, message, code ? `Code: ${code}` : '', reason ? `Reason: ${reason}` : '');
  }

  /**
   * Clear socket error
   */
   clearSocketError(): void {
    this.socketError$.set(null);
    this.connectionError$.set(null);
  }

  /**
   * Connect to WebSocket server
   * @param sessionId Unique session identifier
   * @returns Promise that resolves when connection is established
   */
  connectWebSocket(sessionId: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!sessionId) {
        reject(new Error('Session ID is required'));
        return;
      }

      this.sessionId = sessionId;
      
      // Build WebSocket URL (wss:// for secure connection)
      const wsUrl = `${environment.audioWebSocketUrl}/ws/${sessionId}`;
      
      console.log('[AudioWebSocket] Connecting to:', wsUrl);

      try {
        this.websocket = new WebSocket(wsUrl);

        // Connection opened
        this.websocket.onopen = () => {
          console.log('[AudioWebSocket] Connected successfully');
          this.isConnected$.set(true);
          this.clearSocketError();
          this.reconnectAttempts = 0;
          
          // Process any queued chunks when connection is established
          // This handles the case where recording started before WebSocket connected
          this.processQueuedChunks().catch(error => {
            console.warn('[AudioWebSocket] Failed to process queued chunks after connection:', error);
          });
          
          resolve();
        };

        // Message received from server
        this.websocket.onmessage = (event) => {
          try {
            const message: WSMessage = JSON.parse(event.data);
            this.handleMessage(message);
          } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to parse WebSocket message';
            this.setSocketError('parse_error', errorMessage, undefined, undefined, error);
          }
        };

        // Connection error
        this.websocket.onerror = (error) => {
          const errorMessage = 'WebSocket connection error';
          this.setSocketError('connection_error', errorMessage, undefined, undefined, error);
          reject(new Error(errorMessage));
        };

        // Connection closed
        this.websocket.onclose = (event) => {
          console.log('[AudioWebSocket] Disconnected:', event.code, event.reason);
          this.isConnected$.set(false);

          // Check if this was an unexpected closure (error codes 1000-1015 indicate errors)
          if (event.code !== 1000 && event.code !== 1001) {
            const errorMessage = `WebSocket connection closed unexpectedly: Code ${event.code}`;
            this.setSocketError('unexpected_close', errorMessage, event.code, event.reason);
          }

          // Attempt reconnection if needed
          if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            console.log(`[AudioWebSocket] Reconnecting... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
            setTimeout(() => {
              if (this.sessionId) {
                this.connectWebSocket(this.sessionId).catch(err => {
                  const errorMessage = err instanceof Error ? err.message : 'Reconnection failed';
                  this.setSocketError('reconnection_failed', errorMessage, undefined, undefined, err);
                });
              }
            }, 2000);
          } else {
            // Max reconnection attempts reached
            this.setSocketError('reconnection_failed', 'Maximum reconnection attempts reached', undefined, `Failed after ${this.maxReconnectAttempts} attempts`);
          }
        };

        // Connection timeout (10 seconds)
        setTimeout(() => {
          if (this.websocket?.readyState !== WebSocket.OPEN) {
            const errorMessage = 'WebSocket connection timeout';
            this.setSocketError('timeout', errorMessage);
            reject(new Error(errorMessage));
          }
        }, 10000);

      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to create WebSocket connection';
        this.setSocketError('connection_error', errorMessage, undefined, undefined, error);
        reject(error);
      }
    });
  }

  /**
   * Handle incoming WebSocket messages
   */
  private handleMessage(message: WSMessage): void {
    console.log('[AudioWebSocket] Message received:', message.type);

    switch (message.type) {
      case 'connection_established':
        console.log('[AudioWebSocket]', message.message);
        break;

      case 'chunk_received':
        // Increment chunks sent counter
        this.chunksSent$.update(count => count + 1);
        console.log(`[AudioWebSocket] Chunk #${message.chunk_id} received: ${message.filename} (${message.size_kb} KB)`);
        break;

      case 'status_update':
        // Update transcription status and data
        this.transcriptionStatus$.set(message);
        if (message.transcription) {
          this.transcriptionData$.set(message.transcription);
        }
        console.log(`[AudioWebSocket] Status: ${message.status} | Progress: ${message.progress_percent}%`);
        break;

      case 'recording_stopped_ack':
        console.log('[AudioWebSocket] Recording stopped acknowledged by server');
        break;

      case 'final_transcript':
        // Final transcript received after recording stopped
        this.finalTranscript$.set(message.final_transcript || null);
        console.log('[AudioWebSocket] Final transcript received');
        break;

      case 'error':
        const serverErrorMessage = message.error || 'Unknown server error';
        this.setSocketError('server_error', serverErrorMessage);
        break;

      case 'pong':
        // Heartbeat response
        break;

      default:
        console.warn('[AudioWebSocket] Unknown message type:', message);
    }
  }

  /**
   * Send audio chunk to backend via WebSocket
   * Enhanced with offline support - stores locally if no connection
   * @param audioBlob The recorded audio blob
   * @param chunkMetadata Metadata about the chunk
   * @param isLastChunk Whether this is the final chunk
   */
  async sendAudioChunk(
    audioBlob: Blob,
    chunkMetadata: {
      chunk_id: number;
      start_time: string;
      end_time: string;
      duration: number;
    },
    isLastChunk: boolean = false,
    output_language:string = 'English'
  ): Promise<void> {
    // Check network connectivity
    if (!this.networkService.isOnline()) {
      console.log(`[AudioWebSocket] Offline - storing chunk #${chunkMetadata.chunk_id} locally`);
      
      if (!this.sessionId) {
        throw new Error('Session ID is not set');
      }
      
      // Store chunk locally
      await this.offlineStorage.storeChunk(
        this.sessionId,
        audioBlob,
        chunkMetadata,
        isLastChunk,
        output_language
      );
      
      // Update queued chunks count
      const count = await this.offlineStorage.getChunkCount(this.sessionId);
      this.queuedChunksCount$.set(count);
      
      return;
    }

    // Check WebSocket connection
    if (!this.websocket || this.websocket.readyState !== WebSocket.OPEN) {
      console.log(`[AudioWebSocket] WebSocket not connected - storing chunk #${chunkMetadata.chunk_id} locally`);
      
      if (!this.sessionId) {
        throw new Error('Session ID is not set');
      }
      
      // Store chunk locally
      await this.offlineStorage.storeChunk(
        this.sessionId,
        audioBlob,
        chunkMetadata,
        isLastChunk,
        output_language
      );
      
      // Update queued chunks count
      const count = await this.offlineStorage.getChunkCount(this.sessionId);
      this.queuedChunksCount$.set(count);
      
      return;
    }

    // Online and connected - send immediately
    await this.sendChunkViaWebSocket(audioBlob, chunkMetadata, isLastChunk,output_language);
  }

  /**
   * Internal method to send chunk via WebSocket
   */
  private async sendChunkViaWebSocket(
    audioBlob: Blob,
    chunkMetadata: {
      chunk_id: number;
      start_time: string;
      end_time: string;
      duration: number;
    },
    isLastChunk: boolean = false,
    output_language:string = 'English'
  ): Promise<void> {
    console.log(`[AudioWebSocket] Sending chunk #${chunkMetadata.chunk_id} (${(audioBlob.size / 1024).toFixed(2)} KB)${isLastChunk ? ' [FINAL]' : ''}`);

    try {
      // Convert blob to base64
      const base64Audio = await this.blobToBase64(audioBlob);

      // Prepare message
      const message = {
        type: 'audio_chunk',
        chunk_id: chunkMetadata.chunk_id,
        start_time: chunkMetadata.start_time,
        end_time: chunkMetadata.end_time,
        duration: chunkMetadata.duration,
        is_last_chunk: isLastChunk,
        audio_data: base64Audio,
        output_language: output_language
      };

      // Send via WebSocket
      if (!this.websocket || this.websocket.readyState !== WebSocket.OPEN) {
        throw new Error('WebSocket is not connected');
      }
      
      this.websocket.send(JSON.stringify(message));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to send audio chunk';
      this.setSocketError('send_failed', errorMessage, undefined, `Chunk ID: ${chunkMetadata.chunk_id}`, error);
      throw error;
    }
  }

  /**
   * Send recording stopped signal to backend
   */
  sendRecordingStopped(): void {
    if (!this.websocket || this.websocket.readyState !== WebSocket.OPEN) {
      const errorMessage = 'Cannot send recording_stopped - WebSocket not connected';
      this.setSocketError('send_failed', errorMessage);
      console.warn('[AudioWebSocket]', errorMessage);
      return;
    }

    try {
      console.log('[AudioWebSocket] Sending recording_stopped signal');
      this.websocket.send(JSON.stringify({ type: 'recording_stopped' }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to send recording_stopped signal';
      this.setSocketError('send_failed', errorMessage, undefined, undefined, error);
    }
  }

  /**
   * Convert Blob to base64 string
   */
  private async blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        // Remove the data URL prefix (e.g., "data:audio/webm;base64,")
        const base64Data = base64.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  /**
   * Handle network connectivity changes
   * @param isOnline Whether the network is online
   */
  private async handleNetworkChange(isOnline: boolean): Promise<void> {
    console.log(`[AudioWebSocket] Network changed: ${isOnline ? 'ONLINE' : 'OFFLINE'}`);
    
    if (isOnline && this.sessionId) {
      // Network is back online - attempt to reconnect WebSocket if needed
      if (!this.websocket || this.websocket.readyState !== WebSocket.OPEN) {
        try {
          console.log('[AudioWebSocket] Attempting to reconnect WebSocket...');
          await this.connectWebSocket(this.sessionId);
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to reconnect WebSocket after network restoration';
          this.setSocketError('reconnection_failed', errorMessage, undefined, undefined, error);
          return;
        }
      }
      
      // Process any queued chunks
      await this.processQueuedChunks();
    }
  }

  /**
   * Process all queued chunks from offline storage
   * Sends them sequentially to maintain order
   * Can be called when WebSocket connects to send previously queued chunks
   */
  async processQueuedChunks(): Promise<void> {
    if (this.isProcessingQueue) {
      console.log('[AudioWebSocket] Already processing queue, skipping...');
      return;
    }
    
    if (!this.sessionId) {
      console.warn('[AudioWebSocket] No session ID set, cannot process queued chunks');
      return;
    }
    
    this.isProcessingQueue = true;
    
    try {
      // Get all queued chunks for this session
      const queuedChunks = await this.offlineStorage.getChunksForSession(this.sessionId);
      
      if (queuedChunks.length === 0) {
        console.log('[AudioWebSocket] No queued chunks to process');
        return;
      }
      
      console.log(`[AudioWebSocket] Processing ${queuedChunks.length} queued chunks...`);
      
      // Send each chunk sequentially
      for (let i = 0; i < queuedChunks.length; i++) {
        const chunk = queuedChunks[i];
        
        try {
          // Check if still online and connected
          if (!this.networkService.isOnline() || 
              !this.websocket || 
              this.websocket.readyState !== WebSocket.OPEN) {
            console.log('[AudioWebSocket] Connection lost while processing queue, stopping...');
            break;
          }
          
          console.log(`[AudioWebSocket] Sending queued chunk ${i + 1}/${queuedChunks.length} (ID: #${chunk.chunkId})`);
          
          // Send chunk via WebSocket (include output_language from stored chunk)
          await this.sendChunkViaWebSocket(
            chunk.blob,
            chunk.metadata,
            chunk.isLastChunk,
            chunk.output_language || 'English'
          );
          
          // Delete chunk from storage after successful send
          const chunkKey = (chunk as any).id; // IndexedDB auto-generated key
          if (chunkKey) {
            await this.offlineStorage.deleteChunk(chunkKey);
          }
          
          console.log(`[AudioWebSocket] ✓ Queued chunk sent successfully (ID: #${chunk.chunkId})`);
          
          // Update queued chunks count
          const remainingCount = await this.offlineStorage.getChunkCount(this.sessionId);
          this.queuedChunksCount$.set(remainingCount);
          
          // Small delay to prevent overwhelming the server
          await new Promise(resolve => setTimeout(resolve, 100));
          
        } catch (error) {
          console.error(`[AudioWebSocket] Failed to send queued chunk #${chunk.chunkId}:`, error);
          // Continue with next chunk
        }
      }
      
      const finalCount = await this.offlineStorage.getChunkCount(this.sessionId);
      console.log(`[AudioWebSocket] ✓ Queue processing complete. Remaining chunks: ${finalCount}`);
      
    } catch (error) {
      console.error('[AudioWebSocket] Error processing queued chunks:', error);
    } finally {
      this.isProcessingQueue = false;
    }
  }

  /**
   * Disconnect WebSocket
   */
  disconnectWebSocket(): void {
    if (this.websocket) {
      console.log('[AudioWebSocket] Disconnecting...');
      this.websocket.close();
      this.websocket = null;
      this.sessionId = null;
      this.isConnected$.set(false);
      this.reconnectAttempts = 0;
    }
  }

  /**
   * Reset all state signals
   */
  resetState(): void {
    this.chunksSent$.set(0);
    this.transcriptionStatus$.set(null);
    this.transcriptionData$.set([]);
    this.finalTranscript$.set(null);
    this.clearSocketError();
  }

  /**
   * Check if WebSocket is connected
   */
  isConnected(): boolean {
    return this.websocket?.readyState === WebSocket.OPEN;
  }

  /**
   * Check if there's a socket error
   * @returns true if there's an error, false otherwise
   */
  hasError(): boolean {
    return this.socketError$() !== null;
  }

  /**
   * Get the current socket error
   * @returns Current socket error or null if no error
   */
  getError(): SocketError | null {
    return this.socketError$();
  }
}

