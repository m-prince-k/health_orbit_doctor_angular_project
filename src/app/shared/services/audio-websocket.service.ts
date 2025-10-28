import { Injectable, signal, WritableSignal } from '@angular/core';
import { environment } from '../../../environments/environment';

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
 * AudioWebSocketService
 * 
 * Handles native WebSocket communication for audio chunk streaming
 * and real-time transcription updates from the transcription backend.
 * 
 * This is separate from the existing socket.io-based WebSocketService
 * to avoid conflicts and maintain clean separation of concerns.
 */
@Injectable({
  providedIn: 'root'
})
export class AudioWebSocketService {
  private websocket: WebSocket | null = null;
  private reconnectAttempts = 0;
  private readonly maxReconnectAttempts = 5;
  private sessionId: string | null = null;

  // Signals for reactive state management
  public isConnected$: WritableSignal<boolean> = signal(false);
  public connectionError$: WritableSignal<string | null> = signal(null);
  public chunksSent$: WritableSignal<number> = signal(0);
  public transcriptionStatus$: WritableSignal<WSMessage | null> = signal(null);
  public transcriptionData$: WritableSignal<TranscriptionChunk[]> = signal([]);
  public finalTranscript$: WritableSignal<string | null> = signal(null);

  constructor() { }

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
          this.connectionError$.set(null);
          this.reconnectAttempts = 0;
          resolve();
        };

        // Message received from server
        this.websocket.onmessage = (event) => {
          try {
            const message: WSMessage = JSON.parse(event.data);
            this.handleMessage(message);
          } catch (error) {
            console.error('[AudioWebSocket] Error parsing message:', error);
          }
        };

        // Connection error
        this.websocket.onerror = (error) => {
          console.error('[AudioWebSocket] Error:', error);
          this.connectionError$.set('WebSocket connection error');
        };

        // Connection closed
        this.websocket.onclose = (event) => {
          console.log('[AudioWebSocket] Disconnected:', event.code, event.reason);
          this.isConnected$.set(false);

          // Attempt reconnection if needed
          if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            console.log(`[AudioWebSocket] Reconnecting... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
            setTimeout(() => {
              if (this.sessionId) {
                this.connectWebSocket(this.sessionId).catch(err => {
                  console.error('[AudioWebSocket] Reconnection failed:', err);
                });
              }
            }, 2000);
          }
        };

        // Connection timeout (10 seconds)
        setTimeout(() => {
          if (this.websocket?.readyState !== WebSocket.OPEN) {
            reject(new Error('WebSocket connection timeout'));
          }
        }, 10000);

      } catch (error) {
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
        console.error('[AudioWebSocket] Server error:', message.error);
        this.connectionError$.set(message.error || 'Unknown server error');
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
    isLastChunk: boolean = false
  ): Promise<void> {
    if (!this.websocket || this.websocket.readyState !== WebSocket.OPEN) {
      throw new Error('WebSocket is not connected');
    }

    console.log(`[AudioWebSocket] Sending chunk #${chunkMetadata.chunk_id} (${(audioBlob.size / 1024).toFixed(2)} KB)${isLastChunk ? ' [FINAL]' : ''}`);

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
      audio_data: base64Audio
    };

    // Send via WebSocket
    this.websocket.send(JSON.stringify(message));
  }

  /**
   * Send recording stopped signal to backend
   */
  sendRecordingStopped(): void {
    if (!this.websocket || this.websocket.readyState !== WebSocket.OPEN) {
      console.warn('[AudioWebSocket] Cannot send recording_stopped - not connected');
      return;
    }

    console.log('[AudioWebSocket] Sending recording_stopped signal');
    this.websocket.send(JSON.stringify({ type: 'recording_stopped' }));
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
    this.connectionError$.set(null);
  }

  /**
   * Check if WebSocket is connected
   */
  isConnected(): boolean {
    return this.websocket?.readyState === WebSocket.OPEN;
  }
}

