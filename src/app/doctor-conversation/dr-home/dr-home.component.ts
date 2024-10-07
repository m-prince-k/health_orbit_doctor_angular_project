import { ChangeDetectionStrategy, ChangeDetectorRef, Component, HostListener, inject, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DrConsultationComponent } from '../dr-consultation/dr-consultation.component';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { debounceTime, Subject, takeUntil } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { conversationOptions } from '../../shared/constant/options.modal';
import { SearchDropdownComponent } from '../../shared/components/search-dropdown/search-dropdown.component';
import { ADD_PATIENT } from '../../shared/modal/newPayload.modal';

@Component({
  selector: 'dr-home',
  standalone: true,
  imports: [SharedModule, InitialsPipe, SearchDropdownComponent],
  templateUrl: './dr-home.component.html',
  styleUrls: ['./dr-home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DrHomeComponent implements OnInit {
  patientListData: any[] = [];
  backupPatientData:any[] = []
  searchForm!: FormGroup;
  consultationId!: number;
  chnageDetc = inject(ChangeDetectorRef);
  consultationForm!: FormGroup;
  isShowForm: boolean = false;
  consultationPayload!: ADD_PATIENT;
  selectedIndex!:number | null;
  private destroy$: Subject<void> = new Subject<void>();

  constructor(
    private modalService: MatDialog,
    private router: Router,
    private conversationService: ConversationService,
    private encryptionService: EncryptionService,
    private toasterService: ToastrService

  ) {
    this
   }


  @HostListener('document:click', ['$event'])

  onClick(event: any) {
    const target  = (event.target as HTMLElement);
    if(target.closest('.new-consultationBtn') || target.closest('.consultationFormWrapper')  || target.closest('.cdk-overlay-container')) return;
    this.isShowForm = false
    this.selectedIndex = null
    console.log(this.selectedIndex,"ssssssss")
  }


  resetIndex(){
    console.log("this.activeindex", this.selectedIndex)
  }

  ngOnInit(): void {
    this.newConsultationForm();
    this.conversationService.isTranslate.set(true);
    this.searchForm = new FormGroup({
      search: new FormControl('')
    });
    this.getPatientList('');
    this.conversationService.startNewSession$.update((prevValue) => prevValue = '0');
  }


  newConsultationForm() {
    this.consultationForm = new FormGroup({
      patient_type: new FormControl('', [Validators.required]),
      symptoms: new FormControl('', [Validators.required]),
    })
  }

  showConsulatation(data: any) {
    const dialogRef = this.modalService.open(DrConsultationComponent, {
      width: '80vw',
      height: '80vh',
      disableClose: true,
      data: { modalType: 'dr-home', id: data?.id, last_consultation_id: data?.last_consultation_id}
    });
    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res: any) => {
      const patientId = data?.patient_id ? data?.patient_id : this.encryptionService.getDecryptedData('patientId');
      if (res) {
        this.router.navigateByUrl(`/doctor/new-conversation/${patientId}`);
      }
    });
  }

  startNewSession(patient: any) {
    const patientId = patient?.patient_id ? patient?.patient_id : this.encryptionService.getDecryptedData('patientId');
    this.conversationService.startNewSession$.update((prevValue) => prevValue = '1');
    const encryptSession = this.encryptionService.encrypt(conversationOptions.Follow_Up_Conversation);
    localStorage.setItem('session_type', encryptSession);
    this.router.navigate([`/doctor/new-conversation/${patientId}`]);
  }

  startNewConsulation(patient: any, index:number) {
    this.selectedIndex = index;
    console.log(this.selectedIndex)
    const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
    localStorage.setItem('session_type', encryptSession);
    this.isShowForm = true;
    this.consultationPayload = {
      patient_id: patient?.patient_id,
      name: patient?.name,
      gender: patient?.gender,
      age: patient?.age,
      location: '',
      doctor_id: +localStorage.getItem('doctorId')!,
      time_slot: '',
      height: patient?.height,
      weight: patient?.weight,
      symptoms: '',
      patient_type: '',
      blood: patient?.bloodGroup,
      avatar: null,
      current_medication: null,
      policy_enrolled: false,
      assign_to: null,
      session_type: 1,
      disableValidation:0
    }
    // this.router.navigateByUrl('/doctor/new-conversation');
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
          this.backupPatientData = this.patientListData;
          this.consultationId = res?.data?.last_consultation_id;
          if (!this.patientListData.length) {
            this.router.navigate([`/doctor/new-conversation`]);
            this.toasterService.error('You do not have any patient yet!');
          }
          this.chnageDetc.detectChanges();
        }
      },
      error: (err) => {
        this.patientListData = err?.error?.data;
        if (!this.patientListData.length) {
          // this.router.navigate([`/doctor/new-conversation`]);
          this.patientListData  = this.backupPatientData;
          this.toasterService.error('You do not have any patient yet!');
        }
      },
    });
  }

  searchPatient() {
    const value = this.searchForm.get('search')?.value?.trim();
    if (value) {
      this.getPatientList(value);
    }else{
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
            this.router.navigate([`/doctor/new-conversation/${patientId}`]);

          }
        },
        error: (error) => {
          this.toasterService.error(error?.error?.message);
        },
        complete: () => {
          this.consultationForm.reset();

        }
      });
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

}
