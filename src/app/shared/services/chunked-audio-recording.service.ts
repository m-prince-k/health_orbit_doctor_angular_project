import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { AudioWebSocketService } from './audio-websocket.service';
import { AudioOfflineStorageService } from './audio-offline-storage.service';
import { AudioConverterService } from './audio-converter.service';
import { TranslationService } from './translation.service';
import { ConversationService } from './conversation.service';

/**
 * ChunkedAudioRecordingService
 * 
 * Handles audio recording in 30-second chunks and streams them
 * to the backend via WebSocket for real-time transcription.
 * 
 * Key Features:
 * - Records audio in 30-second chunks
 * - Automatically sends chunks via WebSocket
 * - Detects best codec for browser compatibility (Safari, Chrome, Firefox)
 * - Validates audio blobs before sending
 * - Handles recording state management
 * - Clears previous session's offline chunks on start
 */
@Injectable({
  providedIn: 'root'
})
export class ChunkedAudioRecordingService {
  // Recording constants
  private readonly CHUNK_DURATION_MS = 30000; // 30 seconds

  // Recording state
  private audioStream: MediaStream | null = null;
  private isRecording = false;
  private isLastChunk = false;
  private currentChunkId = 0;
  private currentChunkStartTime = 0;
  private recordingStartTime = 0;
  private timerInterval: any = null;
  private selectedMimeType: string | null = null;
  private currentRecorder: MediaRecorder | null = null; // Track current recorder instance
  private chunkTimeout: any = null; // Track the 30-second timeout
  private isPaused = false; // Track pause state
  private pausedTime = 0; // Track how long we've been paused (to adjust timer)
  private pauseStartTime: number | null = null; // Track when pause started
  private chunkElapsedTime = 0; // Track actual recording time for current chunk (excluding paused time)
  private chunkStartTime = 0; // Track when current chunk started recording (actual time, not paused)
  private chunkPausedTime = 0; // Track paused time for current chunk

  // Signals for reactive state
  public recordingTime$: WritableSignal<string> = signal('00:00');
  public isRecordingActive$: WritableSignal<boolean> = signal(false);
  public recordingError$: WritableSignal<string | null> = signal(null);
  public isPaused$: WritableSignal<boolean> = signal(false);

  public singalToRunAPI: WritableSignal<boolean> = signal(false);
  public combineChunkArray: WritableSignal<Array<any>> = signal([]);
  public sessionId: WritableSignal<string> = signal('');
  public isProcessingStart:WritableSignal<boolean> = signal(false);

  // WAV file generation signals
  public localWavFile$: WritableSignal<Blob | null> = signal(null);
  public localWavUrl$: WritableSignal<string | null> = signal(null);
  public isGeneratingWav$: WritableSignal<boolean> = signal(false);

  conversationService = inject(ConversationService);
  translationService = inject(TranslationService);

  constructor(
    private audioWebSocketService: AudioWebSocketService,
    private offlineStorage: AudioOfflineStorageService,
    private audioConverter: AudioConverterService,
  ) { }

