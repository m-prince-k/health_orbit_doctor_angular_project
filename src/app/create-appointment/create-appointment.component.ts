import { Component } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { HeaderComponent } from "../home/header/header.component";
import { SuggestionBoxComponent } from '../shared/components/suggestion-box/suggestion-box.component';

@Component({
  selector: 'app-create-appointment',
  standalone: true,
  imports: [SharedModule, HeaderComponent, SuggestionBoxComponent],
  templateUrl: './create-appointment.component.html',
  styleUrl: './create-appointment.component.scss'
})
export class CreateAppointmentComponent {

  doctorName:string = "Esther";

  userOption = [
    {
      label:'Start New Consultation',
      description :'Manage patient consultations effortlessly, catering to new visits and follow-ups alike.'
    },
    {
      label:'Consultation Summary',
      description:'Generate brief summaries of recent patient consultations for easy review.'
    }
  ]
}
