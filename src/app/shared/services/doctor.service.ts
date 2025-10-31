import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CreateDoctorPayload, CreatePromptPayload, GenericResponse, HistoryPayload, UpdatePromptPayload } from '../modal/payload.modal';
import { Observable } from 'rxjs';
import { TranscriptionLimitResponse } from '../modal/transcription-limit.modal';

@Injectable({
  providedIn: 'root'
})
export class DoctorService {

  private CREATE_DOCTOR_URL = 'user/add';
  private UPDATE_DOCTOR_URL = 'user/update';
  private USER_LIST_URL = 'users';
  private SPECIALIZATION_URL = 'specializations';
  private PROMPT_LIST = 'prompts';
  private PROMPT_LIST_ORG = 'get-prompt-data';
  private ADD_PROMPT = 'prompts/add';
  private GETSTATS = 'get-stats';
  private CREATESPECIALIZATION = 'specialization/add';
  private UPDATESPECIALIZATION = 'specialization/update';
  private DELETESPECIALIZATION = 'specialization/delete';
  private UPDATE_PROMPT = 'prompts/update';
  private PROMPT_TYPE = 'prompt-type';
  private ENABLEDISABLE = 'prompts/toggle';
  private SPECIALIZATION_ENABLE_DISABLE = 'specialization/toggle';
  private ORGANIZATION_ENABLE_DISABLE = 'organization/toggle';
  private FEATURE_LIST = 'features';
  private DOCTOR_REPORT = 'doctor-report';
  private FETCH_MODAL = 'all-model';
  private STORE_MODAL = 'store/model';
  private GET_SAVE_MODAL = 'model';
  private PATIENT_META_DATA = 'admin-settings';
  private PATIENT_GET_META_DATA = 'admin-settings';
  private CODE_GET_CODE_GENERATION = 'application-settings/{key}';
  private ENABLE_OTP_FOR_DOCTOR = 'user/login-with-otp';
  private SUSPEND_DOCTOR = 'user/suspension';

  private ADMIN_RETENTION_SETTINGS = 'admin-settings';
  private GET_ADMIN_RETENTION_SETTINGS = 'admin-settings/transcription_retention_setting'; 

  private DOCTOR_RETENTION_sETTING = 'transcription-settings'
 


 

 

  httpClient = inject(HttpClient)

  constructor() { }

  createUser(payload: CreateDoctorPayload) {
    return this.httpClient.post<GenericResponse>(`${environment.url}${this.CREATE_DOCTOR_URL}`, payload)
  }

  updateUser(payload: CreateDoctorPayload, id?: string) {
    return this.httpClient.post<GenericResponse>(`${environment.url}${this.UPDATE_DOCTOR_URL}${id ? `/${id}` : ''}`, payload)
  }

  retrieveDoctorHistory(payload: HistoryPayload | any, patientId?: string) {
    const formData = new FormData();
    formData.append('key', payload)
    return this.httpClient.post<GenericResponse>(`${environment.url}${this.USER_LIST_URL}${patientId ? `/${patientId}` : ''}`, payload);
  }

  retrievePromptList(payload: HistoryPayload) {
    return this.httpClient.post<GenericResponse>(`${environment.url}${this.PROMPT_LIST}`, payload);
  }
  retrievePromptforOrg(payload: HistoryPayload) {
    return this.httpClient.post<GenericResponse>(`${environment.url}${this.PROMPT_LIST_ORG}`, payload);
  }

  createPrompt(payload: CreatePromptPayload) {
    return this.httpClient.post(`${environment.url}${this.ADD_PROMPT}`, payload);
  }

  updatePrompt(promptId: string, payload: UpdatePromptPayload) {
    return this.httpClient.post(`${environment.url}${this.UPDATE_PROMPT}${promptId ? `/${promptId}` : ''}`, payload);
  }

  retrievePromptType() {
    return this.httpClient.get(`${environment.url}${this.PROMPT_TYPE}`);
  }

  retrieveSpecialization(payload: HistoryPayload, id?: number) {
    return this.httpClient.post(`${environment.url}${this.SPECIALIZATION_URL}${id ? id : ''}`, payload)
  }

  retrievePatientMetaData(payload: any) {
    return this.httpClient.post(`${environment.url}${this.PATIENT_META_DATA}`, payload);
  }

  getPatientMetaData() {
    return this.httpClient.get(`${environment.url}${this.PATIENT_GET_META_DATA}/create_medical_history`);
  }


