import { Component, Inject, inject, OnInit, Optional } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';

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
    }

    getNotesvalue(event: Event) {
        const inputElement = event.target as HTMLTextAreaElement;
        this.notesValue = inputElement.value;
    }

    close(value: any) {
        this.dialogRef?.close(value);
    }

    showDetail() {
        this.close({ data: this.modelDataValue?.sessions, consultation: this.modelData });
    }

    callOnInit() {
        const patient_model_id = this.modelData.type === 'dr-home' || this.modelData.type === 'follow-up' ? this.modelData.id : this.encryptionService.getDecryptedData('patient_model_id');
        if (patient_model_id) {
            const payload = {
                patient_model_id: patient_model_id
            }
            this.conversationService.getAllConsultation(payload).subscribe({
                next: (res: any) => {
                    if (res && res.status === 200) {
                        this.consultationData = res.data;
                    }
                },
                complete: () => {
                    if (this.modelData && this.modelData !== 'show_all') {
                        const data = this.consultationData.find((el: any) => el.id === this.modelData.id);
                        if (data) {
                            this.getConsultationData(data);
                        } else {
                            if (this.modelData?.type === 'dr-home') {
                                this.getConsultationData(this.consultationData[0]);
                            }
                            if (this.modelData?.type === 'follow-up') {
                                this.getConsultationData(this.consultationData[0]);
                            }
                        }
                    } else {
                        this.getConsultationData({ id: +this.encryptionService.getDecryptedData('last_consultation_id') });
                    }
                }
            });
        }
    }

    getConsultation(data: any) {
        this.getConsultationData(data);
    }

    getConsultationData(data: any) {
        if (data) {
            this.modelDataValue = null;
            this.ICDCodes = [];
            this.CPTCodes = [];
            const last_consultation_id = this.encryptionService.encrypt(data?.id);
            localStorage.setItem('last_consultation_id', last_consultation_id);
            this.show_details_disabled = true;
            this.conversationService.getAllConsultationDetail(data?.id).subscribe({
                next: (res: any) => {
                    if (res && res.status === 200) {
                        this.show_details_disabled = false;
                        this.patientData.name = res?.data?.patient_name;
                        this.patientData.patient_id = res?.data?.patient_id;
                        this.patientData.gender = res?.data?.gender;
                        this.patientData.age = res?.data?.age;
                        this.patientData.blood = res?.data?.blood;
                        this.patientData.height = res?.data?.height;
                        this.patientData.weight = res?.data?.weight;
                        this.patientData.lastvisit = res?.data?.lastvisit;
                        this.patientData.patient_type = res?.data?.patient_type;

                        this.modelDataValue = res.data;
                        const sessionData = this.modelDataValue?.sessions[0];
                        this.doctorData = this.modelDataValue?.created_by;
                        this.doctorData.patient_type = [{ name: this.modelDataValue?.patient_type }];
                        this.doctorData.symptoms = sessionData?.symptoms?.split(',').map((el: any) => { return { name: el } });

                        console.log(sessionData?.summary);

                        try{
                            const parsedSummary = JSON.parse(sessionData?.summary);;
                            const summayNewFormat = [(parsedSummary['subjective'] || parsedSummary['chief_complaint']), (parsedSummary['objective'] || parsedSummary['history_of_present_illness']), parsedSummary['assessment'], parsedSummary['plan']];
                            this.summaryData = summayNewFormat;
                        }catch(e){
                            this.summaryData = sessionData?.summary;
                        }

                        this.notesValue = sessionData?.note;

                        if (sessionData?.codes) {
                            const code = JSON.parse(sessionData?.codes);
                            this.ICDCodes = code?.icd;
                            this.CPTCodes = code?.cpt;
                        }
                    }
                },
                error:(err)=>{
                    this.show_details_disabled = false;
                },
                complete:()=>{
                    this.show_details_disabled = false;
                }
            });
        }
    }


}
