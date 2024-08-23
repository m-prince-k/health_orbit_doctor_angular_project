import { Component, ElementRef, inject, NgZone, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { DrPatientProfileComponent } from '../dr-patient-profile/dr.patient.profile.component';
import { DrPatientSessionComponent } from '../dr-patient-session/dr.patient.session.component';
import { DrTranscriptComponent } from '../dr-transcript/dr-transcript.component';
import { DrToolbarComponent } from '../dr-toolbar/dr-toolbar.component';
import { DrSummaryComponent } from '../dr-summary/dr-summary.component';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { Generate_Summary_Response, Generate_transcript_Response, get_session_dataRespone, Optimize_Transcript_Response } from '../../shared/modal/newPayload.modal';
import { conversationOptions } from '../../shared/constant/options.modal';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute } from '@angular/router';
import { PatientService } from '../../shared/services/patient.service';
import { Subject, takeUntil } from 'rxjs';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

export interface uppendValue {
  summary: string,
  codes: string,
  note: string,
  transcript: string,
  optimized_transcript: string,
  report_url: string,
  file_url: string
};
@Component({
  selector: 'app-dr-home',
  standalone: true,
  imports: [
    SharedModule,
    DrPatientSessionComponent,
    DrPatientProfileComponent,
    DrTranscriptComponent,
    DrToolbarComponent,
    DrSummaryComponent
  ],
  templateUrl: './dr.new.conversation.component.html',
  styleUrl: './dr.new.conversation.component.scss',
})
export class DrNewConversationComponent implements OnInit {
  isTranscriptGenerated: boolean = false;
  transcriptView: boolean = true;
  summaryView: boolean = false;
  // optimizedTranscript!: string;
  transcripttion_id!: number;
  sessionList: any[] = [];
  // isOptimizeLoading: boolean = true;
  conversationType!: number;
  isSummaryCreated: boolean = false;
  transcriptValue: string = '';
  optimiseTranscriptValue: any;
  totalError!: number;
  currentErrorIndex: number = 0;

  // isOptimizeTranscript: boolean = true;
  // summaryFromModel: any;
  summaryFromCreated: any;
  showModelCrts: boolean = false;
  codeData: any;
  summaryValue: string = '';
  summaryData: any;
  reportUrl: string = '';
  isGenerating: boolean = false;
  is_data_from_model: boolean = false;
  currentTab: string = 'transcript';
  // summary: boolean = false;
  templateList: any[] = [];
  selectedSessionList: any[] = [];
  selectedTemplateList: any[] = [];
  errors: any[] = [];
  pagination: any = { search_key: '', search_column: '', page: 1, per_page: 10, };
  private $destroy = new Subject<void>();
  currentSummary: any;
  @ViewChild('CreateSummaryToolbarModel', { static: true }) CreateSummaryToolbarModel!: TemplateRef<any>;
  @ViewChild('highlightboxWrapper') highlightboxWrapper!: ElementRef;

  dialogRef!: MatDialogRef<TemplateRef<any>>;

  constructor(
    private modalService: MatDialog,
    private patientService: PatientService,
    private conversationService: ConversationService,
    private toasterService: ToastrService,
    private encryptionService: EncryptionService,
    private ngZone: NgZone,
    private route: ActivatedRoute,
  ) { };

  ngOnInit(): void {
    this.callOnInit();
    this.fetchTemplate();
    // this.fetchSession();
  }

  // backToSummary(event: boolean) {
  //   this.summaryValue = '';
  //   this.summaryView = !event;
  //   this.transcriptView = event;
  //   this.currentTab = 'transcript';
  // }

  // trBtnAction(event: any) {
  // if (event === 'show_summary') {
  //   this.isTranscriptGenerated = true;
  //   this.summaryView = true;
  //   this.currentTab = 'summary';
  //   this.transcriptView = false;
  //   if (this.is_data_from_model) {
  //     this.summaryData = this.summaryFromModel;
  //     this.summaryValue = this.summaryFromModel?.summary;
  //     this.codeData = JSON.parse(this.summaryFromModel?.codes);
  //     this.reportUrl = this.summaryFromModel?.report_url;
  //   } else {
  //     this.summaryData = this.summaryFromCreated?.data;
  //     this.summaryValue = this.summaryFromCreated?.data?.summary;
  //     this.codeData = this.codeData;
  //     this.reportUrl = this.summaryFromModel?.report_url;
  //   }
  // }
  // if (event === 'create_summary') {
  //   this.showModelCrts = true;
  //   this.showModel(this.showModelCrts);
  // }
  // if (event === 'start_new_session') {
  //   this.isTranscriptGenerated = false;
  //   this.summaryFromModel = null;
  //   this.summaryFromCreated = null;
  // }

  // }

