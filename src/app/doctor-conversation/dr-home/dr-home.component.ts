import { ChangeDetectionStrategy, ChangeDetectorRef, Component, HostListener, inject, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DrConsultationComponent } from '../dr-consultation/dr-consultation.component';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { debounceTime, Subject, takeUntil } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { ComponentType, conversationOptions } from '../../shared/constant/options.modal';
import { SearchDropdownComponent } from '../../shared/components/search-dropdown/search-dropdown.component';
import { ADD_PATIENT } from '../../shared/modal/newPayload.modal';
import { PatientFormComponent } from '../../shared/components/patient-form/patient-form.component';
import { AddPaitent, ProcessStatus } from '../../shared/enum/addPatient';
import { PatientService } from '../../shared/services/patient.service';
import { PatientFormService } from '../../shared/components/patient-form/patient-form.service';
import { ToasterServiceService } from '../../shared/services/toaster-service.service';

@Component({
  selector: 'dr-home',
  standalone: true,
  imports: [SharedModule, InitialsPipe, SearchDropdownComponent, PatientFormComponent],
  templateUrl: './dr-home.component.html',
  styleUrls: ['./dr-home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DrHomeComponent implements OnInit {
  patientListData: any[] = [];
  backupPatientData: any[] = []
  searchForm!: FormGroup;
  consultationId!: number;
  consultationForm!: FormGroup;
  isShowForm: boolean = false;
  consultationPayload!: ADD_PATIENT;
  patientPayload!: any;
  selectedIndex!: number | null;
  private destroy$: Subject<void> = new Subject<void>();
  processStatus!: string;
  formStatus!: string;
  deletePatientName!: string;
  dialogRef!: MatDialogRef<unknown>;

  componentType: ComponentType = 'Form';

  colorSet: string[] = ['#D7A6E3', '#A494F2', '#592DE8', '#FAE18C', '#B8858A'];
  // Array to store gradients for each patient
  patientGradients: string[] = [];

  chnageDetc = inject(ChangeDetectorRef);
  modalService = inject(MatDialog);
  patientFormService = inject(PatientFormService);
  toasterService = inject(ToasterServiceService)

  @ViewChild('deletePatientConfirmation', { static: true }) deletePatientConfirmation!: TemplateRef<unknown>;

  @ViewChild('editPatientConfirmation', { static: true }) editPatientConfirmation!: TemplateRef<unknown>;

  constructor(
    private router: Router,
    private conversationService: ConversationService,
    private encryptionService: EncryptionService,
    // private toasterService: ToastrService,
    private patientService: PatientService

  ) {
    this
  }


  // @HostListener('document:click', ['$event'])
  onClick(event: any) {
    const target = (event.target as HTMLElement);
    if (target.closest('.new-consultationBtn') || target.closest('.consultationFormWrapper') || target.closest('.cdk-overlay-container') || target.closest('.consultationFormWrapper')) return;
    this.isShowForm = false
    this.selectedIndex = null
  }

  ngOnInit(): void {
    this.newConsultationForm();
    this.conversationService.isTranslate.set(true);
    this.searchForm = new FormGroup({
      search: new FormControl('')
    });
    this.getPatientList('');
    this.conversationService.startNewSession$.update((prevValue) => prevValue = '0');
    this.searchForm.get('search')?.valueChanges.pipe(debounceTime(500)).subscribe({
      next: (response: string) => {
        if (!response) {
          this.getPatientList(response)
        }
      }
    })
  }


  randomGradient(): string {
    const color1 = this.getRandomColor();
    const color2 = this.getRandomColor();
    return `linear-gradient(45deg, ${color1}, ${color2})`;
  }

  getRandomColor(): string {
    const index = Math.floor(Math.random() * this.colorSet.length);
    return this.colorSet[index];
  }


  newConsultationForm() {
    this.consultationForm = new FormGroup({
      patient_type: new FormControl('', [Validators.required]),
      symptoms: new FormControl('', [Validators.required]),
    })
  }

  showConsulatation(data: any) {
    this.conversationService.conversationType.update((prevValue)=>prevValue = conversationOptions.Start_New_Conversation);
    const dialogRef = this.modalService.open(DrConsultationComponent, {
      width: '80vw',
      height: '80vh',
      disableClose: true,
      data: { modalType: 'dr-home', id: data?.id, last_consultation_id: data?.last_consultation_id }
    });
    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res: any) => {
      const patientId = data?.uuid ? data?.uuid : this.encryptionService.getDecryptedData('patientId');
      if (res) {
        this.router.navigateByUrl(`/doctor/home/${patientId}`);
      }
    });
  }

  startNewSession(patient: any) {
    const patientId = patient?.uuid ? patient?.uuid : this.encryptionService.getDecryptedData('patientId');
    if(!patient?.is_transcript_generated){
      this.conversationService.startNewSession$.update((prevValue) => prevValue = '0');
      const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
      localStorage.setItem('session_type', encryptSession);
    }else{
      this.conversationService.startNewSession$.update((prevValue) => prevValue = '1');
      const encryptSession = this.encryptionService.encrypt(conversationOptions.Follow_Up_Conversation);
      localStorage.setItem('session_type', encryptSession);
    }
    // this.handleConsultationOrSession(2, patient);
    this.router.navigate([`/doctor/new-session/${patientId}`]);
  }

  startNewConsulation(patient: any, index: number) {
    this.selectedIndex = index;
    const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
    localStorage.setItem('session_type', encryptSession);
    this.handleConsultationOrSession(1, patient);

    // this.processStatus = ProcessStatus.ADD_NEW_PATIENT;
    // this.formStatus = AddPaitent.CONSULTATION;
    // this.isShowForm = true;

    // this.patientPayload = this.consultationPayload;
    // this.router.navigateByUrl('/doctor/new-conversation');
  }



  handleConsultationOrSession(sessionType: number, patientDetails: any) {
    this.consultationPayload = {
      patient_id: patientDetails?.patient_id,
      uuid: patientDetails?.uuid,
      name: patientDetails?.name,
      gender: patientDetails?.gender,
      age: patientDetails?.age,
      location: '',
      doctor_id: +localStorage.getItem('doctorId')!,
      time_slot: '',
      height: patientDetails?.height,
      weight: patientDetails?.weight,
      symptoms: '',
      patient_type: '',
      blood: patientDetails?.bloodGroup,
      avatar: null,
      current_medication: null,
      policy_enrolled: false,
      assign_to: null,
      session_type: sessionType,
      disableValidation: 0
    }
    this.conversationService.startConsultation(this.consultationPayload).subscribe({
      next: (response: any) => {
        if (response && response?.status === 200) {
          localStorage.removeItem('last_consultation_id');
          const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
          localStorage.setItem('last_consultation_id', last_consultation_id);
          const patientId = patientDetails?.uuid ? patientDetails?.uuid : this.encryptionService.getDecryptedData('patientId');
          const encryptSession = this.encryptionService.encrypt(sessionType === 1 ? conversationOptions.Start_New_Conversation : conversationOptions.Follow_Up_Conversation);
          localStorage.setItem('session_type', encryptSession);
          this.conversationService.selectedLangugae.set('en');
          if (sessionType === 1) {
            this.router.navigate([`/doctor/new-consultation/${patientId}`]);
          } else {
            this.router.navigate([`/doctor/home/${patientId}`]);
          }
        }
      },
      error: (error) => {
        // this.toasterService.error(error?.error?.message);
        this.toasterService.showToaster({
          title:"Error",
          message:error?.error?.message
        },'error-light');
      },
      complete: () => {

      }
    })
  }

  hasAnyValue(): boolean {
    return Object.values(this.consultationForm.controls).some(control => control.value);
  }

  clearAll() {
    this.consultationForm.reset();
  }
  getPatientList(search_key: string) {
    const payload = {
      search_key: search_key
    };
    this.conversationService.getAllPatient(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: (res) => {
        if (res?.data) {
          this.patientListData = res.data;
          this.patientListData.forEach(() => this.patientGradients.push(this.randomGradient()));
          this.backupPatientData = this.patientListData;
          this.consultationId = res?.data?.last_consultation_id;
          if (!this.patientListData.length) {
            this.router.navigate([`/doctor/new-conversation`]);
            // this.toasterService.error('You do not have any patient yet!');
            this.toasterService.showToaster({
              title:"Error",
              message:'You do not have any patient yet!'
            },'error-light');
          }
          this.chnageDetc.detectChanges();
        }
      },
      error: (err) => {
        this.patientListData = err?.error?.data;
        if (!this.patientListData.length) {
          this.router.navigate([`/doctor/new-conversation`]);
          this.patientListData = this.backupPatientData;
          // this.toasterService.error('You do not have any patient yet!');
          this.toasterService.showToaster({
            title:"Error",
            message:'You do not have any patient yet!'
          },'error-light');
        }
      },
    });
  }

  searchPatient() {
    const value = this.searchForm.get('search')?.value?.trim();
    if (value) {
      this.getPatientList(value);
    } else {
      this.getPatientList('');
    }
  }



  submitConsultationPatient() {
    if (this.consultationForm.valid && this.consultationForm) {
      const payload = { ...this.consultationPayload, symptoms: (this.consultationForm.get('symptoms')?.value as Array<string>).join(""), patient_type: this.consultationForm.get('patient_type')?.value };
      this.conversationService.addPatient(payload).pipe(takeUntil(this.destroy$)).subscribe({
        next: (response: any) => {
          if (response && response?.status === 200) {
            localStorage.removeItem('last_consultation_id');
            const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
            localStorage.setItem('last_consultation_id', last_consultation_id);
            const patientId = this.consultationPayload?.patient_id ? this.consultationPayload?.patient_id : this.encryptionService.getDecryptedData('patientId');
            const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
            localStorage.setItem('session_type', encryptSession);
            this.conversationService.selectedLangugae.set('en');
            this.router.navigate([`/doctor/home/${patientId}`]);

          }
        },
        error: (error) => {
          // this.toasterService.error(error?.error?.message);
          this.toasterService.showToaster({
            title:"Error",
            message:error?.error?.message
          },'error-light');
        },
        complete: () => {
          this.consultationForm.reset();

        }
      });
    }
  }


  refershList(event: boolean) {
    if (event) {
      this.getPatientList('');
      this.isShowForm = false;
      this.selectedIndex = null;
    }
  }


  removePatient(patient: any) {
    if (patient) {
      this.deletePatientName = patient?.name;
      this.modalService.open(this.deletePatientConfirmation, {
        panelClass: 'deleteConfirmation',
        width: '440px'
      }).afterClosed().subscribe({
        next: (isClosed: boolean) => {
          if (isClosed) {
            const payload = {
              uuid: patient?.uuid
            }
            this.patientService.removePatient(payload).subscribe({
              next: (response: any) => {
                if (response) {
                  this.refershList(true);
                }
              }
            })
          }
        }
      })

    }
  }


  editPatientDetails(index: number, patientDetails: any) {
    // this.selectedIndex = index;
    // this.isShowForm = true;
    // this.patientPayload = patientDetails;
    // this.processStatus = ProcessStatus.EDIT_PATIENT;
    this.componentType = 'ModalForm';
    this.patientPayload = patientDetails;
    this.dialogRef = this.modalService.open(this.editPatientConfirmation, {
      panelClass: 'editPatient',
      width: '720px',
      disableClose: true,
    })
  }

  updateDetails(updatePatientPayload: unknown) {
    if (updatePatientPayload) {
      this.patientFormService.updateExistingPatient(updatePatientPayload).subscribe({
        next: (response: any) => {
          if (response && response?.status === 200) {
            // this.toasterService.success("Patient Details Updated");
            this.toasterService.showToaster({
              title:"Error",
              message:"Patient Details Updated"
            },'success-light');
            this.refershList(true);
            this.dialogRef.close();
          }
        }
      })
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

}