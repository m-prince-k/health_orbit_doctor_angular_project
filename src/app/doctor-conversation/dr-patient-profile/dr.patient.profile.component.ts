import {
  Component,
  EventEmitter,
  inject,
  input,
  Input,
  OnInit,
  Output,
  SimpleChanges,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { DrConsultationComponent } from '../dr-consultation/dr-consultation.component';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { CommonService } from '../../shared/services/common.service';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { Subject, takeUntil, filter } from 'rxjs';
import { conversationOptions } from '../../shared/constant/options.modal';
import { DateService } from '../../shared/services/date.service';
import { AskAiService } from '../../shared/components/ask-ai/ask-ai.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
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
    recordingService = inject(RecodingService)
    router = inject(Router)
    activeConsultation!: number;
    sessionType!: number;
    selectedDocument!:any;
    dialogRef!: MatDialogRef<TemplateRef<any>>;
    @ViewChild('previewDocument', { static: true })
    previewDocument!: TemplateRef<any>;
    @ViewChild('showAllDocument', { static: true })
    showAllDocument!: TemplateRef<any>;
    dialogRefViewDocument!: MatDialogRef<TemplateRef<any>>;
    selectedFile: string | null = null;
    sanitizer = inject(DomSanitizer);
    demoData: any;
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
  selectedIndex: number = 0;

    ngOnChanges(changes: SimpleChanges) {
        this.activeConsultation = this.consultationData[0]?.id;
        if(this.medicalHistory){
            this.medicalHistory = this.medicalHistory;
        }
        this.consultationData = this.consultationData.map((consultation:any)=>{
            return {
                ...consultation, created_at:this.dateService.formatToShortMonthDateYear(consultation?.created_at)
            }
        })
        if(this.patientData && this.patientData.uuid){
          this.getAllDocuments(this.patientData.uuid);
        }
    }
    ngOnInit(): void {
        this.activeConsultation = +this.encryptionService.getDecryptedData('last_consultation_id');
      // if(this.uuid){
      //   this.getAllDocuments(this.uuid);
      // }
        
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
  showDocument(file: string): void {
    this.selectedFile = file;
  }
  viewDocument(file: string): void {
    this.selectedDocument = this.sanitizer.bypassSecurityTrustResourceUrl(file);
    this.dialogRefViewDocument = this.modalService.open(this.previewDocument, {
      width: '700px',
      height:'calc(100dvh - 50px)',
      disableClose: true,
    });
  }
  cancelShowAllDocument() {
    this.dialogRef.close(false);
  }
  cancel() {
    this.dialogRefViewDocument.close(false);
  }
  showDcoumentAll(data: any, modalType: string) {
    this.dialogRef = this.modalService.open(this.showAllDocument, {
      width: '65vw',
      height: '60vh',
      disableClose: true,
      // data: { modalType: modalType, data: data }
    });
  }
  downloadDocument(file: string, title: string): void {
    fetch(file, { method: 'GET' })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.blob();
      })
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${this.demoData.pdf_name}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      })
      .catch((error) => {
        console.error('Error downloading the file:', error);
      });
  }

  getAllDocuments(uuid: string) {
    this.conversationService
      .getDocumentsList(uuid)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          if (response?.status === 'success' && response?.data) {
            console.log('Documents:', response.data);
            this.demoData = response?.data;
          } else {
            console.log('No documents found or invalid response.');
          }
        },
        error: (err) => {
          console.error('Error fetching documents:', err);
        },
      });

  }


  selectedDocumentBox(index: number): void {
    this.selectedIndex = index;
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
