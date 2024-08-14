import { Component, effect, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { ConversationService } from '../../shared/services/conversation.service';
import { Fetch_Conversation_Response } from '../../shared/modal/newPayload.modal';
import { EncryptionService } from '../../shared/services/encryption-service';
import { MatDialog } from '@angular/material/dialog';
import { DrConsultationComponent } from '../dr-consultation/dr-consultation.component';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { CommonService } from '../../shared/services/common.service';
import { Router } from '@angular/router';
import { conversationOptions } from '../../shared/constant/options.modal';

@Component({
    selector: 'dr-patient-profile',
    standalone: true,
    imports: [SharedModule, InitialsPipe],
    templateUrl: './dr.patient.profile.component.html',
    styleUrl: './dr.patient.profile.component.scss',
})
export class DrPatientProfileComponent implements OnInit {

    pateintData: any = {
        avtar: "assets/image/profile/ptprofile.jpg",
        name: "",
        gender: "",
        age: "",
        state: "",
        city: "",
        country: "",
        patient_id: "",
    };
    patientImageCode!: string
    doctorData: any = {
        patient_type: '',
    };
    consultationData: any = [];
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
    activeConsultation!:number;
    sessionType!:number;
    @Output() showDetail: EventEmitter<any> = new EventEmitter<any>();

    ngOnInit(): void {
        this.activeConsultation = +this.encryptionService.getDecryptedData('last_consultation_id');
        console.log(this.activeConsultation);
        this.fetchConversation();
    }

    getConsultation(data: any, index:number) {
        const last_consultation_id = this.encryptionService.encrypt(data?.id);
        localStorage.setItem('last_consultation_id', last_consultation_id);
        this.showConsultationModel(data);
        this.activeConsultation = data.id;
    }

    fetchConversation() {
        const patientId = this.encryptionService.getDecryptedData('patientId');
        const payload = {
            patient_id: patientId,
            session_type:this.encryptionService.getDecryptedData('session_type') === conversationOptions.Start_New_Conversation ? 1 : 2
        }
        if (patientId) {
            this.conversationService.fetchConversation(payload).subscribe({
                next: (response: Fetch_Conversation_Response) => {
                    if (response && response.status === 200) {
                        this.consultationData = response?.data?.consultations;
                        this.pateintData.name = response?.data?.name;
                        this.pateintData.avtar = response?.data?.avtar;
                        this.pateintData.city = response?.data?.city;
                        this.pateintData.country = response?.data?.country;
                        this.pateintData.blood = response?.data?.blood;
                        this.pateintData.height = response?.data?.height;
                        this.pateintData.weight = response?.data?.weight;
                        this.pateintData.age = response?.data?.age;
                        this.pateintData.gender = response?.data?.gender;
                        this.pateintData.state = response?.data?.location;
                        this.pateintData.patient_id = response?.data?.patient_id;

                        this.doctorData.name = response?.data?.doctor_name;
                        this.doctorData.avtar = response?.data?.avtar;
                        this.doctorData.patient_type = response?.data?.patient_type;
                        this.doctorData.spaciality = response?.data?.specialization.map((data) => { return { name: data } });
                        this.doctorData.symptoms = response?.data?.symptoms && response?.data?.symptoms.split(',').map((data) => { return { name: data } });
                        const encryptedSessioModalId = this.encryptionService.encrypt(response?.data?.last_session_id);
                        localStorage.setItem('last_session_modal_id', encryptedSessioModalId);
                        this.activeConsultation = this.consultationData[0].id;
                        const consultation_id = this.encryptionService.getDecryptedData('last_consultation_id');
                        if(!consultation_id){
                            let last_consultation_id = this.encryptionService.encrypt(this.consultationData[0].id);
                            localStorage.setItem('last_consultation_id', last_consultation_id);

                        }
                        const patient_model_id = this.encryptionService.encrypt(response?.data?.id);
                        localStorage.setItem('patient_model_id', patient_model_id);

                    }
                }
            })
        }
    }

    showConsultationModel(data: any) {
        const dialogRef = this.modalService.open(DrConsultationComponent, {
            width: '80vw',
            height: '80vh',
            disableClose: true,
            data: data
        });
        dialogRef.afterClosed().subscribe((res: any) => {
             if (res) {
                    this.showDetail.emit(res?.data);
            } 
        });
    }

}
