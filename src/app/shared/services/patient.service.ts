import { Injectable, inject } from '@angular/core';
import {
  AddCodesPayload,
  CreatePatient,
  GenericResponse,
  GenrateSummaryPayload,
  HistoryPayload,
  TrnascriptPayload,
} from '../modal/payload.modal';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { CommonService } from './common.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  private CREATE_PATIENT_URL = 'patient/add';
  private GENERATE_TRANSCRIPT_URL = 'patient/generate-transcript';
  private PATIENT_LIST = 'patients';
  private PROMPTS_LIST = 'prompts';
  private PROMPTS_DATA = 'get-prompt-data';
  private GENERATE_SUMMARY_URL = 'user/generateSummary';
  private GET_TOTAL = 'get-total';
  private OPTIMISE_TRANSCRIPT = 'optimize-transcript';
  private GENERATE_CODES = 'generate-codes';
  private REVIEW_CODE = 'review-save';
  private DOWNLOAD_REPORT = 'get-report';
  private ADD_CODES = 'save-new-codes';
  private GET_FEATURES_LIST = 'user-feature';
  private PATIENT_ADD_NOTES = 'patient/add-notes';
  private PATIENT_FETCH = 'patient/fetch';
  private REMOVE_PATIENT = 'remove-patient';
  private remove_notes = 'delete-note';

 private fetchPatientHistory='fetch-patient/medical-history'
  private postPatientHistory='patient/medical-history'


  http = inject(HttpClient);
  loaderService = inject(CommonService);

  constructor() {}

  getFeaturesList(doctorId: string) {
    return this.http.get(
      `${environment.url}${this.GET_FEATURES_LIST}${
        doctorId ? `/${doctorId}` : ''
      }`
    );
  }

  getTotalCount() {
    return this.http.get(`${environment.url}${this.GET_TOTAL}`);
  }

  createPatient(payload: CreatePatient) {
    const formData = new FormData();
    formData.append('patient_name', payload.patientName);
    formData.append('patient_id', payload.patientId);
    formData.append('audio_file', payload.audioFile);
    formData.append('type_id', payload.type_id);
    formData.append('prompt_id', payload.promptId);
    formData.append('language', payload.language);
    formData.append('session_type', payload.session_type);
    formData.append('conversation_type', payload.conversation_type);
    this.loaderService.loaderMessage.set('Generating Transcript');
    return this.http.post(
      `${environment.url}${this.CREATE_PATIENT_URL}`,
      formData
    );
  }

  generateTranscript(payload: TrnascriptPayload) {
    const formData = new FormData();
    formData.append('patient_id', payload.patientId);
    formData.append('audio_file', payload.audioFile);
    return this.http.post(
      `${environment.url}${this.GENERATE_TRANSCRIPT_URL}`,
      formData
    );
  }

  generateSummary(payload: GenrateSummaryPayload) {
    return this.http.post(
      `${environment.url}${this.GENERATE_SUMMARY_URL}`,
      payload
    );
  }

  retrievePatientHistory(payload: HistoryPayload | any, patientId?: string) {
    const formData = new FormData();
    formData.append('key', payload);
    return this.http.post(
      `${environment.url}${this.PATIENT_LIST}${
        patientId ? `/${patientId}` : ''
      }`,
      payload
    );
  }

  retrievePrompts(payload: HistoryPayload) {
    return this.http.post<GenericResponse>(
      `${environment.url}${this.PROMPTS_LIST}`,
      payload
    );
  }

  optimiseTranscript(payload: { patient_id: number }) {
    return this.http.post(
      `${environment.url}${this.OPTIMISE_TRANSCRIPT}`,
      payload
    );
  }

  generateCode(payload: { patient_id: number }) {
    return this.http.post(`${environment.url}${this.GENERATE_CODES}`, payload);
  }

  reviewPatient(payload: { id: string; data: string; type: string }) {
    return this.http.post(`${environment.url}${this.REVIEW_CODE}`, payload);
  }

  downloadReport(patientId: string) {
    return this.http.get(
      `${environment.url}${this.DOWNLOAD_REPORT}${
        patientId ? `/${patientId}` : ''
      }`,
      {
        headers: {
          'Content-Type': 'application/pdf',
        },
      }
    );
  }

  addNewCodes(payload: AddCodesPayload) {
    return this.http.post(`${environment.url}${this.ADD_CODES}`, payload);
  }

  getPromptData(payload: HistoryPayload) {
    return this.http.post<GenericResponse>(
      `${environment.url}${this.PROMPTS_DATA}`,
      payload
    );
  }

  addNotes(payload: any) {
    return this.http.post(
      `${environment.url}${this.PATIENT_ADD_NOTES}`,
      payload
    );
  }

  fetchPatientData(payload: any) {
    return this.http.post(`${environment.url}${this.PATIENT_FETCH}`, payload);
  }

  removePatient(payload: { uuid: string }) {
    return this.http.post(`${environment.url}${this.REMOVE_PATIENT}`, payload);
  }
  removeNotes(payload: any) {
    return this.http.post(`${environment.url}${this.remove_notes}`,
      payload
    );
  }
  // removeNotes(payload: any) {
    
  //   // return this.http.post(`${environment.url}${this.remove_notes}`, payload);
  //   return this.http.post(
  //     `${'https://api.healthorbit.ai/api/'}${this.remove_notes}`,
  //     payload
  //   );
  //   // https://api.healthorbit.ai/api/v1/
  // }
  getPastMedicalHistory(payload: any) {
     return this.http.post(`${environment.url}${this.fetchPatientHistory}`, payload);
}
postMedicalHistory(payload: any) {
     return this.http.post(`${environment.url}${this.postPatientHistory}`, payload);
}
}
