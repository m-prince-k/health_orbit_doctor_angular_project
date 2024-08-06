import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { ConversationService } from '../../shared/services/conversation.service';
import { Fetch_Conversation_Response } from '../../shared/modal/newPayload.modal';
import { EncryptionService } from '../../shared/services/encryption-service';
import { MatDialog } from '@angular/material/dialog';
import { DrConsultationComponent } from '../dr-consultation/dr-consultation.component';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { CommonService } from '../../shared/services/common.service';
import { Router } from '@angular/router';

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
        patient_type: [{ name: "" }],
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
    activeConsultation:number = 0;
    @Output() showDetail: EventEmitter<any> = new EventEmitter<any>();

    ngOnInit(): void {
        this.fetchConversation();
        // this.activeConsultation = this.encryptionService.getDecryptedData('last_consultation_id');
    }

    getConsultation(data: any, index:number) {
        const last_consultation_id = this.encryptionService.encrypt(data.id);
        localStorage.setItem('last_consultation_id', last_consultation_id);
        this.showConsultationModel(data);
        // this.activeConsultation = data?.id;
        this.activeConsultation = index;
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
                        localStorage.setItem('last_session_modal_id', encryptedSessioModalId);
                        const last_consultation_id = this.encryptionService.encrypt(this.consultationData[0].id);
                        localStorage.setItem('last_consultation_id', last_consultation_id);
                        const patient_model_id = this.encryptionService.encrypt(response?.data[0]?.id);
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
            // this.activeConsultation = res?.consultation?.id;
            const patientId = this.encryptionService.getDecryptedData('patientId');
            if (res) {
                if(!res?.data?.summary || !res?.data?.codes){
                    const currentUrl = this.router.url;
                    // if (currentUrl === '/doctor/home') {
                    if (currentUrl === `/doctor/new-conversation/${patientId}`) {
                        this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
                            this.router.navigate([currentUrl]);
                        });
                    }
                }else{
                    this.showDetail.emit(res?.data);
                    this.conversationService.summaryCreatedData$.set(res?.data);
                    this.conversationService.currentActiveTab$.next('summary');
                }
            } 
        });
    }

}
