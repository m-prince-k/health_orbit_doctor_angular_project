import { HttpClient } from '@angular/common/http';
import {
  Injectable,
  Signal,
  WritableSignal,
  inject,
  signal,
} from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  ADD_PATIENT,
  cookiesPayload,
  Create_summary,
  Fetch_Conversation,
  Fetch_Conversation_Response,
  Fetch_Patient_Payload,
  Generate_Summary_Response,
  Generate_Transcript,
  Generate_transcript_Response,
  get_session_data,
  get_session_dataRespone,
  Optimize_Transcript,
  Optimize_Transcript_Response,
  saveSummaryResponse,
} from '../modal/newPayload.modal';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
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
  isTranslate: WritableSignal<boolean> = signal(false);
  isSummaryCreated: WritableSignal<boolean> = signal(false);
  summaryCreatedData$: WritableSignal<any> = signal(null);
  disableControl$: WritableSignal<boolean> = signal(false);
  startNewSession$: WritableSignal<string> = signal('0');
  inputLanguage$: WritableSignal<string> = signal('en-US');
  socketModalUsed$: WritableSignal<number> = signal(0);
  isGenerateTranscriptResponse$: WritableSignal<boolean> = signal(false);
  isSocketTranscriptResponse$: WritableSignal<boolean> = signal(false);


  httpClient = inject(HttpClient);

  // API EndPoints
  private ADD_Patient_URL = 'add-patient-detail';
  private Fetch_Patient = 'fetch-patient';
  private Fetch_Conversation = 'fetch-conversation';
  // private Generate_Transcript = 'generate-transcript';
  private Generate_TranscriptV2 = 'generate-transcript-direct';
  private upload_file_after_transcript = 'upload-file-direct';

  private OPTIMISE_TRANSCRIPT = 'optimize-transcript';
  private Generate_Summary = 'generate-summary';
  private patient_session = 'fetch-patient-session';
  private generate_codes = 'generate-codes';
  private all_consultations = 'consultations';
  private all_consultations_detail = 'get-consultation';
  private session_data = 'sessions';
  private fetch_all_patient = 'fetch-all-patient';
  private process_highlight = 'process-highlight';
  private update_details = 'profile/update';
  private update_password_Details = 'profile/update-password';
  private language_setting = 'profile/other-setting';
  private fetch_setting_details = 'profile';
  private save_cookies = 'save-cookie';
  private start_consultation = 'patient/separate-consultation';
  private template_url = 'download-pdf/';
  private refer_letter = 'referral-letter';
  private fetchAdminSdetting = 'app-settings';
  private postAdmin_appSetting = 'app-settings';
  private save_edit_summary = 'edit-summary';
  private save_optimizeTranscript = 'save/optimize-transcript';
  private feedback_api = 'feedback-submit';
  private update_language = 'profile/update-language';
  private SESSION_REPORT = "fetch/patient-history";
  private get_adminFedback_list = 'feedback-report'
  private PATIENT_TRANSCRIPT_CHECK_META_DATA_TOGGLE = 'application-settings';
  constructor() {}

  addPatient(payload: ADD_PATIENT) {
    return this.httpClient.post(
      `${environment.url}${this.ADD_Patient_URL}`,
      payload
    );
  }

  searchPatient(payload: Fetch_Patient_Payload) {
    return this.httpClient.post(
      `${environment.url}${this.Fetch_Patient}`,
      payload
    );
  }

  fetchConversation(
    payload: Fetch_Conversation
  ): Observable<Fetch_Conversation_Response> {
    return this.httpClient.post<Fetch_Conversation_Response>(
      `${environment.url}${this.Fetch_Conversation}`,
      payload
    );
  }

  generateTranscript(payload: any): Observable<Generate_transcript_Response> {
    return this.httpClient.post<Generate_transcript_Response>(
      `${environment.url}${this.Generate_TranscriptV2}`,
      payload
    );
  }

  optimiseTranscript(
    payload: Optimize_Transcript
  ): Observable<Optimize_Transcript_Response> {
    return this.httpClient.post<Optimize_Transcript_Response>(
      `${environment.url}${this.OPTIMISE_TRANSCRIPT}`,
      payload
    );
  }

  createSummary(
    payload: Create_summary
  ): Observable<Generate_Summary_Response> {
    return this.httpClient.post<Generate_Summary_Response>(
      `${environment.url}${this.Generate_Summary}`,
      payload
    );
  }

  patientSession(payload: any): Observable<any> {
    return this.httpClient.post<any>(
      `${environment.url}${this.patient_session}`,
      payload
    );
  }

  generateCodes(payload: any): Observable<any> {
    return this.httpClient.post<any>(
      `${environment.url}${this.generate_codes}`,
      payload
    );
  }

  getAllConsultation(payload: any): Observable<any> {
    return this.httpClient.post<any>(
      `${environment.url}${this.all_consultations}`,
      payload
    );
  }

  getAllConsultationDetail(id: any): Observable<any> {
    return this.httpClient.get<any>(
      `${environment.url}${this.all_consultations_detail}/${id}`
    );
  }

  getSessionData(
    payload: get_session_data
  ): Observable<get_session_dataRespone> {
    return this.httpClient.post<get_session_dataRespone>(
      `${environment.url}${this.session_data}`,
      payload
    );
  }

  getAllPatient(payload: any): Observable<any> {
    return this.httpClient.post<any>(
      `${environment.url}${this.fetch_all_patient}`,
      payload
    );
  }

  updateDetails(payload: any) {
    return this.httpClient.post(
      `${environment.url}${this.update_details}`,
      payload
    );
  }

  updatePasswordDetails(payload: any) {
    return this.httpClient.post(
      `${environment.url}${this.update_password_Details}`,
      payload
    );
  }

  updateLanguageSetting(payload: any) {
    return this.httpClient.post(
      `${environment.url}${this.language_setting}`,
      payload
    );
  }

  fetchSettingDetails() {
    return this.httpClient.get(
      `${environment.url}${this.fetch_setting_details}`
    );
  }

  saveCookies(payload: cookiesPayload) {
    return this.httpClient.post(
      `${environment.url}${this.save_cookies}`,
      payload
    );
  }

  processHighlightCitation(transciptionId: number) {
    const payload = {
      id: transciptionId,
    };

    return this.httpClient.post(
      `${environment.url}${this.process_highlight}`,
      payload
    );
  }

  startConsultation(payload: any) {
    return this.httpClient.post(
      `${environment.url}${this.start_consultation}`,
      payload
    );
  }

  pdfTemplate(transciptionId: string | number, prompId: string | number) {
    return this.httpClient.get(
      `${environment.url}${this.template_url}${transciptionId}/${prompId}`
    );
  }

  saveEditSummary(payload: { transcription_id: number, summary: string }): Observable<saveSummaryResponse> {
    return this.httpClient.post<saveSummaryResponse>(`${environment.url}${this.save_edit_summary}`, payload);
  }

  refereLetter(payload: { id: number }) {
    return this.httpClient.post(
      `${environment.url}${this.refer_letter}`,
      payload
    );
  }

  appSettingUpdate(payload: any) {
    return this.httpClient.post(
      `${environment.url}${this.postAdmin_appSetting}`,
      payload
    );
  }

  appSettingFetch() {
    return this.httpClient.get(`${environment.url}${this.fetchAdminSdetting}`);
  }

  getResultBasedOnTaskId(payload: { task_id: string }) {
    return this.httpClient.post(`${environment.url}getFileDataUsingTaskId`, payload)
  }

  saveOptimizeTranscript(payload: { transcription_id: string, optimized_transcript: string }) {
    return this.httpClient.post(`${environment.url}${this.save_optimizeTranscript}`, payload);
  }

  updateUserDefaultLanguage(payload: { language: string }) {
    return this.httpClient.post(`${environment.url}${this.update_language}`, payload);
  }
  feedBack(payload: any) {
    return this.httpClient.post(`${environment.url}${this.feedback_api}`, payload);
  }
  adminFeedbackList(page: number = 1, pageSize?: number, searchKey: string = '') {
    return this.httpClient.get(`${environment.url}${this.get_adminFedback_list}?page=${page}&per_page=${pageSize}&search_key=${encodeURIComponent(searchKey)}`);
  }

  fetchSessionReport(patientId:string){
    return this.httpClient.get(`${environment.url}${this.SESSION_REPORT}/${patientId}`,{ responseType: 'blob' })
}
  isMetaDataEnable() {
    return this.httpClient.get(
      `${environment.url}${this.PATIENT_TRANSCRIPT_CHECK_META_DATA_TOGGLE}/create_medical_history`
    );
  }

  hyper4Upload(payload: FormData) {
    return this.httpClient.post(`${environment.hyper4URL}`, payload, {
      headers: {
        'Authorization': `${environment.hyper4Token}`
      }
    });
  }

  uploadFileAfterTranscript(payload: { audio_file: File, task_id: string, document_id: string }) {
    const formData = new FormData();
    formData.append('audio_file', payload.audio_file);
    formData.append('task_id', payload.task_id);
    formData.append('document_id', payload.document_id);
    return this.httpClient.post(`${environment.url}${this.upload_file_after_transcript}`, formData);
  }
}

