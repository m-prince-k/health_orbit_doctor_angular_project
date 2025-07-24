import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, Signal, WritableSignal } from '@angular/core';
import { GenericResponse } from '../../modal/payload.modal';
import { single } from 'rxjs';
import { ASKAI_PATIENTDETAILS, ASKAI_TYPE } from '../../enum/askAI';


interface ASKAICHATRESPONSE {
  userName: 'System' | 'User',
  type: string,
  text: string,

}
@Injectable({
  providedIn: 'root',
})
export class AskAiService {
  isOpenASKAI: WritableSignal<Boolean> = signal(false);
  isShowAskAi: WritableSignal<Boolean> = signal(false);
  patientDetails$: WritableSignal<ASKAI_PATIENTDETAILS | null> = signal(null);
  httpClient = inject(HttpClient);
  context = ASKAI_TYPE;
  askAIContext$: WritableSignal<ASKAI_TYPE> = signal(this.context.globalContext);
  activeSessionId$:WritableSignal<number> = signal(0);
  isTabEnable$:WritableSignal<boolean> = signal(false);
  isOnlyQueryEnable:WritableSignal<boolean> = signal(false);
  private base: string = 'https://rag.healthorbit.ai';
  constructor() { }
  private Generate_Refer_letter = 'upload_and_query';

  userChoice$: WritableSignal<string | null> = signal(null);

  askAiChatProcesss: WritableSignal<ASKAICHATRESPONSE[]> = signal([])

  chatThreadMessage: WritableSignal<[{ type: string | null, message: string | null, isLoading: boolean }]> = signal([
    {
      type: null,
      message: null,
      isLoading: false
    }
  ])



  closeAskAi() {
    this.isOpenASKAI.update((isAskAiOpen) => isAskAiOpen = false);
  }

  toggleAskAi() {
    this.isOpenASKAI.update((isAskAiopen) => isAskAiopen = !isAskAiopen);
  }


  uploadFilesAndQuery(payload: FormData, threadId: string) {
    return this.httpClient.post(
      `${this.base}/api/threads/${threadId}/continue-chat/`,
      payload
    );
  }
  uploadQueryWithoutFile(payload: object, threadId: string) {
    return this.httpClient.post(
      `${this.base}/api/threads/${threadId}/query/`,
      payload
    );
  }
  createThread(payload: any) {
    return this.httpClient.post(`${this.base}/api/threads/`, payload, {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  getThread(id: any, page:number) {
    return this.httpClient.get<GenericResponse>(
      `${this.base}/api/threads/?doctor_id=${id}&page=${page}`
    );
  }
  deleteThread(thread_id: number | string) {
    return this.httpClient.delete(`${this.base}/api/threads/${thread_id}/`, {
      headers: { Accept: 'application/json' },
    });
  }
  createCorneryReport(payload: any) {
  
    return this.httpClient.post(
      `${this.base}/api/api/upload_and_query/`,
      payload
    );
  }
  sendOnlyQuery(payload: any) {
    return this.httpClient.post(`${this.base}/api/api/query/`, payload);
  }

  sendPatientQuery(payload:{question:string, doctor_id:string, patient_id:string}){
    return this.httpClient.post(`${this.base}/api/api/doctor-query/`, payload);
  }


  generateReferalLetter(payload: { created_by_id: number, session_model_id: number,question:string }) {
    
    return this.httpClient.post(`${this.base}/api/api/referral-summary/`, payload, {
      headers: { 'Content-Type': 'application/json' },
    })
  }

  generateDischargeSummary(payload: { created_by_id: number, session_model_id: number,question:string }) {
    return this.httpClient.post(`${this.base}/api/api/discharge-summary/ `, payload, {
      headers: { 'Content-Type': 'application/json' },
    })
  }

  saveThread(threadId: string, payload: { question: string, answer: string }) {
    return this.httpClient.post(`${this.base}/api/threads/${threadId}/text-question-answer/`, payload);
  }
  //  continueOnThreadDischargeSummary(payload: { created_by_id: number, session_model_id: number,question:string,thread_id:string }) {
  //   return this.httpClient.post(`${this.base}/api/api/discharge-summary/ `, payload, {
  //     headers: { 'Content-Type': 'application/json' },
  //   })
  // }
  //  continueOnThreadReferalLetter(payload: { created_by_id: number, session_model_id: number,question:string,thread_id:string }) {
  //   return this.httpClient.post(`${this.base}/api/api/referral-summary/`, payload, {
  //     headers: { 'Content-Type': 'application/json' },
  //   })
  // }
  // continueCreateCorneryReport(payload: any) {
  // 
  //   return this.httpClient.post(
  //     `${this.base}/api/api/upload_and_query/`,
  //     payload
  //   );
  // }
}