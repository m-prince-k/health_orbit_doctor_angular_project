import { ChangeDetectorRef, Component, NgZone, OnInit, TemplateRef, ViewChild, inject } from '@angular/core';
import { PatientService } from '../../../shared/services/patient.service';
import { ActivatedRoute } from '@angular/router';
import { SharedModule } from '../../../shared/shared.module';
import { DatePipe, NgClass } from '@angular/common';
import { GenerateCodes, GenrateSummaryPayload, PatientListResponse } from '../../../shared/modal/payload.modal';
import { FormControl, FormGroup } from '@angular/forms';
import { MatRadioChange } from '@angular/material/radio';
import { Role } from '../../../shared/enum/role';
import { MatDialog } from '@angular/material/dialog';
import { AddCodesComponent } from '../../../shared/components/add-codes/add-codes.component';
import { TranscriptThredComponent } from '../../../shared/components/transcript-thred/transcript-thred.component';
import { ToasterService } from '../../../shared/services/toaster.service';
import { TranslationService } from '../../../shared/services/translation.service';
import { CommonService } from '../../../shared/services/common.service';
import { DateService } from '../../../shared/services/date.service';

@Component({
  selector: 'app-patient-details',
  standalone: true,
  imports: [SharedModule, TranscriptThredComponent],
  templateUrl: './patient-details.component.html',
  styleUrl: './patient-details.component.scss'
})
export class PatientDetailsComponent {
  patientService = inject(PatientService);
  activatedRoute = inject(ActivatedRoute);
  translationService = inject(TranslationService);
  commonService = inject(CommonService)
  modalService = inject(MatDialog);
  changeDetector = inject(ChangeDetectorRef);
  dateService = inject(DateService)
  ngZone = inject(NgZone);
  patientId!: any;
  tableColumn: string[] = ['Patient Name', 'Patient Id', 'Patient Type', 'Prompt Type', 'Created Date'];
  codeTableColumn: string[] = ['Sr no', 'Code', 'Description', 'Action', 'Review']
  dataSource = <any>([]);
  patientDetailsForm!: FormGroup;
  CPTCodes!: any[];
  ICDCodes!: any[];
  citations!: any[];
  progressStatus!: string;
  uploaded_data: any[] = [];
  isContentEditable: boolean = false;
  toasterService = inject(ToasterService);
  citation!: Array<{ start: string, text: string }>;
  translateLangugae: any;
  payload = {
    target: '',
    q: ['']
  }
  targetLanguage!: string;
  summaryBackup!: string;

  @ViewChild('citationsModal', { static: true }) citationsModal!: TemplateRef<any>;

