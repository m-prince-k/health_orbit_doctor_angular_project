import {
  BehaviorSubject,
  ɵɵdefineInjectable
} from "./chunk-IAZ5COUM.js";
import {
  __async
} from "./chunk-KBUIKKCC.js";

// src/app/shared/services/recoding.service.ts
var RecodingService = class _RecodingService {
  constructor() {
    this.totalElapsedTime = 0;
    this.isRecording = false;
    this.isAudioRecorded = false;
    this.isPaused = false;
    this.isStop = false;
    this.audioURL = "";
    this.audioBlob$ = new BehaviorSubject(null);
  }
  startRecording() {
    return __async(this, null, function* () {
      try {
        const stream = yield navigator.mediaDevices.getUserMedia({ audio: true });
        this.stream = stream;
        this.mediaRecorder = new MediaRecorder(stream);
        this.isRecording = true;
        this.isAudioRecorded = false;
        this.audioChunks = [];
        this.startTime = Date.now();
        this.elapsedTime = 0;
        this.mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            this.audioChunks.push(event.data);
          }
        };
        this.mediaRecorder.onstop = () => {
          const audioBlob = new Blob(this.audioChunks, { type: "audio/mpeg" });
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
    });
  }
  stopRecording() {
    if (this.isRecording) {
      this.isRecording = false;
      this.mediaRecorder.stop();
      this.stream.getTracks().forEach((track) => track.stop());
      this.isStop = true;
      this.isPaused = false;
      clearInterval(this.timer);
    }
  }
  pauseRecording() {
    if (this.isRecording && this.mediaRecorder.state === "recording") {
      this.mediaRecorder.pause();
      this.stream.getTracks().forEach((track) => track.enabled = false);
      this.isPaused = true;
      clearInterval(this.timer);
      this.elapsedTime += (Date.now() - this.startTime) / 1e3;
    }
  }
  resumeRecording() {
    if (this.isRecording && this.mediaRecorder.state === "paused") {
      this.stream.getTracks().forEach((track) => track.enabled = true);
      this.mediaRecorder.resume();
      this.isPaused = false;
      this.startTime = Date.now();
      this.startTimer();
    }
  }
  startTimer() {
    this.timer = setInterval(() => {
      const currentElapsedTime = (Date.now() - this.startTime) / 1e3;
      this.totalElapsedTime = this.elapsedTime + currentElapsedTime;
      this.displayTime = this.formatTime(this.totalElapsedTime);
    }, 1e3);
  }
  formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${this.pad(minutes)}:${this.pad(secs)}`;
  }
  pad(value) {
    return value < 10 ? "0" + value : value.toString();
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
    this.audioURL = "";
    this.displayTime = "00:00";
  }
  convertAudioToMp3(audioBlob) {
    this.audioBlob$.next(new File([audioBlob], "recording.mp3", { type: "audio/webm" }));
  }
  static {
    this.\u0275fac = function RecodingService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RecodingService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _RecodingService, factory: _RecodingService.\u0275fac, providedIn: "root" });
  }
};

export {
  RecodingService
};
//# sourceMappingURL=chunk-7NWMJV4U.js.map