  showDetail(event: any) {

    // this.is_data_from_model = true;
    // if (event) {
    //   const reversedArray = event?.reverse();
    //   if (reversedArray[reversedArray.length - 1]?.transcript) {
    //     this.sessionList = reversedArray;
    //     this.selectedSession = this.sessionList[0];
    //     const encryptModalId = this.encryptionService.encrypt(reversedArray[reversedArray.length - 1]?.id);
    //     localStorage.setItem('last_session_modal_id', encryptModalId);
    //     this.summaryFromModel = reversedArray[reversedArray.length - 1];
    //     this.isTranscriptGenerated = true;
    //     this.transcriptView = true;
    //     this.optimiseTranscriptValue = JSON.parse(reversedArray[reversedArray.length - 1]?.optimized_transcript);
    //     this.conversationType = Array.isArray(this.optimiseTranscriptValue.OptimizedTranscription) ? 2 : 1;
    //     this.transcriptValue = reversedArray[reversedArray.length - 1]?.transcript;
    //     this.isOptimizeTranscript = false;
    //     if (reversedArray[reversedArray.length - 1]?.summary) {
    //       this.isSummaryCreated = true;
    //     } else {
    //       this.isSummaryCreated = false;
    //     }
    //   } else {
    //     this.isTranscriptGenerated = false;
    //     this.transcriptView = false;
    //   }
    // }

    //===============================================
    if (event) {
      this.sessionList = event;
      this.selectedSession = this.sessionList[0];
      this.uppendData(event[0]);
    }

  }

  uppendData(data: uppendValue) {
    if (data) {

      if (data?.summary) {
        this.summaryDataValue = data?.summary;
        this.is_summary_available = true;
      } else {
        this.is_summary_available = false;
      }

      if (data?.codes) {
        const icd = JSON.parse(data?.codes)?.icd;
        const cpt = JSON.parse(data?.codes)?.cpt;
        if (icd) {
          this.ICDCodes = icd;
        } else {
          this.ICDCodes = [];
        }
        if (cpt) {
          this.CPTCodes = cpt;
        } else {
          this.CPTCodes = [];
        }
      }

      if (data?.note) {
        this.notesValue = data?.note;
      } else {
        this.notesValue = '';
      }

      if (data?.transcript) {
        this.transcript_value = data?.transcript;
        this.isTranscriptGenerated = true;
      } else {
        this.transcript_value = '';
      }

      if (data?.optimized_transcript) {
        const optimized_transcript = JSON.parse(data?.optimized_transcript);
        this.conversationType = Array.isArray(optimized_transcript?.OptimizedTranscription) ? 2 : 1;
        if (this.conversationType === 1) {
          this.highlightTranscriptArrayErrors(this.transcriptValue, optimized_transcript).then((modifiedTranscript: Array<{ start: string, text: string }>) => {
            console.log(modifiedTranscript, "modifiedTranscript")
            this.optimized_transcrip_value = modifiedTranscript.map((item: { start: string, text: string }) => {
              return {
                start: item.start,
                text: this.domSanitizer.bypassSecurityTrustHtml(item.text)
              }
            });
          }).then(() => {
            this.addErrorEventListeners();
          });
        } else {
          this.highlightTranscriptArrayErrors(this.transcriptValue, optimized_transcript).then((modifiedTranscript: Array<{ start: string, text: string }>) => {
            console.log(modifiedTranscript, "modifiedTranscript")
            this.twoTranscriptArray = modifiedTranscript.map((item: { start: string, text: string }) => {
              return {
                start: item.start,
                text: this.domSanitizer.bypassSecurityTrustHtml(item.text)
              }
            });
          }).then(() => {
            this.addErrorEventListeners();
          });
        }
      } else {
        this.optimized_transcrip_value = '';
        this.twoTranscriptArray = [];
      }

      if (data?.report_url) {
        this.report_url = data?.report_url;
      } else {
        this.report_url = '';
      }

      if (data?.file_url) {
        this.file_url = data?.file_url;
      } else {
        this.file_url = '';
      }
    }

  }

