import { Component, OnInit, inject } from '@angular/core';
import { PatientService } from '../../../shared/services/patient.service';
import { ActivatedRoute } from '@angular/router';
import { SharedModule } from '../../../shared/shared.module';
import { DatePipe, NgClass } from '@angular/common';
import { PatientListResponse } from '../../../shared/modal/payload.modal';
import { FormControl, FormGroup } from '@angular/forms';
import { MatRadioChange } from '@angular/material/radio';
import { Role } from '../../../shared/enum/role';

@Component({
  selector: 'app-patient-details',
  standalone: true,
  imports: [SharedModule, DatePipe, NgClass],
  templateUrl: './patient-details.component.html',
  styleUrl: './patient-details.component.scss'
})
export class PatientDetailsComponent {


  patientService = inject(PatientService);
  patientId!: any;
  activatedRoute = inject(ActivatedRoute)

  tableColumn: string[] = ['Sr no', 'Patient Name', 'Patient Id', 'Patient Type', 'Audio', 'Created Date'];
  codeTableColumn: string[] = ['Sr no', 'Code', 'Description', 'Citation', 'Action', 'Review']
  dataSource = <any>([]);

  patientDetailsForm!: FormGroup;

  CPTCodes!: any[];

  ICDCodes!: any[];

  citations!:any[];


  ngOnInit() {
    this.patientId = this.activatedRoute.snapshot.paramMap.get('id');
    console.log(this.patientId)
    if (this.patientId) {
      this.getPatientData(this.patientId);
      this.patientDetailsForm = new FormGroup({
        transcript: new FormControl(''),
        optimizedTranscript: new FormControl(''),
        summary: new FormControl(''),
        chooseTranscript: new FormControl(''),
      })
    }

  }

  getPatientData(patientId: string, created_by_id?: string) {
    const role = localStorage.getItem('role');
    let payload;
    if (role === Role.doctor) {
      payload = {}
    } else {

      payload = {
        created_by_id: localStorage.getItem('doctorId') ? localStorage.getItem('doctorId') : ''
      }
    }
    this.patientService.retrievePatientHistory(payload, patientId).pipe().subscribe({
      next: (response) => {
        if (response) {
          console.log(response)
          const patientData = response as PatientListResponse;
          if (patientData.status === 200) {
            this.dataSource.push(patientData.data);
            this.patientDetailsForm.get('transcript')?.setValue(this.dataSource[0]?.transcript || 'No Data Available')
            this.patientDetailsForm.get('optimizedTranscript')?.setValue(this.dataSource[0]?.optimize_transcript ? this.dataSource[0]?.optimize_transcript : 'No Data Available');
            this.patientDetailsForm.get('summary')?.setValue(this.dataSource[0]?.summary || 'No Data Available')
            this.ICDCodes = this.dataSource[0].mcd_code.filter((code: any) => code.type === 'icd')
            this.CPTCodes = this.dataSource[0].mcd_code.filter((code: any) => code.type === 'cpt');
            this.citations  = JSON.parse(this.dataSource[0].citation);
          }
        }
      }
    })
  }

  sendCodeReview(patientId: string, event: MatRadioChange) {
    console.log(event)
    const selectedValue = event.value;
    if (selectedValue && patientId) {
      const payload = {
        id: patientId,
        data: selectedValue,
        type: ''
      }
      this.patientService.reviewPatient(payload).pipe().subscribe({
        next: (response: any) => {
          if (response && response?.status === 200) {
            this.getPatientData(this.patientId);

          }
        }
      })
    }
  }


  sendCodeReviewType(patientId: string, event: any) {
    const review = event.target.value;
    if (review && patientId) {
      const payload = {
        id: patientId,
        data: review,
        type: 'review'
      }
      this.patientService.reviewPatient(payload).pipe().subscribe({
        next: (response: any) => {
          if (response && response?.status === 200) {
            this.getPatientData(this.patientId);
          }
        }
      })
    }
  }

}