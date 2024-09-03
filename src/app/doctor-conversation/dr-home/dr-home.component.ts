import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DrConsultationComponent } from '../dr-consultation/dr-consultation.component';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { FormControl, FormGroup } from '@angular/forms';
import { debounceTime, Subject, takeUntil } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { conversationOptions } from '../../shared/constant/options.modal';

@Component({
  selector: 'dr-home',
  standalone: true,
  imports: [SharedModule, InitialsPipe],
  templateUrl: './dr-home.component.html',
  styleUrls: ['./dr-home.component.scss'],
})
export class DrHomeComponent implements OnInit {
  patientListData: any[] = [];
  searchForm!: FormGroup;
  consultationId!:number;
  private destroy$:Subject<void> = new Subject<void>();

  constructor(
    private modalService: MatDialog,
    private router: Router,
    private conversationService: ConversationService,
    private encryptionService: EncryptionService,
    private toasterService: ToastrService

  ) { }

  ngOnInit(): void {
    this.conversationService.isTranslate.set(true);
    this.searchForm = new FormGroup({
      search: new FormControl('')
    });
    this.getPatientList('');
    this.conversationService.startNewSession$.update((prevValue)=>prevValue = '0');
  }

  showConsulatation(data: any) {
    const dialogRef = this.modalService.open(DrConsultationComponent, {
      width: '80vw',
      height: '80vh',
      disableClose: true,
      data: { type: 'dr-home', id: data?.id }
    });
    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res: any) => {
      const patientId = data?.patient_id ? data?.patient_id : this.encryptionService.getDecryptedData('patientId');
      if (res) {
        this.router.navigateByUrl(`/doctor/new-conversation/${patientId}`);
      }
    });
  }

  startNewConsultation(patient:any) {
    const patientId = patient?.patient_id ? patient?.patient_id : this.encryptionService.getDecryptedData('patientId');
    this.conversationService.startNewSession$.update((prevValue)=>prevValue = '1');
    localStorage.setItem('session_type',conversationOptions.Follow_Up_Conversation);
    this.router.navigate([`/doctor/new-conversation/${patientId}`]);
  }

  startNewConsulation(){
    this.router.navigateByUrl('/doctor/new-conversation')
  }
  getPatientList(search_key: string) {
    const payload = {
      search_key: search_key
    };
    this.conversationService.getAllPatient(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: (res) => {
        if (res?.data) {
          this.patientListData = res.data;
          this.consultationId = res?.data?.last_consultation_id;
          if (!this.patientListData.length) {
            this.router.navigate([`/doctor/new-conversation`]);
            this.toasterService.error('You do not have any patient yet!');
          }
        }
      },
      error: (err) => {
        this.patientListData = err?.error?.data;
        if (!this.patientListData.length) {
          this.router.navigate([`/doctor/new-conversation`]);
          this.toasterService.error('You do not have any patient yet!');
        }
      }
    });
  }

  searchPatient(){
    const value = this.searchForm.get('search')?.value?.trim();
    if(value){
      this.getPatientList(value);
    }
  }


  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  } 

}
