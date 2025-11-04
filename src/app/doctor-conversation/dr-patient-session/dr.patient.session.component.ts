import { ChangeDetectorRef, Component, effect, ElementRef, EventEmitter, inject, Input, OnInit, Output, SimpleChange, TemplateRef, viewChild, ViewChild } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { RecodingService } from '../../shared/services/recoding.service';
import { ToasterService } from '../../shared/services/toaster.service';
import { MatSelectChange } from '@angular/material/select';
import { ConversationService } from '../../shared/services/conversation.service';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Subject, takeUntil } from 'rxjs';
import { ProgressComponent } from '../../shared/components/progress/progress.component';
import { ConfirmComponent } from '../../shared/components/confirm/confirm.component';
import { AuditTrackingService } from '../../audit-tracking/service/audit-tracking.service';
import { ActivatedRoute } from '@angular/router';
import { AudioWebSocketService, TranscriptionChunk } from '../../shared/services/audio-websocket.service';
import { ChunkedAudioRecordingService } from '../../shared/services/chunked-audio-recording.service';

@Component({
    selector: 'dr-patient-session',
    imports: [SharedModule, MatSlideToggleModule],
    templateUrl: './dr.patient.session.component.html',
    styleUrl: './dr.patient.session.component.scss'
})
export class DrPatientSessionComponent implements OnInit {

    startRecord: boolean = true;
    
    // NEW: Real-time transcription display state
    showTranscription: boolean = false;
    transcriptionStatus: string = 'in_queue';
    transcriptionProgress: number = 0;
    transcriptionData: TranscriptionChunk[] = [];
    chunksSent: number = 0;
    recordingTime: string = '00:00';
    isWebSocketConnected: boolean = false;
    finalTranscriptText: string = '';
    isProcessingFinalTranscript: boolean = false;
    
    // Local WAV file download state
    localWavUrl: string | null = null;
    isGeneratingWav: boolean = false;
    
    @ViewChild('PatientConsentModel', { static: true }) PatientConsentModel!: TemplateRef<any>;
    @ViewChild('audioControl') audioControl!: ElementRef<any>;
    @ViewChild('recordingConsent') recordingConsent!: ElementRef<HTMLInputElement>;
    @ViewChild('transcriptionContent') transcriptionContent!: ElementRef<any>;
    dialogRef!: MatDialogRef<TemplateRef<any>>;
    recordingService = inject(RecodingService);
    changeDetection = inject(ChangeDetectorRef);
    logService = inject(AuditTrackingService);
    route = inject(ActivatedRoute);
    audioWebSocketService = inject(AudioWebSocketService);
    chunkedRecordingService = inject(ChunkedAudioRecordingService);
    isConversationSelected = false;
    uploadedFile: File | any;
    uploadProgress: number = 0;
    uploadedSize: number = 0;
    is_consent_checked: boolean = false;
    isRecording: boolean = false;
    conversationService = inject(ConversationService)
    @Output() isTranscriptGenerated = new EventEmitter<boolean>(false);
    @Output() isFileUploadedAndRecorded = new EventEmitter<boolean>(false);
    @Output() isStartRecording = new EventEmitter<boolean>(false);
    @Input() downloadBackupURL: any;
    @Input() progressComponent!:ProgressComponent;
    isPatientInConversation: boolean = false;
    private destroy$: Subject<void> = new Subject<void>();

