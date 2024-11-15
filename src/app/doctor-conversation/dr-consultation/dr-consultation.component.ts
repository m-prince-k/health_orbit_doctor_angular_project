import { Component, Inject, inject, OnInit, Optional } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { Subject, takeUntil } from 'rxjs';
import { CommonService } from '../../shared/services/common.service';

@Component({
    selector: 'app-dr-consultation',
    standalone: true,
    imports: [SharedModule, InitialsPipe],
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
    commonService = inject(CommonService)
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
                        if(this.modelData && this.modelData.modalType === 'consultationCard'){
                            // this.getConsultationData(this.modelData.data);
                            this.getConsultationData(this.modelData.data);
                        }else if (this.modelData && this.modelData?.modalType === 'show_all'){
                            this.getConsultationData(this.consultationData[0])
                        }else if(this.modelData && this.modelData?.modalType === 'dr-home'){
                            this.getConsultationData(this.modelData?.last_consultation_id)
                        }else if(this.modelData && this.modelData?.modalType === 'follow-up'){
                            this.getConsultationData(this.consultationData[0]);
                        }
                        // if (this.modelData && this.modelData !== 'show_all') {
                        //     const data = this.consultationData.find((el: any) => el.id === this.modelData.last_consultation_id);
                        //     if (data) {
                        //         this.getConsultationData(data);
                        //     }else {
                        //         if (this.modelData?.type === 'dr-home') {
                        //             this.getConsultationData(this.consultationData[0]);
                        //         }
                        //         if (this.modelData?.type === 'follow-up') {
                        //             this.getConsultationData(this.consultationData[0]);
                        //         }
                        //     }
                        // } else {
                        //     this.getConsultationData({ id: +this.encryptionService.getDecryptedData('last_consultation_id') });
                        // }
                    }
                },  
                complete: () => {
                    
                }
            });
        }
    }

     getConsultation(data: any) {
        this.getConsultationData(data);
    }


    flatternNestedObject(parsedObj:any) : Array<any>{
        let result:any = {};
        if (!parsedObj && typeof parsedObj !== 'object') return [];
    
        function recursive(parentKey:string, parentObj:any, childObj:any) {
            console.log(childObj)
            let tempArray = [];
            for (const key2 in childObj) {
                if (Object.prototype.hasOwnProperty.call(childObj, key2)) {
                    tempArray.push(childObj[key2]);
                    parentObj[parentKey]['value'] = tempArray;
    
                }
            }
        }
    
        for (const key in parsedObj) {
          if (Object.prototype.hasOwnProperty.call(parsedObj, key)) {
              if (Array.isArray(parsedObj[key]['value'])) {
                  const nestedObject = parsedObj[key]['value'];
                  if (nestedObject.length) {
                      for (const nestedobj of nestedObject) {
                          if (typeof nestedobj === 'object') {
                              recursive(key, parsedObj, nestedobj)
                          } else {
                          }
                      }
                  }
              }
              result[key] = parsedObj[key];
          }
      }
    
      console.log(Object.values(result));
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
                            const parsedSummary = JSON.parse(sessionData.summary);
                            // const summayNewFormat = [(parsedSummary['subjective'] || parsedSummary['chief_complaint']), (parsedSummary['objective'] || parsedSummary['history_of_present_illness'] || parsedSummary['current_visit_interview_summary']), (parsedSummary['assessment'] || null), (parsedSummary['plan'] || null), (parsedSummary['plan']?.sections?.medications || null), (parsedSummary['plan']?.sections?.monitoring_and_follow_up || null), (parsedSummary['plan']?.sections?.additional_recommendations || null), (parsedSummary['mental_status_examination'] || null), (parsedSummary['iCD_10_diagnosis'] || null), (parsedSummary['plan_of_care'] || null),(parsedSummary["progress"] || null),(parsedSummary["past_psychiatric_history"] || null),(parsedSummary["ongoing_cardio_metabolic_assessment"]||null),(parsedSummary["physical_examination"] || null),(parsedSummary["mental_state_examination"] || null),(parsedSummary["risk_assessment_and_management"] || null),(parsedSummary["clinical_impression"] || null),(parsedSummary["informed_consent"] || null),(parsedSummary["information_provided"] || null),(parsedSummary["care_plan"] || null),(parsedSummary["secondary_care"] || null),(parsedSummary["community_and_primary_care"] || null)];
                            this.summaryData = this.flatternNestedObject(parsedSummary);
                        } catch (e) {
                            this.summaryData = sessionData.summary;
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
