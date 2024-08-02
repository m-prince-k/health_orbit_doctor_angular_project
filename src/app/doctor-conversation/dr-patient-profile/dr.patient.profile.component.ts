import { Component, inject, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { ConversationService } from '../../shared/services/conversation.service';
import { Fetch_Conversation_Response } from '../../shared/modal/newPayload.modal';
import { EncryptionService } from '../../shared/services/encryption-service';
import { MatDialog } from '@angular/material/dialog';
import { DrConsultationComponent } from '../dr-consultation/dr-consultation.component';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { CommonService } from '../../shared/services/common.service';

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
        name: "Jenny Wilson",
        gender: "Male",
        age: "32",
        state: "California",
        city: "",
        country: "",
        patient_id: "GP-0103-HPRSC",
        // meta_data: [
        //     { name: "Blood", value: "O+" },
        //     { name: "Height", value: "170cm" },
        //     { name: "Weight", value: "70kg" }
        // ]

    };
    patientImageCode!: string
    doctorData: any = {
        // pic: "assets/image/profile/drprofile.jpg",
        // name: "Dr. Esther Howard",
        patient_type: [
            { name: "Out-patient" },
            // { name: "Followup" }
        ],
        // spaciality: [
        //     { name: "Physical Medicine" },
        //     { name: "Rehabilitation" }
        // ],
        // symptoms: [
        //     { name: "Fever" },
        //     { name: "Cold" },
        //     { name: "Cough" },
        //     { name: "Congestion" }
        // ],
        // current_medication: [
        //     { name: "Naproxen 200" },
        //     { name: "Paracetamol 500" },
        //     { name: "Aspirin 20" },
        //     { name: "Chasten" }
        // ]

    };
    consultationData: any = [
        // {
        //     id: 1,
        //     date: "7 Jul, 2024",
        //     status: true,
        //     name: "Consultation 9",
        //     value: "SOAP +ER, HPI, DAR"
        // }
    ];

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
    commonService = inject(CommonService)

    ngOnInit(): void {
        this.fetchConversation();
    }

    getConsultation(data: any) {
        const last_consultation_id = this.encryptionService.encrypt(data.id);
        localStorage.setItem('last_consultation_id', last_consultation_id);
        this.showConsultationModel(data);
        
        // this.consultationData = this.consultationData.map((el: any) => {
        //     if (el.id === data.id) {
        //         return { ...el, status: true };
        //     } else {
        //         return { ...el, status: false };
        //     }
        // });

        // const last_consultation_id = this.encryptionService.encrypt(data.id);
        // localStorage.setItem('last_consultation_id', last_consultation_id);
    }


    fetchConversation() {
        const patientId = this.encryptionService.getDecryptedData('patientId');
        if (patientId) {
            this.conversationService.fetchConversation({ patient_id: patientId }).subscribe({
                next: (response: Fetch_Conversation_Response) => {
                    if (response && response.status === 200) {
                        this.consultationData = response?.data[0]?.consultations;
                        this.pateintData.name = response?.data[0]?.name;
                        this.pateintData.avtar = response?.data[0]?.avtar;
                        this.pateintData.city = response?.data[0]?.city;
                        this.pateintData.country = response?.data[0]?.country;
                        this.pateintData.blood = response?.data[0]?.blood;
                        this.pateintData.height = response?.data[0]?.height;
                        this.pateintData.weight = response?.data[0]?.weight;
                        this.pateintData.age = response?.data[0]?.age;
                        this.pateintData.gender = response?.data[0]?.gender;
                        this.pateintData.state = response?.data[0]?.location;
                        this.pateintData.patient_id = response?.data[0]?.patient_id;

                        this.doctorData.name = response?.data[0]?.doctor_name;
                        this.doctorData.avtar = response?.data[0]?.avtar;
                        this.doctorData.patient_type[0].name = response?.data[0]?.patient_type;
                        this.doctorData.spaciality = response?.data[0]?.specialization.map((data) => { return { name: data } });
                        this.doctorData.symptoms = response?.data[0]?.symptoms.split(',').map((data) => { return { name: data } });
                        const encryptedSessioModalId = this.encryptionService.encrypt(response?.data[0]?.last_session_id);
                        localStorage.setItem('session_modal_id', encryptedSessioModalId);
                        // const last_consultation_id = this.encryptionService.encrypt(this.consultationData[0].id);
                        // localStorage.setItem('last_consultation_id', last_consultation_id);
                        const patient_model_id = this.encryptionService.encrypt(response?.data[0]?.id);
                        localStorage.setItem('patient_model_id', patient_model_id);
                    }
                }
            })
        }
    }

    showConsultationModel(data:any) {
        const dialogRef = this.modalService.open(DrConsultationComponent, {
            width: '80vw',
            height: '80vh',
            disableClose: true,
            data:data
        });
        dialogRef.afterClosed().subscribe((res: boolean) => {
            if (res) {
            }
        });
    }

}
