import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { DrPatientProfileComponent } from '../dr-patient-profile/dr.patient.profile.component';
import { DrPatientSessionComponent } from '../dr-patient-session/dr.patient.session.component';

@Component({
    selector: 'app-dr-home',
    standalone: true,
    imports: [SharedModule, DrPatientSessionComponent, DrPatientProfileComponent],
    templateUrl: './dr.home.component.html',
    styleUrl: './dr.home.component.scss',
})
export class DrHomeComponent {


}
