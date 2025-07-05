import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DrConsultationComponent } from '../dr-consultation/dr-consultation.component';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { debounceTime, Subject, takeUntil } from 'rxjs';
import { ToasterService } from '../../shared/services/toaster.service';
import { ComponentType, conversationOptions } from '../../shared/constant/options.modal';
import { SearchDropdownComponent } from '../../shared/components/search-dropdown/search-dropdown.component';
import { ADD_PATIENT } from '../../shared/modal/newPayload.modal';
import { PatientFormComponent } from '../../shared/components/patient-form/patient-form.component';
import { PatientService } from '../../shared/services/patient.service';
import { PatientFormService } from '../../shared/components/patient-form/patient-form.service';
import { RecodingService } from '../../shared/services/recoding.service';
import { DateService } from '../../shared/services/date.service';
import { AskAiService } from '../../shared/components/ask-ai/ask-ai.service';
import { HttpErrorResponse } from '@angular/common/http';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule, MatDateRangePicker } from '@angular/material/datepicker';
import { AuthService } from '../../shared/services/auth.service';
import { CommonService } from '../../shared/services/common.service';


@Component({
  selector: 'dr-home',
  imports: [SharedModule, InitialsPipe, PatientFormComponent],
  templateUrl: './dr-home.component.html',
  styleUrls: ['./dr-home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DrHomeComponent implements OnInit {
  readonly range = new FormGroup({
    start: new FormControl<Date | null>(null),
    end: new FormControl<Date | null>(null),
  });

  patientListData: any[] = [];
  backupPatientData: any[] = []
  searchForm!: FormGroup;
  consultationId!: number;
  consultationForm!: FormGroup;
  isShowForm: boolean = false;
  isShareReort: boolean = false;
  consultationPayload!: ADD_PATIENT;
  patientPayload!: any;
  selectedIndex!: number | null;
  private destroy$: Subject<void> = new Subject<void>();
  processStatus!: string;
  formStatus!: string;
  deletePatientName!: string;
  dialogRef!: MatDialogRef<unknown>;

  selectedLayout: string = 'card';

  componentType: ComponentType = 'Form';

  colorSet: string[] = ['#D7A6E3', '#A494F2', '#592DE8', '#FAE18C', '#B8858A'];
  // Array to store gradients for each patient
  patientGradients: string[] = [];

  // tableConfiguration 

  tableColumn: string[] = ['PatientName', 'PatientId', 'Gender', 'Age', 'Blood', 'Weight', 'Consultations', 'PatientType', 'Lastvisit', 'LastActivity', 'Action'];
  dataSource: any = [];
  pageSize: number = 12;
  page: number = 1;
  totalItem!: number;


  chnageDetc = inject(ChangeDetectorRef);
  modalService = inject(MatDialog);
  patientFormService = inject(PatientFormService);
  recordingService = inject(RecodingService);
  dateService = inject(DateService);
  authService = inject(AuthService);
  commonService = inject(CommonService);

  @ViewChild('deletePatientConfirmation', { static: true }) deletePatientConfirmation!: TemplateRef<unknown>;

  @ViewChild('editPatientConfirmation', { static: true }) editPatientConfirmation!: TemplateRef<unknown>;
  @ViewChild('addPatientConfirmation', { static: true }) addPatientConfirmation!: TemplateRef<unknown>;
  isCustomDateSelected: boolean = false;
  selectedFilter: string | null = null;
  selectedFilterName: string = '';
  constructor(
    private router: Router,
    private conversationService: ConversationService,
    private encryptionService: EncryptionService,
    private toasterService: ToasterService,
    private patientService: PatientService

  ) {
  }
  @ViewChild('picker') picker!: MatDateRangePicker<Date>;

  openDatePicker() {
    this.clearFilters();
    this.selectedFilter = 'custom';
  }
  // @HostListener('document:click', ['$event'])
  onClick(event: any) {
    const target = (event.target as HTMLElement);
    if (target.closest('.new-consultationBtn') || target.closest('.consultationFormWrapper') || target.closest('.cdk-overlay-container') || target.closest('.consultationFormWrapper')) return;
    this.isShowForm = false
    this.selectedIndex = null
  }

  fetchSessionReportSetting() {
    this.commonService.fetchCommonSetting().subscribe({
      next: (response: any) => {
        if (response) {
          this.isShareReort = response?.share_patient_history;
        }
      }
    })
  }

  onPageChange(event: any) {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.getPatientList('');
  }

  ngOnInit(): void {
    this.fetchSessionReportSetting();
    this.newConsultationForm();
    this.searchForm = new FormGroup({
      search: new FormControl('')
    });
    this.range.valueChanges.subscribe((value) => {
      if (value.start && value.end) {
        this.getPatientList('');
      }
    });
    this.getPatientList('');
    this.conversationService.startNewSession$.update((prevValue) => prevValue = '0');
  }

  downloadReport(patientId: string) {
    this.conversationService.fetchSessionReport(patientId).subscribe({
      next: (response: Blob) => {
        if (response) {
          const blob = new Blob([response], { type: 'application/pdf' }); // or correct type
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `patient-history-${new Date().toString().split('GMT')[0].trim().split(' ').join('_')}`; // or any file name
          a.click();
          window.URL.revokeObjectURL(url);
        }
      }
    })
  }

  filterPatient(event: any) {
    const searchValue = (event.target.value as string);
    setTimeout(() => {
      if (searchValue) {
        this.getPatientList(searchValue);
      } else {
        this.getPatientList('');
      }
    }, 1500)
  }

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  addPatient() {
    this.componentType = 'AddPatientModalForm';
    this.dialogRef = this.modalService.open(this.editPatientConfirmation, {
      panelClass: 'editPatient',
      width: '720px',
      disableClose: true,
    })
  }


  toggleLayout(layout: string) {
    this.selectedLayout = layout;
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
    this.conversationService.conversationType.update((prevValue) => prevValue = conversationOptions.Show_Consultation_History);
    localStorage.setItem('session_type', this.encryptionService.encrypt(conversationOptions.Show_Consultation_History));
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
    this.recordingService.audioBlob$.set(undefined);
    const patientId = patient?.uuid ? patient?.uuid : this.encryptionService.getDecryptedData('patientId');
    if (!patient?.is_transcript_generated) {
      this.conversationService.startNewSession$.update((prevValue) => prevValue = '0');
      const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
      localStorage.setItem('session_type', encryptSession);
    } else {
      this.conversationService.startNewSession$.update((prevValue) => prevValue = '1');
      const encryptSession = this.encryptionService.encrypt(conversationOptions.Follow_Up_Conversation);
      localStorage.setItem('session_type', encryptSession);
    }
    this.router.navigate([`/doctor/new-session/${patientId}`]);
  }

  startNewConsulation(patient: any, index: number) {
    this.recordingService.audioBlob$.set(undefined);
    this.selectedIndex = index;
    const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
    localStorage.setItem('session_type', encryptSession);
    this.router.navigate([`/doctor/new-consultation/${patient?.uuid}`]);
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
        this.toasterService.showToaster({
          title: 'Error',
          message: error?.error?.message || error.error
        }, 'error-light')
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
      search_key: search_key,
      page: this.page,
      time_filter: this.selectedFilter,
      start_date: this.range.get('start')?.value ? this.formatDate(this.range.get('start')?.value as Date) : '',
      end_date: this.range.get('end')?.value ? this.formatDate(this.range.get('end')?.value as Date) : '',
    };
    this.conversationService.getAllPatient(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: (res) => {
        if (res?.data) {
          this.totalItem = res?.meta?.total;
          this.patientListData = res.data;
          this.patientListData = this.patientListData.map((patientList: any) => {
            return {
              ...patientList,
              lastvisit: this.dateService.formatToDDMMYYYY(patientList?.lastvisit)
            }
          })
          this.patientListData.forEach(() => this.patientGradients.push(this.randomGradient()));
          this.backupPatientData = this.patientListData;
          this.dataSource = this.patientListData.map((data) => {
            return {
              patient_id: data.patient_id || '--',
              name: data.name || '--',
              gender: data.gender || '--',
              age: data.age || 0,
              blood: data.blood || '--',
              weight: data.weight || 0,
              consultation_count: data?.consultation_count || '--',
              patient_type: data.patient_type || '--',
              lastvisit: data?.lastvisit || '',
              last_activity: data?.last_activity || '--',
              patient_model_id: data.patient_model_id || '--',
              last_consultation_id: data.last_consultation_id || null,
              isToday: data.is_today || false,
              uuid: data.uuid || '--',
              id: data.id || '--'
            }
          })
          this.consultationId = res?.data?.last_consultation_id;
          if (!this.patientListData.length) {
            this.router.navigate([`/doctor/new-conversation`]);
            this.toasterService.showToaster({
              message: res?.message
            }, 'info-light')
          }
          this.chnageDetc.detectChanges();
        }else{
          this.toasterService.showToaster({
            message: res?.message
          }, 'info-light')
          this.addPatient();
        }
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 404) {
          this.toasterService.showToaster({
            message: err?.error?.message || err?.error
          }, 'info-light');
          this.patientListData = [];
          this.dataSource = [];
          this.totalItem = 0;
        } else {
          this.toasterService.showToaster({
            title: 'Error',
            message: err?.error?.message || err?.error
          }, 'error-light')
        }
        this.chnageDetc.detectChanges();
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
          this.toasterService.showToaster({
            title: 'Error',
            message: error?.error?.message || error.error
          }, 'error-light')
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
      this.dialogRef.close();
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
            this.toasterService.showToaster({
              title: 'Success',
              message: "Patient Details Updated"
            }, 'success-light')
            this.refershList(true);
            this.dialogRef.close();
          }
        }
      })
    }
  }

  applyFilter(filterType: string) {
    this.selectedFilter = filterType;
    if (this.selectedFilter === "yesterday") {
      this.selectedFilterName = 'Last 1 Day';
    } else if (this.selectedFilter === "last_week") {
      this.selectedFilterName = 'Last 1 Week';
    } else if (this.selectedFilter === "last_month") {
      this.selectedFilterName = 'Last 1 Month';
    }

    this.isCustomDateSelected = false;
    this.getPatientList('');
  }

  clearFilters() {
    this.selectedFilter = null;
    this.isCustomDateSelected = false;
    this.range.reset();
    this.getPatientList('');
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

}