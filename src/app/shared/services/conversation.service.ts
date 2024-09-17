import { HttpClient } from '@angular/common/http';
import { Injectable, WritableSignal, inject, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ADD_PATIENT, Create_summary, Fetch_Conversation, Fetch_Conversation_Response, Fetch_Patient_Payload, Generate_Summary_Response, Generate_Transcript, Generate_transcript_Response, get_session_data, get_session_dataRespone, Optimize_Transcript, Optimize_Transcript_Response } from '../modal/newPayload.modal';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ConversationService {

  patientRegTotalSteps: WritableSignal<number> = signal(10);
  startstep: WritableSignal<number> = signal(1);
  userResponse$: WritableSignal<any | null> = signal('');
  botResponse$: WritableSignal<any | null> = signal('');
  userChoice$: WritableSignal<string | null> = signal('');
  conversationMessage$: WritableSignal<any[] | null> = signal([]);
  patientId$: WritableSignal<string | null> = signal('');
  conversationType: WritableSignal<string> = signal('');
  existingPatientDetails$: WritableSignal<any> = signal({});
  patientDetails$: WritableSignal<any> = signal({});
  doctorDetails$: WritableSignal<any> = signal({});
  showSummary$: WritableSignal<boolean> = signal(false);
  createSummary$: WritableSignal<boolean> = signal(false);
  selectedLangugae: WritableSignal<string> = signal('');
  selectConversation$: WritableSignal<number> = signal(1);
  currentActiveTab$: BehaviorSubject<string> = new BehaviorSubject<string>('transcript');
  isTranslate: WritableSignal<boolean> = signal(true);
  isSummaryCreated: WritableSignal<boolean> = signal(false);
  summaryCreatedData$: WritableSignal<any> = signal(null);
  disableControl$: WritableSignal<boolean> = signal(false);
  startNewSession$: WritableSignal<string> = signal('0');

  httpClient = inject(HttpClient);


  // API EndPoints
  private ADD_Patient_URL = 'add-patient-detail';
  private Fetch_Patient = 'fetch-patient';
  private Fetch_Conversation = 'fetch-conversation';
  private Generate_Transcript = 'generate-transcript';
  private OPTIMISE_TRANSCRIPT = 'optimize-transcript';
  private Generate_Summary = 'generate-summary';
  private patient_session = 'fetch-patient-session';
  private generate_codes = 'generate-codes';
  private all_consultations = 'consultations';
  private all_consultations_detail = 'get-consultation';
  private session_data = 'sessions';
  private fetch_all_patient = 'fetch-all-patient';
  private update_details = 'profile/update';
  private update_password_Details = 'profile/update-password';
  private language_setting = 'profile/other-setting';
  private process_highlight = 'https://ai-healthorbit732905550271.openai.azure.com/openai/deployments/ho-summary-gpt-4o-mini/chat/completions?api-version=2024-02-15-preview';
  private fetch_setting_details = 'profile';

  constructor() { }


  addPatient(payload: ADD_PATIENT) {
    return this.httpClient.post(`${environment.url}${this.ADD_Patient_URL}`, payload)
  }

  searchPatient(payload: Fetch_Patient_Payload) {
    return this.httpClient.post(`${environment.url}${this.Fetch_Patient}`, payload);
  }

  fetchConversation(payload: Fetch_Conversation): Observable<Fetch_Conversation_Response> {
    return this.httpClient.post<Fetch_Conversation_Response>(`${environment.url}${this.Fetch_Conversation}`, payload);
  }

  generateTranscript(payload: any): Observable<Generate_transcript_Response> {
    return this.httpClient.post<Generate_transcript_Response>(`${environment.url}${this.Generate_Transcript}`, payload);
  }

  optimiseTranscript(payload: Optimize_Transcript): Observable<Optimize_Transcript_Response> {
    return this.httpClient.post<Optimize_Transcript_Response>(`${environment.url}${this.OPTIMISE_TRANSCRIPT}`, payload)
  }

  createSummary(payload: Create_summary): Observable<Generate_Summary_Response> {
    return this.httpClient.post<Generate_Summary_Response>(`${environment.url}${this.Generate_Summary}`, payload);
  }

  patientSession(payload: any): Observable<any> {
    return this.httpClient.post<any>(`${environment.url}${this.patient_session}`, payload);
  }

  generateCodes(payload: any): Observable<any> {
    return this.httpClient.post<any>(`${environment.url}${this.generate_codes}`, payload);
  }

  getAllConsultation(payload: any): Observable<any> {
    return this.httpClient.post<any>(`${environment.url}${this.all_consultations}`, payload);
  }

  getAllConsultationDetail(id: any): Observable<any> {
    return this.httpClient.get<any>(`${environment.url}${this.all_consultations_detail}/${id}`);
  }

  getSessionData(payload: get_session_data): Observable<get_session_dataRespone> {
    return this.httpClient.post<get_session_dataRespone>(`${environment.url}${this.session_data}`, payload)
  }

  getAllPatient(payload: any): Observable<any> {
    return this.httpClient.post<any>(`${environment.url}${this.fetch_all_patient}`, payload)
  }

  updateDetails(payload: any) {
    return this.httpClient.post(`${environment.url}${this.update_details}`, payload);
  }

  updatePasswordDetails(payload:any){
    return this.httpClient.post(`${environment.url}${this.update_password_Details}`, payload)
  }

  updateLanguageSetting(payload:any){
    return this.httpClient.post( `${environment.url}${this.language_setting}`,payload)
  }


  fetchSettingDetails(){
    return this.httpClient.get(`${environment.url}${this.fetch_setting_details}`);
  }

  processForHighlighting(optimizeTranscript: any, summary: any) {

    let prompt = `Given an optimized transcript and a summary generated from this transcript, your task is to match each section of the summary with its corresponding part in the optimized transcript.

    Transcription: ${optimizeTranscript}
 
    Summary: ${summary}

Instructions:

    For each section or key point in the summary, identify the specific part of the optimized transcript that it is derived from.
    Clearly indicate the start and end points of the matching segment in the transcript for each part of the summary.

output Format:

    [
  {
    "summary": "",
    "optimizeTranscript": ""
  },
  {
    "summary": "",
    "optimizeTranscript": ""
  },
  {
    "summary": "",
    "optimizeTranscript": ""
  }
  ]
Repeat this process for all sections of the summary.`
    return this.httpClient.post(this.process_highlight, {
      headers: {
        'Content-Type': 'application/json',
        'api-key': environment.summary_model_key
      },
      messages: {
        role: "sysmtem",
        content: prompt
      },
      max_tokens: 100,
      temperature: 0.1,
      top_p: 1,
      frequency_penalty: 0,
      presence_penalty: 0,
      stop: ["\n"]
    })
  }



}

