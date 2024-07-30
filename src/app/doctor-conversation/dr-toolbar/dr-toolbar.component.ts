import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { Subject, takeUntil } from 'rxjs';
import { HistoryPayload } from '../../shared/modal/payload.modal';
import { PatientService } from '../../shared/services/patient.service';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { Generate_Summary_Response } from '../../shared/modal/newPayload.modal';

@Component({
  selector: 'app-dr-toolbar',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './dr-toolbar.component.html',
  styleUrl: './dr-toolbar.component.scss'
})
export class DrToolbarComponent implements OnInit {

  @Output() showtranscript: EventEmitter<boolean> = new EventEmitter(false);
  @Output() showsummary: EventEmitter<any> = new EventEmitter<any>();

  patientService = inject(PatientService);
  conversationService = inject(ConversationService);
  encryptionService = inject(EncryptionService);
  currentTab: string = '';

  summary: boolean = false;
  templateList: any[] = [
    { id: 1, selected: false, name: "CHAP" },
    { id: 2, selected: false, name: "SOAP" }
  ];
  sessionList: any[] = [
    { id: 1, selected: false, name: "Session 1_GP-0103-HPRSC_0806" },
    { id: 2, selected: false, name: "Session 2_GP-0103-HPRSC_0807" },
    { id: 3, selected: false, name: "Session 3_GP-0103-HPRSC_0808" },
    { id: 4, selected: false, name: "Session 4_GP-0103-HPRSC_0809" },
  ];

  pagination: HistoryPayload = {
    search_key: '',
    search_column: '',
    // order:'',
    // order_by:'',
    page: 1,
    per_page: 10,
  }

  private $destroy = new Subject<void>();

  ngOnInit(): void {
    this.fetchTemplate();
    this.getSession();
    this.conversationService.currentActiveTab$.subscribe((res:string)=>{
      this.currentTab = res;
    });
  }

  getSummary() {
    this.summary = true;
    this.conversationService.currentActiveTab$.next('summary');
  }

  cancelSummary() {
    this.summary = false;
    this.conversationService.currentActiveTab$.next('transcript');
  }

  getTranscript() {
    this.showtranscript.emit(true);
    this.conversationService.currentActiveTab$.next('transcript');
  }

  isIndeterminate(): boolean {
    if (this.sessionList.every(session => session.selected)) {
      return false;
    } else {
      return this.sessionList.some(session => session.selected);
    }
  }

  isAllChecked(): boolean {
    return this.sessionList.every(session => session.selected);
  }

  toggleAll(event: MatCheckboxChange) {
    this.sessionList.map((el: any) => { el.selected = event?.checked; });
  }

  getSelectedTemp(item: any) {
    const index = this.templateList.indexOf(item);
    this.templateList.forEach((el: any, i: number) => {
      if (index === i) {
        el.selected = true;
      } else {
        el.selected = false;
      }
    });
  }

  getSelectedSess(event: MatCheckboxChange, index: number) {
    this.sessionList[index].selected = event?.checked;
  }

  remove(item: any, type: string) {
    if (type === 'session') {
      const index = this.sessionList.indexOf(item);
      this.sessionList[index].selected = false;
    }
    if (type === 'templete') {
      this.templateList.map((el: any) => { el.selected = false; });
    }
  }

  closeMode() {
    this.summary = false;
    this.conversationService.currentActiveTab$.next('transcript');
  }

  Create() {
    this.summary = false;
    this.conversationService.currentActiveTab$.next('transcript');
    this.conversationService.createSummary({
      session_model_id: +this.encryptionService.getDecryptedData('session_modal_id'),
      prompt_id: this.templateList.filter((data) => {
        if (data.selected) {
          return data;
        }
      })[0]?.id,
      transcription_id: +this.encryptionService.getDecryptedData('transcription_id')
    }).subscribe({
      next: (response: Generate_Summary_Response) => {
        if (response) {
          if (response && response?.status === 200) {
            this.showsummary.emit(response?.data);
            this.conversationService.currentActiveTab$.next('summary');
          }
          this.showtranscript.emit(false);
        }
      }
    });

  }

  fetchTemplate() {
    const payload = { ...this.pagination, type: 1 }
    this.patientService.getPromptData(payload).pipe(takeUntil(this.$destroy)).subscribe({
      next: (response: any) => {
        if (response.data.length) {
          this.templateList = response?.data?.map((data: any) => {
            return {
              id: data?.id,
              name: data?.key,
              selected: false
            }
          })
        }
      }
    })
  }

  getSession() {
    const payload = {
      transaction_id: 'HO0d443b2db717051f1c979e8a'
    };
    this.conversationService.patientSession(payload).subscribe({
      next: (res: any) => {
        if (res) {
          
        }
      }
    })
  }

}