  createSpecialization(payload: any) {
    return this.httpClient.post(`${environment.url}${this.CREATESPECIALIZATION}`, payload)
  }

  updateSpecialization(payload: any, id: number | string) {
    return this.httpClient.patch(`${environment.url}${this.UPDATESPECIALIZATION}/${id}`, payload);
  }

  deleteSpecialization(id: number | string) {
    return this.httpClient.delete(`${environment.url}${this.DELETESPECIALIZATION}/${id}`);
  }

  getChartData() {
    return this.httpClient.get<GenericResponse>(`${environment.url}${this.GETSTATS}`);
  }

  enableDisable(id: string | number, payload: any) {
    return this.httpClient.post<any>(`${environment.url}${this.ENABLEDISABLE}/${id}`, payload);
  }

  getFeatures(payload: any, id?: string | number) {
    return this.httpClient.post<GenericResponse>(`${environment.url}${this.FEATURE_LIST}${id ? `/${id}` : ''}`, payload);
  }

  specializationEnableDisable(id: string | number, payload: any) {
    return this.httpClient.patch<any>(`${environment.url}${this.SPECIALIZATION_ENABLE_DISABLE}/${id}`, payload);
  }
  
  organizationEnableDisable(id: string | number, payload: any) {
    return this.httpClient.patch<any>(`${environment.url}${this.ORGANIZATION_ENABLE_DISABLE}/${id}`, payload);
  }

  downloadDoctorReport(){
    return this.httpClient.get(`${environment.url}${this.DOCTOR_REPORT}`);
  }


  fetchSavedModal(){
    return this.httpClient.get(`${environment.url}${this.GET_SAVE_MODAL}`);
  }

  fetchAIModal(){
    return this.httpClient.get(`${environment.url}${this.FETCH_MODAL}`);
  }

  storeModal(payload:Array<any>){
    return this.httpClient.post(`${environment.url}${this.STORE_MODAL}`,payload)
  }

 retrieveTranscriptionSettings(payload: any) {
  return this.httpClient.post(
    `${environment.url}${this.ADMIN_RETENTION_SETTINGS}`,
    payload
  );
}
 getTranscriptionSettings() {
  return this.httpClient.get(
    `${environment.url}${this.GET_ADMIN_RETENTION_SETTINGS}`
  );
}
 updateDoctorRetentionSettings(payload: any) {
  return this.httpClient.post(
    `${environment.url}${this.DOCTOR_RETENTION_sETTING}`,
    payload
  );
}

  getDoctorRetentionSettings() {
    return this.httpClient.get(
      `${environment.url}${this.DOCTOR_RETENTION_sETTING}`
    );
  }
  onPatientMetaToggle(event: any) {
    const checked = event.checked;
    const payload = {
      value: checked ? "yes" : "no",
      key: "create_medical_history"
    };
    this.retrievePatientMetaData(payload).subscribe({
      next: (response) => {
      },
      error: (err) => {
      }
    });
  }

  /**
   * Gets patient metadata for medical history creation - Replaces template functionality
   * @returns Observable with patient metadata for medical history
   *
   * ADMIN UPDATE USE CASE: This method is used to fetch admin code generation permission settings (such as which doctors, organizations, or global access is enabled) for the admin update and configuration of code generation permissions.
   */
  getCodeGenPermission() {
    return this.httpClient.get(`${environment.url}${this.PATIENT_GET_META_DATA}/is_use_medical_codes`);
  }

  /**
   * Gets application settings for a specific key (doctor use case)
   * @param key The application setting key to fetch
   * @returns Observable with the application setting for the given key
   *
   * DOCTOR USE CASE: This method is used by doctors to fetch specific application settings (such as feature flags or configuration) by key.
   */
  getApplicationSettingByKey(key: string) {
    // Use admin-settings endpoint for doctors, not application-settings
    const url = `${environment.url}${this.CODE_GET_CODE_GENERATION.replace('{key}', key)}`;
    return this.httpClient.get<TranscriptionLimitResponse>(url);
  }


  // enable otp for doctor from admin
  enableOtpForDoctor(payload: any) {
    return this.httpClient.post(`${environment.url}${this.ENABLE_OTP_FOR_DOCTOR}`, payload);
  }

  // suspend doctor from admin
  suspendDoctor(payload: any) {
    return this.httpClient.post(`${environment.url}${this.SUSPEND_DOCTOR}`, payload);
  }



}