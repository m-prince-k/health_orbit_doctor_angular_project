


import { Injectable, ChangeDetectorRef, WritableSignal, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecodingService {
  private mediaRecorder!: MediaRecorder;
  private stream!: MediaStream;
  private audioChunks!: Blob[];
  private startTime!: number;
  private timer: any;
  pauseTime:any;
  totalElapsedTime:number = 0;
  displayTime:any
  
  elapsedTime!: number;
  isRecording: boolean = false;
  isAudioRecorded: boolean = false;
  isPaused: boolean = false;
  isStop: boolean = false;
  audioURL: string = '';
  // audioBlob$:BehaviorSubject<Blob | null> = new BehaviorSubject<Blob | null>(null);
  audioBlob$:WritableSignal<File | undefined> = signal(undefined);

  constructor() { }

  async startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.stream = stream;
      this.mediaRecorder = new MediaRecorder(stream);
      this.isRecording = true;
      this.isAudioRecorded = false;
      this.audioChunks = [];
      this.startTime = Date.now();
      this.elapsedTime = 0;
  
      this.mediaRecorder.ondataavailable = event => {
        if (event.data.size > 0) {
          this.audioChunks.push(event.data);
        }
      };
  
      this.mediaRecorder.onstop = () => {
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/mpeg' });
        this.audioURL = URL.createObjectURL(audioBlob);
        this.isAudioRecorded = true;
        this.convertAudioToMp3(audioBlob);
        clearInterval(this.timer);
      };
  
      this.mediaRecorder.start();
      this.startTimer();
    } catch (error) {
      console.error("Error starting recording:", error);
    }
  }
  
  stopRecording() {
    if (this.isRecording) {
      this.isRecording = false;
      this.mediaRecorder.stop();
      this.stream.getTracks().forEach(track => track.stop()); // Stop all audio tracks
      this.isStop = true;
      this.isPaused = false;
      clearInterval(this.timer);
    }
  }
  
  pauseRecording() {
    if (this.isRecording && this.mediaRecorder.state === 'recording') {
      this.mediaRecorder.pause();
      this.stream.getTracks().forEach(track => track.enabled = false); // Disable all audio tracks
      this.isPaused = true;
      clearInterval(this.timer);
      this.elapsedTime += (Date.now() - this.startTime) / 1000;
    }
  }
  
  resumeRecording() {
    if (this.isRecording && this.mediaRecorder.state === 'paused') {
      this.stream.getTracks().forEach(track => track.enabled = true); // Enable all audio tracks
      this.mediaRecorder.resume();
      this.isPaused = false;
      this.startTime = Date.now();
      this.startTimer();
    }
  }
  
  startTimer() {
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
  
  reset() {
    this.stopRecording(); 
    this.audioChunks = []; 
    this.startTime = 0; 
    this.elapsedTime = 0;
    this.totalElapsedTime = 0;
    this.isRecording = false;
    this.isAudioRecorded = false;
    this.isPaused = false;
    this.isStop = false;
    this.audioURL = ''; 
    this.displayTime = '00:00'; // Reset display time
  }
  
  convertAudioToMp3(audioBlob: Blob) {
    // Implementation for converting audio to MP3
    // this.audioBlob$.next(new File([audioBlob], 'recording.mp3', { type: 'audio/webm' }));
    const file = new File([audioBlob], 'recording.mp3', { type: 'audio/webm' });
    this.audioBlob$.set(file);
  }
}
