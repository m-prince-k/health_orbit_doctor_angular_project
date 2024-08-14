import { ChangeDetectorRef, Component, ElementRef, EventEmitter, inject, OnInit, Output, TemplateRef, viewChild, ViewChild } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { RecodingService } from '../../shared/services/recoding.service';
import { ToastrService } from 'ngx-toastr';
import { MatSelectChange } from '@angular/material/select';
import { ConversationService } from '../../shared/services/conversation.service';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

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
    isPatientInConversation:boolean = false;;
    constructor(
        private modalService: MatDialog,
        private toasterService: ToastrService
    ) { }

    ngOnInit(): void {

    }

    startRecording() {
        this.isRecording = true;
        if(this.isRecording){
            this.dialogRef = this.modalService.open(this.PatientConsentModel, {
                width: '550px',
                disableClose: true
            });
            this.dialogRef.afterClosed().subscribe((res: boolean) => {
                if (res) {
                    this.startRecord = false;
                    this.recordingService.startRecording();
                }
            });
        }
    }

    selectConversation(event:any){
        console.log(this.isPatientInConversation,"aaaa")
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
            console.log(this.isConversationSelected, this.isPatientInConversation)
            if(this.isConversationSelected && !this.isPatientInConversation && this.isRecording){
                this.toasterService.error('Patient consent is required');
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
        const file = event.target.files[0];
        const maxSizeInBytes = 25 * 1024 * 1024;
        const fileReader = new FileReader();
        if (file.size > maxSizeInBytes) {
            this.toasterService.error("File size exceeds 25 MB");
        } else {
            this.uploadedFile = file;
            fileReader.readAsDataURL(file);
            fileReader.onload = (event) => {
                this.uploadProgress = Math.round((100 * event.loaded) / event.total);
                this.uploadedSize = event.loaded;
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
        this.dialogRef.afterClosed().subscribe((res:boolean)=>{
            console.log(this.audioControl, "audioControl", res)
            if(res){
                console.log(this.audioControl.nativeElement)
                if(this.audioControl.nativeElement){
                    const targetElement = (this.audioControl.nativeElement as HTMLInputElement);
                    targetElement.addEventListener('click', (event:MouseEvent)=>event.stopPropagation());
                    targetElement.click();
                }
            }
        })
    }

}
