import { Component, Inject, inject, OnInit, Optional } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { PatientService } from '../../shared/services/patient.service';
import { ToastrService } from 'ngx-toastr';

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
    summaryData: any = 'summary';
    CPTCodes: [] = [];
    ICDCodes: [] = [];
    tableColumn = ['Code', 'Description'];
    addNote: string = 'Add note';
    notesValue: string = '';
    currentTime: string = '';
    modelDataValue: any;

    constructor(
        private conversationService: ConversationService,
        private encryptionService: EncryptionService,
        private patientService: PatientService,
        private toasterService: ToastrService,
        @Optional() @Inject(MAT_DIALOG_DATA) private modelData: any
    ) { }

    doctorData: any = {
        pic: "assets/image/profile/drprofile.jpg",
        name: "Dr. Esther Howard",
        patient_type: [
            { name: "Out-patient" },
            { name: "Followup" }
        ],
        spaciality: [
            { name: "Physical Medicine" },
            { name: "Rehabilitation" }
        ],
        symptoms: [
            { name: "Fever" },
            { name: "Cold" },
            { name: "Cough" },
            { name: "Congestion" }
        ],
        current_medication: [
            { name: "Naproxen 200" },
            { name: "Paracetamol 500" },
            { name: "Aspirin 20" },
            { name: "Chasten" }
        ]

    };


    ngOnInit(): void {
        this.callOnInit();
        this.currentTime = new Date().toISOString();
    }

    getNotesvalue(event: Event) {
        const inputElement = event.target as HTMLTextAreaElement;
        this.notesValue = inputElement.value;
    }

    getOptions(type: string) {
        if (type === 'Add note') {
            this.addNote = type;
        }
    }

    addNotes() {
        if (this.notesValue) {
            const payload = { id: +this.encryptionService.getDecryptedData('transcription_id'), text: this.notesValue };
            this.patientService.addNotes(payload).subscribe(
                {
                    next: (response: any) => {
                        if (response?.status === 200) {
                            this.toasterService.success(response?.message);
                            this.addNote = '';
                        }
                    },
                    error: (err) => {
                        this.toasterService.error(err?.error?.message);
                    }
                });
        } else {
            this.toasterService.error('Please give some notes first!');
        }
    }

    close(value: boolean) {
        this.dialogRef?.close(value);
    }

    showDetail() {
        this.close(true);
    }

    callOnInit() {
        const patient_model_id = this.encryptionService.getDecryptedData('patient_model_id');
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
                        this.getConsultationData(this.consultationData.find((el: any) => el.id === this.modelData.id));
                    }
                }
            });
        }
    }

    getConsultation(data: any) {
        this.getConsultationData(data);
    }

    getConsultationData(data: any) {
        this.modelDataValue = data;
        console.log(this.modelDataValue);
    }


}
