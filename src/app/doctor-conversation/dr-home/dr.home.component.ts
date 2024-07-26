import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { DrPatientProfileComponent } from '../dr-patient-profile/dr.patient.profile.component';
import { DrPatientSessionComponent } from '../dr-patient-session/dr.patient.session.component';
import { DrTranscriptComponent } from '../dr-transcript/dr-transcript.component';
import { DrToolbarComponent } from '../dr-toolbar/dr-toolbar.component';
import { DrSummaryComponent } from '../dr-summary/dr-summary.component';

@Component({
    selector: 'app-dr-home',
    standalone: true,
    imports: [
        SharedModule,
        DrPatientSessionComponent,
        DrPatientProfileComponent,
        DrTranscriptComponent,
        DrToolbarComponent,
        DrSummaryComponent
    ],
    templateUrl: './dr.home.component.html',
    styleUrl: './dr.home.component.scss',
})
export class DrHomeComponent implements OnInit {
    isTranscriptGenerated: boolean = false;
    transcriptView: boolean = true;
    summaryView: boolean = false;

    changeDetection = inject(ChangeDetectorRef)

    ngOnInit(): void {

    }

    showTranscript(event: boolean) {
        this.transcriptView = event;
    }

    showSummary(event: boolean) {
        this.summaryView = event;
    }


    checkAudioRecorded(isAudioRecorded:any){
        console.log(isAudioRecorded,"lllllll")
        if(isAudioRecorded){
            this.isTranscriptGenerated = true;
        }
        console.log(this.isTranscriptGenerated, this.transcriptView)
    }


}