  checkAudioRecorded(isAudioRecorded: any) {
    if (isAudioRecorded && isAudioRecorded instanceof File) {
      const formData = new FormData();
      formData.append('session_type', this.encryptionService.getDecryptedData('session_type') === conversationOptions.Start_New_Conversation ? '1' : '2');
      formData.append('session_model_id', this.encryptionService.getDecryptedData('last_session_modal_id'));
      formData.append('audio_file', isAudioRecorded);
      formData.append('type_id', '1');
      formData.append('language', this.conversationService.selectedLangugae());
      formData.append('is_starting_new_transcription_session', this.conversationService.startNewSession$())
      if (this.encryptionService.getDecryptedData('last_consultation_id')) {
        formData.append('last_consultation_id', this.encryptionService.getDecryptedData('last_consultation_id'));
      }
      formData.append('conversation_type', this.conversationService.selectConversation$().toString())
      this.conversationService.generateTranscript(formData).subscribe({
        next: (response: Generate_transcript_Response) => {
          if (response.status === 200) {
            if (response?.data?.transcript) {
              this.transcript_value = response?.data?.transcript;
            } else {
              this.transcript_value = '';
            }
            this.transcripttion_id = response?.data?.id;
            this.sessionList = response?.data?.sessions;
            this.file_url = response?.data?.file_url;
            if (this.sessionList.length) {
              const last_Session_id = this.encryptionService.encrypt(this.sessionList[this.sessionList.length - 1].id);
              this.selectedSession = this.sessionList[this.sessionList.length - 1];
              localStorage.setItem('last_session_modal_id', last_Session_id);
            }
            this.is_summary_available = false;
            this.ngZone.run(() => {
              this.isTranscriptGenerated = true;
              this.conversationService.isTranslate.set(false);
            });
            const encryptedTranscriptionId = this.encryptionService.encrypt(response?.data?.id);
            localStorage.setItem('last_transcription_id', encryptedTranscriptionId);
            const last_consultation_id = this.encryptionService.encrypt(response?.data?.last_consultation_id);
            localStorage.setItem('last_consultation_id', last_consultation_id);
          }
        },
        error: (error: HttpErrorResponse) => {
          if (error) {
            this.toasterService.error(error?.message);
          }
        },
        complete: () => {
          this.optimized_transcrip_value = '';
          this.conversationService.optimiseTranscript({
            session_model_id: +this.encryptionService.getDecryptedData('last_session_modal_id'),
            transcription_id: this.transcripttion_id
          }).subscribe({
            next: (response: Optimize_Transcript_Response) => {
              if (response && response?.status === 200) {
                if (response?.data?.optimized_transcript) {
                  const optimized_transcript = JSON.parse(response?.data?.optimized_transcript);
                  this.conversationType = Array.isArray(optimized_transcript?.OptimizedTranscription) ? 2 : 1;
                  if (this.conversationType === 1) {
                    // this.optimized_transcrip_value = optimized_transcript?.OptimizedTranscription;
                    this.highlightTranscriptArrayErrors(this.transcriptValue, optimized_transcript).then((modifiedTranscript: Array<{ start: string, text: string }>) => {
                      console.log(modifiedTranscript, "modifiedTranscript")
                      this.optimized_transcrip_value = modifiedTranscript.map((item: { start: string, text: string }) => {
                        return {
                          start: item.start,
                          text: this.domSanitizer.bypassSecurityTrustHtml(item.text)
                        }
                      });
                    }).then(() => {
                      this.addErrorEventListeners();
                    });
                  } else {
                    this.highlightTranscriptArrayErrors(this.transcriptValue, optimized_transcript).then((modifiedTranscript: Array<{ start: string, text: string }>) => {
                      console.log(modifiedTranscript, "modifiedTranscript")
                      this.twoTranscriptArray = modifiedTranscript.map((item: { start: string, text: string }) => {
                        return {
                          start: item.start,
                          text: this.domSanitizer.bypassSecurityTrustHtml(item.text)
                        }
                      });
                    }).then(() => {
                      this.addErrorEventListeners();
                    });;
                  }
                } else {
                  this.optimized_transcrip_value = '';
                  this.twoTranscriptArray = [];
                }
              }
            },
            error: (error: HttpErrorResponse) => {
              this.optimized_transcrip_value = this.transcript_value;
              this.toasterService.error(error?.message);
            },
            complete: () => {
              this.transcriptOption = 'optimised'
            }
          })
        }
      })
    }
  }