  ngOnInit() {
    this.fetchSupportedLangugae();
    this.patientId = this.activatedRoute.snapshot.paramMap.get('id');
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


  fetchSupportedLangugae() {
    this.translationService.getSupportedLangugae().subscribe({
      next: (response: any) => {
        if (response) {
          this.translateLangugae = response?.data;
        }
      }
    })
  }


  translate(objectsArray: any[], targetLanguage: string) {
    if (!objectsArray || objectsArray.length === 0) return;

    this.targetLanguage = targetLanguage;
    this.payload.target = this.targetLanguage;

    // Create an array to hold the translation promises
    const translationPromises = this.commonService.translateLanguage(objectsArray, targetLanguage, this.summaryBackup);
    // Handle all translation promises
    Promise.all(translationPromises).then(updatedObjects => {
      this.uploaded_data = updatedObjects;
      this.patientDetailsForm.get('summary')?.setValue(this.uploaded_data.map((el: any) => el?.transaltedSummary)[0])
    }).catch(error => {
    });
  }

  getPatientData(patientId: string, created_by_id?: string) {
    this.ngZone.runOutsideAngular(() => {
      const role = localStorage.getItem('role');
      let payload;
      if (role === Role.ROLE_D) {
        payload = {}
      } else {
        payload = {
          created_by_id: localStorage.getItem('doctorId') || ''
        }
      }

      this.patientService.retrievePatientHistory(payload, patientId).pipe().subscribe({
        next: (response: any) => {
          if (response) {
            const patientData = response as PatientListResponse;
            if (patientData.status === 200) {
              this.ngZone.run(() => {
                this.dataSource = [patientData.data];
                this.progressStatus = response?.data?.progress_status;
                this.patientDetailsForm.get('transcript')?.setValue(response?.data?.transcript || 'No Data Available');
                this.summaryBackup = response?.data?.summary;
                this.patientDetailsForm.get('summary')?.setValue(response?.data?.summary || 'No Data Available');
                this.ICDCodes = response?.data?.mcd_code.filter((code: any) => code?.type === 'icd');
                this.CPTCodes = response?.data?.mcd_code.filter((code: any) => code?.type === 'cpt');
                this.citations = JSON.parse(response?.data?.citation);
                this.uploaded_data = response?.data?.uploaded_data?.map((el: any, index: number) => {
                  return {
                    ...el,
                    citation: JSON.parse(el?.citation),
                    loader: false,
                    optimized_transcript: JSON.parse(el?.optimized_transcript)?.optimizedTranscription || JSON.parse(el?.optimized_transcript)?.OptimizedTranscription,
                    index: index + 1
                  }
                });
              });
            }
          }
        }
      });
    });
  }


  sendCodeReview(patientId: string, event: MatRadioChange) {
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



  generateTranscript() {
    const payload: GenrateSummaryPayload = {
      patient_id: this.dataSource[0].id,
      prompt_id: this.dataSource[0].prompt_id,
      transcript: this.dataSource[0].transcript,
      is_edited: false
    }
    this.patientService.generateSummary(payload).pipe().subscribe({
      next: (response) => {
        if (response) {
          this.getPatientData(this.patientId);
        }
      }
    })
  }


  generateCode() {
    const payload = {
      patient_id: this.dataSource[0].id
    }
    this.patientService.generateCode(payload).pipe().subscribe({
      next: (response) => {
        if (response) {
          this.getPatientData(this.patientId);
        }
      }
    })
  }

  addNewCodes(codeType: string) {
    const addcodeModel = this.modalService.open(AddCodesComponent, {
      maxWidth: '700px',
      data: {
        patentModel_id: this.patientId,
        patientId: this.dataSource[0].patient_id,
        codeType: codeType,
      }
    })
    addcodeModel.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.getPatientData(this.patientId);
      }
    });
  }

  trackByFn(index: number, upload: any) {
    return upload.key;
  }

  copyToClipBoard(controlValue: any, index: number) {
    let value;
    if (controlValue === 'transcript') {
      value = document.querySelector(`#trnascriptBox-${index}`)!.textContent!;
    } else {
      value = this.patientDetailsForm.get(controlValue)?.value
    }
    if (value) {
      navigator.clipboard.writeText(value).then(() => {
        this.toasterService.showToaster({
          title: 'Success',
          message: "Copied"
        }, 'success-light')
      }).catch((error) => {
        this.toasterService.showToaster({
          title: 'Error',
          message: "Failed to copy"
        }, 'error-light')
      })
    } else {
      this.toasterService.showToaster({
        title: 'Error',
        message: "No Value to copy"
      }, 'error-light')
      
    }
  }

  showCitations(citation: any) {
    this.citation = citation;
    this.modalService.open(this.citationsModal, {
      width: '600px',
    });
  }

  highlightTrancErr(transcript: any, optimizedTranscript: any): any {
    if (optimizedTranscript === null || optimizedTranscript === 'null') {
      return transcript;
    } else {
      try {
        optimizedTranscript = JSON.parse(optimizedTranscript) || null;
      } catch (e) {
        return transcript;
      }
    }
    const jsonTextIndex = optimizedTranscript?.optimizedTranscription;
    if (!jsonTextIndex) {
      return transcript;
    }
    let errorData;
    try {
      errorData = optimizedTranscript['JSONText:'] || optimizedTranscript?.JSONText;
    } catch (e) {
      return transcript;
    }
    function highlightErrors(transcript: string, errors: any[]): string {
      let highlightedTranscript = transcript;
      errors.forEach(error => {
        const errorRegex = new RegExp(`\\b${error.error}\\b`, 'g');
        highlightedTranscript = highlightedTranscript.replace(errorRegex, `<span class="error-highlight">
          ${error.error}
          <div class='hover-box'>
            <span class="error">${error.error}</span><span class="correction">${error.correction}</span></span></span>
          </div>
          </span>`);
      });
      return highlightedTranscript;
    }
    const highlightedTranscript = highlightErrors(transcript, [
      ...errorData.factual,
      ...errorData.grammatical,
      ...errorData.medTerm
    ]);
    return highlightedTranscript;
  }



}