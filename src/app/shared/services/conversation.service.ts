import { HttpClient } from '@angular/common/http';
import { Injectable, WritableSignal, inject, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ADD_PATIENT, cookiesPayload, Create_summary, Fetch_Conversation, Fetch_Conversation_Response, Fetch_Patient_Payload, Generate_Summary_Response, Generate_Transcript, Generate_transcript_Response, get_session_data, get_session_dataRespone, Optimize_Transcript, Optimize_Transcript_Response, saveSummaryResponse } from '../modal/newPayload.modal';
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
  private process_highlight = 'process-highlight';
  private update_details = 'profile/update';
  private update_password_Details = 'profile/update-password';
  private language_setting = 'profile/other-setting';
  private fetch_setting_details = 'profile';
  private save_cookies = 'save-cookie';
  private start_consultation = 'patient/separate-consultation';
  private template_url = 'df/';
  private refer_letter = 'referral-letter';
  private fetchAdminSdetting = 'app-settings';
  private postAdmin_appSetting = 'app-settings'
  private save_edit_summary = 'edit-summary'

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

  updatePasswordDetails(payload: any) {
    return this.httpClient.post(`${environment.url}${this.update_password_Details}`, payload)
  }

  updateLanguageSetting(payload: any) {
    return this.httpClient.post(`${environment.url}${this.language_setting}`, payload)
  }


  fetchSettingDetails() {
    return this.httpClient.get(`${environment.url}${this.fetch_setting_details}`);
  }


  saveCookies(payload: cookiesPayload) {
    return this.httpClient.post(`${environment.url}${this.save_cookies}`, payload)
  }

  processHighlightCitation(optimizeTranscript: any, summary: any) {

    let prompt = `Task: Match each section of the summary with its corresponding part in the optimized transcript.
                  Data:
                  - Transcript: ${JSON.stringify(optimizeTranscript)}
                  - Summary: ${JSON.stringify(summary)} 
                  Instructions:
                  1. For each key point in the summary, locate the exact matching text in the optimized transcript.
                  2. Retain all original wording from both "Patient:" and "Doctor:" labels Do not modify or rephrase any text.
                  3. Keep the whole citation content.
                  4. If a summary point refers to multiple sections of the transcript, include each corresponding section in an array without altering the structure.
                  5. Do not include timestamps—only include the text.
                  6. Ensure the output format is consistent and strictly adheres to the following structure.

                  Output format:
                  [
                    {
                      'summary': '<summary text>',
                      'optimizeTranscript': ['<matched transcript section 1>', '<matched transcript section 2>']
                    }, 
                    {
                      'summary': '<summary text>',
                      'optimizeTranscript': ['<matched transcript section>']
                    }
                  ]
                  
                  example output:
                  [
                    {
                      "summary": "Patient has been experiencing persistent headaches and occasional dizziness for the past couple of weeks, interfering with daily activities.",
                      "optimizeTranscript": [
                        "Diksha, a 27-year-old female patient, explained that she had been experiencing persistent",
                        "headaches and occasional dizziness for the past couple of weeks, which was starting to",
                        "interfere with her daily activities."
                      ]
                    },
                    {
                      "summary": "Headaches are described as throbbing pains around the temples and behind the eyes, often worse in the morning and sometimes lasting the entire day.",
                      "optimizeTranscript": [
                        "The patient described them",
                        "as throbbing pains around the temples and behind the eyes, often worse in the morning",
                        "and sometimes lasting the entire day."
                      ]
                    },
                    {
                      "summary": "Accompanying symptoms include nausea and sensitivity to bright light.",
                      "optimizeTranscript": [
                        "The patient also mentioned accompanying symptoms such as nausea and sensitivity to bright light."
                      ]
                    }]`;
    let optimizedPrompt = `You are tasked with matching each section of a summary with its corresponding part in an optimized transcript. Follow these instructions carefully to complete the task:

                          1. You will be provided with two input variables:

                          - Transcript: ${JSON.stringify(optimizeTranscript)}
                          - Summary: ${JSON.stringify(summary)} 

                          2. Your objective is to find the exact matching text in the optimized transcript for each key point in the summary.

                          3. Follow these steps to match the summary points with the transcript:
                            a. Read through each key point in the summary.
                            b. Locate the corresponding text in the optimized transcript that matches the summary point.
                            c. Copy the exact text from the transcript, including both "Patient:" and "Doctor:" labels if present.
                            d. Do not modify or rephrase any text from either the summary or the transcript.
                            e. If a summary point refers to multiple sections of the transcript, include each corresponding section in an array.
                            f. Do not include any timestamps, only include the text.

                          4. Format your output as a JSON array of objects, where each object contains a 'summary' key with the summary text and an 'optimizeTranscript' key with an array of matched transcript sections. The structure should be as follows:

                          [
                            {
                              "summary": "<summary text>",
                              "optimizeTranscript": ["<matched transcript section 1>", "<matched transcript section 2>"]
                            },
                            {
                              "summary": "<summary text>",
                              "optimizeTranscript": ["<matched transcript section>"]
                            }
                          ]

                          5. Here's an example of the expected output format:

                          [
                            {
                              "summary": "Patient has been experiencing persistent headaches and occasional dizziness for the past couple of weeks, interfering with daily activities.",
                              "optimizeTranscript": [
                                "Diksha, a 27-year-old female patient, explained that she had been experiencing persistent",
                                "headaches and occasional dizziness for the past couple of weeks, which was starting to",
                                "interfere with her daily activities."
                              ]
                            },
                            {
                              "summary": "Headaches are described as throbbing pains around the temples and behind the eyes, often worse in the morning and sometimes lasting the entire day.",
                              "optimizeTranscript": [
                                "The patient described them",
                                "as throbbing pains around the temples and behind the eyes, often worse in the morning",
                                "and sometimes lasting the entire day."
                              ]
                            }
                          ]

                          6. Additional guidelines:
                            - Ensure that you retain all original wording from both "Patient:" and "Doctor:" labels.
                            - Keep the whole citation content when matching transcript sections.
                            - Be precise in your matching, ensuring that the transcript sections accurately reflect the content of the summary point.
                            - If you cannot find an exact match for a summary point, include the closest relevant section from the transcript.
                            - Double-check your output to ensure it follows the specified format and structure.

                          Remember : Output only the JSON object without any markdown, code formatting, or extra text. Do not use backticks or provide explanations.`
    let prompt3 = `You are an expert prompt engineer tasked with matching each section of a summary with its corresponding part in an optimized transcript. Follow these instructions carefully to complete the task:

             1. You will be provided with two input variables:

             - Transcript: ${JSON.stringify(optimizeTranscript)}
             - Summary: ${JSON.stringify(summary)} 

             2. Your objective is to find the exact matching text in the optimized transcript for each key point in the summary.

             3. Follow these steps to match the summary points with the transcript:
              a. Read through each key point in the summary.
              b. Locate the corresponding text in the optimized transcript that matches the summary point.
              c. Copy the exact text from the transcript, including both "Patient:" and "Doctor:" labels if present.
              d. Do not modify or rephrase any text from either the summary or the transcript.
              e. If a summary point refers to multiple sections of the transcript, include each corresponding section in an array.
              f. Do not include any timestamps, only include the text.

   
            Example:
            [
              {
               "summary": "Patient has been experiencing persistent headaches and occasional dizziness for the past couple of weeks, interfering with daily activities.",
               "optimizeTranscript": [
                "Diksha, a 27-year-old female patient, explained that she had been experiencing persistent",
                "headaches and occasional dizziness for the past couple of weeks, which was starting to",
                "interfere with her daily activities."
               ]
              },
              {
               "summary": "Headaches are described as throbbing pains around the temples and behind the eyes, often worse in the morning and sometimes lasting the entire day.",
               "optimizeTranscript": [
                "The patient described them",
                "as throbbing pains around the temples and behind the eyes, often worse in the morning",
                "and sometimes lasting the entire day."
               ]
              }
             ]

              Output Format: 

                          [
              {
               "summary": "",
               "optimizeTranscript": []
              },
              {
               "summary": "",
               "optimizeTranscript": []
              }
  ]

Additional Guidelines:
              - Ensure that you retain all original wording from both "Patient:" and "Doctor:" labels.
              - Keep the whole citation content when matching transcript sections.
              - Be precise in your matching, ensuring that the transcript sections accurately reflect the content of the              summary point.
              - If you cannot find an exact match for a summary point, include the closest relevant section from the transcript.
              - Double-check your output to ensure it follows the specified format and structure.

Remember : Output only the JSON object without any markdown, code formatting, or extra text. Do not use backticks or provide explanations.`

    const payload = {
      content: prompt3
    }

    return this.httpClient.post(`${environment.url}${this.process_highlight}`, payload)
  }



  startConsultation(payload: any) {
    return this.httpClient.post(`${environment.url}${this.start_consultation}`, payload);
  }


  pdfTemplate(transciptionId: string | number, prompId: string | number) {
    return this.httpClient.get(`${environment.url}${this.template_url}${transciptionId}/${prompId}`)
  }


  saveEditSummary(payload:{transcription_id:number, summary:string}):Observable<saveSummaryResponse>{
    return this.httpClient.post<saveSummaryResponse>(`${environment.url}${this.save_edit_summary}`, payload);
  }

  refereLetter(payload: { id: number }) {
    return this.httpClient.post(`${environment.url}${this.refer_letter}`, payload);
  }

  appSettingUpdate(payload: any) {
    return this.httpClient.post(`${environment.url}${this.postAdmin_appSetting}`, payload);
  }


  appSettingFetch() {
    return this.httpClient.get(`${environment.url}${this.fetchAdminSdetting}`);
  }



}

