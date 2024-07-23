import { Injectable, WritableSignal, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConversationService {

  patientRegTotalSteps: WritableSignal<number> = signal(10);
  startstep: WritableSignal<number> = signal(1);
  userResponse$: WritableSignal<any> = signal('');
  botResponse$: WritableSignal<any> = signal('');
  userChoice$: WritableSignal<string> = signal('');
  conversationMessage$: WritableSignal<any[]> = signal([]);
  patientId$: WritableSignal<string> = signal('');
  constructor() { }
}