  // checkAudioRecorded(isAudioRecorded: any) {
  //   if (isAudioRecorded && isAudioRecorded instanceof File) {
  //     const formData = new FormData();
  //     formData.append('session_type', this.encryptionService.getDecryptedData('session_type') === conversationOptions.Start_New_Conversation ? '1' : '2');
  //     formData.append('session_model_id', this.encryptionService.getDecryptedData('last_session_modal_id'));
  //     formData.append('audio_file', isAudioRecorded);
  //     formData.append('type_id', '1');
  //     formData.append('language', this.conversationService.selectedLangugae());
  //     formData.append('is_starting_new_transcription_session', this.conversationService.startNewSession$())
  //     if (this.encryptionService.getDecryptedData('last_consultation_id')) {
  //       formData.append('last_consultation_id', this.encryptionService.getDecryptedData('last_consultation_id'));
  //     }
  //     formData.append('conversation_type', this.conversationService.selectConversation$().toString())
  //     this.conversationService.generateTranscript(formData).subscribe({
  //       next: (response: Generate_transcript_Response) => {
  //         if (response.status === 200) {
  //           this.transcriptValue = response?.data?.transcript;
  //           this.transcripttion_id = response?.data?.id;
  //           this.sessionList = response?.data?.sessions;
  //           if (this.sessionList.length) {
  //             const last_Session_id = this.encryptionService.encrypt(this.sessionList[this.sessionList.length - 1].id);
  //             localStorage.setItem('last_session_modal_id', last_Session_id);
  //           }
  //           this.isSummaryCreated = false;
  //           this.ngZone.run(() => {
  //             this.isTranscriptGenerated = true;
  //             this.conversationService.isTranslate.set(false);
  //           });
  //           const encryptedTranscriptionId = this.encryptionService.encrypt(response?.data?.id);
  //           localStorage.setItem('last_transcription_id', encryptedTranscriptionId);
  //           const last_consultation_id = this.encryptionService.encrypt(response?.data?.last_consultation_id);
  //           localStorage.setItem('last_consultation_id', last_consultation_id);
  //         }
  //       },
  //       error: (error: HttpErrorResponse) => {
  //         if (error) {
  //           this.toasterService.error(error?.message);
  //         }
  //       },
  //       complete: () => {
  //         this.optimiseTranscriptValue = '';
  //         this.conversationService.optimiseTranscript({
  //           session_model_id: +this.encryptionService.getDecryptedData('last_session_modal_id'),
  //           transcription_id: this.transcripttion_id
  //         }).subscribe({
  //           next: (response: Optimize_Transcript_Response) => {
  //             if (response && response?.status === 200) {
  //               this.optimiseTranscriptValue = JSON.parse(response?.data?.optimized_transcript);
  //               this.conversationType = response?.data?.conversation_type_id;
  //               this.isOptimizeTranscript = false;
  //             }
  //           },
  //           error: (error: HttpErrorResponse) => {
  //             this.optimiseTranscriptValue = this.transcriptValue;
  //             this.isOptimizeTranscript = false;
  //             this.toasterService.error(error?.message);
  //           }
  //         })
  //       }
  //     })
  //   }
  // }

  // getSummary() {
  //   this.showModelCrts = true;
  //   this.showModel(this.showModelCrts);
  //   this.currentTab = 'summary';
  // }

  // getTranscript() {
  //   this.currentTab = 'transcript';
  //   this.isTranscriptGenerated = true;
  //   this.transcriptView = true;
  // }

  //============================= add or create summary model start ========================================

  cancelSummary() {
    this.currentTab = 'transcript';
    this.showModelCrts = false;
    this.showModel(this.showModelCrts);
    this.closeModel(false);
    this.templateList = this.templateList?.map((data: any) => { return { ...data, selected: false } });
    this.sessionList = this.sessionList?.map((data: any) => { return { ...data, selected: false } });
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
    this.sessionList.map((el: any) => { el.selected = event?.checked; });
    this.seletedData();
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
    this.seletedData();
  }

  getSelectedSess(event: MatCheckboxChange, index: number) {
    this.sessionList[index].selected = event?.checked;
    this.seletedData();
  }

  remove(item: any, type: string) {
    if (type === 'session') {
      const index = this.sessionList.indexOf(item);
      this.sessionList[index].selected = false;
    }
    if (type === 'templete') {
      this.templateList.map((el: any) => { el.selected = false; });
    }
    this.seletedData();
  }

