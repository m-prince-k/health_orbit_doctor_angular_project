import { Component, EventEmitter, inject, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { MatDialog } from '@angular/material/dialog';
import { DrConsultationComponent } from '../dr-consultation/dr-consultation.component';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { CommonService } from '../../shared/services/common.service';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { conversationOptions } from '../../shared/constant/options.modal';

@Component({
    selector: 'dr-patient-profile',
    standalone: true,
    imports: [SharedModule, InitialsPipe],
    templateUrl: './dr.patient.profile.component.html',
    styleUrl: './dr.patient.profile.component.scss',
})
export class DrPatientProfileComponent implements OnInit {

    // pateintData: any = {
    //     avtar: "assets/image/profile/ptprofile.jpg",
    //     name: "",
    //     gender: "",
    //     age: "",
    //     state: "",
    //     city: "",
    //     country: "",
    //     patient_id: "",
    // };
    patientImageCode!: string
    // doctorData: any = {
    //     patient_type: '',
    // };
    // consultationData: any = [];
    policyEnrolledData: any = {
        pic: "assets/image/profile/drprofile.jpg",
        name: "One Medical - Primary healthcare",
        type: "Cedars Sinai",
        validity: "06 Aug, 2024",
        price: "$10.4"
    };
    conversationService = inject(ConversationService);
    encryptionService = inject(EncryptionService);
    modalService = inject(MatDialog);
    commonService = inject(CommonService);
    router = inject(Router)
    activeConsultation!: number;
    sessionType!: number;

    private destroy$: Subject<void> = new Subject<void>();

    dateOptions = {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    }


    @Input() patientData!: any;
    @Input() consultationData: any = [];
    @Input() doctorData!: any
    @Output() showDetail: EventEmitter<any> = new EventEmitter<any>();

    ngOnChanges(changes: SimpleChanges) {
        debugger
        const session_type = this.encryptionService.getDecryptedData('session_type');
        if (session_type === conversationOptions.Follow_Up_Conversation && session_type) {
            this.activeConsultation = this.consultationData[0]?.id;
        }else{
            this.activeConsultation = this.consultationData[0]?.id;
        }
    }
    ngOnInit(): void {
        this.activeConsultation = +this.encryptionService.getDecryptedData('last_consultation_id');
        console.log(this.activeConsultation, "activeConsultation");
        console.log(this.doctorData, "   hhhhhhhh")
    }


    getConsultation(data: any, index: number, modalType: string) {
        console.log(data, "profile consulatation data", this.encryptionService.getDecryptedData('patient_model_id'))
        const last_consultation_id = this.encryptionService.encrypt(data?.id);
        localStorage.setItem('last_consultation_id', last_consultation_id);
        this.activeConsultation = data.id;
        this.conversationService.getAllConsultationDetail(data.id).pipe(takeUntil(this.destroy$)).subscribe((res: any) => {
            if (res && res.status === 200) {
                console.log(res?.data);
                this.showDetail.emit(res?.data);
            }
        });
        // this.showConsultationModel(data, modalType);
    }
    showConsultationModel(data: any, modalType: string) {
        const dialogRef = this.modalService.open(DrConsultationComponent, {
            width: '80vw',
            height: '80vh',
            disableClose: true,
            data: { modalType: modalType, data: data }
        });
        dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res: any) => {
            if (res) {
                console.log(res?.data);
                this.activeConsultation = res?.data?.id;
                this.showDetail.emit(res?.data);
            }
        });
    }

    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
    }

}
