import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PatientFormService {


  private ADD_PATIENT = 'add-patient/separate';
  private CHECK_EXISTING_PATIENT = 'patient';
  private EDIT_PATIENT = 'update-patient'

  httpClient = inject(HttpClient);

  constructor() { }



  addNewPatient(payload:{
    name:string, 
    patient_id:string
  }){
    return this.httpClient.post(`${environment.url}${this.ADD_PATIENT}`,payload);
  }

  checkExistingPatient(atientId:string = ''){
   return  this.httpClient.get(`${environment.url}${this.CHECK_EXISTING_PATIENT}/${atientId}`)
  }

  updateExistingPatient(payload:any){
    return this.httpClient.post(`${environment.url}${this.EDIT_PATIENT}`, payload)
  }
}