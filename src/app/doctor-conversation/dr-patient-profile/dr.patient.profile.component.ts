import { Component, inject, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { ConversationService } from '../../shared/services/conversation.service';
import { Fetch_Conversation_Response } from '../../shared/modal/newPayload.modal';
import { EncryptionService } from '../../shared/services/encryption-service';
import { MatDialog } from '@angular/material/dialog';
import { DrConsultationComponent } from '../dr-consultation/dr-consultation.component';

@Component({
    selector: 'dr-patient-profile',
    standalone: true,
    imports: [SharedModule],
    templateUrl: './dr.patient.profile.component.html',
    styleUrl: './dr.patient.profile.component.scss',
})
export class DrPatientProfileComponent implements OnInit {

    pateintData: any = {
        pic: "assets/image/profile/ptprofile.jpg",
        name: "Jenny Wilson",
        gender: "Male",
        age: "32 years",
        state: "California",
        city: "",
        country: "",
        patient_id: "GP-0103-HPRSC",
        meta_data: [
            { name: "Blood", value: "O+" },
            { name: "Height", value: "170cm" },
            { name: "Weight", value: "70kg" }
        ]

    };
    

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

    consultationData: any = [
        {
            id: 1,
            date: "7 Jul, 2024",
            status: true,
            name: "Consultation 9",
            value: "SOAP +ER, HPI, DAR"
        },
        {
            id: 2,
            date: "8 Jul, 2024",
            status: false,
            name: "Consultation 10",
            value: "SOAP +ER, HPI, DAR"
        },
        {
            id: 3,
            date: "9 Jul, 2024",
            status: false,
            name: "Consultation 11",
            value: "SOAP +ER, HPI, DAR"
        },
        {
            id: 4,
            date: "10 Jul, 2024",
            status: false,
            name: "Consultation 12",
            value: "SOAP +ER, HPI, DAR"
        },
        {
            id: 5,
            date: "11 Jul, 2024",
            status: false,
            name: "Consultation 13",
            value: "SOAP +ER, HPI, DAR"
        },
        {
            id: 6,
            date: "12 Jul, 2024",
            status: false,
            name: "Consultation 14",
            value: "SOAP +ER, HPI, DAR"
        },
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

    ngOnInit(): void {
        this.fetchConversation();
    }

    getConsultation(data: any) {
        this.consultationData = this.consultationData.map((el: any) => {
            if (el.id === data.id) {
                return { ...el, status: true };
            } else {
                return { ...el, status: false };
            }
        });
    }


    fetchConversation(){
        const patientId = this.encryptionService.getDecryptedData('patientId');
        console.log(patientId,"jjjjj")
        if(patientId){
            this.conversationService.fetchConversation({patient_id:patientId}).subscribe({
                next:(response:Fetch_Conversation_Response)=>{
                    if(response && response.status === 200){
                        this.pateintData.name = response?.data[0]?.name;
                        this.pateintData.age = response?.data[0]?.age;
                        this.pateintData.gender = response?.data[0]?.gender;
                        this.pateintData.state = response?.data[0]?.location;
                        this.pateintData.patient_id = response?.data[0]?.patient_id
                        this.doctorData.name = response?.data[0]?.doctor_name;
                        this.doctorData.patient_type[0].name = response?.data[0]?.patient_type;
                        this.doctorData.spaciality = response?.data[0]?.specialization.map((data)=>{
                            return {name :data}
                        });
                        this.doctorData.symptoms = response?.data[0]?.symptoms.split(',').map((data)=>{
                            return {name : data}
                        });
                        const encryptedSessioModalId  = this.encryptionService.encrypt(response?.data[0]?.session_model_id);
                        localStorage.setItem('session_modal_id',encryptedSessioModalId)

                    }
                }
            })
        }
    }

    showConsultationModel(){
        const dialogRef = this.modalService.open(DrConsultationComponent, {
            width: '80vw',
            height: '80vh',
            disableClose: true
        });
        dialogRef.afterClosed().subscribe((res: boolean) => {
            if (res) {
            }
        });
    }

}
