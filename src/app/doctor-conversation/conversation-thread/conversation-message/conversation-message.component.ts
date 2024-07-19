import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-conversation-message',
  standalone: true,
  imports: [NgClass],
  templateUrl: './conversation-message.component.html',
  styleUrl: './conversation-message.component.scss'
})
export class ConversationMessageComponent {


  @Input() isBot = false;
}
