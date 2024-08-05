import { Component, effect, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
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
  @Output() ICDCPT_Code: EventEmitter<any> = new EventEmitter<any>();
  @Input() sessionList: any[] = [];
  patientService = inject(PatientService);
  conversationService = inject(ConversationService);
  encryptionService = inject(EncryptionService);
  currentTab: string = '';
  summary: boolean = false;
  templateList: any[] = [];
  selectedSessionList: any[] = [];
  selectedTemplateList: any[] = [];

  pagination: HistoryPayload = {
    search_key: '',
    search_column: '',
    page: 1,
    per_page: 10,
  }
  private $destroy = new Subject<void>();
  currentSummary:any;

  constructor(){
    effect(()=>{
      let isShowSummary = this.conversationService.createSummary$();
      if(isShowSummary){
        this.summary = true;
      }
    })
  }

  ngOnInit(): void {
    this.sessionList = this.sessionList.map((el: any) => {
      return { ...el, selected: false }
    });
    this.fetchTemplate();
    this.conversationService.currentActiveTab$.subscribe((res: string) => {
      this.currentTab = res;
    });
    // const last_session = this.encryptionService.getDecryptedData('last_session_modal_id');
    // this.sessionList = this.sessionList.map(el => {
    //   if (el?.id == last_session) {
    //     return { ...el, selected: true };
    //   }
    // });
    this.seletedData();
  }

  getSummary() {
    this.summary = true;
    // this.conversationService.summaryCreatedData$.set(null);
    this.conversationService.currentActiveTab$.next('summary');
    this.conversationService.showSummary$.update((prevValue)=>prevValue = false);
  }

  cancelSummary() {
    this.summary = false;
    this.conversationService.showSummary$.update((prevValue)=>prevValue = false);
    this.conversationService.currentActiveTab$.next('transcript');
    this.conversationService.createSummary$.update((prevValue)=>prevValue = false)
  }

  getTranscript() {
    this.showtranscript.emit(true);
    this.conversationService.currentActiveTab$.next('transcript');
  }

  isIndeterminate(): boolean {
    this.seletedData();
    if (this.sessionList.every(session => session.selected)) {
      return false;
    } else {
      return this.sessionList.some(session => session.selected);
    }
  }

  isAllChecked(): boolean {
    this.seletedData();
    return this.sessionList.every(session => session.selected);
  }

  toggleAll(event: MatCheckboxChange) {
    this.seletedData();
    this.sessionList.map((el: any) => { el.selected = event?.checked; });
  }

  getSelectedTemp(item: any) {
    this.seletedData();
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
    this.seletedData();
    this.sessionList[index].selected = event?.checked;
  }

  remove(item: any, type: string) {
    this.seletedData();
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
    this.conversationService.createSummary$.update((prevValue)=>prevValue = false)
    this.conversationService.showSummary$.update((prevValue)=>prevValue = false);
  }

  Create() {
    this.summary = false;
    this.conversationService.currentActiveTab$.next('transcript');
    const payload = {
      // session_model_id: +this.encryptionService.getDecryptedData('last_session_modal_id'),
      prompt_id: this.templateList.filter((data) => data.selected)[0]?.id,
      session_model_id: +this.encryptionService.getDecryptedData('last_session_modal_id'),
      // prompt_id: this.templateList[0]?.id,
      transcription_id: +this.encryptionService.getDecryptedData('last_transcription_id')
    }
    this.conversationService.createSummary(payload).subscribe({
      next: (response: Generate_Summary_Response) => {
        if (response) {
          if (response && response?.status === 200) {
            this.conversationService.isSummaryCreated.set(true);
            this.conversationService.summaryCreatedData$.set(response);
            this.showsummary.emit(response?.data);
            this.currentSummary = response?.data?.summary;
            this.conversationService.currentActiveTab$.next('summary');
          }
          this.showtranscript.emit(false);
        }
      },
      complete:()=>{
        const payload = {
          transcription_id:+this.encryptionService.getDecryptedData('last_transcription_id'),
          summary:this.currentSummary
        }
        this.conversationService.generateCodes(payload).subscribe({
          next:(res:any)=>{
            if(res?.status === 200){
              this.ICDCPT_Code.emit(res);
            }
          }
        });
      }
    });

  }

  fetchTemplate() {
    const payload = { ...this.pagination, type: 1 }
    this.patientService.getPromptData(payload).pipe(takeUntil(this.$destroy)).subscribe({
      next: (response: any) => {
        if (response.data.length) {
          this.templateList = response?.data?.map((data: any) => {
            return { ...data, selected: false }
          })
        }
      }
    })
  }

  seletedData(){
    if(this.sessionList?.length){
      this.selectedSessionList = this.sessionList.filter((el:any)=>el.selected);
      const selected_session_list = this.encryptionService.encrypt(this.selectedSessionList);
      localStorage.setItem('selected_session_list', selected_session_list);
    }
    if(this.templateList?.length){
      this.selectedTemplateList = this.templateList.filter((el:any)=>el.selected);
      const selected_template_list = this.encryptionService.encrypt(this.selectedTemplateList);
      localStorage.setItem('selected_template_list', selected_template_list);
    }
    
  }

}
