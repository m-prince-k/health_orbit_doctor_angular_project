


import { Injectable, ChangeDetectorRef, WritableSignal, signal, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ToasterService } from './toaster.service';
import { ChunkedAudioRecordingService } from './chunked-audio-recording.service';
import { AudioWebSocketService } from './audio-websocket.service';

@Injectable({
  providedIn: 'root'
})
export class RecodingService {
  private mediaRecorder!: MediaRecorder;
  private stream!: MediaStream;
  private audioChunks!: Blob[];
  private startTime!: number;
  private timer: any;
  pauseTime: any;
  totalElapsedTime: number = 0;
  displayTime: any

  elapsedTime!: number;
  isRecording: boolean = false;
  isAudioRecorded: boolean = false;
  isPaused: boolean = false;
  isStop: boolean = false;
  audioURL: string = '';
  // audioBlob$:BehaviorSubject<Blob | null> = new BehaviorSubject<Blob | null>(null);
  audioBlob$: WritableSignal<File | undefined> = signal(undefined);
  isLogoutUser: WritableSignal<boolean> = signal(false);
  startRecording$:WritableSignal<boolean> = signal(false);
  stopRecording$:WritableSignal<boolean> = signal(false);

  // NEW: Chunked recording mode flag
  // When true, uses 30-second chunks with WebSocket streaming
  // When false, uses legacy single-file recording
  useChunkedRecording$: WritableSignal<boolean> = signal(true);
  currentSessionId$: WritableSignal<string | null> = signal(null);

  toasterService = inject(ToasterService);
  chunkedRecordingService = inject(ChunkedAudioRecordingService);
  audioWebSocketService = inject(AudioWebSocketService);

  constructor() { }

  async startRecording() {
    this.reset();
  
    try {
      // NEW: Check if chunked recording mode is enabled
      if (this.useChunkedRecording$()) {
        // Generate new session ID for chunked recording
        const sessionId = ChunkedAudioRecordingService.generateSessionId();
        this.currentSessionId$.set(sessionId);
        
        console.log('[RecodingService] Starting CHUNKED recording mode with session:', sessionId);
        
        // Start chunked recording with WebSocket streaming
        await this.chunkedRecordingService.startRecording(sessionId);
        
        this.isRecording = true;
        this.startRecording$.set(true);
        
        this.toasterService.showToaster(
          {
            title: 'Recording Started',
            message: 'Recording in 30-second chunks with real-time transcription.',
          },
          'success-light'
        );
        
        return;
      }

      // LEGACY: Original single-file recording logic
      console.log('[RecodingService] Starting LEGACY recording mode');
      
      // Step 1: Request and validate microphone access
      await this.ensureMicrophoneAccess();
  
      // Step 2: Get the audio stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  
      // Step 3: Validate the stream for audio activity
      // await this.validateStream(stream);
      this.stream = stream;
  
      // Step 4: Initialize MediaRecorder
      this.initMediaRecorder(stream);
  
      // Step 5: Start recording
      this.mediaRecorder.start();
      this.startTimer();
    } catch (error: any) {
      this.showErrorToaster('Recording Error', error.message || 'An error occurred during recording.');
    }
  }
  
  stopRecording() {
    if (this.isRecording) {
      // NEW: Check if using chunked recording mode
      if (this.useChunkedRecording$() && this.chunkedRecordingService.isActivelyRecording()) {
        console.log('[RecodingService] Stopping CHUNKED recording mode');
        
        // Stop chunked recording
        this.chunkedRecordingService.stopRecording();
        
        this.isRecording = false;
        this.stopRecording$.set(true);
        
        this.toasterService.showToaster(
          {
            title: 'Recording Stopped',
            message: 'Processing transcription... Please wait.',
          },
          'info-light'
        );
        
        return;
      }

      // LEGACY: Original single-file recording logic
      console.log('[RecodingService] Stopping LEGACY recording mode');
      
      this.isRecording = false;
      if (this.mediaRecorder.state !== 'inactive') {
        this.mediaRecorder.stop();
      }
      this.stream.getTracks().forEach((track) => track.stop());
      this.cleanupAfterStop();
    }
  }
  
