import { Component } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { DrSidebarComponent } from './dr-sidebar/dr.sidebar.component';
import { DrHeaderComponent } from './dr-header/dr.header.component';
import { DrHistoryComponent } from './dr-history/dr.history.component';
import { AskAiComponent } from '../shared/components/ask-ai/ask-ai.component';

@Component({
    selector: 'app-doctor-conversation',
    standalone: true,
    imports: [SharedModule, DrHeaderComponent, DrSidebarComponent,AskAiComponent],
    templateUrl: './doctor.conversation.component.html',
    styleUrl: './doctor.conversation.component.scss',
})
export class DoctorConversationComponent {


}
