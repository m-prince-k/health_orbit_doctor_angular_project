import { ChangeDetectorRef, Component, ElementRef, EventEmitter, inject, Input, OnInit, Output, SimpleChange, TemplateRef, viewChild, ViewChild } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { RecodingService } from '../../shared/services/recoding.service';
import { ToastrService } from 'ngx-toastr';
import { MatSelectChange } from '@angular/material/select';
import { ConversationService } from '../../shared/services/conversation.service';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Subject, takeUntil } from 'rxjs';
import { ToasterServiceService } from '../../shared/services/toaster-service.service';

@Component({
    selector: 'dr-patient-session',
    standalone: true,
    imports: [SharedModule, MatSlideToggleModule],
    templateUrl: './dr.patient.session.component.html',
    styleUrl: './dr.patient.session.component.scss',
})
export class DrPatientSessionComponent implements OnInit {

    startRecord: boolean = true;
    @ViewChild('PatientConsentModel', { static: true }) PatientConsentModel!: TemplateRef<any>;
    @ViewChild('audioControl') audioControl!:ElementRef<any>;
    dialogRef!: MatDialogRef<TemplateRef<any>>;
    recordingService = inject(RecodingService);
    isConversationSelected = false;
    uploadedFile: File | any;
    uploadProgress: number = 0;
    uploadedSize: number = 0;
    is_consent_checked:boolean = false;
    isRecording:boolean = false;
    conversationService = inject(ConversationService)
    @Output() isTranscriptGenerated = new EventEmitter<boolean>(false);
    @Input() downloadBackupURL:any;
    isPatientInConversation:boolean = false;
    private destroy$:Subject<void> = new Subject<void>();

    supportedFileExtensions = [
        "mp3",   // MP3
        "aac",   // AAC
        "m4a",   // AAC, ALAC
        "ogg",   // Ogg Vorbis
        "wav",   // WAV
        "flac",  // FLAC
        "opus",  // Opus
        "aiff",  // AIFF
        "aif" ,   // AIFF (alternative extension)
        "mpeg",
        "x-m4a",
        "mp4"
      ];

    constructor(
        private modalService: MatDialog,
        private toasterService: ToasterServiceService
    ) { }



    ngOnChanges(changes:SimpleChange){
    }
    ngOnInit(): void {

    }

    startRecording() {
        this.isRecording = true;
        if(this.isRecording){
            this.dialogRef = this.modalService.open(this.PatientConsentModel, {
                width: '550px',
                disableClose: true
            });
            this.dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res: boolean) => {
                if (res) {
                    this.startRecord = false;
                    this.recordingService.startRecording();
                }
            });
        }
    }

    selectConversation(event:any){
        if(event?.target?.checked){
            this.isConversationSelected = true;
            this.conversationService.selectConversation$.set(2);
        }else{
            this.isConversationSelected = false;
            this.conversationService.selectConversation$.set(1);
        }
    }

    consentPatient(event:any){
        this.isPatientInConversation = event?.target?.checked;
    }

    closeMode(value: boolean) {
        if(value){
            if(this.isConversationSelected && !this.isPatientInConversation && this.isRecording){
                this.toasterService.showToaster({
                    title:'Error',
                    message:'Patient consent is required'
                },'error-light');
            }else{
                this.dialogRef.close(value);
            }
        }else{
            this.dialogRef.close(value);
            this.isConversationSelected = false;
            this.isPatientInConversation = false;
        }
    }

    consentChecked(event: MatCheckboxChange) {
        this.is_consent_checked = event.checked;
    }

    Start() {
        if(this.isRecording){
            this.closeMode(true);
        }else{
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
        this.startRecord = true;
        this.recordingService.stopRecording();
        this.recordingService.audioBlob$.subscribe({
            next:(recordedAudio:any)=>{
                if(recordedAudio){
                    this.isTranscriptGenerated.emit(recordedAudio);
                    this.recordingService.audioBlob$.next(null);
                }
            }
        })
    }

    onFileSelected(event: any) {
        this.uploadedFile = null;
        this.uploadProgress = 0;
        this.uploadedSize = 0;
        const file:File = event.target.files[0];
        const fileExtension = file.type.split('/')[1];
        if(this.supportedFileExtensions.indexOf(fileExtension) === -1){
            // this.toasterService.error("Unsupported file format");
            this.toasterService.showToaster({
                title:'Error',
                message:"Unsupported file format"
            },'error-light');
            return
        }else{
            const maxSizeInBytes = 25 * 1024 * 1024;
            const fileReader = new FileReader();
            if (file.size > maxSizeInBytes) {
                // this.toasterService.error("File size exceeds 25 MB");
                this.toasterService.showToaster({
                    title:'Error',
                    message:"File size exceeds 25 MB"
                },'error-light');
            } else {
                this.uploadedFile = file;
                fileReader.readAsDataURL(file);
                fileReader.onload = (event) => {
                    this.uploadProgress = Math.round((100 * event.loaded) / event.total);
                    this.uploadedSize = event.loaded;
                }
            }
        }

    }

    deleteFile() {
        this.uploadedFile = null;
        this.uploadProgress = 0;
    }

    goTonext() {
        this.isTranscriptGenerated.emit(this.uploadedFile);
    }

    showConsenModal(){
        this.isRecording = false;
        this.dialogRef = this.modalService.open(this.PatientConsentModel,{
            width: '550px',
            disableClose: false
        })
        this.dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res:boolean)=>{
            if(res){
                if(this.audioControl.nativeElement){
                    const targetElement = (this.audioControl.nativeElement as HTMLInputElement);
                    targetElement.addEventListener('click', (event:MouseEvent)=>event.stopPropagation());
                    targetElement.click();
                }
            }
        })
    }


    ngOnDestroy(){
        this.destroy$.next();
        this.destroy$.complete();
    }

}