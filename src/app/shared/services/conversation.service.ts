import { HttpClient } from '@angular/common/http';
import { Injectable, WritableSignal, inject, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ADD_PATIENT, Fetch_Conversation, Fetch_Conversation_Response, Fetch_Patient_Payload } from '../modal/newPayload.modal';
import { Observable } from 'rxjs';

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
  conversationType : WritableSignal<string>  = signal('');
  existingPatientDetails$:WritableSignal<any> = signal({});

  httpClient = inject(HttpClient);


  // API EndPoints
  private ADD_Patient_URL ='/api/v1/add-patient-detail';
  private Fetch_Patient = '/api/v1/fetch-patient';
  private Fetch_Conversation = '/api/v1/fetch-conversation';
  constructor() { }


  addPatient(payload:ADD_PATIENT){
    return this.httpClient.post(`${environment.url}${this.ADD_Patient_URL}`,payload)
  }

  searchPatient(payload:Fetch_Patient_Payload){
    return this.httpClient.post(`${environment.url}${this.Fetch_Patient}`,payload);
  }

  fetchConversation(payload:Fetch_Conversation):Observable<Fetch_Conversation_Response>{
    return this.httpClient.post<Fetch_Conversation_Response>(`${environment.url}${this.Fetch_Conversation}`,payload);
  }
}