  Create() {
    // const payload = {
    //   prompt_id: this.templateList.filter((data) => data.selected)[0]?.id,
    //   session_model_id: +this.encryptionService.getDecryptedData('last_session_modal_id'),
    //   transcription_id: +this.encryptionService.getDecryptedData('last_transcription_id')
    // }
    // this.summaryValue = '';
    // this.summaryData = null;
    // this.isGenerating = true;
    // this.showModelCrts = false;
    // this.showModel(this.showModelCrts);
    // this.reportUrl = '';
    // this.conversationService.createSummary(payload).subscribe({
    //   next: (response: Generate_Summary_Response) => {
    //     if (response) {
    //       if (response && response?.status === 200) {
    //         this.currentSummary = response?.data?.summary;
    //         this.summaryValue = response?.data?.summary;
    //         this.summaryData = response?.data;
    //         this.reportUrl = response?.data?.report_url;
    //         this.isGenerating = false;
    //         this.isTranscriptGenerated = true;
    //         this.summaryView = true;
    //         this.currentTab = 'summary';
    //         this.transcriptView = false;
    //         this.isSummaryCreated = true;
    //         this.is_data_from_model = false;
    //         this.summaryFromCreated = response;
    //         this.dialogRef.close(true);
    //       }
    //     }
    //   },
    //   complete: () => {
    //     const payload = {
    //       transcription_id: +this.encryptionService.getDecryptedData('last_transcription_id'),
    //       summary: this.currentSummary
    //     }
    //     this.codeData = {};
    //     this.conversationService.generateCodes(payload).subscribe({
    //       next: (res: any) => {
    //         if (res?.status === 200) {
    //           this.codeData = JSON.parse(res?.data?.raw_response);
    //         }
    //       }
    //     });
    //   }
    // });

    const payload = {
      prompt_id: this.templateList.filter(data => data?.selected)[0]?.id,
      session_model_id: this.sessionList[this.sessionList.length - 1].id,
      transcription_id: this.sessionList[this.sessionList.length - 1].transcription_id,
      selected_sessions:this.selectedSessionList.map(el=>el?.id).join()
    }

    this.conversationService.createSummary(payload).subscribe({
      next: (res: Generate_Summary_Response) => {
        if (res) {
          if (res && res?.status === 200) {
            this.currentSummary = res?.data?.summary;
            if(res?.data?.summary){
              this.summaryDataValue = res?.data?.summary;
              this.is_summary_available = true;
            }else {
              this.is_summary_available = false;
            }
            this.toggaleSummary();
            if (res?.data?.report_url) {
              this.report_url = res?.data?.report_url;
            } else {
              this.report_url = '';
            }
            if (res?.data?.file_url) {
              this.file_url = res?.data?.file_url;
            } else {
              this.file_url = '';
            }
            this.dialogRef.close(true);
          }
        }
      },
      complete: () => {
        const payload = {
          transcription_id: this.sessionList[this.sessionList.length - 1].transcription_id,
          summary: this.currentSummary
        }
        this.conversationService.generateCodes(payload).subscribe({
          next: (res: any) => {
            if (res?.status === 200) {
              if (res?.data?.raw_response) {
                const icd = JSON.parse(res?.data?.raw_response)?.icd;
                const cpt = JSON.parse(res?.data?.raw_response)?.cpt;
                if (icd) {
                  this.ICDCodes = icd;
                } else {
                  this.ICDCodes = [];
                }
                if (cpt) {
                  this.CPTCodes = cpt;
                } else {
                  this.CPTCodes = [];
                }
              }
            }
          }
        });
      }
    });

  }

  fetchTemplate() {
    const payload = { ...this.pagination, type: 1 }
    this.patientService.getPromptData(payload).pipe(takeUntil(this.$destroy)).subscribe({
      next: (res: any) => {
        if (res) {
          this.templateList = res?.data?.map((data: any) => { return { ...data, selected: false } });
        }
      }
    });
  }

  fetchSession() {
    const payload = { consultation_model_id: +this.encryptionService.getDecryptedData('last_consultation_id') };
    this.conversationService.patientSession(payload).subscribe({
      next: (res: any) => {
        if (res) {
          this.sessionList = res?.data?.map((el: any) => { return { ...el, selected: false } });
          this.selectedSession = this.sessionList[0];
          const encryptedSessioModalId = this.encryptionService.encrypt(this.sessionList[this.sessionList.length - 1]?.id);
          localStorage.setItem('last_session_modal_id', encryptedSessioModalId)
        }
      }
    });
  }

  seletedData() {
    if (this.sessionList?.length) {
      this.selectedSessionList = this.sessionList.filter((el: any) => el.selected);
      const last_session_modal_id = this.encryptionService.encrypt(this.selectedSessionList[0]?.id);
      localStorage.setItem('last_session_modal_id', last_session_modal_id);
      const last_transcription_id = this.encryptionService.encrypt(this.selectedSessionList[0]?.transcription_id);
      localStorage.setItem('last_transcription_id', last_transcription_id);
    }
    if (this.templateList?.length) {
      this.selectedTemplateList = this.templateList.filter((el: any) => el.selected);
      const selected_template_list = this.encryptionService.encrypt(this.selectedTemplateList);
      localStorage.setItem('selected_template_list', selected_template_list);
    }

  }
  //============================= add or create summary model end ========================================

  callOnInit() {
    this.route.paramMap.subscribe((params: any) => {
      const patient_id = params.get('id');
      const encryptedPatientId = this.encryptionService.encrypt(patient_id);
      localStorage.setItem('patientId', encryptedPatientId)
    });

  }

  showModel(is_open: boolean) {
    if (is_open) {
      this.fetchSession();
      this.fetchTemplate();
      // if(!this.sessionList.length){
      //   this.fetchSession();
      // };
      // if(!this.templateList.length){
      //   this.fetchTemplate();
      // };
      this.dialogRef = this.modalService.open(this.CreateSummaryToolbarModel, {
        width: '550px',
        disableClose: true
      });
      this.dialogRef.afterClosed().subscribe((res: boolean) => {
        if (res) {
          const selectedSession = this.selectedSessionList;
          const selectedTemplate = this.selectedTemplateList;
        }
      });
    }
  }

  closeModel(value: any) {
    this.dialogRef.close(value);
  }

  clearAll() {
    this.templateList = this.templateList?.map((data: any) => { return { ...data, selected: false } });
    this.sessionList = this.sessionList?.map((data: any) => { return { ...data, selected: false } });
    this.selectedSessionList = [];
    this.selectedTemplateList = [];
  }

