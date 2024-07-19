import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { SuggestionBoxComponent } from '../../shared/components/suggestion-box/suggestion-box.component';
import { DrHistoryComponent } from '../dr-history/dr.history.component';
import { ConversationThreadComponent } from '../conversation-thread/conversation-thread.component';
import { ConversationMessageComponent } from '../conversation-thread/conversation-message/conversation-message.component';

@Component({
  selector: 'app-create-conversation',
  standalone: true,
  imports: [SharedModule, SuggestionBoxComponent, DrHistoryComponent, ConversationThreadComponent, ConversationMessageComponent],
  templateUrl: './create-conversation.component.html',
  styleUrl: './create-conversation.component.scss'
})
export class CreateConversationComponent implements OnInit {

  doctorName: string = "Esther";
  isHistory: boolean = false;
  isSessionStart: boolean = false;
  isThreadStart: boolean = false;
  totalSteps = 10;
  startStep = 1;

  dummyMessages:any[] = [];

  userOption = [
    {
      label: 'Start New Consultation',
      description: 'Manage patient consultations effortlessly, catering to new visits and follow-ups alike.'
    },
    {
      label: 'Consultation Summary',
      description: 'Generate brief summaries of recent patient consultations for easy review.'
    }
  ];

  ngOnInit(): void {

  }

  startSession() {
    this.isSessionStart = true;
  }

  selectOption(option: string | null) {
    console.log(option,
      "option"
    )
    if (option) {
      this.isSessionStart = false;
      this.isThreadStart = true;
      this.dummyMessages.push({ sender: 'user', message: 'Schedule an Appointment' });
      this.startStep++;
    }
  }

  startConversation() {
    switch (this.startStep) {
      case 2:
        this.dummyMessages.push({
          sender: 'bot',
          message: 'Sure! It seems like there is no patient registered with this ID GP-0103-HPRSC.To “Add New Patient”, please enter the patient details.'
        });
        break;
      default:
        this.dummyMessages.push({
          sender: 'bot',
          message: 'Something went wrong'
        })
    }
    this.startStep++;
  }

  // adjust scroll area height 

  adjustTextareaSize(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    textarea.style.height = 'auto'; // Reset the height to auto to calculate the scroll height
    textarea.style.height = `${textarea.scrollHeight}px`; // Set the height to the scroll height
  }

}