    supportedFileExtensions = [
        "mp3",   // MP3
        "aac",   // AAC
        "m4a",   // AAC, ALAC
        "ogg",   // Ogg Vorbis
        "wav",   // WAV
        "flac",  // FLAC
        "opus",  // Opus
        "aiff",  // AIFF
        "aif",   // AIFF (alternative extension)
        "mpeg",
        "x-m4a"
    ];
    constructor(
        private modalService: MatDialog,
        private toasterService: ToasterService
    ) {

        // LEGACY: Handle recorded audio from single-file recording
        effect(() => {
            const recordedAudio = this.recordingService.audioBlob$();
            if (recordedAudio) {
                this.processRecordedORUploadAudio(recordedAudio);
            }
        });

        // NEW: Monitor WebSocket connection status
        effect(() => {
            const isConnected = this.audioWebSocketService.isConnected$();
            this.isWebSocketConnected = isConnected;
            console.log('[DrPatientSession] WebSocket connected:', isConnected);
        });

        // NEW: Monitor chunks sent count
        effect(() => {
            const chunks = this.audioWebSocketService.chunksSent$();
            this.chunksSent = chunks;
            
            // Show transcription container as soon as first chunk is sent
            if (chunks > 0) {
                this.showTranscription = true;
            }
            
            console.log('[DrPatientSession] Chunks sent:', chunks);
        });

        // NEW: Monitor transcription status updates
        effect(() => {
            const statusUpdate = this.audioWebSocketService.transcriptionStatus$();
            if (statusUpdate) {
                this.showTranscription = true;
                this.transcriptionStatus = statusUpdate.status || 'in_queue';
                if(this.transcriptionStatus === 'completed'){
                    console.log(statusUpdate, "statusUpdate");
                    this.chunkedRecordingService.singalToRunAPI.update(()=>true);
                    this.chunkedRecordingService.sessionId.update(()=>statusUpdate?.session_id);
                }
                this.transcriptionProgress = statusUpdate.progress_percent || 0;
                console.log('[DrPatientSession] Transcription status:', this.transcriptionStatus, this.transcriptionProgress + '%');
            }
        });

        // NEW: Monitor transcription data
        effect(() => {
            const data = this.audioWebSocketService.transcriptionData$();
            if (data && data.length > 0) {
                this.transcriptionData = data;
                // Wait for DOM update before scrolling
                setTimeout(() => {
                    const el = this.transcriptionContent!.nativeElement as HTMLDivElement;
                    el.scrollTop = el.scrollHeight; // scroll to bottom
                },0);
                console.log('[DrPatientSession] Transcription data updated:', data.length, 'chunks');
            }
        });

        // NEW: Monitor recording time from chunked recording service
        effect(() => {
            const time = this.chunkedRecordingService.recordingTime$();
            this.recordingTime = time;
        });

        // NEW: Monitor local WAV file generation
        effect(() => {
            const wavUrl = this.chunkedRecordingService.localWavUrl$();
            this.localWavUrl = wavUrl;
            
            if (wavUrl) {
                console.log('[DrPatientSession] Local WAV file ready for download:', wavUrl);
                this.toasterService.showToaster(
                    {
                        title: 'Recording Ready',
                        message: 'Your recording is ready to download!',
                    },
                    'success-light'
                );
            }
        });

        // NEW: Monitor WAV generation status
        effect(() => {
            const isGenerating = this.chunkedRecordingService.isGeneratingWav$();
            this.isGeneratingWav = isGenerating;
            
            if (isGenerating) {
                console.log('[DrPatientSession] Generating local WAV file...');
            }
        });

        // NEW: Monitor final transcript
        effect(() => {
            const finalTranscript = this.audioWebSocketService.finalTranscript$();
            if (finalTranscript) {
                console.log('[DrPatientSession] Final transcript received:', finalTranscript);
                
                this.finalTranscriptText = finalTranscript;
                this.isProcessingFinalTranscript = false;
                this.transcriptionStatus = 'completed';
                this.transcriptionProgress = 100;
                
                this.toasterService.showToaster(
                    {
                        title: 'Transcription Complete',
                        message: 'Your recording has been fully transcribed.',
                    },
                    'success-light'
                );
                
                // You can emit the final transcript or process it further here
                // For example: this.isFileUploadedAndRecorded.emit(true);
                
                // Reset to initial state after a delay to allow user to view final transcript
                setTimeout(() => {
                    this.startRecord = true;
                    this.showTranscription = false;
                    this.transcriptionData = [];
                    this.chunksSent = 0;
                    this.transcriptionProgress = 0;
                    this.finalTranscriptText = '';
                    this.isProcessingFinalTranscript = false;
                }, 5000); // Wait 5 seconds before resetting UI
            }
        });
    }



    ngOnChanges(changes: SimpleChange) {
        this.downloadBackupURL = this.downloadBackupURL;
        if (this.downloadBackupURL) {
            if (this.downloadBackupURL instanceof File) {
                this.uploadedFile = this.downloadBackupURL;
                this.processRecordedORUploadAudio(this.uploadedFile);
                this.downloadBackupURL = URL.createObjectURL(this.downloadBackupURL);
            }else{
                async function urlToFile(url:string, filename:string, mimeType:string) {
                    const response = await fetch(url);
                    const blob = await response.blob();
                    return new File([blob], filename, { type: mimeType || blob.type });
                }
                urlToFile(this.downloadBackupURL, 'audio.mp3', 'audio/mp3').then((file) => {
                    this.uploadedFile = file;
                    this.processRecordedORUploadAudio(this.uploadedFile);
                })
            }
        }
    }
    ngOnInit(): void {
        this.chunkedRecordingService.localWavUrl$.update(()=>null);
    }

    startRecording() {
        this.isRecording = true;
        this.chunkedRecordingService.combineChunkArray.update(()=>[]);
        this.isStartRecording.emit(true);
    }

    selectConversation(event: any) {
        if (event?.target?.checked) {
            this.isConversationSelected = true;
            this.conversationService.selectConversation$.set(2);
        } else {
            if (this.recordingConsent.nativeElement.checked) {
                this.recordingConsent.nativeElement.checked = false;
            }
            this.isConversationSelected = false;
            this.conversationService.selectConversation$.set(1);
        }
    }

    consentPatient(event: any) {
        this.isPatientInConversation = event?.target?.checked;
    }

    closeMode(value: boolean) {
        if (value) {
            if (this.isConversationSelected && !this.isPatientInConversation && this.isRecording) {
                this.toasterService.showToaster({
                    title: 'Error',
                    message: 'Patient consent is required'
                }, 'error-light')
            } else {
                this.dialogRef.close(value);
            }
        } else {
            this.dialogRef.close(value);
            this.isConversationSelected = false;
            this.isPatientInConversation = false;
        }
    }

