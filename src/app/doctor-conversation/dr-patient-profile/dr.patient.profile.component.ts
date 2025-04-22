import { Component, EventEmitter, inject, input, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { MatDialog } from '@angular/material/dialog';
import { DrConsultationComponent } from '../dr-consultation/dr-consultation.component';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { CommonService } from '../../shared/services/common.service';
import { Router } from '@angular/router';
import { lastValueFrom, Subject, takeUntil } from 'rxjs';
import { conversationOptions } from '../../shared/constant/options.modal';
import { DateService } from '../../shared/services/date.service';
import { AskAiService } from '../../shared/components/ask-ai/ask-ai.service';
import { RecodingService } from '../../shared/services/recoding.service';
import { ConfirmComponent } from '../../shared/components/confirm/confirm.component';

@Component({
    selector: 'dr-patient-profile',
    imports: [SharedModule, InitialsPipe],
    templateUrl: './dr.patient.profile.component.html',
    styleUrl: './dr.patient.profile.component.scss'
})
export class DrPatientProfileComponent implements OnInit {

    patientImageCode!: string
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
    dateService = inject(DateService);
    askAIService = inject(AskAiService);
    recordingService = inject(RecodingService);
    router = inject(Router)
    activeConsultation!: number;
    sessionType!: number;
    dummaryDate = new Date();

    private destroy$: Subject<void> = new Subject<void>();

    dateOptions = {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    }

    @Input() medicalHistory!: any;
    @Input() patientData!: any;
    @Input() consultationData: any = [];
    @Input() doctorData!: any;
    @Input() symptomsArray: string[] = [];

    @Output() showDetail: EventEmitter<any> = new EventEmitter<any>();
    @Output() showEditPatientForm: EventEmitter<boolean> = new EventEmitter(false);

    ngOnChanges(changes: SimpleChanges) {
        this.activeConsultation = this.consultationData[0]?.id;
        if (this.medicalHistory) {
            this.medicalHistory = this.medicalHistory;
        }
        this.consultationData = this.consultationData.map((consultation: any) => {
            return {
                ...consultation, created_at: this.dateService.formatToShortMonthDateYear(consultation?.created_at)
            }
        })
    }
    ngOnInit(): void {
        this.activeConsultation = +this.encryptionService.getDecryptedData('last_consultation_id');
    }


    getConsultation(data: any, index: number, modalType: string) {
        const showConsultationData = () => {
            const last_consultation_id = this.encryptionService.encrypt(data?.id);
            localStorage.setItem('last_consultation_id', last_consultation_id);
            this.activeConsultation = data.id;
            this.askAIService.patientDetails$.update((pravValue) => pravValue = {
                id: data?.id, name: this.patientData?.name, age: this.patientData?.age,
                gender: this.patientData?.gender, activeConsultation: data?.title, activeConsultationId: null, activeRecording: null, activeRecordingId: null
            });
            this.conversationService.getAllConsultationDetail(data.id).pipe(takeUntil(this.destroy$)).subscribe((res: any) => {
                if (res && res.status === 200) {
                    this.showDetail.emit(res?.data);
                    const encryptedSessionModalId = this.encryptionService.encrypt(res?.data?.sessions[0]?.id);
                    localStorage.setItem('last_session_modal_id', encryptedSessionModalId);
                }
            });
        }
        if (this.recordingService.audioBlob$()) {
            this.modalService.open(ConfirmComponent, {
                width: '550px',
                disableClose: true,
                data: {
                    title: 'Leave This Page?',
                    message: "You’re in a consultation. Leaving now will erase your work. Continue?",
                    primaryBtnText: 'Stay Here',
                    secondaryBtnText: 'Leave Anyway'
                }
            }).afterClosed().subscribe({
                next: (isLeave: boolean) => {
                    if (isLeave) {
                        showConsultationData();
                    } else {
                        return;
                    }
                }
            });
        } else {
            showConsultationData();
        }




    }
    showConsultationModel(data: any, modalType: string) {
        if (this.recordingService.audioBlob$()) {
            this.modalService.open(ConfirmComponent, {
                width: '550px',
                disableClose: true,
                data: {
                    title: 'Leave This Page?',
                    message: "You’re in a consultation. Leaving now will erase your work. Continue?",
                    primaryBtnText: 'Stay Here',
                    secondaryBtnText: 'Leave Anyway'
                }
            }).afterClosed().subscribe({
                next: (isLeave: boolean) => {
                    if (isLeave) {
                        const dialogRef = this.modalService.open(DrConsultationComponent, {
                            width: '80vw',
                            height: '80vh',
                            disableClose: true,
                            data: { modalType: modalType, data: data }
                        });
                        dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res: any) => {
                            if (res) {
                                this.activeConsultation = res?.data?.id;
                                this.showDetail.emit(res?.data);
                            }
                        });
                    } else {
                        return;
                    }
                }
            });
        } else {
            const dialogRef = this.modalService.open(DrConsultationComponent, {
                width: '80vw',
                height: '80vh',
                disableClose: true,
                data: { modalType: modalType, data: data }
            });
            dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res: any) => {
                if (res) {
                    this.activeConsultation = res?.data?.id;
                    this.showDetail.emit(res?.data);
                }
            });
        }

    }


    showEditForm() {
        this.showEditPatientForm.emit(true);
    }

    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
    }

}
