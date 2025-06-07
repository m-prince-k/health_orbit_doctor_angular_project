import {
  ToasterService
} from "./chunk-6KKJVXVL.js";
import {
  Injectable,
  inject,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-BHQEO4K2.js";
import {
  __async
} from "./chunk-CIDBZ36H.js";

// src/app/shared/services/recoding.service.ts
var _RecodingService = class _RecodingService {
  constructor() {
    this.totalElapsedTime = 0;
    this.isRecording = false;
    this.isAudioRecorded = false;
    this.isPaused = false;
    this.isStop = false;
    this.audioURL = "";
    this.audioBlob$ = signal(void 0);
    this.isLogoutUser = signal(false);
    this.toasterService = inject(ToasterService);
  }
  startRecording() {
    return __async(this, null, function* () {
      this.reset();
      try {
        yield this.ensureMicrophoneAccess();
        const stream = yield navigator.mediaDevices.getUserMedia({ audio: true });
        this.stream = stream;
        this.initMediaRecorder(stream);
        this.mediaRecorder.start();
        this.startTimer();
      } catch (error) {
        console.error("Recording Error:", error);
        this.showErrorToaster("Recording Error", error.message || "An error occurred during recording.");
      }
    });
  }
  stopRecording() {
    if (this.isRecording) {
      this.isRecording = false;
      if (this.mediaRecorder.state !== "inactive") {
        this.mediaRecorder.stop();
      }
      this.stream.getTracks().forEach((track) => track.stop());
      this.cleanupAfterStop();
    }
  }
  // Ensure microphone access is granted
  ensureMicrophoneAccess() {
    return __async(this, null, function* () {
      try {
        const stream = yield navigator.mediaDevices.getUserMedia({ audio: true });
        this.toasterService.showToaster({
          title: "Notification",
          message: "Microphone access granted."
        }, "info-light");
        stream.getTracks().forEach((track) => track.stop());
      } catch (error) {
        if (error.name === "NotAllowedError") {
          this.showErrorToaster("Microphone Access Denied", "User denied microphone access.");
        } else if (error.name === "NotFoundError") {
          this.showErrorToaster("No Microphone Found", "No microphone device is available.");
        } else {
          this.showErrorToaster("Microphone Access Error", error.message || "An unknown error occurred.");
        }
        throw error;
      }
    });
  }
  // Validate the microphone stream
  validateStream(stream) {
    return __async(this, null, function* () {
      if (!stream) {
        throw new Error("Microphone stream is empty. Check hardware or permissions.");
      }
      yield this.validateAudioStream(stream);
      this.stream = stream;
    });
  }
  // Initialize the MediaRecorder
  initMediaRecorder(stream) {
    const options = { mimeType: "audio/webm" };
    this.mediaRecorder = new MediaRecorder(stream);
    if (!MediaRecorder.isTypeSupported(this.mediaRecorder.mimeType)) {
      this.showErrorToaster("Unsupported MIME Type", this.mediaRecorder.mimeType);
      return;
    }
    this.mediaRecorder.ondataavailable = this.handleDataAvailable.bind(this);
    this.mediaRecorder.onstop = this.handleRecordingStop.bind(this);
    this.mediaRecorder.onerror = (event) => {
      this.showErrorToaster("MediaRecorder Error", event.message || "An unknown error occurred.");
    };
    this.isRecording = true;
    this.isAudioRecorded = false;
    this.audioChunks = [];
    this.startTime = Date.now();
    this.elapsedTime = 0;
  }
  // Validate audio input stream for activity
  validateAudioStream(stream) {
    return __async(this, null, function* () {
      const audioContext = new AudioContext();
      const analyser = audioContext.createAnalyser();
      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);
      if (audioContext.state === "suspended") {
        yield audioContext.resume();
      }
      const data = new Uint8Array(analyser.frequencyBinCount);
      yield new Promise((resolve) => setTimeout(resolve, 200));
      const audioDetected = yield this.checkAudioActivity(analyser, data);
      if (!audioDetected) {
        this.showErrorToaster("Audio Input Error", "No audio detected. Ensure the microphone is functioning and unmuted.");
        throw new Error("No audio detected.");
      }
    });
  }
  // Check for audio activity in the stream
  checkAudioActivity(analyser, data) {
    return new Promise((resolve) => {
      let attempts = 0;
      const interval = setInterval(() => {
        analyser.getByteFrequencyData(data);
        if (data.some((v) => v > 5)) {
          clearInterval(interval);
          resolve(true);
        }
        attempts++;
        if (attempts > 10) {
          clearInterval(interval);
          resolve(false);
        }
      }, 20);
    });
  }
  // Handle data chunks during recording
  handleDataAvailable(event) {
    if (event.data.size > 0) {
      this.audioChunks.push(event.data);
    } else {
      this.showErrorToaster("Data Chunk Error", "No data in the recorded chunk.");
    }
  }
  // Handle recording stop event
  handleRecordingStop() {
    if (this.audioChunks.length === 0) {
      this.showErrorToaster("Recording Error", "No data recorded. Possible hardware or configuration issue.");
      return;
    }
    const audioBlob = new Blob(this.audioChunks, { type: "audio/mpeg" });
    if (audioBlob.size === 0) {
      this.showErrorToaster("Audio Blob Error", "Generated audio blob is empty.");
      return;
    }
    this.audioURL = URL.createObjectURL(audioBlob);
    this.isAudioRecorded = true;
    this.convertAudioToMp3(audioBlob);
    clearInterval(this.timer);
  }
  // Utility to show an error toaster
  showErrorToaster(title, message) {
    this.toasterService.showToaster({ title, message }, "error-light");
  }
  // Cleanup after stopping the recording
  cleanupAfterStop() {
    this.isStop = true;
    this.isPaused = false;
    clearInterval(this.timer);
  }
  pauseRecording() {
    if (this.isRecording && this.mediaRecorder.state === "recording") {
      this.mediaRecorder.pause();
      this.stream.getTracks().forEach((track) => track.enabled = false);
      this.isPaused = true;
      clearInterval(this.timer);
      this.elapsedTime += (Date.now() - this.startTime) / 1e3;
    } else {
      this.toasterService.showToaster({
        title: "Notification",
        message: "Pause recording called, but recorder is not in a recording state."
      }, "info-light");
    }
  }
  resumeRecording() {
    if (this.isRecording && this.mediaRecorder.state === "paused") {
      this.stream.getTracks().forEach((track) => track.enabled = true);
      this.mediaRecorder.resume();
      this.isPaused = false;
      this.startTime = Date.now();
      this.startTimer();
    } else {
      this.toasterService.showToaster({
        title: "Notification",
        message: "Resume recording called, but recorder is not paused."
      }, "info-light");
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
    this.audioURL = "";
    this.displayTime = "00:00";
    this.stopRecording();
  }
  convertAudioToMp3(audioBlob) {
    const formatDateTime = () => {
      const date = /* @__PURE__ */ new Date();
      const yyyy = date.getFullYear();
      const MM = String(date.getMonth() + 1).padStart(2, "0");
      const dd = String(date.getDate()).padStart(2, "0");
      const hh = String(date.getHours()).padStart(2, "0");
      const mm = String(date.getMinutes()).padStart(2, "0");
      const ss = String(date.getSeconds()).padStart(2, "0");
      const microseconds = Math.floor(performance.now() * 1e3);
      const randomDigits = Math.floor(Math.random() * 90 + 10);
      return `${yyyy}-${MM}-${dd}_${hh}-${mm}-${ss}_${microseconds}_${randomDigits}`;
    };
    const fileName = `HO_${formatDateTime()}`;
    const file = new File([audioBlob], fileName + ".mp3", { type: "audio/mpeg" });
    this.audioBlob$.set(file);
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
};
_RecodingService.\u0275fac = function RecodingService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _RecodingService)();
};
_RecodingService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _RecodingService, factory: _RecodingService.\u0275fac, providedIn: "root" });
var RecodingService = _RecodingService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RecodingService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  RecodingService
};
