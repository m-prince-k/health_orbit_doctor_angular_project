import { NgClass, NgFor, NgIf } from '@angular/common';
import { ChangeDetectorRef, Component, Input, TemplateRef, ViewChild, inject } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { ConversationService } from '../../../shared/services/conversation.service';
import { InitialsPipe } from '../../../shared/pipe/initials.pipe';
import { DateService } from '../../../shared/services/date.service';

@Component({
  selector: 'app-conversation-message',
  standalone: true,
  imports: [NgClass, NgIf, NgFor, SharedModule, InitialsPipe],
  templateUrl: './conversation-message.component.html',
  styleUrl: './conversation-message.component.scss'
})
export class ConversationMessageComponent {
  @Input() messages: any[] = [];


  conversationService = inject(ConversationService);
  dateService = inject(DateService);

  getTemplate(type: string) {
    switch (type) {
      case 'patientDetailsPrompt':
        return this.patientDetailsPrompt;
      case 'patientProfile':
        return this.patientProfile;
      case 'success':
        return this.successTemplate;
      case 'botSuccess':
        return this.botSuccessTemplate;
      default:
        return this.defaultTemplate;
    }
  }

  // Reference to templates
  patientDetailsPrompt!: TemplateRef<any>;
  patientProfile!: TemplateRef<any>;
  defaultTemplate!: TemplateRef<any>;
  successTemplate!: TemplateRef<any>;
  botSuccessTemplate!: TemplateRef<any>;

  constructor(private cdr: ChangeDetectorRef) { }

  ngOnChanges() {
  }
  ngOnInit() {
  }


  emitUserOption(option: string) {
    this.conversationService.userChoice$.set('');
    this.conversationService.userChoice$.set(option);
    this.conversationService.disableControl$.set(true);
  }



  @ViewChild('patientDetailsPrompt', { static: true }) set detailsPrompt(template: TemplateRef<any>) {
    this.patientDetailsPrompt = template;
  }

  @ViewChild('patientProfile', { static: true }) set profile(template: TemplateRef<any>) {
    this.patientProfile = template;
  }

  @ViewChild('defaultTemplate', { static: true }) set default(template: TemplateRef<any>) {
    this.defaultTemplate = template;
  }
  @ViewChild('successTemplate', { static: true }) set success(template: TemplateRef<any>) {
    this.successTemplate = template;
  }

  @ViewChild('botSuccessTemplate', { static: true }) set botSuccess(template: TemplateRef<any>) {
    this.botSuccessTemplate = template;
  }
}