  //================================================================================================

  summaryDataList: string[] = ['Summary', 'ICD Code', 'CPT Code', 'Note'];
  selectedSummary: string = 'Summary';
  selectedSession: any;
  transcriptOption: string = 'original';
  isPlaying: boolean = false;
  @ViewChild('audioPlayer') audioPlayer!: ElementRef;
  summaryToggaled: boolean = false;
  transcript_value: string = '';
  optimized_transcrip_value: SafeHtml | any;
  twoTranscriptArray: any;
  is_summary_available: boolean = false;
  summaryDataValue: string = '';
  is_addNote: boolean = false;
  CPTCodes: [] = [];
  ICDCodes: [] = [];
  tableColumn = ['Code', 'Description'];
  notesValue: string = '';
  currentTime: string = new Date().toISOString();
  report_url: string = '';
  file_url: string = '';

  domSanitizer = inject(DomSanitizer);


  copyToClipboard() {
    const textarea: HTMLTextAreaElement = document.querySelector('.summary_data')!;
    if (textarea) {
      navigator.clipboard.writeText(textarea.value).then(() => {
        this.toasterService.success("Copied");
      });
    }
  }

  getSelectedSummary(event: any) {
    this.selectedSummary = event;
  }

  getSelectedSession(data: any) {
    // this.uppendData(data);
    console.log(data, "data");
    if (data) {
      this.conversationService.getSessionData({ session_id: data?.session_id, session_model_id: data?.id }).subscribe({
        next: (response: get_session_dataRespone) => {
          if (response?.status === 200 && response?.data.length) {
            const data = response?.data[0];
            if (data?.transcription) {
              this.transcript_value = data?.transcription;
            } else {
              this.transcript_value = '';
            }
            if (data?.optimized_transcript) {
              const optimized_transcript = JSON.parse(data?.optimized_transcript);
              this.conversationType = Array.isArray(optimized_transcript?.OptimizedTranscription) ? 2 : 1;
              if (this.conversationType === 1) {
                // this.optimized_transcrip_value = optimized_transcript?.OptimizedTranscription;
                this.highlightTranscriptArrayErrors(this.transcriptValue, optimized_transcript).then((modifiedTranscript: Array<{ start: string, text: string }>) => {
                  console.log(modifiedTranscript, "modifiedTranscript")
                  this.optimized_transcrip_value = modifiedTranscript.map((item: { start: string, text: string }) => {
                    return {
                      start: item.start,
                      text: this.domSanitizer.bypassSecurityTrustHtml(item.text)
                    }
                  });
                }).then(() => {
                  this.addErrorEventListeners();
                });
              } else {
                // this.twoTranscriptArray = optimized_transcript?.OptimizedTranscription;
                this.highlightTranscriptArrayErrors(this.transcriptValue, optimized_transcript).then((modifiedTranscript: Array<{ start: string, text: string }>) => {
                  console.log(modifiedTranscript, "modifiedTranscript")
                  this.twoTranscriptArray = modifiedTranscript.map((item: { start: string, text: string }) => {
                    return {
                      start: item.start,
                      text: this.domSanitizer.bypassSecurityTrustHtml(item.text)
                    }
                  });
                }).then(() => {
                  this.addErrorEventListeners();
                });
              }
            } else {
              this.optimized_transcrip_value = '';
              this.twoTranscriptArray = [];
            }
            if (data?.file_url) {
              this.file_url = data?.file_url;
            } else {
              this.file_url = '';
            }

          }
        }
      })
    }





  }

  transcriptType(item: string) {
    this.transcriptOption = item;
  }

  playCitation(type: string) {
    const audioPlayer = (this.audioPlayer.nativeElement as HTMLAudioElement);
    console.log(this.summaryData)
    if (type === 'play' && audioPlayer.paused) {
      audioPlayer.play().catch(error => {
        console.error("Audio playback failed:", error);
      });
    } else if (type === 'pause' && !audioPlayer.paused) {
      audioPlayer.pause();
    }

    this.isPlaying = !this.isPlaying;
  }

  toggaleSummary() {
    this.summaryToggaled = !this.summaryToggaled;
    if (this.summaryToggaled) {
      this.transcriptOption = 'optimised';
    } else {
      this.transcriptOption = 'original';
    }
  }

  Re_Generate_Summary() {
    this.Generate_Summary();
  };

  Show_Summary() {
    this.toggaleSummary();
  };

  Generate_Summary() {
    this.dialogRef = this.modalService.open(this.CreateSummaryToolbarModel, {
      width: '550px',
      disableClose: true
    });
  };

  Add_note() {

  };

  Start_New_Session() {
    this.isTranscriptGenerated = false;
  };

  getNotesvalue(event: Event) {
    const inputElement = event.target as HTMLTextAreaElement;
    this.notesValue = inputElement.value;
  }