  /**
   * Start chunked audio recording
   * @param sessionId Unique session identifier for WebSocket connection
   */
  async startRecording(sessionId: string): Promise<void> {
    try {
      console.log('[ChunkedRecording] Starting recording with session:', sessionId);
      this.sessionId.update(()=>sessionId);

      // Reset state
      this.resetState();

      // Clear previous session's offline chunks to prevent mixing
      try {
        await this.offlineStorage.clearSession(sessionId);
        console.log('[ChunkedRecording] ✓ Cleared previous offline chunks for session');
      } catch (error) {
        console.warn('[ChunkedRecording] Warning: Failed to clear previous chunks:', error);
        // Continue anyway - not critical
      }

      // Attempt to connect to WebSocket (non-blocking)
      // Recording will start even if WebSocket connection fails
      // Chunks will be stored locally and sent when connection is established
      this.audioWebSocketService.connectWebSocket(sessionId).catch(error => {
        console.warn('[ChunkedRecording] WebSocket connection failed, but recording will continue:', error);
        console.log('[ChunkedRecording] Chunks will be stored locally and sent when connection is established');
      });

      // Request microphone access with optimal settings
      this.audioStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 2,          // Stereo for better quality
          sampleRate: 44100,        // Standard CD-quality sample rate
          echoCancellation: true,   // Reduce echo and feedback
          noiseSuppression: true,   // Reduce background noise
          autoGainControl: true     // Normalize volume levels
        }
      });

      console.log('[ChunkedRecording] Microphone access granted');

      // Validate audio tracks
      const audioTracks = this.audioStream.getAudioTracks();
      if (audioTracks.length === 0) {
        throw new Error('No audio tracks found in media stream');
      }

      console.log('[ChunkedRecording] Audio tracks:', audioTracks.length);
      audioTracks.forEach((track, index) => {
        console.log(`  Track ${index}: ${track.label}, enabled: ${track.enabled}, state: ${track.readyState}`);
      });

      // Select best MIME type for this browser
      this.selectedMimeType = this.getBestMimeType();
      console.log('[ChunkedRecording] Selected codec:', this.selectedMimeType);

      // Initialize recording state
      this.recordingStartTime = Date.now();
      this.currentChunkId = 0;
      this.isRecording = true;
      this.isLastChunk = false;
      this.isRecordingActive$.set(true);
      this.recordingError$.set(null);
      // Reset pause state
      this.isPaused = false;
      this.pausedTime = 0;
      this.pauseStartTime = null;
      this.isPaused$.set(false);

      // Start timer
      this.startTimer();

      // Start the recording loop
      this.recordingLoop().catch(error => {
        console.error('[ChunkedRecording] Recording loop error:', error);
        this.recordingError$.set(error.message);
        this.stopRecording();
      });

    } catch (error: any) {
      console.error('[ChunkedRecording] Error starting recording:', error);
      this.recordingError$.set(error.message || 'Failed to start recording');
      this.cleanup();
      throw error;
    }
  }

  /**
   * Pause recording
   */
  pauseRecording(): void {
    if (!this.isRecording || this.isPaused) {
      return;
    }

    console.log('[ChunkedRecording] Pausing recording...');
    this.isPaused = true;
    this.pauseStartTime = Date.now();
    this.isPaused$.set(true);
    
    // Pause the MediaRecorder (not stop - so we can resume the same chunk)
    if (this.currentRecorder && this.currentRecorder.state === 'recording') {
      try {
        this.currentRecorder.pause();
        console.log('[ChunkedRecording] MediaRecorder paused');
        
        // Clear the timeout while paused - it will be recalculated on resume
        if (this.chunkTimeout) {
          clearTimeout(this.chunkTimeout);
          this.chunkTimeout = null;
        }
      } catch (error) {
        console.error('[ChunkedRecording] Error pausing MediaRecorder:', error);
      }
    }
    
    console.log('[ChunkedRecording] Recording paused');
  }

  /**
   * Resume recording
   */
  resumeRecording(): void {
    if (!this.isRecording || !this.isPaused) {
      return;
    }

    console.log('[ChunkedRecording] Resuming recording...');
    
    // Calculate pause duration and add to total paused time
    let pauseDuration = 0;
    if (this.pauseStartTime) {
      pauseDuration = Date.now() - this.pauseStartTime;
      this.pausedTime += pauseDuration;
      this.chunkPausedTime += pauseDuration; // Track pause time for current chunk
      this.pauseStartTime = null;
    }

    // Resume the MediaRecorder (same instance, continues same chunk)
    if (this.currentRecorder && this.currentRecorder.state === 'paused') {
      try {
        this.currentRecorder.resume();
        console.log('[ChunkedRecording] MediaRecorder resumed');
        
        // Adjust the timeout to account for paused time
        // Calculate remaining time: original 30s - (elapsed time - paused time)
        const elapsedRealTime = Date.now() - this.chunkStartTime;
        const elapsedRecordingTime = elapsedRealTime - this.chunkPausedTime;
        const remainingTime = this.CHUNK_DURATION_MS - elapsedRecordingTime;
        
        if (remainingTime > 0) {
          // Set new timeout with remaining time
          this.chunkTimeout = setTimeout(() => {
            if (this.currentRecorder && this.currentRecorder.state !== 'inactive') {
              console.log('[ChunkedRecording] Stopping recorder after adjusted timeout');
              this.currentRecorder.stop();
            }
          }, remainingTime);
          console.log(`[ChunkedRecording] Adjusted timeout: ${remainingTime}ms remaining (chunk paused for ${pauseDuration}ms, total chunk paused: ${this.chunkPausedTime}ms)`);
        } else {
          // Time already elapsed, stop immediately
          console.log('[ChunkedRecording] Recording time already elapsed, stopping immediately');
          const recorderToStop = this.currentRecorder;
          if (recorderToStop && recorderToStop.state !== 'inactive') {
            recorderToStop.stop();
          }
        }
      } catch (error) {
        console.error('[ChunkedRecording] Error resuming MediaRecorder:', error);
      }
    }

    this.isPaused = false;
    this.isPaused$.set(false);
    console.log('[ChunkedRecording] Recording resumed');
  }

  /**
   * Toggle pause/resume state
   */
  togglePause(): void {
    if (this.isPaused) {
      this.resumeRecording();
    } else {
      this.pauseRecording();
    }
  }

  /**
   * Stop recording and immediately send the final chunk
   */
  stopRecording(): void {
    console.log('[ChunkedRecording] Stopping recording...');
    
    // If paused, resume first to calculate correct paused time
    if (this.isPaused && this.pauseStartTime) {
      const pauseDuration = Date.now() - this.pauseStartTime;
      this.pausedTime += pauseDuration;
      this.pauseStartTime = null;
      this.isPaused = false;
      this.isPaused$.set(false);
    }

    this.isRecording = false;
    this.isLastChunk = true;

    // Clear the 30-second timeout if it exists
    if (this.chunkTimeout) {
      clearTimeout(this.chunkTimeout);
      this.chunkTimeout = null;
      console.log('[ChunkedRecording] Cleared chunk timeout');
    }

    // Immediately stop the current MediaRecorder to flush remaining audio
    if (this.currentRecorder && this.currentRecorder.state !== 'inactive') {
      console.log('[ChunkedRecording] Immediately stopping current recorder to send final chunk');
      this.currentRecorder.stop();
    }

    // Send recording stopped signal to backend
    // this.audioWebSocketService.sendRecordingStopped();

    // Generate local WAV file from all collected chunks
    this.generateLocalWavFile();

    // Cleanup will be called by the recording loop
  }

  /**
   * Main recording loop - records and sends 30-second chunks
   */
  private async recordingLoop(): Promise<void> {
    while (this.isRecording) {
      try {
        // Check if recording was stopped
        if (!this.isRecording) {
          break;
        }

        this.currentChunkStartTime = Date.now();

        console.log(`[ChunkedRecording] Recording chunk #${this.currentChunkId}...`);

        // Record a single 30-second chunk
        // Note: MediaRecorder pause/resume is handled natively, so we don't need to wait here
        const { audioBlob, chunkMetadata } = await this.recordSingleChunk();

        console.log(`[ChunkedRecording] Chunk #${this.currentChunkId} recorded: ${chunkMetadata.duration}s, ${(audioBlob.size / 1024).toFixed(2)} KB`);

        // Validate audio blob
        try {
          await this.validateAudioBlob(audioBlob);
        } catch (validationError: any) {
          console.warn('[ChunkedRecording] Audio validation warning:', validationError.message);
          // Continue anyway - backend has robust error handling
        }

        // Check if this should be marked as the last chunk
        const shouldMarkAsLast = this.isLastChunk || !this.isRecording;

        // Send chunk to backend via WebSocket
        try {
          // send output language also 
          let output_language;
          let selectedLanguageCode = this.conversationService.selectedLangugae();
          if (selectedLanguageCode) {
            output_language = this.translationService.languageList$().find((language: any) => language.code === selectedLanguageCode);
          } else {
            output_language = 'English';
          }
            await this.audioWebSocketService.sendAudioChunk(audioBlob, chunkMetadata, shouldMarkAsLast,output_language.name || 'English');
          this.currentChunkId++;
        } catch (sendError: any) {
          console.error(`[ChunkedRecording] Failed to send chunk #${this.currentChunkId}:`, sendError);
          // Continue anyway
        }

      } catch (error: any) {
        console.error('[ChunkedRecording] Error in recording loop:', error);

        if (this.isRecording && !this.isPaused) {
          // Wait before retrying (only if not paused)
          await new Promise(resolve => setTimeout(resolve, 1000));
        } else if (!this.isRecording) {
          // Exit loop if not recording
          break;
        }
      }
    }

    console.log('[ChunkedRecording] Recording loop ended');
    this.cleanup();
  }

  /**
   * Record a single 30-second chunk
   */
  private recordSingleChunk(): Promise<{
    audioBlob: Blob;
    chunkMetadata: {
      chunk_id: number;
      start_time: string;
      end_time: string;
      duration: number;
    };
  }> {
    return new Promise((resolve, reject) => {
      try {
        if (!this.audioStream || !this.selectedMimeType) {
          reject(new Error('Audio stream or MIME type not initialized'));
          return;
        }

        const chunks: Blob[] = [];

        // Create a new MediaRecorder for this chunk
        const recorderOptions = {
          mimeType: this.selectedMimeType,
          audioBitsPerSecond: 192000  // 192kbps for high-quality audio
        };

        const recorder = new MediaRecorder(this.audioStream, recorderOptions);

        // Store reference to current recorder so pause/resume/stop can control it
        this.currentRecorder = recorder;
        
        // Track when this chunk started recording (for timeout calculation)
        this.chunkStartTime = Date.now();
        this.chunkElapsedTime = 0;
        this.chunkPausedTime = 0; // Reset paused time for new chunk

        console.log(`[ChunkedRecording] Starting chunk with:`, {
          mimeType: recorder.mimeType,
          audioBitsPerSecond: recorderOptions.audioBitsPerSecond,
          state: recorder.state
        });

        // Collect data chunks
        recorder.ondataavailable = (event) => {
          if (event.data && event.data.size > 0) {
            chunks.push(event.data);
            this.combineChunkArray().push(event.data);
            console.log(`[ChunkedRecording] Data chunk received: ${event.data.size} bytes`);
          } else {
            console.warn('[ChunkedRecording] Data event fired but no data or zero size');
          }
        };

        // When recording stops
        recorder.onstop = () => {
          const chunkEndTime = Date.now();
          const chunkDurationMs = chunkEndTime - this.currentChunkStartTime;
          const chunkDurationSec = (chunkDurationMs / 1000).toFixed(3);

          console.log(`[ChunkedRecording] Recorder stopped. Collected ${chunks.length} data chunks`);

          // Clear timeout reference
          if (this.chunkTimeout) {
            clearTimeout(this.chunkTimeout);
            this.chunkTimeout = null;
          }

          // Clear recorder reference
          this.currentRecorder = null;

          // Combine chunks into single blob
          const audioBlob = new Blob(chunks, { type: this.selectedMimeType! });

          console.log(`[ChunkedRecording] Created blob: ${audioBlob.size} bytes, type: ${audioBlob.type}`);

          if (audioBlob.size === 0) {
            console.error('[ChunkedRecording] ERROR: Created blob has zero size!');
            reject(new Error('Recorded audio blob is empty (0 bytes)'));
            return;
          }

          // Prepare metadata
          const chunkMetadata = {
            chunk_id: this.currentChunkId,
            start_time: new Date(this.currentChunkStartTime).toISOString(),
            end_time: new Date(chunkEndTime).toISOString(),
            duration: parseFloat(chunkDurationSec)
          };

          resolve({ audioBlob, chunkMetadata });
        };

        recorder.onerror = (event: any) => {
          console.error('[ChunkedRecording] MediaRecorder error:', event);
          // Clear references on error
          this.currentRecorder = null;
          if (this.chunkTimeout) {
            clearTimeout(this.chunkTimeout);
            this.chunkTimeout = null;
          }
          reject(event.error || new Error('MediaRecorder error occurred'));
        };

        // Start recording
        recorder.start();
        console.log(`[ChunkedRecording] Recorder started, will record for ${this.CHUNK_DURATION_MS}ms`);

        // Stop recording after CHUNK_DURATION_MS
        this.chunkTimeout = setTimeout(() => {
          if (recorder.state !== 'inactive') {
            console.log('[ChunkedRecording] Stopping recorder after 30-second timeout');
            recorder.stop();
          } else {
            console.warn('[ChunkedRecording] Recorder already inactive at timeout');
          }
        }, this.CHUNK_DURATION_MS);

      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Detect browser type for codec optimization
   */
  private detectBrowser(): string {
    const userAgent = navigator.userAgent.toLowerCase();

    if (userAgent.indexOf('safari') !== -1 && userAgent.indexOf('chrome') === -1) {
      return 'safari';
    } else if (userAgent.indexOf('chrome') !== -1 || userAgent.indexOf('chromium') !== -1) {
      return 'chrome';
    } else if (userAgent.indexOf('firefox') !== -1) {
      return 'firefox';
    } else if (userAgent.indexOf('edg') !== -1) {
      return 'edge';
    }

    return 'unknown';
  }

  /**
   * Get the best supported MIME type for recording based on browser
   */
  private getBestMimeType(): string {
    const browser = this.detectBrowser();

    let mimeTypePriorities: string[] = [];

    if (browser === 'safari') {
      // Safari prefers MP4/AAC
      mimeTypePriorities = [
        'audio/mp4',
        'audio/mp4;codecs=mp4a.40.2',
        'audio/webm;codecs=opus',
        'audio/webm'
      ];
      console.log('[ChunkedRecording] Safari detected: Prioritizing MP4/AAC codec');
    } else if (browser === 'firefox') {
      // Firefox prefers WebM/Opus
      mimeTypePriorities = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/ogg;codecs=opus',
        'audio/mp4'
      ];
      console.log('[ChunkedRecording] Firefox detected: Prioritizing WebM/Opus codec');
    } else {
      // Chrome, Edge, and others
      mimeTypePriorities = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/mp4',
        'audio/ogg;codecs=opus'
      ];
      console.log(`[ChunkedRecording] ${browser} detected: Prioritizing WebM/Opus codec`);
    }

    // Test each MIME type and return the first supported one
    for (const mimeType of mimeTypePriorities) {
      if (MediaRecorder.isTypeSupported(mimeType)) {
        console.log(`[ChunkedRecording] Selected codec: ${mimeType}`);
        return mimeType;
      }
    }

    // Fallback
    const fallbackTypes = ['audio/webm', 'audio/ogg', 'audio/wav', 'audio/mpeg'];
    for (const mimeType of fallbackTypes) {
      if (MediaRecorder.isTypeSupported(mimeType)) {
        console.warn(`[ChunkedRecording] Fallback codec selected: ${mimeType}`);
        return mimeType;
      }
    }

    throw new Error('No supported audio MIME type found in this browser');
  }

  /**
   * Validate that audio blob has actual audio data
   */
  private async validateAudioBlob(blob: Blob): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!blob || blob.size === 0) {
        reject(new Error('Audio blob is empty'));
        return;
      }

      // Minimum reasonable size for 1 second of audio
      const minSize = 1000; // 1KB
      if (blob.size < minSize) {
        console.warn(`[ChunkedRecording] Warning: Audio blob is very small (${blob.size} bytes)`);
      }

      // Create temporary audio element to validate playability
      const audio = new Audio();
      const objectUrl = URL.createObjectURL(blob);

      audio.onloadedmetadata = () => {
        if (audio.duration && audio.duration > 0) {
          console.log(`[ChunkedRecording] Audio validated: ${audio.duration.toFixed(2)}s duration`);
          URL.revokeObjectURL(objectUrl);
          resolve();
        } else {
          console.warn('[ChunkedRecording] Warning: Audio duration is 0 or undefined');
          URL.revokeObjectURL(objectUrl);
          resolve(); // Still proceed
        }
      };

      audio.onerror = (error) => {
        console.warn('[ChunkedRecording] Audio validation warning:', error);
        URL.revokeObjectURL(objectUrl);
        resolve(); // Still proceed
      };

      audio.src = objectUrl;

      // Timeout after 2 seconds
      setTimeout(() => {
        URL.revokeObjectURL(objectUrl);
        resolve();
      }, 2000);
    });
  }

  /**
   * Start the recording timer
   */
  private startTimer(): void {
    this.timerInterval = setInterval(() => {
      if (this.recordingStartTime && !this.isPaused) {
        // Calculate elapsed time minus paused time
        const elapsed = Math.floor((Date.now() - this.recordingStartTime - this.pausedTime) / 1000);
        this.recordingTime$.set(this.formatTime(elapsed));
      } else if (this.isPaused && this.pauseStartTime) {
        // Show elapsed time (frozen during pause)
        const elapsed = Math.floor((this.pauseStartTime - this.recordingStartTime - this.pausedTime) / 1000);
        this.recordingTime$.set(this.formatTime(elapsed));
      }
    }, 1000);
  }

  /**
   * Format seconds into MM:SS
   */
  private formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  /**
   * Cleanup recording resources
   */
  private cleanup(): void {
    console.log('[ChunkedRecording] Cleaning up...');

    // Clear chunk timeout
    if (this.chunkTimeout) {
      clearTimeout(this.chunkTimeout);
      this.chunkTimeout = null;
    }

    // Clear recorder reference
    this.currentRecorder = null;

    // Stop audio tracks
    if (this.audioStream) {
      this.audioStream.getTracks().forEach(track => track.stop());
      this.audioStream = null;
    }

    // Clear timer
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }

    // Reset state
    this.isRecording = false;
    this.isLastChunk = false;
    this.selectedMimeType = null;
    this.isRecordingActive$.set(false);
    
    // Reset pause state
    this.isPaused = false;
    this.pausedTime = 0;
    this.pauseStartTime = null;
    this.isPaused$.set(false);
    this.chunkPausedTime = 0;
    this.chunkElapsedTime = 0;
    this.chunkStartTime = 0;

    console.log('[ChunkedRecording] Cleanup complete');
  }

  /**
   * Generate local WAV file from all recorded chunks
   * This runs automatically when recording stops
   */
  private async generateLocalWavFile(): Promise<void> {
    const chunks = this.combineChunkArray();

    if (!chunks || chunks.length === 0) {
      console.warn('[ChunkedRecording] No chunks available for WAV generation');
      return;
    }

    try {
      console.log(`[ChunkedRecording] Starting local WAV generation from ${chunks.length} chunks...`);
      this.isGeneratingWav$.set(true);

      // Convert all chunks to a single WAV file
      const wavBlob = await this.audioConverter.convertBlobsToWav(chunks);

      // Revoke previous URL if exists
      const previousUrl = this.localWavUrl$();
      if (previousUrl) {
        URL.revokeObjectURL(previousUrl);
      }

      // Create download URL
      const wavUrl = URL.createObjectURL(wavBlob);

      // Update signals
      this.localWavFile$.set(wavBlob);
      this.localWavUrl$.set(wavUrl);
      this.isGeneratingWav$.set(false);

      console.log('[ChunkedRecording] ✓ Local WAV file generated successfully:', {
        size: (wavBlob.size / 1024 / 1024).toFixed(2) + ' MB',
        url: wavUrl
      });

    } catch (error) {
      console.error('[ChunkedRecording] Failed to generate local WAV file:', error);
      this.isGeneratingWav$.set(false);
      this.recordingError$.set('Failed to generate downloadable audio file');
    }
  }

  /**
   * Reset all state
   */
  private resetState(): void {
    this.currentChunkId = 0;
    this.recordingTime$.set('00:00');
    this.recordingError$.set(null);
    this.audioWebSocketService.resetState();

    // Reset pause state
    this.isPaused = false;
    this.pausedTime = 0;
    this.pauseStartTime = null;
    this.isPaused$.set(false);
    this.chunkPausedTime = 0;
    this.chunkElapsedTime = 0;
    this.chunkStartTime = 0;

    // Clear previous WAV file
    const previousUrl = this.localWavUrl$();
    if (previousUrl) {
      URL.revokeObjectURL(previousUrl);
    }
    this.localWavFile$.set(null);
    this.localWavUrl$.set(null);
    this.isGeneratingWav$.set(false);
  }

  /**
   * Check if currently recording
   */
  isActivelyRecording(): boolean {
    return this.isRecording;
  }

  /**
   * Check if currently paused
   */
  isPausedRecording(): boolean {
    return this.isPaused;
  }

  /**
   * Generate a unique session ID
   */
  static generateSessionId(): string {
    return crypto.randomUUID();
  }
}