    consentChecked(event: MatCheckboxChange) {
        this.is_consent_checked = event.checked;
    }

    Start() {
        if (this.isRecording) {
            this.closeMode(true);
            // this.progressComponent.setStepStatus(0,{title:'Recording', active:true, completed:false, error:false})
        } else {
            this.closeMode(true);
        }
    }

    pauseRec() {
        this.recordingService.isPaused = true;
        this.recordingService.pauseRecording();
    }

    resumeRec() {
        this.recordingService.isPaused = false;
        this.recordingService.resumeRecording();
    }

    /**
     * Pause chunked recording
     */
    pauseChunkedRec() {
        this.chunkedRecordingService.pauseRecording();
    }

    /**
     * Resume chunked recording
     */
    resumeChunkedRec() {
        this.chunkedRecordingService.resumeRecording();
    }

    stopRec() {
        // NEW: For chunked recording, keep the recording view visible to show transcription progress
        if (!this.recordingService.useChunkedRecording$()) {
            this.logService.recordingStop({session_id: this.route.snapshot.params['id'],stop_time:this.recordingService.displayTime}).pipe(takeUntil(this.destroy$)).subscribe()
            this.startRecord = true;
        } else {
            // Set flag to show we're processing the final transcript
            this.isProcessingFinalTranscript = true;
        }
        
        this.recordingService.stopRecording();
        this.recordingService.stopRecording$.set(true);
        
        // NEW: Show message that transcription is being processed
        if (this.recordingService.useChunkedRecording$()) {
            // this.toasterService.showToaster(
            //     {
            //         title: 'Processing',
            //         message: 'Finalizing transcription... Please wait for complete results.',
            //     },
            //     'info-light'
            // );
            this.chunkedRecordingService.isProcessingStart.update(()=>true);
        }
    }


    processRecordedORUploadAudio(file: File) {
        const fileReader = new FileReader();
        this.uploadedFile = file;
        fileReader.readAsDataURL(file);
        fileReader.onload = (event) => {
            this.uploadProgress = Math.round((100 * event.loaded) / event.total);
            this.uploadedSize = event.loaded;
        };
        this.isFileUploadedAndRecorded.emit(true);
    }

    onFileSelected(event: any) {
        this.uploadedFile = null;
        this.uploadProgress = 0;
        this.uploadedSize = 0;
        const file: File = event.target.files[0];
        const fileExtension = file.type.split('/')[1];
        if (this.supportedFileExtensions.indexOf(fileExtension) === -1) {
            this.toasterService.showToaster({
                title: 'Error',
                message: "Unsupported file format"
            }, 'error-light')
            return
        } else {
            const maxSizeInBytes = 25 * 1024 * 1024;

            if (file.size <= 0) {
                this.toasterService.showToaster({
                    title: 'Error',
                    message: "File must be greater than 0 mb"
                }, 'error-light')
            } else {
                this.recordingService.audioBlob$.update((prevValue) => prevValue = file);
                this.processRecordedORUploadAudio(file);

            }

        }

    }

    deleteFile() {
        this.uploadedFile = null;
        this.uploadProgress = 0;
        this.recordingService.audioBlob$.set(undefined);
        this.downloadBackupURL = null;
    }

    goTonext() {
        if (this.uploadedFile) {
            this.isTranscriptGenerated.emit(this.uploadedFile);
        }
    }


    showConsenModal() {
        this.conversationService.selectConversation$.set(1);
        this.isRecording = false;
        const initUploadControl = () => {
            if (this.audioControl.nativeElement) {
                const targetElement = (this.audioControl.nativeElement as HTMLInputElement);
                targetElement.addEventListener('click', (event: MouseEvent) => event.stopPropagation());
                targetElement.click();
            }
        }
        if (this.conversationService.socketModalUsed$() === 7 || !this.conversationService.socketModalUsed$() || this.conversationService.socketModalUsed$() === 9) {
            initUploadControl();
        } else {
            this.dialogRef = this.modalService.open(this.PatientConsentModel, {
                width: '550px',
                disableClose: true
            })
            this.dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res: boolean) => {
                if (res) {
                    initUploadControl();
                }
            })
        }


    }


    updateInputChange(event: MatSelectChange) {
        if (event.value) {
            this.conversationService.inputLanguage$.update((prevValue) => prevValue = event.value);
        }
    }


    /**
     * NEW: Format seconds into MM:SS for transcript timestamps
     */
    formatSeconds(seconds: number): string {
        const hours = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);

        if (hours > 0) {
            return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        }
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    /**
     * NEW: Get status badge class for transcription status
     */
    getStatusClass(): string {
        switch (this.transcriptionStatus) {
            case 'in_queue':
                return 'status-in-queue';
            case 'processing':
                return 'status-processing';
            case 'completed':
                return 'status-completed';
            default:
                return 'status-in-queue';
        }
    }

    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
        
        // NEW: Cleanup WebSocket connection
        // this.audioWebSocketService.disconnectWebSocket();
    }

}