  addNotes() {
    if (this.notesValue) {
      const payload = { id: +this.encryptionService.getDecryptedData('last_transcription_id'), text: this.notesValue };
      this.patientService.addNotes(payload).subscribe(
        {
          next: (response: any) => {
            if (response?.status === 200) {
              this.toasterService.success(response?.message);
              this.is_addNote = false;
            }
          },
          error: (err) => {
            this.toasterService.error(err?.error?.message);
            this.is_addNote = false;
          }
        });
    } else {
      this.toasterService.error('Please give some notes first!');
    }

  }



  // highlight transcript response

  highlightTranscriptArrayErrors(transcript: any, optimizedTranscript: any): Promise<any> {
    return new Promise((resolve) => {
      if (!optimizedTranscript) {
        resolve(transcript);
        return;
      }

      const jsonTextIndex = optimizedTranscript?.OptimizedTranscription;
      if (!jsonTextIndex) {
        resolve(transcript);
        return;
      }

      let errorData;
      try {
        errorData = optimizedTranscript['JSONText'];
        this.totalError = errorData?.factual.length + errorData?.grammatical.length + errorData?.medTerm.length;
      } catch (e) {
        resolve(transcript);
        return;
      }

      this.errors = [
        ...errorData.factual.map((err: any) => ({ ...err, key: 'factual' })),
        ...errorData.grammatical.map((err: any) => ({ ...err, key: 'grammatical' })),
        ...errorData.medTerm.map((err: any) => ({ ...err, key: 'medTerm' })),
      ];

      console.log(this.errors, "Global errors")

      const highlightedTranscript = this.errors.reduce((acc: any[], error, index) => {
        // Regex to match both the error and the correction
        const errorRegex = new RegExp(`\\b(${error.error.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})\\b`, 'gi');

        return acc.map((sentence: any) => {
          if (sentence.text) {
            sentence.text = sentence.text.replace(errorRegex, (match: string) => {
              const isCorrection = match.toLowerCase() === error.correction.toLowerCase();
              return `<span class="${isCorrection ? 'error-highlight' : 'error-highlight'}" data-id="${index}" data-key="${error.key}">${match}</span>`;
            });
          }
          return sentence;
        });
      }, [...jsonTextIndex]);

      resolve(highlightedTranscript);
    });
  }

  addErrorEventListeners() {
    this.transcriptOption = 'optimised';
    setTimeout(() => {
      const errorElements = document.querySelectorAll('.error-highlight');
      console.log(errorElements, "errorElements");
      errorElements.forEach((element: any) => {
        console.log("error elements", element)
        const target = (element as HTMLSpanElement)!;
        target.addEventListener('mouseover', (event: MouseEvent) => {
          console.log("click working", event)
          const errorIndex = (event.target as HTMLElement).getAttribute('data-id');
          if (errorIndex !== null) {
            this.showSuggestionBox(event, +errorIndex);
          }
        });

        element.addEventListener('mouseout', (event: MouseEvent) => {
          console.log("mouseout working")
          if (!this.highlightboxWrapper.nativeElement.contains(event.relatedTarget)) {
            this.hideSuggestionBox();
          }
        });
      });

      this.highlightboxWrapper.nativeElement.addEventListener('mouseout', (event: MouseEvent) => {
        if (!Array.from(errorElements).some(el => el.contains(event.relatedTarget as Node))) {
          this.hideSuggestionBox();
        }
      });

      this.highlightboxWrapper.nativeElement.addEventListener('mouseover', () => {
        this.highlightboxWrapper.nativeElement.style.display = 'block';
      });
    }
      , 1000)
  }

  handleHighlightBoxMouseOut(event: MouseEvent): void {
    const errorElements = document.querySelectorAll('.error-highlight');
    if (!Array.from(errorElements).some(el => el.contains(event.relatedTarget as Node))) {
      this.hideSuggestionBox();
    }
  }

  handleHighlightBoxMouseOver(): void {
    this.highlightboxWrapper.nativeElement.style.display = 'block';
  }

  showSuggestionBox(event: MouseEvent, errorIndex: number) {
    this.currentErrorIndex = errorIndex;
    const error = this.errors[errorIndex];
    const errorKey = this.errors[errorIndex]?.key;
    this.updateHighlightboxContent(error, errorKey);

    const highlightbox = this.highlightboxWrapper.nativeElement;
    highlightbox.style.display = 'block';

    // Calculate position to avoid overflow
    const boxRect = highlightbox.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    let left = event.pageX;
    let top = event.pageY;

    if (left + boxRect.width > viewportWidth) {
      left = viewportWidth - boxRect.width - 10; // Adjust to fit within viewport
    }
    if (top + boxRect.height > viewportHeight) {
      top = viewportHeight - boxRect.height - 10; // Adjust to fit within viewport
    }

    highlightbox.style.left = `${left}px`;
    highlightbox.style.top = `${top}px`;
  }

