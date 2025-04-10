import { Component, Inject, inject, OnInit, Optional } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { Subject, takeUntil } from 'rxjs';
import { CommonService } from '../../shared/services/common.service';
import { conversationOptions } from '../../shared/constant/options.modal';
import { DateService } from '../../shared/services/date.service';
import { SummaryComponent } from '../dr-new-conversation/summary/summary.component';

@Component({
    selector: 'app-dr-consultation',
    standalone: true,
    imports: [SharedModule, InitialsPipe, SummaryComponent],
    templateUrl: './dr-consultation.component.html',
    styleUrl: './dr-consultation.component.scss',
})
export class DrConsultationComponent implements OnInit {

    private dialogRef = inject(MatDialogRef<DrConsultationComponent>, { optional: true });
    consultationData: any[] = [];
    summaryData: any = '';
    CPTCodes: [] = [];
    ICDCodes: [] = [];
    tableColumn = ['Code', 'Description'];
    notesValue: string = '';
    currentTime: string = '';
    modelDataValue: any;
    show_details_disabled = false;
    private destroy$:Subject<void> = new Subject<void>();
    commonService = inject(CommonService);
    dateService = inject(DateService);
    dateOptions = {
        weekday: 'short',   

        
        year: 'numeric',    
        month: 'short',     
        day: 'numeric',     
        hour: 'numeric',    
        minute: 'numeric',  
        hour12: true        
    }


    constructor(
        private conversationService: ConversationService,
        private encryptionService: EncryptionService,
        @Optional() @Inject(MAT_DIALOG_DATA) private modelData: any
    ) { }

    doctorData: any = {
        patient_type: [],
        symptoms: [],
        current_medication: []
    };
    patientData: any = {
        name: "",
        patient_id: "",
        gender: "",
        age: "",
        blood: "",
        height: "",
        weight: "",
        lastvisit: "",
        patient_type: "",
    }

    ngOnInit(): void {
        this.callOnInit();
        this.currentTime = new Date().toISOString();
        if(this.modelData && this.modelData.modalType === 'show_all'){
            const last_consultation_id = this.encryptionService.encrypt(this.consultationData[0]?.id);
            localStorage.setItem('last_consultation_id', last_consultation_id);
        }
    }

    getNotesvalue(event: Event) {
        const inputElement = event.target as HTMLTextAreaElement;
        this.notesValue = inputElement.value;
    }

    close(value: any) {
        this.dialogRef?.close(value);
    }

    showDetail() {
        const encryptedSessionType = this.encryptionService.encrypt(conversationOptions.Show_Consultation_History);
        localStorage.setItem('session_type',encryptedSessionType);
        this.close({ data: this.modelDataValue, consultation: this.modelData});
    }

    callOnInit() {
        const patient_model_id = this.modelData.modalType === 'dr-home' || this.modelData.modalType === 'follow-up' ? this.modelData.id : this.encryptionService.getDecryptedData('patient_model_id');
        if (patient_model_id) {
            const payload = {
                patient_model_id: patient_model_id
            }
            this.conversationService.getAllConsultation(payload).pipe(takeUntil(this.destroy$)).subscribe({
                next: (res: any) => {
                    if (res && res.status === 200) {
                        this.consultationData = res.data;
                        this.consultationData = this.consultationData.map((consultation:any)=>{
                            return {
                                ...consultation, 
                                created_at:this.dateService.formatToFullDateWithTime(consultation.created_at.replace(' ','T'))
                            }
                        })
                        if(this.modelData && this.modelData.modalType === 'consultationCard'){
                            this.getConsultationData(this.modelData.data);
                        }else if (this.modelData && this.modelData?.modalType === 'show_all'){
                            this.getConsultationData(this.consultationData[0])
                        }else if(this.modelData && this.modelData?.modalType === 'dr-home'){
                            this.getConsultationData(this.modelData?.last_consultation_id)
                        }else if(this.modelData && this.modelData?.modalType === 'follow-up'){
                            this.getConsultationData(this.consultationData[0]);
                        }
                    }
                },  
                complete: () => {}
            });
        }
    }

