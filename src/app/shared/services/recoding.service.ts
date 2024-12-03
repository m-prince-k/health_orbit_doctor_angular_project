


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
      // Request microphone access
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      if (!stream) {
        throw new Error('Microphone stream is empty. Check hardware or permissions.');
      }

      // Check microphone permissions
      await this.checkMicrophonePermission();

      // Validate audio input
      await this.validateAudioStream(stream);

      this.stream = stream;
      this.mediaRecorder = new MediaRecorder(stream);

      if (!MediaRecorder.isTypeSupported(this.mediaRecorder.mimeType)) {
        this.toasterService.showToaster({ title: 'Error', message: `Unsupported MIME type: ${this.mediaRecorder.mimeType}` }, 'error-light');

      }

      this.isRecording = true;
      this.isAudioRecorded = false;
      this.audioChunks = [];
      this.startTime = Date.now();
      this.elapsedTime = 0;

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.audioChunks.push(event.data);
        } else {
          this.toasterService.showToaster({
            title: 'Error',
            message: 'Data available event fired, but no data in the chunk.'
          }, 'error-light');
        }
      };

      this.mediaRecorder.onstop = () => {
        if (this.audioChunks.length === 0) {
          this.toasterService.showToaster({
            title: 'Error',
            message: 'Recording stopped but no data was recorded. Possible hardware or configuration issue.'
          }, 'error-light');
          return;
        }
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/mpeg' });
        if (audioBlob.size === 0) {
          this.toasterService.showToaster({
            title: 'Error',
            message: 'Generated audio blob is empty. Investigate further.'
          }, 'error-light');
          return;
        }

        this.audioURL = URL.createObjectURL(audioBlob);
        this.isAudioRecorded = true;
        this.convertAudioToMp3(audioBlob);
        clearInterval(this.timer);
      };

      this.mediaRecorder.onerror = (event) => {
        this.toasterService.showToaster({
          title: 'Error',
          message: `MediaRecorder encountered an error: ${event}`
        }, 'error-light');

      };

      this.mediaRecorder.start();
      this.startTimer();
    } catch (error) {
      this.toasterService.showToaster({
        title: 'Error',
        message: `Error starting recording ${error}`
      }, 'error-light');
    }
  }

  stopRecording() {
    if (this.isRecording) {
      this.isRecording = false;
      if (this.mediaRecorder.state !== 'inactive') {
        this.mediaRecorder.stop();
      }
      this.stream.getTracks().forEach((track) => track.stop());
      this.isStop = true;
      this.isPaused = false;
      clearInterval(this.timer);
    }
  }

  private async checkMicrophonePermission() {
    const permissions = await navigator.permissions.query({ name: 'microphone' as PermissionName });
    if (permissions.state !== 'granted') {
      throw new Error('Microphone permission is not granted. Please allow microphone access.');
    }
  }

  private async validateAudioStream(stream: MediaStream): Promise<void> {
    const audioContext = new AudioContext();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaStreamSource(stream);
    source.connect(analyser);

    const data = new Uint8Array(analyser.frequencyBinCount);

    const checkAudio = (): Promise<boolean> => {
      return new Promise((resolve) => {
        let attempts = 0;
        const interval = setInterval(() => {
          analyser.getByteFrequencyData(data);
          if (data.some((v) => v > 0)) {
            clearInterval(interval);
            resolve(true);
          }
          attempts++;
          if (attempts > 10) { // Try for 10 frames (~0.2 seconds at 60 FPS)
            clearInterval(interval);
            resolve(false);
          }
        }, 20); // Check every 20ms
      });
    };

    const audioDetected = await checkAudio();
    if (!audioDetected) {
      this.toasterService.showToaster(
        {
          title: 'Error',
          message: 'No audio detected. Ensure the microphone is functioning and unmuted.',
        },
        'error-light'
      );
      throw new Error('No audio detected.');
    }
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
