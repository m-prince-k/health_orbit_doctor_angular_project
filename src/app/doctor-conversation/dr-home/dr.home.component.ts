import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { DrPatientProfileComponent } from '../dr-patient-profile/dr.patient.profile.component';
import { DrPatientSessionComponent } from '../dr-patient-session/dr.patient.session.component';
import { DrTranscriptComponent } from '../dr-transcript/dr-transcript.component';
import { DrToolbarComponent } from '../dr-toolbar/dr-toolbar.component';

@Component({
    selector: 'app-dr-home',
    standalone: true,
    imports: [
        SharedModule, 
        DrPatientSessionComponent, 
        DrPatientProfileComponent, 
        DrTranscriptComponent,
        DrToolbarComponent
    ],
    templateUrl: './dr.home.component.html',
    styleUrl: './dr.home.component.scss',
})
export class DrHomeComponent {

    isTranscriptGenerated :boolean = true;
}