     getConsultation(data: any) {
        this.getConsultationData(data);
    }


    flattenNestedObject(parsedObj: any): Array<any> {
        let result: any = {};
      
        // Check if parsedObj is valid
        if (!parsedObj || typeof parsedObj !== 'object') return [];
      
        // Recursive helper function
        function recursive(parentKey: string, parentObj: any, childObj: any) {
          // Prepare a temporary array to store values
          let tempArray = [];
      
          // Iterate over keys in the child object
          for (const key2 in childObj) {
            if (Object.prototype.hasOwnProperty.call(childObj, key2)) {
              const childValue = childObj[key2]?.['value'];
      
              // If childValue is an array, process it recursively
              if (Array.isArray(childValue)) {
                for (const value of childValue) {
                  if (typeof value === 'object') {
                    // Call recursive function for nested objects
                    recursive(key2, childObj, value);
                  }
                }
              }
      
              // Add the current object to the temporary array
              tempArray.push(childObj[key2]);
              parentObj[parentKey]['value'] = tempArray;
            }
          }
        }
      
        // Main loop to process the parsedObj
        for (const key in parsedObj) {
          if (Object.prototype.hasOwnProperty.call(parsedObj, key)) {
            // Check if the value is an array
            if (Array.isArray(parsedObj[key]?.['value'])) {
              const nestedObject = parsedObj[key]['value'];
              if (nestedObject.length) {
                for (const nestedobj of nestedObject) {
                  if (typeof nestedobj === 'object') {
                    // Process nested objects
                    recursive(key, parsedObj, nestedobj);
                  }
                }
              }
            }
            // Add processed key to the result
            result[key] = parsedObj[key];
          }
        }
      
        // Return flattened result
        return Object.values(result);
      }
    
      checkObject(target: any) {
        return typeof (target) === 'object';
      }
    
      checkArray(taregt:any){
        return Array.isArray(taregt)
      }
    getConsultationData(data: any) {
        if (data) {
            this.modelDataValue = null;
            this.ICDCodes = [];
            this.CPTCodes = [];
            if(typeof data !== 'number'){
                const last_consultation_id = this.encryptionService.encrypt(data?.id);
                localStorage.setItem('last_consultation_id', last_consultation_id);
            }else{
                const last_consultation_id = this.encryptionService.encrypt(data);
                localStorage.setItem('last_consultation_id', last_consultation_id);
            }
            this.show_details_disabled = true;
            this.conversationService.getAllConsultationDetail(this.encryptionService.getDecryptedData('last_consultation_id')).pipe(takeUntil(this.destroy$)).subscribe({
                next: (res: any) => {
                    if (res && res.status === 200) {
                        this.show_details_disabled = false;
                        const { patient_name, patient_id, gender, age, blood, height, weight, lastvisit, patient_type, created_by, sessions } = res.data;
                        this.patientData = { name: patient_name, patient_id, gender, age, blood, height, weight, lastvisit, patient_type };
                        this.modelDataValue = res.data;
                        const sessionData = sessions[0];
                        this.doctorData = created_by;
                        this.doctorData.patient_type = [{ name: patient_type }];
                        this.doctorData.symptoms = sessionData.symptoms  &&  sessionData.symptoms.split(',').map((el: any) => ({ name: el }));
                        try {
                            const parsedSummary = JSON.parse(sessionData.edited_summary || sessionData.summary);
                            this.summaryData = parsedSummary;
                        } catch (e) {
                            this.summaryData = (sessionData?.edited_summary || sessionData?.summary);
                        }

                        this.notesValue = sessionData.note;

                        if (sessionData.codes) {
                            const code = JSON.parse(sessionData.codes);
                            this.ICDCodes = code.icd;
                            this.CPTCodes = code.cpt;
                        }
                    }
                },
                error: (err) => {
                    this.show_details_disabled = false;
                },
                complete: () => {
                    this.show_details_disabled = false;
                }
            });
        }
    }


    ngOnDestroy(){
        this.destroy$.next();
        this.destroy$.complete();
    }


}
