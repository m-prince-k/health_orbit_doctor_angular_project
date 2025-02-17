import { ChangeDetectorRef, Component, effect, inject, NgZone, TemplateRef } from '@angular/core';
import { AskAiService } from './ask-ai.service';
import { CommonModule } from '@angular/common';
import { ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { DoctorService } from '../../../shared/services/doctor.service';
import { InitialsPipe } from '../../../shared/pipe/initials.pipe';
import { SearchDropdownComponent } from '../../../shared/components/search-dropdown/search-dropdown.component';
import { MatMenuModule } from '@angular/material/menu';
import { ToastrService } from 'ngx-toastr';
import { EncryptionService } from '../../services/encryption-service';
import { HttpErrorResponse } from '@angular/common/http';
import { ConversationThreadComponent } from '../../../doctor-conversation/conversation-thread/conversation-thread.component';
import { ConversationMessageComponent } from '../../../doctor-conversation/conversation-thread/conversation-message/conversation-message.component';
import { CommonService } from '../../services/common.service';
import { ConversationService } from '../../services/conversation.service';
import { ASKAI_TYPE, ASKAIFEATURES, USERCHOICE } from '../../enum/askAI';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { SharedModule } from '../../shared.module';
@Component({
  selector: 'app-ask-ai',
  standalone: true,
  imports: [
    CommonModule,
    MatMenuModule,
    ConversationThreadComponent,
    ConversationMessageComponent,
    InitialsPipe,
    SharedModule,
  ],
  templateUrl: './ask-ai.component.html',
  styleUrl: './ask-ai.component.scss',
})
export class AskAiComponent {
  availableFeatures = [
    'Coroner Report',
    'Discharge Summary',
    'Referral Letter',
  ];
  selectedOption: string = 'Ask AI';
  dataToSend = 'Hello from Standalone Component!';
  chatMessages: any[] = [];
  selectedFiles: any = [];
  selectedFile!: File;
  selectedFileName: string[] = [];
  userName = 'User';
  consultationName = 'Consultation 1';
  threadName: string = '';
  selectedThread: any = null;
  threads: any[] = [];
  threadId: string = '';
  threadCount: number = 1;
  doctorID: number = 0;
  selectedCoronerFile: any = [];
  getToggledValue: string = 'AskAI';
  threadsData: any;
  queryList!: [];
  chatMessage: any[] = [];
  askAiMsg = [];
  isHistoryLoading: boolean = true;

  threadPagination = {
    page: 1,
    page_size: 10,
    totelItems: 0,
  };

  askAIservice = inject(AskAiService);
  toasterService = inject(ToastrService);
  encryptionService = inject(EncryptionService);
  commonService = inject(CommonService);
  conversationService = inject(ConversationService);
  askAiService = inject(AskAiService);
  matDialoge = inject(MatDialog);
  ngZone = inject(NgZone);
  changeDetectorRef = inject(ChangeDetectorRef);

  isShowHistory: boolean = false;
  editIndex: boolean = false;
  onlyGenerateQuery: boolean = true;
  isThreadStarted: boolean = false;
  isEnableQuery: boolean = false;
  doctorData: any;
  typedOutputHtml: any;

  modalRef!: MatDialogRef<any>;

  ASKAI_Context = ASKAI_TYPE;

  @Output() valueChange = new EventEmitter<boolean>();
  @Output() sendData = new EventEmitter<boolean>();

  @ViewChild('inputMessage') inputMessage!: ElementRef;
  @ViewChild('inputQueryMessage') inputQueryMessage!: ElementRef;

  @ViewChild('fileInput') fileInput: ElementRef | undefined;
  @ViewChild('coronerfileInput')
  coronerfileInput!: ElementRef<HTMLInputElement>;
  @ViewChild('fileUploadModal') uploadModal!: TemplateRef<any>;
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;
  questionText: string="";
  dischargeThread_id: string='';
  referalThreadId: string='';
  coronerReportThreadId: string='';

  constructor() {
    // effect(() => {
    //   const isOpenASKAI = this.askAIservice.isOpenASKAI();
    //   if (isOpenASKAI) {
    //     this.loadMessagesForThread();
    //     this.startNewThread();
    //     this.onlyGenerateQuery = true;
    //     this.threadPagination.page = 1;
    //   }
    // },);
    effect(() => {
  const isOpenASKAI = this.askAIservice.isOpenASKAI();
  if (isOpenASKAI) {
    this.loadMessagesForThread();

    // Defer signal modifications
    queueMicrotask(() => {
      this.startNewThread();
      this.onlyGenerateQuery = true;
      this.threadPagination.page = 1;
    });
  }
});

    effect(() => {
      const featureChoice = this.askAIservice.userChoice$();
      console.log(featureChoice);
      if (featureChoice === ASKAIFEATURES.REFERRALLETTER) {
        this.showUserResponse('Generate Referral Letter');
        this.showAIResponse(
          `Sure! Referral Letter for ${this.askAIservice.patientDetails$()?.name
          } will be generated.`,
          ['Yes, Proceed!']
        );
      } else if (featureChoice === ASKAIFEATURES.DISCHARGESUMMARY) {
        this.showUserResponse('Generate Discharge Summary');
        this.showAIResponse(
          `Sure! Discharge Summary for ${this.askAIservice.patientDetails$()?.name
          } will be generated.`,
          ['Yes, Proceed!']
        );
      } else if (featureChoice === ASKAIFEATURES.CORONERrEPORT) {
        this.showUserResponse('Generate Coroner Report');
        this.showAIResponse(
          `Sure! Coroner Report for ${this.askAIservice.patientDetails$()?.name
          } will be generated. `,
          ['Yes, Proceed!']
        );
      }
    });

    effect(() => {
      
      const userChoice = this.conversationService.userChoice$();
      const featureChoice = this.askAIservice.userChoice$();
      if (
        featureChoice === ASKAIFEATURES.REFERRALLETTER &&
        userChoice === USERCHOICE.YES
      ) {
        this.showUserResponse(USERCHOICE.YES);
        this.showAILoading();
        this.generateReferLetter();

      } else if (
        featureChoice === ASKAIFEATURES.DISCHARGESUMMARY &&
        userChoice === USERCHOICE.YES
      ) {
        this.showUserResponse(USERCHOICE.YES);
        this.showAILoading();
        this.generateDischargeLetter();
      } else if (
        featureChoice === ASKAIFEATURES.CORONERrEPORT &&
        userChoice === USERCHOICE.YES
      ) {
        ;
        this.showUserResponse(USERCHOICE.YES);
        this.generateCoronalReport();
      }
    });

  }

resetUserChoice() {
  this.conversationService.userChoice$.set("");
}

  closeASKAI(){
    this.askAIservice.closeAskAi();
    this.startNewThread();
  }

  startThread() {
    console.log(this.conversationService.userChoice$());
  }

  toggleAskAI() {
    this.askAIservice.toggleAskAi();
  }

  ngOnInit() {
    this.chatMessages = [];
    const storedDoctorID = localStorage.getItem('doctorId');
    this.doctorID = storedDoctorID ? Number(storedDoctorID) : 0;
    this.clearThread();
    this.doctorData = this.encryptionService.getDecryptedData('userData');
  }

  private scrollToBottom(): void {
    try {
      this.messagesContainer.nativeElement.scrollTop = this.messagesContainer.nativeElement.scrollHeight;
    } catch (err) {
      console.error('Failed to scroll:', err);
    }
  }

  toggleContext(context: any) {
    if (!this.onlyGenerateQuery) {
      this.onlyGenerateQuery = true;
    }
    this.clearThread();
    this.threadId = '';
    this.askAIservice.askAIContext$.update(
      (prevValue) => (prevValue = context)
    );
    this.askAIservice.userChoice$.update((prevValue) => (prevValue = ''));
  }

  // Initialize Thread for new conversation

  startNewThread() {
    this.threadId = '';
    this.clearThread();
   
    this.askAIservice.userChoice$.update(
      (prevValue) => (prevValue = '')
    );
  }

  // Create thread on click of new chat or on init
  clearThread() {
    this.isThreadStarted = false;
    this.clearInputFields();
    this.clearInput();
    this.chatMessage = [];
    this.selectedFiles = [];
  }

  iniiateFeatures(featureName: string) {
         this.resetUserChoice();
    this.askAIservice.userChoice$.update((prevValue) => (prevValue = ''));
    this.askAIservice.userChoice$.update(
      (prevValue) => (prevValue = featureName)
    );
  }

  generateCoronalReport() {
    ;
    this.coronerfileInput.nativeElement.click();
  }
  generateReferLetter() {
    this.intializeThread('Generate Referral Letter', true)
    const session_modal_id = this.encryptionService.getDecryptedData(
      'last_session_modal_id'
    )!;
    const doctorId = localStorage.getItem('doctorId');
    if (session_modal_id && doctorId) {
      const payload = {
        created_by_id: +doctorId,
        session_model_id: this.askAIservice.activeSessionId$()!,
          question: "create referal summary this patient?"
      };
      this.askAIservice.generateReferalLetter(payload).subscribe({
        next: (response: any) => {
          if (response) {
            this.commonService.delayBotResponse().then(() => {
              this.chatMessage.pop();
              this.showAISuccess(
                'Success! Referral letter is successfully generated'
              );
               this.referalThreadId=response?.thread_id;
            // this.continueReferalLetter(threadId)
              this.showAIResponse(
                this.extractHTMLFromMarkdown(`${response?.response}`),
                [],
                true
              );
              this.scrollToBottom();
            });
          }
        },
        error: (error: HttpErrorResponse) => {
          this.chatMessage.pop();
          if (error.status === 404) {
            this.showAIError('No SOAP notes found for the specified patient.');
          }
        },
        complete: () => {
          this.saveThreadMessage();
        },
      });
    }
  }

  extractHTMLTemplate(inputString: string) {
    // Match the content between html tags
    const htmlMatch = inputString.match(/<html>[\s\S]*<\/html>/);
    // Return matched content or an empty string if no match found
    return htmlMatch ? htmlMatch[0].replaceAll(/\\n/g, '') : '';
  }

  extractHTMLFromMarkdown(inputString: string) {
    // Use regex to match HTML content within triple backticks and remove escape sequences
    const htmlMatch = inputString.match(/```html\n([\s\S]*?)\n```/);
    if (htmlMatch) {
      // Remove any \n and backslashes from within the HTML
      return htmlMatch[1].replace(/\\n/g, '').replace(/\\"/g, '"');
    }
    return inputString; // Return empty if no HTML found
  }
  openUploadModal() {
    this.modalRef = this.matDialoge.open(this.uploadModal, {
      width: '720px',
      height: '400px',
      panelClass: 'fileUploadModal',
    });
  }

  generateDischargeLetter() {
    this.intializeThread('Generate Discharge Summary', true);
    const session_modal_id = this.encryptionService.getDecryptedData(
      'last_session_modal_id'
    )!;
    
    const doctorId = localStorage.getItem('doctorId');
    if (session_modal_id && doctorId) {
      const payload = {
        created_by_id: +doctorId,
        session_model_id: this.askAIservice.activeSessionId$()!,
        question: 'create discharge summary ?',
        thread_id:this.threadId,
      };
      this.askAIservice.generateDischargeSummary(payload).subscribe({
        next: (response: any) => {
          if (response) {
            this.dischargeThread_id=response?.thread_id;
            // this.continueDischargeLetter(threadId) 
            this.chatMessage.pop();
            this.showAIResponse(
              this.extractHTMLFromMarkdown(response?.response),
              [],
              true
            );
            this.scrollToBottom();
            this.askAIservice.saveThread(response?.thread_id, {question:'create discharge summary for this content ?',answer:response?.response}).subscribe();

          }
        },
        error: (error: HttpErrorResponse) => {
          if (error.status === 404) {
            this.chatMessage.pop();
            this.showAIError('No SOAP notes found for the specified patient.');
          }
        },
        complete:()=>{
          this.loadMessagesForThread();
        }
      });
    }
  }
  // continueDischargeLetter(messageText: string) { 
    
  //   // this.intializeThread('Generate Discharge Summary', true);
  //   const session_modal_id = this.encryptionService.getDecryptedData(
  //     'last_session_modal_id'
  //   )!;
  //       this.clearInputFields();
  //   this.clearInput();
  //   const doctorId = localStorage.getItem('doctorId');
  //   if (session_modal_id && doctorId) {
  //     const payload = {
  //       created_by_id: +doctorId,
  //       session_model_id: this.askAIservice.activeSessionId$()!,
  //       question:messageText,
  //       thread_id:this.dischargeThread_id,
  //     };
  //     this.showUserResponse(messageText);
  //     this.showAILoading();
  //     this.askAIservice.continueOnThreadDischargeSummary(payload).subscribe({
  //       next: (response: any) => {
  //         if (response) {
  //           this.chatMessage.pop();
  //           this.showAIResponse(
  //             this.extractHTMLFromMarkdown(response?.response),
  //             [],
  //             true
  //           );
  //           this.scrollToBottom();
  //         }
  //       },
  //       error: (error: HttpErrorResponse) => {
  //         if (error.status === 404) {
  //           this.chatMessage.pop();
  //           this.showAIError('No SOAP notes found for the specified patient.');
  //         }
  //       },
  //     });
  //   }
  // }
  //   continueReferalLetter(message:string){ 
  //     const session_modal_id = this.encryptionService.getDecryptedData(
  //     'last_session_modal_id'
  //   )!;
  //   const doctorId = localStorage.getItem('doctorId');
  //   if (session_modal_id && doctorId) {
  //     const payload = {
  //       created_by_id: +doctorId,
  //       session_model_id: this.askAIservice.activeSessionId$()!,
  //       question:message,
  //       thread_id:this.referalThreadId,
  //     };
  //     this.clearInputFields();
  //   this.clearInput();
  //     this.showUserResponse(message);
  //     this.showAILoading();
  //     this.askAIservice.continueOnThreadReferalLetter(payload).subscribe({
  //       next: (response: any) => {
  //         if (response) {
  //           this.chatMessage.pop();
  //           this.showAIResponse(
  //             this.extractHTMLFromMarkdown(response?.response),
  //             [],
  //             true
  //           );
  //           this.scrollToBottom();
  //         }
  //       },
  //       error: (error: HttpErrorResponse) => {
  //         if (error.status === 404) {
  //           this.chatMessage.pop();
  //           this.showAIError('No SOAP notes found for the specified patient.');
  //         }
  //       },
  //       complete:()=>{
  //         this.loadMessagesForThread();
  //       }
  //     });
  //   }
  // }
    createCoronerReport(messageText: string) {
    this.clearInputFields();
    this.clearInput();
    this.chatMessages = [];
    this.selectedFiles = [];
    messageText = messageText.trim();
    const formData = new FormData();
    formData.append('query', messageText);
    this.selectedCoronerFile.forEach((file: File | Blob) => {
      formData.append('files', file, (file as File).name);
    });
    this.showAILoading();
    this.askAIservice.createCorneryReport(formData).subscribe(
      (response: any) => {
        this.coronerReportThreadId=response?.thread_id;
        this.selectedCoronerFile = [];
        this.chatMessage.pop();
        this.showAIResponse(this.extractHTMLFromMarkdown(response.answer), [], true);
        this.clearInputFields();
        this.clearInput();
      },
      (error: HttpErrorResponse) => {
        if (error.status === 404) {
          this.showAIError('No SOAP notes found for the specified patient.');
        }
      },
    );
  }
  //   continueCoronerReport(messageText: string) {
  //   
  //    const doctorId = localStorage.getItem('doctorId');
  //   // this.intializeThread(messageText, true)
  //   this.clearInputFields();
  //   this.clearInput();
  //   // this.chatMessages = [];
  //   this.selectedFiles = [];
  //   messageText = messageText.trim();
  //   const formData = new FormData();
  //     formData.append('thread_id', this.coronerReportThreadId);
  //   formData.append('query', messageText);
  //   formData.append('user_id', "123");
  //   this.selectedCoronerFile.forEach((file: File | Blob) => {
  //     formData.append('files', file, (file as File).name);
  //   });
  //    this.showUserResponse(messageText);
  //   this.showAILoading();
  //   this.askAIservice.continueCreateCorneryReport(formData).subscribe(
  //     (response: any) => {
  //       this.chatMessage.pop();
  //       this.showAIResponse(response.answer, [], true);
  //       this.clearInputFields();
  //       this.clearInput();
  //     },
  //     (error: HttpErrorResponse) => {
  //       if (error.status === 404) {
  //         this.showAIError('No SOAP notes found for the specified patient.');
  //       }
  //     }
  //   );
  // }
  selectThread(thread: any) {
    
    this.chatMessage = [];
    this.threadId = thread?.thread_id;
    const chatMessages = thread?.messages;
    if (chatMessages.length) {
      for (let i = 0; i < chatMessages.length; i++) {
        this.chatMessage.push({
          type: 'question',
          message: chatMessages[i].question,
        });
        this.chatMessage.push({
          type: 'answer',
          message: this.extractHTMLFromMarkdown(chatMessages[i].answer.replace(/^```html\n/, '')
          .replace(/\n```$/, '')),
        });
      }
      this.isShowHistory = false;
    }
  }

  editMsg(index: number) {
    if (index) {
      this.editIndex = true;
    }
  }

  getMatchedChat(
    threads: any[],
    SelectedthreadId: any,
    SelectedthreadName: any
  ) {
    const matchedThread = threads.find(
      (thread: { thread_id: any; thread_name: any }) =>
        thread.thread_id === SelectedthreadId &&
        thread.thread_name === SelectedthreadName
    );
    return matchedThread ? matchedThread.messages : [];
  }


  loadMoreThreads(event: any) {
    if (event.target.scrollHeight - event.target.scrollTop === event.target.clientHeight) {
      console.log(this.threadPagination.page * this.threadPagination.page_size < this.threadPagination.totelItems)
      if (this.threadPagination.page * this.threadPagination.page_size < this.threadPagination.totelItems) {
        this.isHistoryLoading = true;
        this.threadPagination.page++;
        this.askAIservice.getThread(this.doctorID, this.threadPagination.page).subscribe({
          next: (response: any) => {
            if (response?.results) {
              const newThreads = response.results.map((thread: any) => ({
                id: thread.thread_id,
                name: thread.thread_name,
              }));
              this.threads = [...this.threads, ...newThreads];
              this.threadsData = [...this.threadsData, ...response.results];
              this.isHistoryLoading = false;
            }
          },
          error: (error: HttpErrorResponse) => {
            this.isHistoryLoading = false;
            this.toasterService.error(error?.error?.message);
          }
        });
      }
    }
  }

  loadMessagesForThread() {
    this.threadPagination.page = 1;
    this.askAIservice.getThread(this.doctorID, this.threadPagination.page).subscribe(
      (response: any) => {
        if (response) {
          this.isHistoryLoading = false;
          this.threadPagination.page = response?.page;
          (this.threadPagination.page_size = response?.page_size),
            (this.threadPagination.totelItems = response?.total);
          this.threadsData = response?.results;
          this.threads = this.threadsData.sort((a: any, b: any) => a.id - b.id).map((thread: any) => ({
            id: thread.thread_id,
            name: thread.thread_name,
          }));
          if (this.threads.length > 0) {
            this.selectedThread = this.threads[0];
          } else {
            this.chatMessages = [];
            this.selectedFiles = [];
            this.clearThread();
            this.changeDetectorRef.detectChanges();
          }
        } else {
          this.isHistoryLoading = false;
          console.error('Failed to load messages:', response.message);
        }
      },
      (error: HttpErrorResponse) => {
        this.isHistoryLoading = false;
        this.toasterService.error(error?.error?.message);
      }
    );
  }

  onFileSelected(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      const newFiles = Array.from(event.target.files);
      this.selectedFiles = [...this.selectedFiles, ...newFiles];
      this.selectedFileName = this.selectedFiles.map(
        (file: { name: string }) => file.name
      );
    }
    event.target.value = '';
    this.modalRef.close();
  }


  intializeThread(messageText: string, isReturn: boolean = false) {
    
    if (!this.threadId) {
      const threadData = {
        doctor_name: this.doctorData?.full_name,
        doctor_id: this.doctorID,
        thread_name: messageText,
        content: messageText,
      };

      this.askAIservice.createThread(threadData).subscribe(
        (response: any) => {
          this.threadId = response.thread_id;
          this.threadName = response.threadName;
          const featureChoice = this.askAIservice.userChoice$();
          console.log(featureChoice)
          if (isReturn) {
            return;
          }
          this.sendMessageAfterThreadCreate(messageText);
        },
        (error) => {
          console.error('Error creating thread:', error);
        }
      );
    } else {
      if (isReturn) {
        return;
      }
      this.sendMessageAfterThreadCreate(messageText);
    }
  }

  startAiConversation(messageText: string) {
    
    if (messageText) {
      this.intializeThread(messageText);
      //  this.continueDischargeLetter(messageText);
      //  this.continueReferalLetter(messageText);

      // this.questionText = messageText;
    }
  }
//   startAiConversation(messageText: string) {
  
//   if (messageText) {
//     const featureChoice = this.askAIservice.userChoice$();

//     if (
//       featureChoice !== ASKAIFEATURES.REFERRALLETTER &&
//       featureChoice !== ASKAIFEATURES.DISCHARGESUMMARY &&
//       featureChoice !== ASKAIFEATURES.CORONERrEPORT
//     ) {
//       this.intializeThread(messageText);
//     }


//     if (featureChoice === ASKAIFEATURES.DISCHARGESUMMARY) {
//       this.continueDischargeLetter(messageText);
//     } else if (featureChoice === ASKAIFEATURES.REFERRALLETTER) {
//       this.continueReferalLetter(messageText);
//     } else if (featureChoice === ASKAIFEATURES.CORONERrEPORT) {
//       this.continueCoronerReport(messageText);
//     } 
//   }
// }



  provideInnerHtmlFromResponse(response: any) { 
    const domParser = new DOMParser();
    let parsedHTML = domParser.parseFromString(response, 'text/html');
    console.log(parsedHTML.body.innerHTML, "provideInnerHtmlFromResponse")
    return parsedHTML.body.innerHTML;
  }

  sendMessageAfterThreadCreate(messageText: string) {
    
    this.isThreadStarted = true;
    messageText = messageText.trim();

    if (this.onlyGenerateQuery) {
      if (!messageText && this.selectedFiles.length === 0) {
        this.toasterService.error('Please Upload a File or Enter Text');
        return;
      }
      if (this.selectedFiles.length > 0) {
        this.sendQueryWithFiles(messageText);
      } else {
        if (this.askAIservice.askAIContext$() === this.askAIservice.context.globalContext) {
          this.globalSpecificQuery(messageText);
        } else if(this.askAIservice.askAIContext$() === this.askAIservice.context.patientContext && !this.askAIservice.userChoice$()){
          const featureChoice = this.askAIservice.userChoice$();
          this.patientSpecificQuery(messageText);
        } else if (this.askAIservice.askAIContext$() === this.askAIservice.context.patientContext && (this.askAIservice.userChoice$() === ASKAIFEATURES.REFERRALLETTER || this.askAIservice.userChoice$() === ASKAIFEATURES.DISCHARGESUMMARY || this.askAIservice.userChoice$() === ASKAIFEATURES.DISCHARGESUMMARY)){
        this.sendQueryWithFiles(messageText);
        }
      }
    } else {
      this.askQuery(messageText);
    }
  }

  globalSpecificQuery(question: string) {
    const payload = {
      query: question,
    };
    this.showUserResponse(question);
    this.clearInputFields();
    this.clearInput();
    this.askAIservice
      .uploadQueryWithoutFile(payload, this.threadId)
      .subscribe(
        (response: any) => {
          this.showAIResponse(
            this.extractHTMLFromMarkdown(this.provideInnerHtmlFromResponse(response?.answer)),
            [],
            true
          );
          this.loadMessagesForThread();
          this.scrollToBottom();
        },
        (error: HttpErrorResponse) => {
          this.toasterService.error(error?.error?.message);
        }
      );
  }

  patientSpecificQuery(question: string) {
    const payload = {
      question: question,
      doctor_id: this.doctorID.toString(),
      patient_id: this.askAIservice.patientDetails$()?.id?.toString()!,
      thread_id: this.threadId,
    };
    this.showUserResponse(question);
    this.clearInputFields();
    this.clearInput();
    this.showAILoading();
    this.askAIservice.sendPatientQuery(payload).subscribe({
      next: (response: any) => {
        const aiData = response?.response
          .replace(/^```html\n/, '')
          .replace(/\n```$/, '');
        console.log(this.provideInnerHtmlFromResponse(aiData));
        if (aiData) {
          this.chatMessage.pop();
          this.showAIResponse(this.provideInnerHtmlFromResponse(aiData));
          this.scrollToBottom();
        }
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 404) {
          this.chatMessage.pop();
          this.showAIError('No Record Found');
        } else {
          this.chatMessage.pop();
          this.showAIError('Failed to respond');
        }
      },
      complete: () => {
        this.loadMessagesForThread();
      },
    });
  }

  sendQueryWithFiles(question: string) {
    const formData = new FormData();
    if (question) {
      formData.append('query', question);
    }
    this.selectedFiles.forEach((file: File | Blob) => {
      formData.append('files', file, (file as File).name);
    });
    if (this.threadId) {
      formData.append('thread_id', this.threadId);
    } else {
      console.error('No thread ID available. Please create a thread first.');
      return;
    }

    this.showUserResponse(question, true);
    this.showAILoading();
    this.clearInputFields();
    this.clearInput();
    this.askAIservice.uploadFilesAndQuery(formData, this.threadId).subscribe({
      next: (response: any) => {
        if(response){
          this.chatMessage.pop();
          this.showAIResponse(
            this.extractHTMLFromMarkdown(this.provideInnerHtmlFromResponse(response?.answer)),
            [],
            true
          );
          this.loadMessagesForThread();
          this.scrollToBottom();
        }
      },
      error:(error:HttpErrorResponse)=>{
        if(error.status === 404){
          this.chatMessage.pop();
          this.showAIError('No Record Found');
        }else{
          this.chatMessage.pop();
          this.showAIError('Failed to respond');
        }
      },
      complete:()=>{
        this.loadMessagesForThread();
        console.log(this.chatMessage, "Chat Message")
      }
    });
  }

  askQuery(question: string) {
    if (question && this.doctorID) {
      const payload = {
        question: question,
        doctor_id: this.doctorID.toString(),
        thread_id: this.threadId,
      };
      this.showUserResponse(question);
      this.showAILoading();
      this.askAIservice.sendOnlyQuery(payload).subscribe(
        {
          next: (response: any) => {
            this.chatMessage.pop();
            if (Array.isArray(response.response.result)) {
              const responseArray = response.response?.result;
              const div = document.createElement('div');
              const p = document.createElement('p');
              p.innerHTML = response.response?.message;
              const ul = document.createElement('ul');
              for (let i = 0; i < responseArray.length; i++) {
                const li = document.createElement('li');
                li.innerHTML = responseArray[i];
                ul.appendChild(li);
              }
              div.appendChild(p);
              div.appendChild(ul);
              this.showAIResponse(div.innerHTML);
            } else {
              this.showAIResponse(this.extractHTMLFromMarkdown(this.provideInnerHtmlFromResponse(response?.response)));
              // Event delegation setup
              const container = (document.querySelector('#aiResponseContainer') as HTMLDivElement); // Adjust the selector based on your DOM
              if (container) {
                container.addEventListener('click', (event: MouseEvent) => {
                  const target = event.target as HTMLElement;
                  if (target && target.id === 'actionable') { // Adjust the condition if needed
                    const id = target.getAttribute('data-id');
                    const question = target.getAttribute('data-question');
                    if (id && question)
                      this.handleQuestionResponseOnQuery(question, id);
                  }
                });
              }
            }
            this.clearInputFields();
            this.clearInput();
            this.scrollToBottom();
          },
          error: (error: HttpErrorResponse) => {
            // console.error('Error uploading files or sending message:', error);
            if (error.status === 404) {
              this.chatMessage.pop();
              this.showAIError('No Record Found');
            }
            this.toasterService.error("Error! No Record Found");
          },

          complete: () => {
            this.loadMessagesForThread();
          }
        }
      );
    }
  }

  handleQuestionResponseOnQuery(question: string, Id: string) {
    // const patientChecks = ["patients list", "patient list", "patient's list"];
    // const consultationChecks = ['consultations details', 'consultation details'];
    // const transcriptsCheck = ["transcripts", "transcript", "transcripts details", "transcript details"];
    // if (patientChecks.some((checks: string) => question.toLowerCase().includes(checks))) {
    //   this.inputMessage.nativeElement.value = "Provide me consultation details of this patient Id-" + Id;
    // } else if (consultationChecks.some((checks: string) => question.toLowerCase().includes(checks))) {
    //   this.inputMessage.nativeElement.value = "Provide me summary details of this patient Id-" + Id;
    // } else if (transcriptsCheck.some((checks: string) => question.toLowerCase().includes(checks))) {
    //   this.inputMessage.nativeElement.value = "Provide me transcript detail of this transcript Id-" + Id;
    // }
      this.inputMessage.nativeElement.value = question;

  }

  showUserResponse(userMessage: string, isFile: boolean = false) {
    let fileName = [];
    if (isFile && this.selectedFiles.length > 0) {
      fileName = this.selectedFiles.map((file: any) => file.name);
    }
    this.commonService.delayUserResponse().then(() => {
      this.chatMessage.push({
        type: 'question',
        message: userMessage,
        isFile: isFile,
        fileName: fileName,
      });
    });
  }

  showAIResponse(
    aiMessage: string,
    options?: Array<string>,
    isEditResponse: boolean = false
  ) {
    this.commonService.delayBotResponse().then(() => {
      this.chatMessage.push({
        type: 'answer',
        message: aiMessage,
        options: options || [],
        isEdit: false,
      });
    });
  }

  showAILoading() {
    this.commonService.delayBotResponse().then(() => {
      this.chatMessage.push({
        type: 'aiLoading',
        message: '',
      });
    });
  }

  showAISuccess(successMessage: string) {
    this.chatMessage.push({
      type: 'botSuccess',
      message: successMessage,
    });
  }

  showAIError(successMessage: string) {
    this.commonService.delayBotResponse().then(() => {
      this.chatMessage.push({
        type: 'botError',
        message: successMessage,
      });
    });
  }

  clearInputFields() {
    this.selectedFiles = [];
    this.selectedFileName = [];
    const inputElement = this.fileInput?.nativeElement as HTMLInputElement;
    if (inputElement) {
      inputElement.value = '';
    }
  }
  clearInput(): void {
    if (this.inputMessage) {
      this.inputMessage.nativeElement.value = '';
    }
  }
  deleteThread(data: any) {
    this.threads = this.threads.filter((t) => t.id !== data.id);
    this.askAIservice.deleteThread(data.id).subscribe(
      (response: any) => {
        if (response?.success) {
          this.threads = this.threads.filter((t) => t.id !== data.id);
          this.threadId = '';
          this.clearThread();
        }
      },
      (error: HttpErrorResponse) => {
        this.toasterService.error(error?.error?.message || error.error);
      }
    );
  }
  deleteSelectedFile(index: number) {
    this.selectedFiles.splice(index, 1);
    this.selectedFileName.splice(index, 1);
  }
  onSelectedCoronerReported(event: any): void {
    if (event.target.files && event.target.files.length > 0) {
      const newFiles = Array.from(event.target.files);
      this.selectedCoronerFile = [...this.selectedCoronerFile, ...newFiles];
    }
    event.target.value = '';
    this.createCoronerReport("Generate coroner's report");
  }
  onToggleChange(event: string) {
    this.clearInputFields();
    this.clearInput();
    this.chatMessages = [];
    this.selectedFiles = [];
    this.getToggledValue = event;
    if (this.getToggledValue === 'AskAI') {
      this.onlyGenerateQuery = true;
    } else {
      this.onlyGenerateQuery = false;
    }
  }

  enableQuery() {
    if (this.onlyGenerateQuery) {
      this.startNewThread();
    }
    this.onlyGenerateQuery = !this.onlyGenerateQuery;
  }

  checkResponseArray(data: any) {
    return Array.isArray(data);
  }

  removeThread(thread: any) {
    this.askAIservice.deleteThread(thread?.thread_id).subscribe({
      next: (response: any) => {
        if (response) {
        }
      },
      complete: () => {
        this.loadMessagesForThread();
      },
    });
  }
close(){
  ;
  this.modalRef.close(false);
}
  saveThreadMessage() {
    if (this.chatMessage.length) {
      this.chatMessage.forEach((message: any) => console.log(message));
      // this.askAIservice.saveThread(this.threadId, )
    }
  }
}
