import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { SuggestionBoxComponent } from '../../shared/components/suggestion-box/suggestion-box.component';
import { DrHistoryComponent } from '../dr-history/dr.history.component';

@Component({
  selector: 'app-create-conversation',
  standalone: true,
  imports: [SharedModule, SuggestionBoxComponent, DrHistoryComponent],
  templateUrl: './create-conversation.component.html',
  styleUrl: './create-conversation.component.scss'
})
export class CreateConversationComponent implements OnInit{

  doctorName:string = "Esther";
  isHistory:boolean = false;

  userOption = [
    {
      label:'Start New Consultation',
      description :'Manage patient consultations effortlessly, catering to new visits and follow-ups alike.'
    },
    {
      label:'Consultation Summary',
      description:'Generate brief summaries of recent patient consultations for easy review.'
    }
  ];

  ngOnInit(): void {
      
  }

}
