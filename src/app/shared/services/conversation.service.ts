import { HttpClient } from '@angular/common/http';
import { Injectable, WritableSignal, inject, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ADD_PATIENT, Fetch_Patient_Payload } from '../modal/newPayload.modal';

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

  httpClient = inject(HttpClient);


  // API EndPoints
  private ADD_Patient_URL ='/api/v1/add-patient-detail';
  private Fetch_Patient = '/api/v1/fetch-patient';
  constructor() { }


  addPatient(payload:ADD_PATIENT){
    return this.httpClient.post(`${environment.url}${this.ADD_Patient_URL}`,payload)
  }

  searchPatient(payload:Fetch_Patient_Payload){
    return this.httpClient.post(`${environment.url}${this.Fetch_Patient}`,payload);
  }
}
