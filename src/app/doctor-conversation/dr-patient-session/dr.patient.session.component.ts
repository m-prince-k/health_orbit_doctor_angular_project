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

@Component({
    selector: 'dr-patient-session',
    imports: [SharedModule, MatSlideToggleModule],
    templateUrl: './dr.patient.session.component.html',
    styleUrl: './dr.patient.session.component.scss'
})
export class DrPatientSessionComponent implements OnInit {

    startRecord: boolean = true;
    @ViewChild('PatientConsentModel', { static: true }) PatientConsentModel!: TemplateRef<any>;
    @ViewChild('audioControl') audioControl!: ElementRef<any>;
    @ViewChild('recordingConsent') recordingConsent!: ElementRef<HTMLInputElement>;
    dialogRef!: MatDialogRef<TemplateRef<any>>;
    recordingService = inject(RecodingService);
    changeDetection = inject(ChangeDetectorRef);
    logService = inject(AuditTrackingService);
    route = inject(ActivatedRoute);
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

        effect(() => {
            const recordedAudio = this.recordingService.audioBlob$();
            if (recordedAudio) {
                this.processRecordedORUploadAudio(recordedAudio);
            }
        })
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

    }

    startRecording() {
        this.isRecording = true;
        if (this.isRecording) {
            this.dialogRef = this.modalService.open(this.PatientConsentModel, {
                width: '550px',
                disableClose: true
            });
            this.dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res: boolean) => {
                if (res) {
                    this.isStartRecording.emit(true);
                    // this.startRecord = false;
                    // this.recordingService.startRecording();
                    // this.progressComponent.setStepStatus(0,{title:'Recording', active:true, completed:false, error:false});
                }
            });
        }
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

    stopRec() {
        console.log(this.recordingService.displayTime)
        this.logService.recordingStop({session_id: this.route.snapshot.params['id'],stop_time:this.recordingService.displayTime}).pipe(takeUntil(this.destroy$)).subscribe()
        this.startRecord = true;
        this.recordingService.stopRecording();
        this.recordingService.stopRecording$.set(true);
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


    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
    }

}