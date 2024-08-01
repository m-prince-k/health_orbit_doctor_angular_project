import { Component, inject, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatDialogRef } from '@angular/material/dialog';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';

@Component({
    selector: 'app-dr-consultation',
    standalone: true,
    imports: [SharedModule],
    templateUrl: './dr-consultation.component.html',
    styleUrl: './dr-consultation.component.scss',
})
export class DrConsultationComponent implements OnInit {

    private dialogRef = inject(MatDialogRef<DrConsultationComponent>, { optional: true });
    consultationData:any;


    constructor(
        private conversationService: ConversationService,
        private encryptionService: EncryptionService,

    ) { }

    ngOnInit(): void {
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
                }
            });
        }

    }

    close(value: boolean) {
        this.dialogRef?.close(value);
    }

    showDetail() {
        this.close(true);
    }

}
