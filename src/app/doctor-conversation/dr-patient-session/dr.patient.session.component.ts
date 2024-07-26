import { Component, EventEmitter, inject, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { RecodingService } from '../../shared/services/recoding.service';

@Component({
    selector: 'dr-patient-session',
    standalone: true,
    imports: [SharedModule],
    templateUrl: './dr.patient.session.component.html',
    styleUrl: './dr.patient.session.component.scss',
})
export class DrPatientSessionComponent implements OnInit {

    startRecord: boolean = true;
    @ViewChild('PatientConsentModel', { static: true }) PatientConsentModel!: TemplateRef<any>
    dialogRef!: MatDialogRef<TemplateRef<any>>;
    recordingService = inject(RecodingService);

    @Output() isTranscriptGenerated = new EventEmitter<boolean>(false)
    constructor(private modalService: MatDialog) { }

    ngOnInit(): void {

    }

    startRecording() {
        this.dialogRef = this.modalService.open(this.PatientConsentModel, {
            width: '500px',
            disableClose: true
        });
        this.dialogRef.afterClosed().subscribe((res: boolean) => {
            if (res) {
                this.startRecord = false;
                this.recordingService.startRecording();
            }
        });
    }

    closeMode(value: boolean) {
        this.dialogRef.close(value);
    }

    consentChecked(event: MatCheckboxChange) {
        const checked = event.checked;
    }

    Start() {
        this.closeMode(true);
    }

    pauseRec() {
        // this.startRecord = true;
        this.recordingService.isPaused = true;
        this.recordingService.pauseRecording();
    }

    resumeRec(){
        this.recordingService.isPaused = false;
        this.recordingService.resumeRecording();
    }

    stopRec() {
        this.startRecord = true;
        this.recordingService.stopRecording();
        console.log(this.recordingService.audioBlob$.subscribe({
            next:(recordedAudio:any)=>{
                if(recordedAudio){
                    this.isTranscriptGenerated.emit(recordedAudio);
                }
            }
        }))
    }

}
