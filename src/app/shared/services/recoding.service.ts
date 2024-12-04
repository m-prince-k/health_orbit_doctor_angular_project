


import { Injectable, ChangeDetectorRef, WritableSignal, signal, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ToasterService } from './toaster.service';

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

  toasterService = inject(ToasterService);

  constructor() { }

  async startRecording() {
    this.reset();
  
    try {
      // Request and validate microphone access
      await this.ensureMicrophoneAccess();
  
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      await this.validateStream(stream);
  
      // Initialize MediaRecorder
      this.initMediaRecorder(stream);
  
      // Start recording
      this.mediaRecorder.start();
      this.startTimer();
    } catch (error:any) {
      console.error('Recording Error:', error);
    }
  }
  
  stopRecording() {
    if (this.isRecording) {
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
      // Request microphone access
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      console.log(stream, "Media Devices stream")
      // Microphone access granted
      this.toasterService.showToaster({
        title:'Notification',
        message:'Microphone access granted:'
      },'info-light')
      // Stop the stream immediately after permission is granted
      stream.getTracks().forEach(track => track.stop());
    } catch (error:any) {
      // Handle cases where permission is denied or not available
      if (error.name === 'NotAllowedError') {
        this.toasterService.showToaster({
          title:'Error',
          message:'Microphone access denied by the user.'
        },'error-light')
      } else if (error.name === 'NotFoundError') {
        this.toasterService.showToaster({
          title:'Error',
          message:'No microphone device found.'
        },'error-light')
      } else {
        console.error('Error accessing microphone:', error);
        this.toasterService.showToaster({
          title:'Error',
          message:'Error accessing microphone:' + error,
        },'error-light')
      }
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
    this.mediaRecorder = new MediaRecorder(stream);
  
    if (!MediaRecorder.isTypeSupported(this.mediaRecorder.mimeType)) {
      this.showErrorToaster('Unsupported MIME type', this.mediaRecorder.mimeType);
    }
  
    this.mediaRecorder.ondataavailable = this.handleDataAvailable.bind(this);
    this.mediaRecorder.onstop = this.handleRecordingStop.bind(this);
    this.mediaRecorder.onerror = (event:any) => {
      this.showErrorToaster('MediaRecorder Error', event);
    };
  
    this.isRecording = true;
    this.isAudioRecorded = false;
    this.audioChunks = [];
    this.startTime = Date.now();
    this.elapsedTime = 0;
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
  
  // Validate audio input stream for activity
  private async validateAudioStream(stream: MediaStream): Promise<void> {
    const audioContext = new AudioContext();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaStreamSource(stream);
    source.connect(analyser);
  
    const data = new Uint8Array(analyser.frequencyBinCount);
    const audioDetected = await this.checkAudioActivity(analyser, data);
    console.log(audioDetected, "Audio Detected")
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
        if (data.some((v) => v > 0)) {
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
    const file = new File([audioBlob], fileName, { type: 'audio/mpeg' });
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