  hideSuggestionBox() {
    const highlightbox = this.highlightboxWrapper.nativeElement;
    highlightbox.style.display = 'none';
  }

  updateHighlightboxContent(error: any, errorKey: string) {
    const errorTextElement = this.highlightboxWrapper.nativeElement.querySelector('.errorText');
    const correctTextElement = this.highlightboxWrapper.nativeElement.querySelector('.correctText');
    const errorTag = this.highlightboxWrapper.nativeElement.querySelector('.errorTag')!;
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector('.changesentenceControl') as HTMLInputElement;
    if (errorTextElement && correctTextElement && inputElement && errorTag) {
      errorTextElement.textContent = error.error;
      correctTextElement.textContent = error.correction;
      inputElement.value = '';
      errorTag.textContent = errorKey;

      // Add click event listener to correctText to replace error in optimized transcript
      correctTextElement.addEventListener('click', () => {
        this.replaceErrorWithCorrection(error);
      });
    }
  }

  replaceErrorWithCorrection(error: any) {
    const errorIndex = this.errors.indexOf(error);
    if (errorIndex !== -1) {
      const newSentence = error.correction || error.corrected;
      if (newSentence) {
        // Update the DOM
        const errorElements = document.querySelectorAll(`.error-highlight[data-id="${errorIndex}"]`);
        errorElements.forEach((element) => {
          element.textContent = newSentence;
        });

        // Update the optimized transcript
        if (this.optimiseTranscriptValue) {
          const errorCategory = error.key;
          const errorList = this.optimiseTranscriptValue['JSONText:'][errorCategory] || this.optimiseTranscriptValue[errorCategory];
          const errorObj = errorList.find((err: any) => err.error === error.error);
          if (errorObj) {
            errorObj.error = newSentence;
          }
        }

        this.hideSuggestionBox();
      }
    }
  }
  updateTranscriptWithCorrection() {
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector('.changesentenceControl') as HTMLInputElement;
    const newSentence = inputElement.value;
    if (newSentence) {
      const error = this.errors[this.currentErrorIndex];
      const errorRegex = new RegExp(`\\b${error.error}\\b`, 'g');

      // Update the error correction in the errors array and optimized transcript
      this.errors[this.currentErrorIndex].correction = newSentence;

      // Update the DOM
      const errorElements = document.querySelectorAll(`.error-highlight[data-id="${this.currentErrorIndex}"]`);
      errorElements.forEach((element) => {
        element.textContent = newSentence;
      });

      // Update the optimized transcript
      if (this.optimiseTranscriptValue) {
        const errorCategory = this.errors[this.currentErrorIndex].key;
        const errorList = this.optimiseTranscriptValue['JSONText:'][errorCategory] || this.optimiseTranscriptValue[errorCategory];
        const errorObj = errorList.find((err: any) => err.error === error.error);
        if (errorObj) {
          errorObj.error = newSentence;
        }
      }

      this.hideSuggestionBox();
    }
  }
  nextError() {
    if (this.currentErrorIndex < this.totalError - 1) {
      this.currentErrorIndex++;
      const nextError = this.errors[this.currentErrorIndex];
      const errorKey = this.errors[this.currentErrorIndex]?.key;
      this.updateHighlightboxContent(nextError, errorKey);
      this.moveSuggestionBoxToError(this.currentErrorIndex);
    }
  }

  prevError() {
    if (this.currentErrorIndex > 0) {
      this.currentErrorIndex--;
      const prevError = this.errors[this.currentErrorIndex];
      const errorKey = this.errors[this.currentErrorIndex]?.key;
      this.updateHighlightboxContent(prevError, errorKey);
      this.moveSuggestionBoxToError(this.currentErrorIndex);
    }
  }

  moveSuggestionBoxToError(errorIndex: number) {
    const errorElement = document.querySelector(`.error-highlight[data-id="${errorIndex}"]`);
    if (errorElement) {
      // Scroll the error element into view
      errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

      const rect = errorElement.getBoundingClientRect();
      const highlightbox = this.highlightboxWrapper.nativeElement;

      // Calculate position to avoid overflow
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      let left = rect.left + window.scrollX;
      let top = rect.bottom + window.scrollY;

      if (left + highlightbox.offsetWidth > viewportWidth) {
        left = viewportWidth - highlightbox.offsetWidth - 10; // Adjust to fit within viewport
      }
      if (top + highlightbox.offsetHeight > viewportHeight) {
        top = viewportHeight - highlightbox.offsetHeight - 10; // Adjust to fit within viewport
      }

      // Set the position of the highlight box
      highlightbox.style.left = `${left}px`;
      highlightbox.style.top = `${top}px`;

      // Show the suggestion box (assuming it's initially hidden)
      highlightbox.style.display = 'block';
    }
  }

}