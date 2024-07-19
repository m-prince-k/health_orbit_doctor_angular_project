import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';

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

    ngOnInit(): void {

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


}