  // Ensure microphone access is granted
  private async ensureMicrophoneAccess() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  
      this.toasterService.showToaster(
        {
          title: 'Notification',
          message: 'Microphone access granted.',
        },
        'info-light'
      );
  
      // Stop the stream immediately after permission is granted
      stream.getTracks().forEach((track) => track.stop());
    } catch (error: any) {
      if (error.name === 'NotAllowedError') {
        this.showErrorToaster('Microphone Access Denied', 'User denied microphone access.');
      } else if (error.name === 'NotFoundError') {
        this.showErrorToaster('No Microphone Found', 'No microphone device is available.');
      } else {
        this.showErrorToaster('Microphone Access Error', error.message || 'An unknown error occurred.');
      }
      throw error;
    }
  }
  
  // Validate the microphone stream
  private async validateStream(stream: MediaStream) {
    if (!stream) {
      throw new Error('Microphone stream is empty. Check hardware or permissions.');
    }
    await this.validateAudioStream(stream);
    this.stream = stream;
  }
  
  // Initialize the MediaRecorder
  private initMediaRecorder(stream: MediaStream) {
    const options = {mimeType:'audio/webm'}
    this.mediaRecorder = new MediaRecorder(stream);
  
    if (!MediaRecorder.isTypeSupported(this.mediaRecorder.mimeType)) {
      this.showErrorToaster('Unsupported MIME Type', this.mediaRecorder.mimeType);
      return;
    }
  
    this.mediaRecorder.ondataavailable = this.handleDataAvailable.bind(this);
    this.mediaRecorder.onstop = this.handleRecordingStop.bind(this);
    this.mediaRecorder.onerror = (event: any) => {
      this.showErrorToaster('MediaRecorder Error', event.message || 'An unknown error occurred.');
    };
  
    this.isRecording = true;
    this.isAudioRecorded = false;
    this.audioChunks = [];
    this.startTime = Date.now();
    this.elapsedTime = 0;
  }
  
  // Validate audio input stream for activity
  private async validateAudioStream(stream: MediaStream): Promise<void> {
    const audioContext = new AudioContext();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaStreamSource(stream);
    source.connect(analyser);
  
    if (audioContext.state === 'suspended') {
      await audioContext.resume();
    }
  
    const data = new Uint8Array(analyser.frequencyBinCount);
  
    // Add a delay for microphone initialization
    await new Promise((resolve) => setTimeout(resolve, 200));
  
    const audioDetected = await this.checkAudioActivity(analyser, data);
  
    if (!audioDetected) {
      this.showErrorToaster('Audio Input Error', 'No audio detected. Ensure the microphone is functioning and unmuted.');
      throw new Error('No audio detected.');
    }
  }
  
  // Check for audio activity in the stream
  private checkAudioActivity(analyser: AnalyserNode, data: Uint8Array): Promise<boolean> {
    return new Promise((resolve) => {
      let attempts = 0;
      const interval = setInterval(() => {
        analyser.getByteFrequencyData(data);
        if (data.some((v) => v > 5)) { // Adjust the threshold as needed
          clearInterval(interval);
          resolve(true);
        }
        attempts++;
        if (attempts > 10) { // Try for ~0.2 seconds
          clearInterval(interval);
          resolve(false);
        }
      }, 20); // Check every 20ms
    });
  }
  
  // Handle data chunks during recording
  private handleDataAvailable(event: BlobEvent) {
    if (event.data.size > 0) {
      this.audioChunks.push(event.data);
    } else {
      this.showErrorToaster('Data Chunk Error', 'No data in the recorded chunk.');
    }
  }
  
  // Handle recording stop event
  private handleRecordingStop() {
    if (this.audioChunks.length === 0) {
      this.showErrorToaster('Recording Error', 'No data recorded. Possible hardware or configuration issue.');
      return;
    }
  
    const audioBlob = new Blob(this.audioChunks, { type: 'audio/mpeg' });
    if (audioBlob.size === 0) {
      this.showErrorToaster('Audio Blob Error', 'Generated audio blob is empty.');
      return;
    }
  
    this.audioURL = URL.createObjectURL(audioBlob);
    this.isAudioRecorded = true;
    this.convertAudioToMp3(audioBlob);
    clearInterval(this.timer);
  }
  
  // Utility to show an error toaster
  private showErrorToaster(title: string, message: string) {
    this.toasterService.showToaster({ title, message }, 'error-light');
  }
  
  // Cleanup after stopping the recording
  private cleanupAfterStop() {
    this.isStop = true;
    this.isPaused = false;
    clearInterval(this.timer);
  }
  


  pauseRecording() {
    if (this.isRecording && this.mediaRecorder.state === 'recording') {
      this.mediaRecorder.pause();
      this.stream.getTracks().forEach(track => (track.enabled = false));
      this.isPaused = true;
      clearInterval(this.timer);
      this.elapsedTime += (Date.now() - this.startTime) / 1000;
    } else {
      this.toasterService.showToaster({
        title: 'Notification',
        message: "Pause recording called, but recorder is not in a recording state."
      }, 'info-light')
    }
  }

  resumeRecording() {
    if (this.isRecording && this.mediaRecorder.state === 'paused') {
      this.stream.getTracks().forEach(track => (track.enabled = true));
      this.mediaRecorder.resume();
      this.isPaused = false;
      this.startTime = Date.now();
      this.startTimer();
    } else {
      this.toasterService.showToaster({
        title: 'Notification',
        message: "Resume recording called, but recorder is not paused."
      }, 'info-light')
    }
  }

  reset() {
    this.audioChunks = [];
    this.startTime = 0;
    this.elapsedTime = 0;
    this.totalElapsedTime = 0;
    this.isRecording = false;
    this.isAudioRecorded = false;
    this.isPaused = false;
    this.isStop = false;
    this.audioURL = '';
    this.displayTime = '00:00';
    this.stopRecording();
    
    // Reset chunked recording state
    this.currentSessionId$.set(null);
  }

  private convertAudioToMp3(audioBlob: Blob) {
    const formatDateTime = () => {
      const date = new Date();
      const yyyy = date.getFullYear();
      const MM = String(date.getMonth() + 1).padStart(2, '0');
      const dd = String(date.getDate()).padStart(2, '0');
      const hh = String(date.getHours()).padStart(2, '0');
      const mm = String(date.getMinutes()).padStart(2, '0');
      const ss = String(date.getSeconds()).padStart(2, '0');

      // Get microseconds
      const microseconds = Math.floor(performance.now() * 1000);

      // Generate two random digits
      const randomDigits = Math.floor(Math.random() * 90 + 10); // Random two digits between 10 and 99

      return `${yyyy}-${MM}-${dd}_${hh}-${mm}-${ss}_${microseconds}_${randomDigits}`;
    };
    const fileName = `HO_${formatDateTime()}`
    const file = new File([audioBlob], fileName + '.mp3', { type: 'audio/mpeg' });
    this.audioBlob$.set(file);
  }

  private startTimer() {
    this.timer = setInterval(() => {
      const currentElapsedTime = (Date.now() - this.startTime) / 1000;
      this.totalElapsedTime = this.elapsedTime + currentElapsedTime;
      this.displayTime = this.formatTime(this.totalElapsedTime);
    }, 1000);
  }

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${this.pad(minutes)}:${this.pad(secs)}`;
  }

  private pad(value: number): string {
    return value < 10 ? '0' + value : value.toString();
  }
}
