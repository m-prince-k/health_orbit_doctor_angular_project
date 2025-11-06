import {
  ChangeDetectorRef,
  Component,
  ComponentRef,
  ElementRef,
  effect,
  inject,
  NgZone,
  OnInit,
  TemplateRef,
  viewChild,
  ViewChild,
} from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { DrPatientProfileComponent } from '../dr-patient-profile/dr.patient.profile.component';
import { DrPatientSessionComponent } from '../dr-patient-session/dr.patient.session.component';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import {
  Create_summary,
  Fetch_Conversation_Response,
  Generate_Summary_Response,
  Generate_transcript_Response,
  get_session_dataRespone,
  Optimize_Transcript_Response,
  saveSummaryResponse,
} from '../../shared/modal/newPayload.modal';
import { conversationOptions } from '../../shared/constant/options.modal';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { PatientService } from '../../shared/services/patient.service';
import { Subject, takeUntil } from 'rxjs';
import { MatCheckboxChange } from '@angular/material/checkbox';
import {
  MatDialog,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { formatDate, NgIf } from '@angular/common';
import { PatientFormComponent } from '../../shared/components/patient-form/patient-form.component';
import { PatientFormService } from '../../shared/components/patient-form/patient-form.service';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { CommonService } from '../../shared/services/common.service';
import { AuthService } from '../../shared/services/auth.service';
import { RecodingService } from '../../shared/services/recoding.service';
import similarity from 'compute-cosine-similarity';
import { ToasterService } from '../../shared/services/toaster.service';
import { WebSocketService } from '../../shared/services/web-socket-service.service';
import { DateService } from '../../shared/services/date.service';
import { RegenerateConfirmationComponent } from '../../shared/components/regenerate-confirmation/regenerate-confirmation.component';
import { AskAiService } from '../../shared/components/ask-ai/ask-ai.service';
import { SafeHTMLPipe } from '../../shared/pipe/safe-html.pipe';
import { CodesComponent } from './codes/codes.component';
import { TemplateService } from '../../template-management/template.service';
import { ProgressComponent } from '../../shared/components/progress/progress.component';
import { SkeletonLoaderComponent } from '../../shared/components/skeleton-loader/skeleton-loader.component';
import { FeedbackAndRatingComponent } from "../../shared/components/feedback-and-rating/feedback-and-rating.component";
import { MatRadioChange } from '@angular/material/radio';
import { SummaryComponent } from './summary/summary.component';
import { NotificationBannerComponent } from '../../shared/components/notification-banner/notification-banner.component';
import { NotificationBannerService } from '../../shared/services/notification-banner.service';
import { DoctorService } from '../../shared/services/doctor.service';
import { TranscriptionLimitResponse } from '../../shared/modal/transcription-limit.modal';
import { TranslationService } from '../../shared/services/translation.service';
import { ChunkedAudioRecordingService } from '../../shared/services/chunked-audio-recording.service';
import { AudioWebSocketService } from '../../shared/services/audio-websocket.service';
import { AuditTrackingService } from '../../audit-tracking/service/audit-tracking.service';

export interface uppendValue {
  summary: string;
  mcd_codes: string;
  note: string;
  transcript: string;
  edited_summary: string
  optimized_transcript: string;
  report_url: string;
  file_url: string;
}
@Component({
  selector: 'app-dr-home',
  imports: [
    SharedModule,
    DrPatientSessionComponent,
    DrPatientProfileComponent,
    PatientFormComponent,
    MatDialogModule,
    SummaryComponent,
    CodesComponent,
    ProgressComponent,
    SkeletonLoaderComponent,
    FeedbackAndRatingComponent,
    NotificationBannerComponent
  ],
  templateUrl: './dr.new.conversation.component.html',
  styleUrl: './dr.new.conversation.component.scss',
})
export class DrNewConversationComponent implements OnInit {
  currentNote: string = '';
  modalRef!: MatDialogRef<any>;
  @ViewChild('openAddNote', { static: true })
  openAddNote!: TemplateRef<any>;
  sessionList: any[] = [];
  templateList: any[] = [];
  templateListBackup: any[] = [];
  quickTemplateSelection: any[] = [];
  selectedSessionList: any[] = [];
  selectedTemplateList: any[] = [];
  selectedTemplateId: string = '';
  errors: any[] = [];
  summaryDataList: string[] = ['Summary', 'ICD-10 Code'];
  CPTCodes: [] = [];
  ICDCodes: [] = [];
  snowMedCode: [] = [];
  tableColumn = ['Code', 'Description'];
  isTranscriptGenerated: boolean = false;
  summaryToggaled: boolean = false;
  transcriptToggaled: boolean = false;
  is_summary_available: boolean = false;
  is_addNote: boolean = false;
  isPlaying: boolean = false;
  isCitationOff: boolean = false;
  isreferralLetter: boolean = false;
  isSummaryEditable: boolean = false;
  isOptimizeTranscriptEditable: boolean = false;
  isUserClicked: boolean = false;
  isHasError: boolean = false;
  isAudioAdded: boolean = false;
  isProseSelected: boolean = false;
  isFeedBackShow: boolean = false;
  feedbackData: boolean = false;
  currentErrorIndex: number = 0;
  proseTemplateId!: number;
  transcripttion_id!: number;
  conversationType!: number;
  totalError!: number;
  transcriptOption: string = 'original';
  selectedSummary: string = 'Summary';
  transcript_value: string = '';
  transcriptValue: string = '';
  summaryDataValue: Array<{ primary_key: string, value: string[] | any[] }> | null = [];
  backupSummaryData: Array<{ primary_key: string, value: string[] | any[] }> | null = [];
  backupOptimizeData!: any;
  notesValue: string = '';
  notesInputValue: string = '';
  currentTime: string = new Date().toISOString();
  report_url: string = '';
  file_url: string = '';
  downloadableFileUrl!: any | null | undefined;
  optimiseTranscriptValue: any;
  optimizeTranscriptBackup: any;
  selectedSession: any;
  currentSummary: any;
  patientData: any = {};
  doctorData: any = {};
  consultationData: any = [];
  currentConsultation: any;
  selectedPrompt: string = '';
  retryTranscriptPayload!: any;
  pagination: any = {
    search_key: '',
    search_column: '',
    page: 1,
    per_page: 10,
  };
  socketRetryCount: number = 0;
  maxSocketRetryCount: number = 3;
  audioTImeOut!: any;
  audioFetchRetryCount: number = 0;
  maxAudioFetchRetryCount: number = 5;

  @ViewChild('CreateSummaryToolbarModel', { static: true }) CreateSummaryToolbarModel!: TemplateRef<any>;
  @ViewChild('highlightboxWrapper') highlightboxWrapper!: ElementRef;
  @ViewChild('audioPlayer') audioPlayer!: ElementRef;
  @ViewChild('editPatientModal', { static: true }) editForm!: TemplateRef<any>;
  @ViewChild('editSummaryModal', { static: true }) editSummaryModal!: TemplateRef<any>;
  @ViewChild('feedbackForm', { static: true }) feedbackForm!: TemplateRef<any>;
  @ViewChild('editoptimizeTranscript', { static: true }) editoptimizeTranscript!: TemplateRef<any>;
  @ViewChild('progressstepper') progressComponent!: ProgressComponent;
  @ViewChild('patientSession') patientSession!: DrPatientSessionComponent;
  @ViewChild('transcriptLimitModal', { static: true }) transcriptLimitModal!: TemplateRef<any>;

  private $destroy = new Subject<void>();
  dialogRef!: MatDialogRef<TemplateRef<any>>;
  optimized_transcrip_value: SafeHtml | any;



  domSanitizer = inject(DomSanitizer);
  changeDetectionRef = inject(ChangeDetectorRef);
  patientFormService = inject(PatientFormService);
  commonService = inject(CommonService);
  authService = inject(AuthService);
  recordingService = inject(RecodingService);
  dateService = inject(DateService);
  askAiService = inject(AskAiService);
  templeteService = inject(TemplateService);
  notificationBannerService = inject(NotificationBannerService);
  doctorService = inject(DoctorService);
  translationService = inject(TranslationService);
  chunkRecordingService = inject(ChunkedAudioRecordingService);
  audioWebSocketService = inject(AudioWebSocketService);
  logService = inject(AuditTrackingService)


  collapse_btn: boolean = false;
  private destroy$: Subject<void> = new Subject<void>();
  optimizeTranscriptFailed = false;
  retryCount = 1;
  showIndex!: number;
  citaitonHighlightArray: Array<{
    summary: string;
    optimizeTranscript: string[];
  }> = [];
  isCitaionHighlightReady: boolean = false;
  symptomsArray: string[] = [];
  selectedPromptId!: number;
  referralLetterData: { primary_key: string, value: string } | null = null;
  taskStatus: string | null = null;
  taskResult: string | null = null;
  medicalHistory: any;
  hideNotesButton: boolean = true;
  private taskId = 'example-task-id';
  private documentId = '';
  private isTaskCompleted = false;
  isAudioRecordedBackup!: File;
  hideNotesForm: boolean = false;
  originalNotesValue: string = '';
  tempNotesValue: string = '';
  session_id: any;

  socketErrorCount: number = 0
  maxSocketErrorCount: number = 2;

  private typingQueue: string[] = [];
  private isTyping = false;
  private totalTypedText = '';
  private containerEl: HTMLElement | null = null;
  private cursorEl: HTMLElement | null = null;
  private typingTimeout: any;
  constructor(
    private wsService: WebSocketService,
    private modalService: MatDialog,
    private patientService: PatientService,
    private conversationService: ConversationService,
    private toasterService: ToasterService,
    private encryptionService: EncryptionService,
    private ngZone: NgZone,
    private route: ActivatedRoute
  ) {

    // NEW: Monitor transcription status updates
    effect(() => {
      try {
        const statusUpdate = this.audioWebSocketService.transcriptionStatus$();
        if (statusUpdate?.status === 'completed') {
          this.chunkRecordingService.singalToRunAPI.update(() => true);
          this.chunkRecordingService.isProcessingStart.update(() => false);
        }
      } catch (error) {
        console.error('[NewConversation] Error in transcription status effect:', error);
      }
    });

    effect(() => {
      try {
        const stopRecording = this.recordingService.stopRecording$();
        const audioBlob = this.recordingService.audioBlob$();
        const isTranscriptCompleted = this.chunkRecordingService.singalToRunAPI();
        const isChunkRecordingEnable = this.recordingService.useChunkedRecording$();
        const isProcessingStart = this.chunkRecordingService.isProcessingStart();
        const audioWebSocketError = this.audioWebSocketService.socketError$();

        if (isChunkRecordingEnable) {
          if (audioWebSocketError) {
            const combineChunkArray = this.chunkRecordingService.combineChunkArray();
            const session_id = this.chunkRecordingService.sessionId();

            if (!combineChunkArray || combineChunkArray.length === 0) {
              console.warn('[NewConversation] No chunk data available for fallback');
              return;
            }


            const audioFile = new File(combineChunkArray, 'chunkAudioFile_' + session_id + '.mp3', { type: 'audio/mpeg' });
            // Safe access to ViewChild
            if (this.progressComponent) {
              this.progressComponent.setStepStatus(0, { active: false, completed: true, error: false });
            }

            this.checkTranscriptionRestriction(audioFile, false);
          } else {
            if (isProcessingStart) {
              // Unsubscribe previous subscription if exists to prevent memory leaks
              const sessionId = this.route.snapshot.params['id'];
              if (!sessionId) {
                console.warn('[NewConversation] No session ID available for recording stop');
                return;
              }

              this.logService.recordingStop({
                session_id: sessionId,
                stop_time: this.chunkRecordingService.recordingTime$()
              }).pipe(takeUntil(this.destroy$)).subscribe({
                error: (error: HttpErrorResponse) => {
                  if (error?.status === 0) {
                    const combineChunkArray = this.chunkRecordingService.combineChunkArray();
                    const session_id = this.chunkRecordingService.sessionId();

                    if (!combineChunkArray || combineChunkArray.length === 0) {
                      console.warn('[NewConversation] No chunk data available for fallback');
                      return;
                    }
                    const audioFile = new File(combineChunkArray, 'chunkAudioFile' + '.mp3', { type: 'audio/mpeg' });
                    this.showDownloadAudio(audioFile);
                  }
                }
              });

              this.notificationBannerService.showNotification({
                title: 'In Progress',
                message: 'Your audio is processing, Please wait.',
              });

              this.transcriptOption = 'original';
              this.commonService.hideLoader();
              this.conversationService.isTranslate.update((prevValue) => prevValue = false);
              this.isTranscriptGenerated = true;
              this.retryCount = 2;
              this.transcript_value = '';
              this.optimized_transcrip_value = '';
              this.summaryDataValue = null;
              this.summaryToggaled = false;
              this.transcriptToggaled = false;
              this.sessionList = [];
              this.is_summary_available = false;

              // Safe access to ViewChild
              if (this.progressComponent) {
                this.progressComponent.setStepStatus(0, { active: true, completed: false, error: false });
                this.progressComponent.setStepStatus(1, { active: false, completed: false, error: false });
              }
            } else if (isTranscriptCompleted) {
              const combineChunkArray = this.chunkRecordingService.combineChunkArray();
              const session_id = this.chunkRecordingService.sessionId();

              if (!combineChunkArray || combineChunkArray.length === 0) {
                console.warn('[NewConversation] No chunk data available for transcript completion');
                return;
              }


              const audioFile = new File(combineChunkArray, 'chunkAudioFile_' + session_id + '.mp3', { type: 'audio/mpeg' });

              // Safe access to ViewChild
              if (this.progressComponent) {
                this.progressComponent.setStepStatus(0, { active: false, completed: true, error: false });
              }

              this.checkTranscriptionRestriction(audioFile, isTranscriptCompleted);
            }
          }
        } else {
          if (stopRecording && audioBlob) {
            this.isAudioRecordedBackup = audioBlob;

            // Safe access to ViewChild - moved to ngAfterViewInit would be better
            // but keeping here for now with null check
            if (this.patientSession) {
              this.patientSession.startRecord = true;
            }

            this.checkTranscriptionRestriction(audioBlob);

            if (this.progressComponent) {
              this.progressComponent.setStepStatus(0, { title: 'Audio', active: false, completed: true, error: false });
            }
          }
        }
      } catch (error) {
        console.error('[NewConversation] Error in main recording effect:', error);
      }
    });

    effect(() => {
      try {
        const isGenerateTranscriptResponse = this.conversationService.isGenerateTranscriptResponse$();
        const isSocketTranscriptResponse = this.conversationService.isSocketTranscriptResponse$();
        if (isGenerateTranscriptResponse && isSocketTranscriptResponse) {
          this.fetchTaskDetails("Success", this.isAudioRecordedBackup, false);
        }
      } catch (error) {
        console.error('[NewConversation] Error in transcript response effect:', error);
      }
    });
  }

  checkTranscriptionRestriction(audioBlob: File, isRecordingMethod: boolean = false,) {
    this.commonService.checkTranscriptionRestriction().subscribe({
      next: (response: TranscriptionLimitResponse) => {
        if (response?.status === 200) {
          if (isRecordingMethod) {
            this.notificationBannerService.showNotification({
              title: 'In Progress',
              message: 'Transcript is being generated.',
            });
            this.transcriptOption = 'original';
            this.commonService.hideLoader();
            this.conversationService.isTranslate.update((prevValue) => prevValue = false);
            this.progressComponent.setStepStatus(1, { active: true, completed: false, error: false });
            this.isTranscriptGenerated = true;
            this.retryCount = 2;
            this.transcript_value = '';
            this.optimized_transcrip_value = '';
            this.summaryDataValue = null;
            this.summaryToggaled = false;
            this.transcriptToggaled = false;
            this.sessionList = [];
            this.is_summary_available = false;

            this.directGenerateTranscriptToSummary(audioBlob, false, false);
          } else {
            this.checkHyper4Upload(audioBlob, this.encryptionService.getDecryptedData('userData').id, audioBlob.name, false, false);
          }
        }
      },
      error: (error: HttpErrorResponse) => {
        if (error?.status === 429) {
          this.modalService.open(this.transcriptLimitModal, {
            disableClose: true,
            width: '550px',
            panelClass: 'custom-modal'
          });
          this.showDownloadAudio(audioBlob);
        }
      }
    })
  }

  ngOnInit(): void {
    this.conversationService.isTranslate.update((prevValue) => prevValue = true);
    this.askAiService.askAIContext$.update((prevValue) => prevValue = this.askAiService.context.patientContext);
    this.askAiService.isTabEnable$.update((prevValue) => prevValue = true);
    this.askAiService.isOnlyQueryEnable.update((prevValue) => prevValue = false);
    this.recordingService.audioBlob$.update((preValue) => preValue = undefined);
    this.chunkRecordingService.combineChunkArray.update(() => []);
    this.chunkRecordingService.singalToRunAPI.update(() => false);
    this.audioWebSocketService.transcriptionStatus$.update(() => null);
    this.chunkRecordingService.sessionId.update(() => '');
    this.recordingService.useChunkedRecording$.update(() => true);
    this.audioWebSocketService.clearSocketError();
    this.callOnInit();
    window.addEventListener('offline', () => {
      this.toasterService.showToaster({
        title: 'Error',
        message: 'Internet is not connected'
      }, 'error-light')
    });
    this.currentTime = this.dateService.formatToFullDateWithTime(new Date().toISOString());
    if (this.wsService.socket && this.wsService.socket.connected) {
      this.wsService.closeWebSocket();
    }

  }


  checkSteps(currentStep: string) {
    if (currentStep === 'Summary') {
      if (this.summaryDataValue) {
        this.summaryToggaled = true;
        this.transcriptToggaled = true;
      } else {
        this.Generate_Summary(this.isAudioRecordedBackup, false, false, true);
      }
    } else if (currentStep === 'Transcript' && this.transcript_value) {
      this.isTranscriptGenerated = true;
      this.summaryToggaled = false;
      this.transcriptToggaled = false;
      this.transcriptOption = 'original';
    } else if (currentStep === 'Optimize Transcript' && this.optimized_transcrip_value) {
      this.isTranscriptGenerated = true;
      this.summaryToggaled = false;
      this.transcriptToggaled = false;
      this.transcriptOption = 'optimised'
    }
  }


  getSelectedTemplate(event: MatRadioChange) {
    if (event.value === 'prose') {
      this.isProseSelected = true;
      this.templateList.forEach((template: any) => template.selected = false);
    } else {
      this.isProseSelected = false;
    }
  }
  getSelectedTemp(selectedTemplete: string) {
    this.selectedPromptId = +selectedTemplete;
    localStorage.setItem('lastselectedPrompt', this.selectedPromptId.toString());

  }


  selectQuickTemplate(quickTemplateId: string) {
    this.selectedPromptId = +quickTemplateId;
    localStorage.setItem('lastselectedPrompt', this.selectedPromptId.toString());
  }

  showDetail(event: any) {
    this.isCitationOff = false;
    this.recordingService.audioBlob$.update((preValue) => preValue = undefined);
    this.doctorData.name = event?.created_by?.full_name;
    this.doctorData.spaciality = event?.created_by?.specialities.map(
      (specialization: any) => ({ name: specialization?.name })
    );

    if (event?.sessions?.length) {
      this.sessionList = event?.sessions;
      this.selectedPrompt = this.sessionList[0]?.prompt;
      this.symptomsArray =
        this.sessionList.map((session: any) => session?.symptoms)[0] &&
        this.sessionList.map((session: any) => session?.symptoms)[0].split(',');
      this.selectedSession = this.sessionList[0];
      this.taskId = this.selectedSession?.task_id;
      this.appendData(event?.sessions[0]);
      if (this.selectedSession?.optimized_transcript) {
        this.optimizeTranscriptFailed = false;
      } else {
        this.optimizeTranscriptFailed = true;
      }
    } else {
      this.is_summary_available = false;
      this.isTranscriptGenerated = false;
    }
  }

  appendData(data: uppendValue) {
    if (data) {

      // first process audio file url
      this.update_file_url(data?.file_url);
      //  process report url
      this.update_report_url(data?.report_url);
      //  process transcript
      this.update_transcript(data?.transcript, data?.file_url);
      //  process optimize transcrip
      this.update_optimized_transcript(data?.optimized_transcript, false);
      // process summary
      this.update_summary(data);
      // process codes
      this.update_codes(data?.mcd_codes);
      // process notes
      this.update_note(data?.note);
    }

  }
  checkObject(target: any) {
    return typeof (target) === 'object';
  }

  checkArray(taregt: any) {
    return Array.isArray(taregt)
  }

  update_summary(data: any) {
    const showSummary = () => {
      this.is_summary_available = true;
      this.summaryToggaled = true;
      // this.collapse_btn = true;
      this.collapse_btn = false;
      this.transcriptToggaled = true;
      this.ShowTranscript();
    }

    const hideSummary = () => {
      this.is_summary_available = false;
      this.summaryToggaled = false;
      this.transcriptToggaled = false;
    }

    const showUnexpectedError = () => {
      this.toasterService.showToaster({
        title: "Unexpected Error",
        message: 'An unexpected issue occurred while processing the AI response. Please try again.'
      }, 'error-light');
      hideSummary();
    }
    this.summaryDataValue = null;
    if (data?.edited_summary) {
      try {
        this.summaryDataValue = this.commonService.handleAIResponse(data?.edited_summary);
        if (this.summaryDataValue) {
          this.removeHighlightAfterSummary();
          setTimeout(() => this.removeExistingHighlights(), 0);
          showSummary();
          this.isAudioAdded = false;
          this.changeDetectionRef.detectChanges();
        }
      } catch (error) {
        showUnexpectedError();
        this.progressComponent.setStepStatus(2, { active: false, completed: false, error: true });
      }

    } else if (data?.summary) {
      const originalSummary = data?.summary;
      try {
        const parsedSummary = this.commonService.handleAIResponse(originalSummary);
        if (parsedSummary) {
          this.summaryDataValue = parsedSummary;
          this.removeHighlightAfterSummary();
          setTimeout(() => this.removeExistingHighlights(), 0);
          showSummary();
          this.isAudioAdded = false;
          this.changeDetectionRef.detectChanges();
        }
      } catch (error) {
        showUnexpectedError();
        this.progressComponent.setStepStatus(2, { active: false, completed: false, error: true });
      }
    } else {
      this.is_summary_available = false;
      this.summaryToggaled = false;
      this.transcriptToggaled = false;
    }
  }

  update_codes(codes: string) {
    if (codes) {
      this.ICDCodes = [];
      this.CPTCodes = [];
      this.snowMedCode = [];
      const icd = JSON.parse(codes)?.icd?.value;
      const cpt = JSON.parse(codes)?.cpt?.value;
      const snomed = JSON.parse(codes)?.snomed?.value;
      icd ? this.ICDCodes = icd : [];
      cpt ? this.CPTCodes = cpt : [];
      snomed ? this.snowMedCode = snomed : [];
    }
  }

  update_transcript(transcript: string, fileURL?: string) {
    if ((transcript && fileURL) || (transcript && !fileURL)) {
      this.transcript_value = transcript;
      this.isTranscriptGenerated = true;
      this.transcriptToggaled = false;
      // this.collapse_btn = true;
      this.collapse_btn = false;

      this.progressComponent.setStepStatus(1, { active: false, completed: true, error: false });
      this.recordingService.audioBlob$.set(undefined);
      this.notificationBannerService.hideNotification();
    } else if (!transcript) {
      this.transcript_value = 'The audio file appears to be either corrupted or contains complete silence, which is why no transcript was generated.';
      this.isTranscriptGenerated = true;
      this.transcriptToggaled = false;
      // this.collapse_btn = true;
      this.collapse_btn = false;
      this.optimized_transcrip_value = '';
      this.progressComponent.setStepStatus(1, { active: false, completed: true, error: false });
      this.recordingService.audioBlob$.set(undefined);
      this.notificationBannerService.hideNotification();
    }
    else {
      this.transcript_value = '';
      this.transcriptToggaled = false;
      this.collapse_btn = false;
      this.isTranscriptGenerated = false;
      this.notificationBannerService.hideNotification();

    }
  }


  saveOptimizeTranscript(optimize_transcript: Array<{ start: string, text: string }> | undefined) {
    if (!optimize_transcript) return;
    const payload = {
      transcription_id: this.transcripttion_id || this.selectedSession?.transcription_id,
      optimized_transcript: JSON.stringify({
        OptimizedTranscription: optimize_transcript
      })
    }
    this.conversationService.saveOptimizeTranscript(payload).subscribe({
      next: (response: any) => {
        if (response && response?.status === 200) {
          if (response?.data?.optimized_transcript) {
            this.toasterService.showToaster({
              title: "Success",
              message: 'Optimized Transcript saved successfully',
            }, 'success-light');
            this.optimizeTranscriptBackup =
              response?.data?.optimized_transcript;
            if (this.optimized_transcrip_value) {
              this.optimized_transcrip_value = [];
              this.update_optimized_transcript(response?.data?.optimized_transcript, false);
            }
            this.optimizeTranscriptFailed = false;
            this.sessionList[this.sessionList.length - 1].selected = true
          } else {
            this.optimizeTranscriptFailed = true;
          }
          if (this.dialogRef) {
            this.dialogRef.close();
          }
        }

      },
      error: (error: HttpErrorResponse) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error.error || error.error.message,
        }, 'error-light');
      }
    })
  }

  update_optimized_transcript(optimized_transcript_input: string, isSave: boolean) {
    let formatedResponse;
    if (optimized_transcript_input) {
      this.optimizeTranscriptBackup = optimized_transcript_input;
      try {
        const optimized_transcript = JSON.parse(optimized_transcript_input);
        const optimized_transcript_array = optimized_transcript["OptimizedTranscription"];
        if (optimized_transcript_array.length) {
          let data = optimized_transcript_array.map((data: { start: string, text: string, speaker?: string }) => {
            if ("speaker" in data) {
              return {
                start: data.start,
                text: data.speaker ? data.speaker + ": " + data.text : data.text
              }
            } else {
              return {
                start: data.start,
                text: data.text
              }
            }
          });
          formatedResponse = {
            JSONText: optimized_transcript["JSONText"],
            OptimizedTranscription: data
          }
        }
        this.conversationType = Array.isArray(
          optimized_transcript?.OptimizedTranscription
        )
          ? 2
          : 1;
        if (this.conversationType === 1 || this.conversationType === 2) {
          this.transcriptOption = 'optimised';
          this.highlightTranscriptArrayErrors(this.transcriptValue, formatedResponse).then((modifiedTranscript: Array<{ start: string; text: string }>) => {
            this.optimized_transcrip_value = modifiedTranscript.map((item: { start: string; text: string }) => {
              return {
                start: this.commonService.processCitations(item.start),
                text: this.domSanitizer.bypassSecurityTrustHtml(item.text),
              };
            }
            );
            if (isSave) {
              let parsedOptimizeTranscript = this.commonService.parseOptimizeTranscriptForSave(this.optimized_transcrip_value);
              this.saveOptimizeTranscript(parsedOptimizeTranscript);
            }
            this.backupOptimizeData = this.commonService.parseOptimizeTranscriptForSave(this.optimized_transcrip_value);
          }).then(() => {
            this.isFeedBackShow = true;
            this.transcriptOption = 'optimised';
            this.changeDetectionRef.detectChanges();
            this.addErrorEventListeners();
          });
        }
        const defaultTemplate =
          this.encryptionService.getDecryptedData('defaultTemplate');
        if (defaultTemplate) {
          this.templateList = this.templateList.map((template: any) => {
            if (template?.key === defaultTemplate) {
              return { ...template, selected: true };
            }
            return { ...template };
          });
        }
      } catch (error) {
        this.toasterService.showToaster({
          title: 'Error',
          message: 'Unexpected error occurs while generating optimize transcript.'
        }, 'error-light')
        this.optimized_transcrip_value = '';

      }
    } else {
      this.optimized_transcrip_value = '';
    }
  }

  update_report_url(report_url: string) {
    if (report_url) {
      this.report_url = report_url;
    } else {
      this.report_url = '';
    }
  }

  update_file_url(file_url: string) {
    this.file_url = '';
    if (file_url) {
      clearTimeout(this.audioTImeOut);
      this.file_url = file_url;
      this.isAudioAdded = true;
      setTimeout(() => {
        this.progressComponent.setStepStatus(0, { active: false, completed: true, error: false });
      }, 0);
      if (this.audioPlayer?.nativeElement) {
        this.audioPlayer.nativeElement.load();
      }
      this.commonService.convertFileObjectFromUrl(this.file_url).then((data) => {
        if (data) {
          this.retryTranscriptPayload = data;
          this.isAudioRecordedBackup = data;
          this.changeDetectionRef.detectChanges();
        }
      });
      this.changeDetectionRef.detectChanges();
    } else {
      this.audioTImeOut = setTimeout(() => {
        this.audioFetchRetryCount++;
        if(this.audioFetchRetryCount < this.maxAudioFetchRetryCount){
          this.fetchAudioUrl();
        }
      }, 5000)
    }
  }

  retryTranscript() {
    this.modalService.open(RegenerateConfirmationComponent, {
      panelClass: 'regenerateModal',
      width: '550px',
      data: { type: "transcript" }
    }).afterClosed().subscribe({
      next: (isRetry: boolean) => {
        if (isRetry) {
          if (this.retryTranscriptPayload) {
            this.socketErrorCount = 0;
            this.socketRetryCount = 0;
            this.isAudioAdded = true;
            this.isCitationOff = false;
            this.transcriptOption = 'original';
            this.transcript_value = '';
            this.optimized_transcrip_value = '';
            this.summaryDataValue = null;
            this.summaryToggaled = false;
            this.is_summary_available = false;
            this.progressComponent.setStepStatus(0, { active: false, completed: true, error: false });
            this.progressComponent.setStepStatus(1, { active: true, completed: false, error: false });
            this.progressComponent.setStepStatus(2, { active: false, completed: false, error: false });
            this.checkTranscriptionRestriction(this.isAudioRecordedBackup);
          }
        }
      }
    });
  }

  isFileUploadedOrRecorded(isAudioAdded: boolean) {
    if (isAudioAdded) {
      this.isAudioAdded = isAudioAdded;
      setTimeout(() => this.progressComponent.setStepStatus(0, { active: false, completed: true, error: false }), 0)
    }
  }



  checkAudioRecorded(isAudioRecorded: any, isRetry: boolean, isFallBack: boolean) {
    if (!(isAudioRecorded instanceof File)) {
      return;
    }

    if (!navigator.onLine) {
      this.toasterService.showToaster({
        title: 'Internet Connection',
        message: 'Check your network connection.',
      }, 'error-light');
      return;
    }
    if (isRetry && isFallBack) {
      this.checkTranscriptionRestriction(isAudioRecorded);

    } else {
      this.Generate_Summary(isAudioRecorded, isRetry, isFallBack, false);
    }
  }

  directGenerateTranscriptToSummary(isAudioRecorded: File, isRetry: boolean, isFallBack: boolean) {
    this.prepareTranscriptPayload(isAudioRecorded, isRetry);

    const formData = this.buildFormData(isAudioRecorded, isRetry, isFallBack);

    this.notificationBannerService.showNotification({
      title: 'In Progress',
      message: 'Transcript is being generated.',
    })
    this.conversationService.isTranslate.update((prevValue) => prevValue = false);
    this.progressComponent.setStepStatus(1, { active: true, completed: false, error: false });
    this.isTranscriptGenerated = true;
    this.retryCount = 2;
    this.transcript_value = '';
    this.optimized_transcrip_value = '';
    this.summaryDataValue = null;
    this.summaryToggaled = false;
    this.transcriptToggaled = false;
    this.sessionList = [];
    this.is_summary_available = false;
    this.conversationService.generateTranscript(formData)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: Generate_transcript_Response | any) => {

          this.taskId = response?.task_id;
          const modalType = response?.model_type;
          this.conversationService.isGenerateTranscriptResponse$.update(() => true);
          if (this.taskId) {
            if (this.recordingService.useChunkedRecording$()) {
              this.conversationService.isSocketTranscriptResponse$.update(() => true);
            } else {
              this.conversationService.uploadFileAfterTranscript({ audio_file: isAudioRecorded, task_id: this.recordingService.useChunkedRecording$() ? this.chunkRecordingService.sessionId() : this.documentId }).subscribe();
            }
          } else {
            this.handleTranscriptResponse(response, isAudioRecorded);
          }
        },
        error: (error: HttpErrorResponse) => this.handleTranscriptError(error, isAudioRecorded),
        complete: () => {
          this.optimized_transcrip_value = '';
        },
      });
  }

  private prepareTranscriptPayload(isAudioRecorded: File, isRetry: boolean): void {
    this.retryTranscriptPayload = isAudioRecorded;
    this.transcriptOption = 'original';

    if (this.summaryToggaled) {
      this.summaryToggaled = false;
      this.summaryDataValue = null;
    }

    this.is_addNote = false;
    this.notesValue = '';

    if (isRetry) {
      this.conversationService.startNewSession$.update(() => '0');
    }
  }

  private buildFormData(isAudioRecorded: File, isRetry: boolean, isFallBack: boolean): FormData {
    const formData = new FormData();

    if (isFallBack) {
      formData.append('fallback', '1');
    }

    formData.append('session_type', isRetry ? '1' : this.getSessionType());
    if (this.getDecryptedData('session_type') !== conversationOptions.Start_New_Conversation) {
      formData.append('session_model_id', this.getDecryptedData('last_session_modal_id'));
    }
    formData.append('type_id', '1');
    formData.append('uuid', this.route.snapshot.params['id']);
    formData.append('language', this.conversationService.selectedLangugae());
    formData.append('language_codes', this.conversationService.selectedLangugae());
    if (this.recordingService.useChunkedRecording$()) {
      formData.append('task_id', this.chunkRecordingService.sessionId());
    } else {
      formData.append('task_id', this.documentId)

    }
    formData.append('is_starting_new_transcription_session', this.conversationService.startNewSession$());

    if (this.getDecryptedData('session_type') !== conversationOptions.Start_New_Conversation) {
      const lastConsultationId = this.getDecryptedData('last_consultation_id');
      if (lastConsultationId) {
        formData.append('last_consultation_id', lastConsultationId);
      }
    }
    return formData;
  }

  private getSessionType(): string {
    return this.getDecryptedData('session_type') === conversationOptions.Start_New_Conversation ? '1' : '2';
  }

  private getDecryptedData(key: string): string {
    return this.encryptionService.getDecryptedData(key);
  }

  private handleTranscriptResponse(response: Generate_transcript_Response, isAudioRecorded: File): void {
    ;
    if (response.status === 200) {
      this.handleSuccessfulTranscript(response);
    } else if (response.status === 500) {
      this.toasterService.showToaster({
        title: 'Error',
        message: response.message,
      }, 'error-light');
      this.progressComponent.setStepStatus(1, { active: false, completed: false, error: true })
      this.showDownloadAudio(isAudioRecorded, response.message);
    }
  }

  private handleTranscriptError(error: HttpErrorResponse, isAudioRecorded: File): void {
    // this.commonService.hideLoader();
    this.notificationBannerService.hideNotification();
    if (error.status === 500) {
      if (this.socketErrorCount < this.maxSocketErrorCount) {
        this.checkAudioRecorded(isAudioRecorded, true, false);
      } else {
        this.progressComponent.setStepStatus(1, { active: false, completed: false, error: true });
        this.showDownloadAudio(isAudioRecorded, error.error.message || error.message);
        this.socketErrorCount = 0;
      }
    } else {
      this.progressComponent.setStepStatus(1, { active: false, completed: false, error: true })
      if (error?.message.includes('net::ERR_INTERNET_DISCONNECTED')) {
        this.showDownloadAudio(isAudioRecorded, error.message);
      } else {
        this.showDownloadAudio(isAudioRecorded, error.error.message || error.message);
      }
    }
  }

  private handleSuccessfulTranscript(response: Generate_transcript_Response): void {
    const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
    localStorage.setItem('session_type', encryptSession);
    this.recordingService.audioBlob$.update((prev) => prev = undefined);
    let sessionModalId = response?.data?.consultations?.sessions[response?.data?.consultations?.sessions.length - 1]?.id;
    const encryptedSessionModalId = this.encryptionService.encrypt(sessionModalId);
    localStorage.setItem('last_session_modal_id', encryptedSessionModalId);
    this.toasterService.showToaster({
      title: 'Success',
      message: 'Transcript generated successfully.',
    }, 'success-light');
    this.isHasError = response?.data?.has_error;
    this.updateTranscriptData(response);
    this.Create();
  }

  private updateTranscriptData(response: Generate_transcript_Response): void {
    if (response?.data?.transcript) {
      this.progressComponent.setStepStatus(1, { active: false, completed: true, error: false });
    }
    this.update_transcript(response?.data?.transcript, response?.data?.file_url);
    this.update_file_url(response?.data?.file_url);
    this.transcripttion_id = response?.data?.id;
    if (this.consultationData.length > 0) {
      this.consultationData.shift();
      this.consultationData.unshift(response?.data?.consultations);
    } else {
      this.consultationData.unshift(response?.data?.consultations);
    }

    this.sessionList = response?.data?.consultations?.sessions.sort((a: any, b: any) => a.id - b.id)
      .map((session: any) => ({
        ...session,
        created_at: this.dateService.formatToFullDateWithTime(session?.created_at),
      }));


    this.sessionList[this.sessionList.length - 1].selected = true;


    this.symptomsArray = this.sessionList[0]?.symptoms?.split(',');
    this.askAiService.activeSessionId$.update((prevValue) => prevValue = this.sessionList[0]?.id);


    if (this.sessionList.length) {
      this.selectedSession = {
        ...this.sessionList[this.sessionList.length - 1],
        created_at: this.dateService.formatToFullDateWithTime(this.sessionList[this.sessionList.length - 1]?.created_at),
      };
      const encryptedSessioModalId = this.encryptionService.encrypt(this.selectedSession?.id);
      localStorage.setItem('last_session_modal_id', encryptedSessioModalId);
    }

    this.sessionList[this.sessionList.length - 1].selected = true;

    this.symptomsArray = this.sessionList[0]?.symptoms?.split(',');
    this.askAiService.activeSessionId$.update((prevValue) => prevValue = this.sessionList[0]?.id);
    this.is_summary_available = false;
    this.ngZone.run(() => {
      this.isTranscriptGenerated = true;
    });

    const lastConsultationId = this.encryptionService.encrypt(response?.data?.last_consultation_id);
    localStorage.setItem('last_consultation_id', lastConsultationId);
  }


  retryOptimizeTranscript() {
    this.modalService.open(RegenerateConfirmationComponent, {
      panelClass: 'regenerateModal',
      width: '550px',
      data: { type: "optimize" }
    }).afterClosed().subscribe({
      next: (isRetry: boolean) => {
        if (isRetry) {
          this.isCitationOff = false;
          this.isAudioAdded = true;
          this.transcriptOption = 'original';
          this.optimized_transcrip_value = '';
          this.summaryToggaled = false;
          this.optimizeTranscriptFailed = false;
          this.summaryDataValue = null;
          this.is_summary_available = false;
          this.handleOptimizeTranscript(true);
          this.progressComponent.setStepStatus(2, { active: false, completed: false, error: false });
        }
      }
    });
  }

  showDownloadAudio(AudioBlob: File, errorMessage: string = "Please try again") {
    // this.commonService.hideLoader();
    this.notificationBannerService.hideNotification();
    this.isTranscriptGenerated = false;
    this.downloadableFileUrl = AudioBlob;
    this.toasterService.showToaster({
      title: 'Error',
      message: errorMessage
    }, 'error-light')
  }

  handleOptimizeTranscript(isRetry: boolean = false) {
    if (+this.selectedSession?.id && this.transcripttion_id) {
      this.optimizeTranscriptFailed = false;
      this.retryCount++;
      this.toasterService.showToaster({
        title: "In Progress",
        message: 'Optimize Transcript is Generating',
      }, 'processing-light');
      this.isUserClicked = false;
      this.conversationService.optimiseTranscript({ session_model_id: +this.selectedSession?.id, transcription_id: this.transcripttion_id, }).subscribe({
        next: (response: Optimize_Transcript_Response) => {
          if (response && response?.status === 200) {
            if (response?.data?.optimized_transcript) {
              this.toasterService.showToaster({
                title: "Success",
                message: 'Optimized Transcript generated successfully',
              }, 'success-light');
              this.postPatientHistory();
              this.optimizeTranscriptBackup =
                response?.data?.optimized_transcript;
              this.update_optimized_transcript(
                response?.data?.optimized_transcript,
                true
              );
              this.optimizeTranscriptFailed = false;
              /**
              * PURPOSE: Fetch admin code generation permission settings for the doctor.
              * WHY: This GET API call retrieves the current admin settings for code generation permissions (such as which doctors, organizations, or global access is enabled) from the backend.
              * The response is used to determine and filter access or features in this component based on admin configuration.
              */
              this.doctorService.getApplicationSettingByKey('is_use_medical_codes').subscribe({
                next: (response: any) => {
                  if (response?.data?.is_use_medical_codes === true) {
                    this.generateCodes();
                  }
                },
                error: (err: any) => {
                }
              });
              if (!isRetry) {
                this.Create();
              }
            } else {
              this.optimizeTranscriptFailed = true;
            }
          }
        },
        error: (error: HttpErrorResponse) => {
          this.retryCount = 0;
          this.optimized_transcrip_value = '';
          this.optimizeTranscriptFailed = true;
          this.transcriptOption = 'original';
          this.changeDetectionRef.detectChanges();
          this.toasterService.showToaster({
            title: 'Error',
            message: error?.error?.message
          }, 'error-light');
        },
        complete: () => {
          this.transcriptOption = 'optimised';
          this.retryCount = 1;
          this.changeDetectionRef.detectChanges();

        },
      });
    } else {
      this.toasterService.showToaster({
        title: 'Error',
        message: 'Session model id and transcription id is required to optimize transcript'
      }, 'error-light')
    }
  }

  //============================= add or create summary model start ========================================

  cancelSummary() {
    this.closeModel(false);
    this.templateList = this.templateList?.map((data: any) => {
      return { ...data, selected: false };
    });
    this.sessionList = this.sessionList?.map((data: any) => {
      return { ...data, selected: false };
    });
  }

  isIndeterminate(): boolean {
    this.seletedData();
    if (this.sessionList.every((session) => session.selected)) {
      return false;
    } else {
      return this.sessionList.some((session) => session.selected);
    }
  }

  isAllChecked(): boolean {
    this.seletedData();
    return this.sessionList.every((session) => session.selected);
  }

  toggleAll(event: MatCheckboxChange) {
    this.sessionList.map((el: any) => {
      el.selected = event?.checked;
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
      this.templateList.map((el: any) => {
        el.selected = false;
      });
    }
    this.seletedData();
  }

  disabled_create(): boolean {
    if (!this.isProseSelected) {
      const selectedTemplateId = this.selectedPromptId;
      const lastSessionId = this.selectedSessionList.length;
      return !!selectedTemplateId;
    } else {
      const lastSessionId = this.selectedSessionList.length;
      return !!lastSessionId;
    }
  }


  dowanloadPdf() {
    this.conversationService.pdfTemplate(this.transcripttion_id || this.selectedSession?.transcription_id, this.selectedPromptId).subscribe({
      next: (response: any) => {
        if (response) {
        }
      }
    })
  }

  Create() {
    if (!this.disabled_create() && !this.isProseSelected) {
      this.toasterService.showToaster({
        message: "Please select template and recording to generate the summary."
      }, "info-light");
      return;
    } else if (!this.disabled_create() && this.isProseSelected) {
      this.toasterService.showToaster({
        message: "Please select recording to generate the summary."
      }, "info-light");
      return;
    }
    if (this.selectedSessionList.length >= 5) {
      this.isCitationOff = false;
      this.toasterService.showToaster({
        title: 'Error',
        message: 'Please select fewer sessions to generate the summary.'
      }, 'error-light')
      return;
    }
    const createSummaryPayload = () => {
      let payload = {};
      if (!this.isProseSelected) {
        payload = {
          prompt_id: this.selectedPromptId || localStorage.getItem('lastselectedPrompt'),
          session_model_id: this.sessionList[this.sessionList.length - 1].id,
          transcription_id: this.transcripttion_id || this.selectedSession?.transcription_id,
          selected_sessions: this.selectedSessionList.map(el => el?.id).join()
        }
      } else if (this.isProseSelected && this.proseTemplateId) {
        payload = {
          prompt_id: this.selectedPromptId || localStorage.getItem('lastselectedPrompt'),
          session_model_id: this.sessionList[this.sessionList.length - 1].id,
          transcription_id: this.transcripttion_id || this.selectedSession?.transcription_id,
          selected_sessions: this.selectedSessionList.map(el => el?.id).join()
        }
      }
      return payload;
    }
    const summaryPayload = createSummaryPayload();
    if (summaryPayload) {
      if (this.selectedPromptId) {
        localStorage.setItem('lastselectedPrompt', this.selectedPromptId.toString());
      }
      this.isreferralLetter = false;
      this.referralLetterData = null;
      this.toasterService.showToaster({
        title: "In Progress",
        message: 'Summary is Generating',
      }, 'info-light');
      this.progressComponent.setStepStatus(2, { active: true, completed: false, error: false });
      if (this.dialogRef) {
        this.dialogRef.close(true);
      }
      this.summaryDataValue = null;
      this.summaryToggaled = true;
      this.transcriptToggaled = true;
      this.conversationService.createSummary((summaryPayload as Create_summary)).pipe(takeUntil(this.destroy$)).subscribe({
        next: (res: Generate_Summary_Response) => {
          if (res) {
            if (res && res?.status === 200) {
              this.toasterService.showToaster({
                title: "Success",
                message: 'Summary generated successfully',
              }, 'success-light')
              this.currentSummary = res?.data?.summary;
              this.selectedPrompt = res?.data?.prompt;
              this.update_summary(res?.data);
              this.toggaleSummary();
              this.transcriptOption = 'optimised';
              this.update_report_url(res?.data?.report_url);
              this.update_file_url(res?.data?.file_url);
              this.dialogRef?.close(true);
              this.checkNotesstatus();
              this.processHighlightCitations();
              this.removeExistingHighlights();
            }
          }
        },
        error: (error: HttpErrorResponse) => {
          this.toasterService.showToaster({
            title: 'Error',
            message: error?.error?.message || error?.error
          }, 'error-light');
          this.is_summary_available = false;
          this.summaryToggaled = false;
          this.transcriptToggaled = false;
          this.progressComponent.setStepStatus(2, { active: false, completed: false, error: true });
        },
        complete: () => {
          this.hideSuggestionBox();
          this.summaryToggaled = true;
          this.removeHighlightAfterSummary();

        }
      });
    }




  }

  startWebSocketTask(taskId: string, isAudioRecorded: File, isRetry: boolean, isFallBack: boolean): void {
    // Ensure the WebSocket is initialized
    this.wsService.initializeWebSocketConnection();
    this.wsService.startTask(taskId, isFallBack);

    // Handle WebSocket errors
    this.wsService.onConnectError(() => {
      if (this.socketRetryCount === this.maxSocketRetryCount) {
        this.fetchTaskDetails(taskId, isAudioRecorded, isFallBack);
        this.socketRetryCount = 0;
      }
      this.socketRetryCount++;
    });

    this.wsService.onError((error) => {
      this.notificationBannerService.hideNotification();
      if (error?.status === 404 || error?.status === 500) {
        this.notificationBannerService.showNotification({
          title: "Thank you for your patience.",
          message: "Transcripts are typically processed within a minute on HealthOrbit, but this task is taking a little longer than usual. We're actively working on it and will notify you as soon as it's ready.",
        });
        if (this.socketErrorCount < this.maxSocketErrorCount) {
          setTimeout(() => {
            this.wsService.startTask(taskId, isFallBack);
          }, (Math.floor(Math.random() * 5) + 1) * 1000); // Retry after a random delay between 1 to 5 seconds
          this.socketErrorCount++;
        } else if (this.socketErrorCount === this.maxSocketErrorCount) {
          this.checkAudioRecorded(this.retryTranscriptPayload, true, true);
        }
      } else {
        this.wsService.closeWebSocket();
        this.showDownloadAudio(isAudioRecorded, error.message);
        this.toasterService.showToaster(
          {
            title: 'Error',
            message: error.message,
          },
          'error-light'
        );
      }
    });


    // Handle task status updates
    this.wsService.onTaskStatus((data) => this.handleTaskStatus(data, isAudioRecorded, isFallBack));
  }

  private processTypingQueue(): void {
    if (this.isTyping || this.typingQueue.length === 0) return;

    this.isTyping = true;
    const nextChunk = this.typingQueue.shift()!;
    const startIndex = this.totalTypedText.length;
    const endIndex = startIndex + nextChunk.length;

    this.totalTypedText += nextChunk;

    this.animateTextBySentence(nextChunk, () => {
      this.isTyping = false;
      this.processTypingQueue(); // Continue with next
    });
  }

  private animateTextBySentence(text: string, onComplete: () => void): void {
    if (!this.containerEl) {
      this.containerEl = document.querySelector('.Originaltranscript');
    }

    if (!this.containerEl) return;

    if (!this.cursorEl) {
      this.cursorEl = document.createElement('span');
      this.cursorEl.className = 'blinking-cursor';
      this.cursorEl.textContent = '|';
    }

    if (!this.containerEl.contains(this.cursorEl)) {
      this.containerEl.appendChild(this.cursorEl);
    }

    const sentences = text.match(/[^.?!…]+[.?!…]+(\s+|$)|[^.?!…]+$/g) || [];
    let index = 0;

    const typeSentence = () => {
      if (index < sentences.length) {
        const sentence = sentences[index].trim();
        if (sentence) {
          const span = document.createElement('span');
          span.textContent = sentence + ' ';
          this.cursorEl!.before(span);
        }
        index++;
        if (this.typingTimeout) clearTimeout(this.typingTimeout);
        this.typingTimeout = setTimeout(typeSentence, 120); // Adjust typing speed
        if (this.containerEl!.scrollHeight) {
          document.querySelector('.output-container')!.scrollTop = this.containerEl!.scrollHeight;
        }
      } else {
        onComplete();
      }
    };

    typeSentence();
  }

  // Separate function to handle task status updates
  private handleTaskStatus(data: any, isAudioRecorded: File, isFallBack: boolean): void {
    switch (data.status) {
      case "pending":
        this.notificationBannerService.showNotification({
          title: 'Pending',
          message: data?.message,
        })
        if (data?.response_data) {
          this.transcript_value += data.response_data;
          this.isTranscriptGenerated = true;
          this.transcriptToggaled = false;
          this.collapse_btn = true;

          // Queue up new text for typing
          this.typingQueue.push(data.response_data.trim());

          // Start typing only if not already typing
          if (!this.isTyping) {
            setTimeout(() => this.processTypingQueue(), 300);
          }
        }
        break;
      case "success":
        this.socketRetryCount = 0;
        this.socketErrorCount = 0;
        this.isTaskCompleted = true;
        this.conversationService.isSocketTranscriptResponse$.update(() => true);
        break;
      case "failed":
        this.wsService.closeWebSocket();
        this.showDownloadAudio(isAudioRecorded, data.message);
        break;
    }
  }


  private fetchTaskDetails(data: any, isAudioRecorded: File, isFallBack: boolean): void {
    // Call an API to fetch task details or handle further processing
    const payload = {
      task_id: this.recordingService.useChunkedRecording$() ? this.chunkRecordingService.sessionId() : this.documentId,
      fallback: isFallBack,
      type: this.recordingService.useChunkedRecording$() ? 'record' : 'upload'
    }
    this.conversationService.getResultBasedOnTaskId(payload).subscribe({
      next: (response: any) => {
        if (response) {
          if (this.wsService.socket) {
            this.wsService.closeWebSocket();
          }
          this.toasterService.showToaster(
            {
              title: data?.status || "Success",
              message: "Transcript generated successfully",
            },
            'success-light'
          );
          this.handleTranscriptResponse(response, isAudioRecorded)
        }
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 302) {
          this.toasterService.showToaster({
            title: "In Progress",
            message: error.error.message
          }, 'processing-light')
        } else {
          if (this.wsService.socket) {
            this.wsService.closeWebSocket();
          }
          this.showDownloadAudio(isAudioRecorded, error.error.message);
        }
      },
      complete: () => {
        this.conversationService.isGenerateTranscriptResponse$.update(() => false);
        this.conversationService.isSocketTranscriptResponse$.update(() => false);
      }
    })
    // Example API call logic can be added here.
  }
  /* ********************** Process Citation for highlighting matching content ************************** ******* */

  processHighlightCitations() {
    this.conversationService
      .processHighlightCitation(this.transcripttion_id || this.selectedSession?.transcription_id,).pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          if (response) {
            try {
              const parsedResponse = JSON.parse(`${response.data}`);
              if (parsedResponse.length) {
                this.citaitonHighlightArray = parsedResponse as Array<{
                  summary: string;
                  optimizeTranscript: string[];
                }>;
                this.isCitaionHighlightReady = true;
              }
            } catch (error) {
              this.isCitaionHighlightReady = false;
            }
          }
        },
        error: (error) => {
          this.isCitaionHighlightReady = false;
        },
        complete: () => {
        },
      });
  }

  removeHighlightAfterSummary() {
    if (this.summaryDataValue) {
      setTimeout(() => {
        if (this.optimized_transcrip_value) {
          this.optimized_transcrip_value.forEach((citaitonText: any) => {
            if (citaitonText) {
              const innerText: string = citaitonText?.text?.changingThisBreaksApplicationSecurity.trim().replace(/<span[^>]*>(.*?)<\/span>/g, '$1');
              citaitonText.text = this.domSanitizer.bypassSecurityTrustHtml(innerText);
            }
          });
        }
      }, 0);
    }
  }

  fetchTemplate() {
    this.templeteService.fetchTemplateWithoutPagination().subscribe({
      next: (res: any) => {
        if (res) {
          this.isProseSelected = false;
          this.selectedPromptId = res?.data?.filter((template: any) => template.name === "Prose Template")[0]?.id;
          this.quickTemplateSelection = res?.data?.filter((template: any) => template.name === "Prose Template" || template.name === "SOAP" || template.name === "CHAP").sort((a: any, b: any) => b.id - a.id);
          this.templateList = res?.data?.map((template: any) => {
            return { ...template, selected: false };
          });
          const lastSelectedId = localStorage.getItem('lastselectedPrompt')!;
          if (lastSelectedId) {
            this.selectedPromptId = +lastSelectedId;
          }
          this.templateListBackup = this.templateList;
        }
      }
    })
  }

  seletedData() {
    if (this.sessionList?.length) {
      this.selectedSessionList = this.sessionList.filter((el: any) => el.selected);
    }
    if (this.templateList?.length) {
      this.selectedTemplateList = this.templateList.filter((el: any) => el.selected);
    }
  }
  //============================= add or create summary model end ========================================

  callOnInit() {

    this.fetchTemplate();
    this.route.paramMap.subscribe((params: any) => {
      const patient_id = params.get('id');
      const encryptedPatientId = this.encryptionService.encrypt(patient_id);
      localStorage.setItem('patientId', encryptedPatientId);

      const payload = {
        uuid: patient_id,
        session_type:
          this.encryptionService.getDecryptedData('session_type') ===
            conversationOptions.Start_New_Conversation
            ? 1
            : 2,
      };

      this.conversationService.fetchConversation(payload).pipe(takeUntil(this.destroy$)).subscribe({
        next: (response: Fetch_Conversation_Response) => {

          const patientId = response?.data?.id;
          this.conversationService.socketModalUsed$.update((prevValue) => prevValue = response?.data?.s2t_model);
          this.conversationService.selectedLangugae.update((prevValue) => prevValue = response?.data?.language)
          this.setPatientData(response?.data);
          this.setDoctorData(response?.data);
          this.handleLocalStorage(response?.data);
          if (response?.data?.patientmedical_history) {
            this.medicalHistory = response?.data?.patientmedical_history[0] || null;
          }
        },
        error: (error) => {
        },
        complete: () => {
          const conversationType = this.encryptionService.getDecryptedData('session_type')!;
          if (conversationType === conversationOptions.Show_Consultation_History) {
            this.handleComplete();
          }
        }
      });
    });
  }

  private setPatientData(data: any) {
    this.consultationData = data?.consultations || null;
    const conversationType = this.encryptionService.getDecryptedData('session_type')!;
    if (conversationType === conversationOptions.Start_New_Conversation) {
      this.consultationData.unshift({
        created_at: this.dateService.formatToFullDateWithTime(new Date()),
        title: `Consultation ${this.consultationData.length + 1}`
      })
    }
    this.currentConsultation = data?.myConsultation || null;
    this.patientData.name = data?.name || null;
    this.askAiService.patientDetails$.update((prevValue) => prevValue = {
      id: data?.id,
      name: data?.name,
      age: data?.age,
      gender: data?.gender,
      activeConsultation: this.currentConsultation?.title,
      activeConsultationId: this.currentConsultation?.id,
      activeRecording: null,
      activeRecordingId: null
    })
    this.patientData.avtar = data?.avtar || null;
    this.patientData.city = data?.city || null;
    this.patientData.country = data?.country || null;
    this.patientData.blood = data?.blood || null;
    this.patientData.height = data?.height || null;
    this.patientData.weight = data?.weight || null;
    this.patientData.age = data?.age || null;
    this.patientData.gender = data?.gender || null;
    this.patientData.state = data?.location || null;
    this.patientData.patient_id = data?.patient_id || null;
    this.patientData.id = data?.id || null;
    this.patientData.date = data?.date || null;
    this.patientData.uuid = data?.uuid || null;
    this.symptomsArray = data?.symptoms && data?.symptoms.split(',');
  }

  private setDoctorData(data: any) {
    this.doctorData.name = data?.myConsultation?.created_by?.full_name;
    this.doctorData.avtar = data?.avtar;
    this.doctorData.patient_type = data?.patient_type;
    this.doctorData.spaciality =
      data?.myConsultation?.created_by?.specialization.map(
        (specialization: any) => ({ name: specialization })
      );
  }

  private handleLocalStorage(data: any) {
    const encryptedSessioModalId = this.encryptionService.encrypt(
      data?.last_session_id
    );
    localStorage.setItem('last_session_modal_id', encryptedSessioModalId);

    const consultation_id = this.encryptionService.getDecryptedData(
      'last_consultation_id'
    );
    if (!consultation_id) {
      const last_consultation_id = this.encryptionService.encrypt(
        this.consultationData[0]?.id
      );
      localStorage.setItem('last_consultation_id', last_consultation_id);
    }

    const patient_model_id = this.encryptionService.encrypt(data?.id);
    localStorage.setItem('patient_model_id', patient_model_id);
  }

  private handleComplete() {
    if (this.conversationService.startNewSession$() === '1') return;

    const lastConsultationId = this.encryptionService.getDecryptedData('last_consultation_id');

    this.conversationService.getAllConsultationDetail(lastConsultationId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {

          if (!response || response.status !== 200) return;
          const sessionData = response?.data?.sessions ?? [];
          this.session_id = sessionData[0]?.id ?? null;
          if (sessionData.length === 0) return;


          // Sorting session list and formatting creation dates
          this.sessionList = sessionData
            .sort((a: any, b: any) => (a.id ?? 0) - (b.id ?? 0))
            .map((session: any) => ({
              ...session,
              created_at: this.dateService.formatToFullDateWithTime(session?.created_at.replace(' ', 'T') ?? '')
            }));


          // Extracting symptoms from the first session
          const firstSessionSymptoms = this.sessionList[0]?.symptoms ?? '';
          this.symptomsArray = firstSessionSymptoms.split(',').filter(Boolean);

          // Selecting the latest session
          const latestSession = sessionData[sessionData.length - 1] ?? {};
          this.askAiService.activeSessionId$.update((prevValue) => prevValue = latestSession?.id);
          this.selectedSession = {
            ...latestSession,
            created_at: this.dateService.formatToFullDateWithTime(latestSession?.created_at.replace(' ', 'T') ?? '')
          };

          this.taskId = this.selectedSession.task_id;
          // Extracting doctor data
          const createdBy = response?.data?.created_by ?? {};
          this.doctorData.name = createdBy?.full_name ?? '';
          this.doctorData.spaciality = (createdBy?.specialities ?? []).map((specialization: any) => ({
            name: specialization?.name ?? ''
          }));

          // Selecting prompt and transcription details
          this.selectedPrompt = latestSession?.prompt ?? '';
          this.selectedPromptId = this.templateList.find((prompt: any) => prompt?.key === this.selectedPrompt)?.id ?? null;
          this.transcripttion_id = latestSession?.transcription_id ?? null;

          // Highlight processing
          if (latestSession.proccess_highlight_response) {
            try {
              const parsedHighlight = JSON.parse(latestSession.proccess_highlight_response);
              this.citaitonHighlightArray = parsedHighlight as Array<{
                summary: string;
                optimizeTranscript: string[];
              }>;
              this.isCitaionHighlightReady = true;
            } catch (error) {
              this.toasterService.showToaster(
                { title: "Error", message: "Unexpected error occurred while parsing highlights." },
                'error-light'
              );
            }
          }

          this.taskId = latestSession?.task_id;
          this.isHasError = sessionData[0]?.has_error;
          // Handling missing optimized transcript
          this.optimizeTranscriptFailed = !latestSession?.optimized_transcript;
          this.sessionList[this.sessionList.length - 1].selected = true;
          this.appendData(latestSession);
          this.sessionList[this.sessionList.length - 1].selected = true;
        },
        error: (err: HttpErrorResponse) => {
          this.toasterService.showToaster(
            { title: "Error", message: err.error.error || err.error || err.error.message },
            'error-light'
          );
        }
      });
  }

  closeModel(value: any) {

    this.dialogRef.close(value);
  }

  clearAll() {
    this.templateList = this.templateList?.map((data: any) => {
      return { ...data, selected: false };
    });
    this.sessionList = this.sessionList?.map((data: any) => {
      return { ...data, selected: false };
    });
    this.selectedSessionList = [];
    this.selectedTemplateList = [];
  }

  //================================================================================================

  copyToClipboard(target: string) {
    const summaryElement: HTMLDivElement = document.querySelector(`${target}`)!;
    const textAreaElement: HTMLTextAreaElement = document.createElement('textarea');
    if (summaryElement) {
      textAreaElement.value = summaryElement.innerText;
      document.body.appendChild(textAreaElement);
      navigator.clipboard.writeText(textAreaElement.value!).then(() => {
        this.toasterService.showToaster({
          title: 'Success',
          message: 'Summary Copied'
        }, 'success-light');
        document.body.removeChild(textAreaElement);

      });
    }
  }

  copyTranscript() {
    const transcriptElement: HTMLDivElement = document.querySelector(
      'main .transcriptWrapper .Originaltranscript'
    )!;
    if (transcriptElement) {
      navigator.clipboard.writeText(transcriptElement.textContent!).then(() => {
        this.toasterService.showToaster({
          title: 'Success',
          message: 'Transcript Copied'
        }, 'success-light')
      });
    }
  }

  getSelectedSummary(event: any) {
    this.selectedSummary = event;
    if (this.selectedSummary === 'ICD Code' || this.selectedSummary === 'CPT Code') {
      this.hideNotesButton = false;
      this.hideNotesForm = false;
    } else {
      this.hideNotesButton = !this.notesValue;
      this.hideNotesForm = this.notesValue ? true : false;
    }
  }

  compareObjects(o1: any, o2: any): boolean {
    return o1.id === o2.id;
  }

  getSelectedSession(data: any) {
    if (data) {

      this.session_id = data?.id;
      this.isCitationOff = false;
      this.selectedSession = data;
      this.conversationService
        .getSessionData({
          session_id: data?.session_id,
          session_model_id: data?.id,
        })
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response: get_session_dataRespone) => {
            if (response?.status === 200 && response?.data.length) {
              const data: any = response?.data[0];
              let session_id = data?.id;
              this.sessionList.forEach((session: any) => {
                if (session?.id === session_id) {
                  session.selected = true;
                } else {
                  session.selected = false;

                }
              })
              this.isHasError = response?.data[0]?.has_error;
              this.transcripttion_id = response?.data[0].transcription_id;
              this.selectedPrompt = response?.data[0]?.prompt;
              this.taskId = response?.data[0]?.task_id;
              this.notesInputValue = "";
              this.notesValue = "";
              this.cancelNotes();
              this.appendData(data);
            }
          },
        });
    }
  }

  transcriptType(item: string) {
    this.isCitationOff = false;
    (
      document.querySelector('.output-container')! as HTMLDivElement
    ).classList.replace('overflow-hidden', 'overflow-auto');
    this.transcriptOption = item;
    if (item === 'original') {
      const highlightBox = document.querySelector('.highlightboxWrapper');
      if (highlightBox && highlightBox?.classList.contains('show'))
        highlightBox.classList.remove('show');
    } else {
      this.update_optimized_transcript(this.optimizeTranscriptBackup, false);
    }
  }

  playCitation(type: string) {
    const audioPlayer = this.audioPlayer.nativeElement as HTMLAudioElement;
    if (type === 'play' && audioPlayer.paused) {
      audioPlayer.play().catch((error) => {
        this.toasterService.showToaster({
          title: 'Audio playback Failed',
          message: error
        }, 'error-light')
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

  GenerateReferralLetter() {
    this.toasterService.showToaster({
      title: 'In Progress',
      message: 'Follow up letter is generating'
    }, 'info-light');
    this.conversationService.refereLetter({ id: this.transcripttion_id || this.selectedSession?.transcription_id }).subscribe({
      next: (response: any) => {
        if (response && response?.status) {
          this.isreferralLetter = true;
          try {
            const parsedResponse = JSON.parse(response?.data);
            if (parsedResponse) {
              this.referralLetterData = parsedResponse['Follow-Up Letter'];
              const htmlParse = new DOMParser();
              const parsedHtml = htmlParse.parseFromString(this.referralLetterData?.value!, 'text/html');
              parsedHtml.body.querySelectorAll('p').forEach((element: HTMLParagraphElement) => {
                if (element.textContent?.includes('Best regards') || element.textContent?.includes('Take care') || element.textContent?.includes('Your Doctor') || element.textContent?.includes('Your Name') || element.textContent?.includes('Your Title')) {
                  element.remove();
                }
              })
              this.referralLetterData!.value = parsedHtml.body.innerHTML;
              this.toasterService.showToaster({
                title: 'Success',
                message: 'Follow up letter generated Successfully'
              }, 'success-light');
            }
          } catch (error) {

          }
        }
      }
    })
  }

  regenerateCodes() {
    this.modalService.open(RegenerateConfirmationComponent, {
      panelClass: 'regenerateModal',
      width: '550px',
      data: { type: "code" }
    }).afterClosed().subscribe({
      next: (isRetry: boolean) => {
        if (isRetry) {
          /**
           * PURPOSE: Fetch admin code generation permission settings for the doctor.
           * WHY: This GET API call retrieves the current admin settings for code generation permissions (such as which doctors, organizations, or global access is enabled) from the backend.
           * The response is used to determine and filter access or features in this component based on admin configuration.
          */
          this.doctorService.getApplicationSettingByKey('is_use_medical_codes').subscribe({
            next: (response: any) => {
              if (response?.data?.is_use_medical_codes === true) {
                this.commonService.showLoader();
                this.generateCodes();
              }
            },
            error: (err: any) => {
            }
          });
        }
      }
    })
  }

  generateCodes() {
    this.toasterService.showToaster({
      title: 'Success',
      message: "Code is generating"
    }, 'success-light')
    this.ICDCodes = [];
    this.CPTCodes = [];
    const payload = {
      transcription_id: this.transcripttion_id || this.selectedSession?.transcription_id
    }
    this.conversationService.generateCodes(payload).subscribe({
      next: (response: any) => {
        if (response && response?.status === 200) {
          ;
          this.toasterService.showToaster({
            title: "Success",
            message: response?.message,
          }, 'success-light');
          if (response?.data?.mcd_codes) {
            this.update_codes(response?.data?.mcd_codes);
          }

        }
      },
      error: (error: HttpErrorResponse) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error?.error?.message || error.error
        }, 'error-light')
      },
      complete: () => {
        this.commonService.hideLoader();
      }
    })
  }

  Re_Generate_Summary() {
    this.fetchTemplate();
    this.isCitationOff = false;
    this.Generate_Summary(this.isAudioRecordedBackup, false, false, true);
  }

  Show_Summary() {
    this.isCitationOff = false;
    this.toggaleSummary();
  }

  checkHyper4Upload(isAudioRecorded: File, userId: string, fileName: string, isRetry: boolean = false, isFallBack: boolean = false) {
    this.recordingService.useChunkedRecording$.update(() => false);
    const formData = new FormData();
    formData.append('file', isAudioRecorded);
    formData.append('user_id', userId);
    formData.append('name', fileName);
    let selectedLanguageCode = this.conversationService.selectedLangugae();
    if (selectedLanguageCode) {
      let languageName = this.translationService.languageList$().find((language: any) => language.code === selectedLanguageCode);
      if (languageName) {
        formData.append('output_language', languageName.name);
      }
    } else {

      formData.append('output_language', 'English');
    }
    this.notificationBannerService.showNotification({
      title: 'In Progress',
      message: 'Transcript is being generated.',
    });
    this.isAudioRecordedBackup = isAudioRecorded;
    this.isTranscriptGenerated = true;
    this.progressComponent.setStepStatus(1, { active: true, completed: false, error: false });
    this.conversationService.isTranslate.update((prevValue) => prevValue = false);
    this.retryCount = 2;
    this.transcript_value = '';
    this.optimized_transcrip_value = '';
    this.transcriptOption = 'original';
    this.summaryDataValue = null;
    this.summaryToggaled = false;
    this.transcriptToggaled = false;
    this.sessionList = [];
    this.is_summary_available = false;
    this.conversationService.hyper4Upload(formData).subscribe({
      next: (response: any) => {
        if (response?.document_id) {
          this.documentId = response?.document_id;
          this.directGenerateTranscriptToSummary(isAudioRecorded, isRetry, isFallBack);
          this.startWebSocketTask(response?.document_id, isAudioRecorded, false, false);
        }
      }
    })
  }

  Generate_Summary(isAudioRecorded: File, isRetry: boolean, isFallBack: boolean, isRegenerate: boolean = false, isStartRecording: boolean = false) {
    this.fetchTemplate();
    const lastSelectedId = localStorage.getItem('lastselectedPrompt')!;
    if (lastSelectedId) {
      this.templateList.forEach((template: any) => {
        if (template?.id === +lastSelectedId) {
          template.selected = true;

        } else {
          template.selected = false;
        }
      });
    }
    this.dialogRef = this.modalService.open(this.CreateSummaryToolbarModel, {
      width: '650px',
      disableClose: true,
    });
    this.dialogRef.afterClosed().subscribe({
      next: (isClose: boolean) => {
        if (isClose) {
          if (isStartRecording) {
            this.patientSession.startRecord = false;
            this.recordingService.startRecording();
          } else {
            if (!isRegenerate) {
              this.checkTranscriptionRestriction(isAudioRecorded);
            } else {
              this.Create();
            }
          }
        }
      }
    })


  }

  Start_New_Session() {
    this.isFeedBackShow = false;
    this.isCitationOff = false;
    this.isTranscriptGenerated = false;
    this.recordingService.audioBlob$.set(undefined);
    this.conversationService.startNewSession$.update((prevValue) => (prevValue = '1'));
    const encryptSession = this.encryptionService.encrypt(conversationOptions.Follow_Up_Conversation);
    localStorage.setItem('session_type', encryptSession);
    this.conversationService.isTranslate.update((prevValue) => (prevValue = true));
    this.progressComponent.resetStepStatus();
    this.recordingService.stopRecording$.set(false);
    this.sessionList = [];
    this.selectedSession = null;
    this.selectedSessionList = [];
    this.conversationService.isGenerateTranscriptResponse$.update(() => false);
    this.conversationService.isSocketTranscriptResponse$.update(() => false);
    this.chunkRecordingService.combineChunkArray.update(() => []);
    this.chunkRecordingService.singalToRunAPI.update(() => false);
    this.audioWebSocketService.transcriptionStatus$.update(() => null);
    this.chunkRecordingService.sessionId.update(() => '');
    this.recordingService.useChunkedRecording$.update(() => true);
    this.audioWebSocketService.clearSocketError();

  }

  getNotesvalue(event: Event) {
    const inputElement = event.target as HTMLTextAreaElement;
    this.tempNotesValue = inputElement.value;
  }

  sendNotes() {
    if (!this.tempNotesValue) {
      this.toasterService.showToaster({
        title: 'Error',
        message: 'Please enter some text first.'
      }, 'error-light');
      return;
    }
    const payload = { id: this.transcripttion_id || this.selectedSession?.transcription_id, text: this.tempNotesValue };
    this.patientService.addNotes(payload).pipe(takeUntil(this.destroy$)).subscribe(
      {
        next: (response: any) => {
          if (response?.status === 200) {
            this.currentTime = new Date().toISOString();

            this.update_note(response?.data);
            this.toasterService.showToaster({
              title: 'Success',
              message: response?.message
            }, 'success-light')
            this.is_addNote = false;
            this.tempNotesValue = '';
          }
        },
        error: (err) => {
          this.toasterService.showToaster({
            title: 'Error',
            message: err?.error?.message
          }, 'error-light')
        }
      });
  }
  update_note(note: string) {
    if (note) {
      this.notesValue = note;
      this.checkNotesstatus();
      this.hideNotesForm = true;
      this.notesInputValue = this.notesValue;
      this.hideNotesButton = false;
      this.conversationService.isTranslate.update(prevValue => prevValue = false);
    } else {
      this.notesValue = '';
      this.hideNotesButton = true;
    }
    if (this.selectedSummary === 'ICD Code' || this.selectedSummary === 'CPT Code') {
      this.hideNotesButton = false;
      this.hideNotesForm = false;
    }


  }
  checkNotesstatus() {
    if (this.notesValue) {
      this.hideNotesForm = true;
    } else {
      this.hideNotesForm = false;
      this.hideNotesButton = true;
    }
  }
  deleteNotes() {
    const payload = {
      id: this.transcripttion_id || this.selectedSession?.transcription_id,
    };
    this.patientService.removeNotes(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          if (response?.status === 200) {
            this.update_note(response?.data);
            this.hideNotesButton = true;
            this.is_addNote = false;
            this.notesInputValue = "";
            this.notesValue = "";
            this.notesValue = '';
            this.tempNotesValue = '';
            this.originalNotesValue = '';
            this.toasterService.showToaster({
              title: 'Success',
              message: response?.message
            }, 'success-light')

          }
        },
        error: (err) => {
          this.toasterService.showToaster({
            title: 'Error',
            message: err?.error?.message
          }, 'error-light')
        },
      });

  }
  close() {
    this.dialogRef.close(true);
  }
  scroll_top(noteValue: string) {
    this.hideNotesForm = true;
    this.is_addNote = true;
    this.hideNotesButton = false;
    const scroll_top_for_note: HTMLElement | any = document.getElementById(
      'scroll_top_for_note'
    );
    if (scroll_top_for_note) {
      scroll_top_for_note.scrollTo({
        top: scroll_top_for_note.scrollHeight,
        behavior: 'smooth',
      });
    }
  }

  // highlight transcript response start

  highlightTranscriptArrayErrors(
    transcript: any,
    optimizedTranscript: any
  ): Promise<any> {
    return new Promise((resolve) => {
      if (!optimizedTranscript) {
        resolve(transcript);
        return;
      }
      let jsonTextIndex = optimizedTranscript?.OptimizedTranscription;
      if (!jsonTextIndex) {
        resolve(transcript);
        return;
      }
      let errorData;
      try {
        errorData = optimizedTranscript['JSONText'];
      } catch (e) {
        resolve(jsonTextIndex);
        return;
      }
      const errorsList: any[] = [];
      for (const key in errorData) {
        if (key.toLowerCase() !== 'prescription') {
          errorsList.push(
            ...errorData[key].map((err: any) => ({ ...err, key }))
          );
          this.errors = errorsList;
        }
      }
      for (let i = 0; i <= jsonTextIndex.length - 1; i++) {
        let targetText: string = jsonTextIndex[i].text;
        for (let j = 0; j < this.errors.length; j++) {
          const correctionRegex = new RegExp(
            this.errors[j].correction.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
            'gi'
          );
          const errorRegex = new RegExp(
            this.errors[j].error.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
            'gi'
          );
          const targetCorrectionRegex = new RegExp(
            `<span[^>]*data-issuggestionboxcorrection="true"[^>]*>${this.errors[j].correction}<\/span>`,
            'g'
          );
          const targetErrorRegex = new RegExp(
            `<span[^>]*data-issuggestionboxerror="true"[^>]*>${this.errors[j].error}<\/span>`,
            'g'
          );
          if (!this.isUserClicked) {
            if (
              !targetCorrectionRegex.test(targetText) &&
              targetText.includes(this.errors[j].correction)
            ) {
              targetText = targetText.replaceAll(
                this.errors[j].correction,
                `<span class="error-highlight correction" data-id="${j}" data-key="${this.errors[j].key}" data-issuggestionboxcorrection="true">${this.errors[j].correction}</span>`
              );
            } else if (
              !targetErrorRegex.test(targetText) &&
              targetText.includes(this.errors[j].error)
            ) {
              targetText = targetText.replaceAll(
                this.errors[j].error,
                `<span class="error-highlight error " data-id="${j}" data-key="${this.errors[j].key}" data-issuggestionboxerror="true">${this.errors[j].correction}</span>`
              );
            }
          } else {
            if (
              !targetCorrectionRegex.test(targetText) &&
              targetText.includes(this.errors[j].correction)
            ) {
              targetText = targetText.replaceAll(
                this.errors[j].correction,
                `<span class="error-highlight correction" data-id="${j}" data-key="${this.errors[j].key}" data-issuggestionboxcorrection="true">${this.errors[j].correction}</span>`
              );
            } else if (
              !targetErrorRegex.test(targetText) &&
              targetText.includes(this.errors[j].error)
            ) {
              targetText = targetText.replaceAll(
                this.errors[j].error,
                `<span class="error-highlight error error-highlight-red " data-id="${j}" data-key="${this.errors[j].key}" data-issuggestionboxerror="true">${this.errors[j].error}</span>`
              );
            }
          }
        }
        jsonTextIndex[i].text = targetText;
      }
      resolve(jsonTextIndex);
    });
  }
  addErrorEventListeners() {
    this.transcriptOption = 'optimised';
    this.changeDetectionRef.detectChanges();
    setTimeout(() => {
      const errorElements = document.querySelectorAll('.error-highlight');
      this.totalError = errorElements.length;
      errorElements.forEach((element: any, index: number) => {
        element.addEventListener('click', (event: MouseEvent) => {
          const errorIndex = (event.target as HTMLElement).getAttribute(
            'data-id'
          );
          if (errorIndex !== null) {
            this.showSuggestionBox(event, +errorIndex, index);
          }
        });
      });
    }, 1000);
  }
  showSuggestionBox(event: MouseEvent, errorIndex: number, showIndex: number) {
    this.currentErrorIndex = errorIndex;
    this.showIndex = showIndex;
    const error = this.errors[errorIndex];
    const errorKey = this.errors[errorIndex]?.key;
    this.updateHighlightboxContent(error, errorKey, this.currentErrorIndex);
    const highlightbox = this.highlightboxWrapper.nativeElement as HTMLDivElement;
    highlightbox.classList.add('show');
    (
      document.querySelector('.output-container')! as HTMLDivElement
    ).classList.replace('overflow-auto', 'overflow-hidden');
    document.body.style.overflowY = 'hidden';
    const boxRect = highlightbox.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    let left = event.pageX;
    let top = event.pageY;
    if (left + boxRect.width > viewportWidth) {
      left = viewportWidth - boxRect.width - 10;
    }
    if (top + boxRect.height > viewportHeight) {
      top = viewportHeight - boxRect.height - 10;
    }
    highlightbox.style.left = `${left}px`;
    highlightbox.style.top = `${top}px`;
  }
  hideSuggestionBox() {
    const highlightbox = this.highlightboxWrapper.nativeElement as HTMLDivElement;
    if (highlightbox.classList.contains('show')) {
      highlightbox.classList.remove('show');
      (
        document.querySelector('.output-container')! as HTMLDivElement
      ).classList.replace('overflow-hidden', 'overflow-auto');
      document.body.style.overflowY = 'auto';
    }
  }
  updateHighlightboxContent(error: any, errorKey: string, showIndex: number) {
    const errorTextElement = this.highlightboxWrapper.nativeElement.querySelector(
      '.errorText'
    );
    const correctTextElement = this.highlightboxWrapper.nativeElement.querySelector(
      '.correctText'
    );
    const errorTag = this.highlightboxWrapper.nativeElement.querySelector(
      '.errorTag'
    )!;
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector(
      '.changesentenceControl'
    ) as HTMLInputElement;
    if (errorTextElement && correctTextElement && inputElement && errorTag) {
      errorTextElement.textContent = error.error;
      correctTextElement.textContent = error.correction;
      inputElement.value = '';
      errorTag.textContent = errorKey;
      const newCorrectTextElement = correctTextElement.cloneNode(
        true
      ) as HTMLSpanElement;
      const newErrorTextElement = errorTextElement.cloneNode(
        true
      ) as HTMLSpanElement;
      correctTextElement.replaceWith(newCorrectTextElement);
      errorTextElement.replaceWith(newErrorTextElement);
      newCorrectTextElement.addEventListener('click', (event: any) => {
        event.stopPropagation();
        this.replaceErrorWithCorrection(error, newCorrectTextElement, showIndex);
      });
      newErrorTextElement.addEventListener('click', (event: any) => {
        event.stopPropagation();
        this.replaceCorrectionWithError(
          error,
          newErrorTextElement,
          showIndex
        );
      });
    }
  }
  replaceErrorWithCorrection(
    error: any,
    correctTextElement: HTMLSpanElement,
    showIndex: number
  ) {
    let parsedOptimizeTranscript = this.commonService.parseOptimizeTranscriptForSave(
      this.optimized_transcrip_value
    );
    if (parsedOptimizeTranscript) {
      parsedOptimizeTranscript.forEach(
        (element: { start: string; text: string }) => {
          element.text = element.text.replace(error.error, error.correction);
        }
      );
      this.saveOptimizeTranscript(parsedOptimizeTranscript);
    }
    const targetElement = document.querySelectorAll(
      `.error-highlight[data-id="${showIndex}"]`
    ) as NodeList;
    targetElement.forEach((element: HTMLSpanElement | any) => {
      element.innerHTML = error.correction;
      element.classList.remove('error-highlight-red');
      element.setAttribute('data-issuggestionboxcorrection', 'true');
      element.removeAttribute('data-issuggestionboxerror');
    });
    this.hideSuggestionBox();
    this.isUserClicked = true;
  }
  replaceCorrectionWithError(
    correction: any,
    errorTextElement: HTMLSpanElement,
    showIndex: number
  ) {
    let parsedOptimizeTranscript = this.commonService.parseOptimizeTranscriptForSave(
      this.optimized_transcrip_value
    );
    if (parsedOptimizeTranscript) {
      parsedOptimizeTranscript.forEach(
        (element: { start: string; text: string }) => {
          element.text = element.text.replace(
            correction.correction,
            correction.error
          );
        }
      );
      this.saveOptimizeTranscript(parsedOptimizeTranscript);
      this.isUserClicked = true;
    }
    const targetElement = document.querySelectorAll(
      `.error-highlight[data-id="${showIndex}"]`
    ) as NodeList;
    targetElement.forEach((element: HTMLSpanElement | any) => {
      element.innerHTML = correction.error;
      element.classList.add('error-highlight-red');
      element.setAttribute('data-issuggestionboxerror', 'true');
      element.removeAttribute('data-issuggestionboxcorrection');
    });
    this.hideSuggestionBox();
  }
  updateTranscriptWithCorrection() {
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector(
      '.changesentenceControl'
    ) as HTMLInputElement;
    const newSentence = inputElement.value.trim(); // Get trimmed input value
    if (newSentence) {
      const error = this.errors[this.currentErrorIndex];
      // Get all target elements with the current error index
      const targetElements = document.querySelectorAll(
        `.error-highlight[data-id="${this.currentErrorIndex}"]`
      ) as NodeListOf<HTMLSpanElement>;
      targetElements.forEach((element: HTMLSpanElement) => {
        // Check if newSentence is different from both error and correction
        if (
          newSentence !== error.error &&
          newSentence !== error.correction
        ) {
          // Remove span and replace with plain text
          const plainTextNode = document.createTextNode(newSentence);
          element.replaceWith(plainTextNode);
        } else {
          // Otherwise, update span based on whether it's an error or correction
          if (element.hasAttribute('data-issuggestionboxerror')) {
            element.innerHTML = newSentence;
            element.classList.add('error-highlight-red');
            element.setAttribute('data-issuggestionboxerror', 'true');
            element.removeAttribute('data-issuggestionboxcorrection');
          } else if (element.hasAttribute('data-issuggestionboxcorrection')) {
            element.innerHTML = newSentence;
            element.classList.remove('error-highlight-red');
            element.setAttribute('data-issuggestionboxcorrection', 'true');
            element.removeAttribute('data-issuggestionboxerror');
          }
        }
      });
      // Update optimized transcript after modification
      let parsedOptimizeTranscript = this.commonService.parseOptimizeTranscriptForSave(
        this.optimized_transcrip_value
      );
      if (parsedOptimizeTranscript) {
        parsedOptimizeTranscript.forEach(
          (element: { start: string; text: string }) => {
            if (
              newSentence !== error.error &&
              newSentence !== error.correction
            ) {
              // Replace error or correction with plain text if different
              element.text = element.text.replace(error.error, newSentence);
              element.text = element.text.replace(error.correction, newSentence);
            } else {
              // Otherwise, replace based on original span type
              if (targetElements[0]?.hasAttribute('data-issuggestionboxerror')) {
                element.text = element.text.replace(error.error, newSentence);
              } else if (
                targetElements[0]?.hasAttribute('data-issuggestionboxcorrection')
              ) {
                element.text = element.text.replace(error.correction, newSentence);
              }
            }
          }
        );
        this.saveOptimizeTranscript(parsedOptimizeTranscript);
      }
      this.hideSuggestionBox();
    }
  }

  nextError() {
    if (this.currentErrorIndex < this.totalError - 1) {
      this.currentErrorIndex++;
    } else {
      // If it's the last error, loop back to the first one
      this.currentErrorIndex = 0;
    }

    const nextError = this.errors[this.currentErrorIndex];
    const errorKey = this.errors[this.currentErrorIndex]?.key;
    this.updateHighlightboxContent(nextError, errorKey, this.showIndex);
    this.moveSuggestionBoxToError(this.currentErrorIndex);
  }

  prevError() {
    if (this.currentErrorIndex > 0) {
      this.currentErrorIndex--;
    } else {
      // If it's the first error, loop to the last one
      this.currentErrorIndex = this.totalError - 1;
    }

    const prevError = this.errors[this.currentErrorIndex];
    const errorKey = this.errors[this.currentErrorIndex]?.key;
    this.updateHighlightboxContent(prevError, errorKey, this.showIndex);
    this.moveSuggestionBoxToError(this.currentErrorIndex);
  }

  moveSuggestionBoxToError(errorIndex: number) {
    const errorElement = document.querySelector(
      `.error-highlight[data-id="${errorIndex}"]`
    );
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
      highlightbox.classList.add('show');
    }
  }

  // Helper function to wrap a string in a span with a class
  wrapWithSpan(text: string, className: string): string {
    return `<span class="${className}">${text}</span>`;
  }

  highlightfromSummary(event: any) {
    if (this.isCitaionHighlightReady) {
      const highlighted = document.querySelector('.highlight');
      if (highlighted) {
        highlighted.classList.remove('highlight');
      }
      // Remove existing highlights from both summary and transcript
      this.removeExistingHighlights();

      const target = event?.target as HTMLLIElement;
      const value = target?.textContent?.trim().toLowerCase();

      // Highlight the clicked summary text
      if (this.citaitonHighlightArray.length) {
        // Find the most similar summary using cosine similarity
        const data = this.findMostSimilarMatch(value!, this.citaitonHighlightArray, 'summary');

        if (data) {
          const matchingTexts = data?.optimizeTranscript;

          if (matchingTexts) {
            matchingTexts.forEach((text: string) => {
              if (this.optimized_transcrip_value) {
                this.optimized_transcrip_value.forEach((citaitonText: any) => {
                  if (citaitonText) {
                    const innerText: string = citaitonText?.text?.changingThisBreaksApplicationSecurity
                      .trim()
                      .toLowerCase()
                      .replace(/<span[^>]*>(.*?)<\/span>/g, '$1');

                    // Find if this transcript is similar enough to the matching summary
                    if (this.getCosineSimilarity(innerText, text.trim().toLowerCase()) > 0.5) { // Threshold = 0.7
                      const textAfterReplace = this.wrapWithSpan(
                        innerText,
                        'highlight'
                      );

                      citaitonText.text = this.domSanitizer.bypassSecurityTrustHtml(
                        textAfterReplace
                      );
                      target.innerHTML = `<span class="highlight">${target.textContent}</span>`;


                      const elementToScrollTo = document.querySelector('.doctorPatientConversation .highlight');
                      if (elementToScrollTo) {
                        elementToScrollTo.scrollIntoView({
                          behavior: 'smooth',
                          block: 'start', // Aligns the element at the top of the scrollable area
                        });
                      }
                    }
                  }
                });
              }
            });
          }
        }
      }
    }
  }

  /**
  * Finds the most similar match using cosine similarity.
  * @param target - The text to compare.
  * @param array - Array of objects to search.
  * @param key - The key to compare (e.g., 'summary').
  * @returns The most similar object or null.
  */
  findMostSimilarMatch(target: string, array: any[], key: string): any {
    if (!target || !array || !key) return null;

    let mostSimilarItem = null;
    let highestScore = 0;

    array.forEach((item) => {
      // Ensure item[key] is processed as an array
      const values = Array.isArray(item[key]) ? item[key] : [item[key]];
      values.forEach((value) => {
        const text = value?.trim().toLowerCase();
        if (text) {
          const similarityScore = this.getCosineSimilarity(target, text);

          if (similarityScore > highestScore) {
            highestScore = similarityScore;
            mostSimilarItem = item;
          }
        }
      });
    });

    return highestScore >= 0.7 ? mostSimilarItem : null; // Threshold = 0.7
  }


  /**
   * Computes the cosine similarity between two strings.
   * @param text1 - First string.
   * @param text2 - Second string.
   * @returns Cosine similarity score between 0 and 1.
   */
  getCosineSimilarity(text1: string, text2: string): number {
    if (!text1 || !text2) return 0;

    const words1 = text1.split(/\s+/);
    const words2 = text2.split(/\s+/);

    const wordSet = new Set([...words1, ...words2]);

    const vector1 = Array.from(wordSet).map((word) => words1.filter((w) => w === word).length);
    const vector2 = Array.from(wordSet).map((word) => words2.filter((w) => w === word).length);

    return similarity(vector1, vector2)!; // Compute cosine similarity
  }



  removeExistingHighlights() {
    // Remove highlights from transcript
    if (this.optimized_transcrip_value) {
      this.optimized_transcrip_value.forEach((citaitonText: any) => {
        if (citaitonText?.text) {
          const innerText: string =
            citaitonText.text.changingThisBreaksApplicationSecurity.replace(
              /<span[^>]*>(.*?)<\/span>/g,
              '$1'
            ); // Remove highlight tags
          citaitonText.text =
            this.domSanitizer.bypassSecurityTrustHtml(innerText); // Restore original content
        }
      });
    }
  }

  removeHighlighedSummary() {
    if (this.optimized_transcrip_value) {
      this.optimized_transcrip_value.forEach((data: any, index: number) => {
        if (data && data?.text?.changingThisBreaksApplicationSecurity) {
          const text = data?.text
            ?.changingThisBreaksApplicationSecurity as string;
          const textAfterReplace = text.replace(
            /<span class="highlight">|<\/span>/g,
            ''
          );
          this.optimized_transcrip_value[index].text =
            this.domSanitizer.bypassSecurityTrustHtml(textAfterReplace);
        }
      });
    }
    const highlightedArray = Array.from(
      document.querySelectorAll('.highlight')
    )!;
    if (highlightedArray.length) {
      highlightedArray.forEach((el: any) => {
        const targetEl = el as HTMLElement;
        if (targetEl.classList.contains('highlight')) {
          targetEl.classList.remove('highlight');
        }
      });
    }
  }

  ShowTranscript() {
    setTimeout(() => {
      this.isCitationOff = false;
      this.transcriptToggaled = !this.transcriptToggaled;
      this.removeHighlighedSummary();
      if (!this.transcriptToggaled) {
        this.removeHighlightAfterSummary();
      }
    }, 0);
  }
  // highlight transcript response end
  // show Edit Form

  showEditForm(isShowForm: Boolean) {
    if (isShowForm) {
      this.dialogRef = this.modalService.open(this.editForm, {
        panelClass: 'editPatientForm',
        width: '720px',
        disableClose: true,
      });
    }
  }

  updatePatientDetails(patientDetails: any) {
    if (patientDetails) {
      this.patientFormService.updateExistingPatient(patientDetails).subscribe({
        next: (response: any) => {
          if (response && response?.status === 200) {
            this.patientData.name = response?.data?.name || null;
            this.patientData.avtar = response?.data?.avtar || null;
            this.patientData.city = response?.data?.city || null;
            this.patientData.country = response?.data?.country || null;
            this.patientData.blood = response?.data?.blood || null;
            this.patientData.height = response?.data?.height || null;
            this.patientData.weight = response?.data?.weight || null;
            this.patientData.age = response?.data?.age || null;
            this.patientData.gender = response?.data?.gender || null;
            this.patientData.state = response?.data?.location || null;
            this.patientData.patient_id = response?.data?.patient_id || null;
            this.patientData.id = response?.data?.id || null;
            this.dialogRef.close();
          }
        },
      });
    }
  }

  hideCitation(event: MatSlideToggleChange) {
    this.isCitationOff = !this.isCitationOff;
  }

  enableSummaryEditable() {
    this.isSummaryEditable = true;
  }

  editOptimizeTranscript() {
    this.isOptimizeTranscriptEditable = true;
    this.dialogRef = this.modalService.open(this.editoptimizeTranscript, {
      width: '1200px',
      panelClass: 'editoptimizeTranscript',
      height: 'calc(100% - 100px)',
      autoFocus: false
    });
  }


  onSaveChanges(event: any, index: number) {
    const target = event.target as HTMLParagraphElement;
    const textContent = target.textContent?.trim() || '';

    if (this.backupOptimizeData) {
      if (textContent) {
        // Update the text if it's not empty
        this.backupOptimizeData[index].text = textContent;
      } else {
        // Remove the object if textContent is empty
        this.backupOptimizeData.splice(index, 1);
      }
    }
  }


  closeOptimizeTranscriptEdit() {
    this.dialogRef.close();
  }

  saveOptimizeTranscriptOnEdit() {
    if (this.backupOptimizeData.length) {
      this.saveOptimizeTranscript(this.backupOptimizeData);
    }
  }
  editSummary() {
    this.isSummaryEditable = true;
    this.dialogRef = this.modalService.open(this.editSummaryModal, {
      width: '1200px',
      panelClass: 'editSummary',
      height: 'calc(100vh - 100px)',
      autoFocus: false
    });
    // Backup original data for restoration;
    this.backupSummaryData = JSON.parse(JSON.stringify(this.summaryDataValue));
  }



  saveEditedSummary() {
    // Apply the backup to the original data
    this.summaryDataValue = JSON.parse(JSON.stringify(this.summaryDataValue));
    this.isSummaryEditable = false;
    const payload = {
      transcription_id: this.transcripttion_id || this.selectedSession?.transcription_id,
      summary: JSON.stringify(this.summaryDataValue)
    }
    this.conversationService.saveEditSummary(payload).subscribe({
      next: (response: saveSummaryResponse) => {
        if (response.status === 200) {
          this.update_summary(response.data)
          this.dialogRef.close();
        }
      }
    })
  }

  cancelEditSummary() {
    this.isSummaryEditable = false;
    this.summaryDataValue = JSON.parse(JSON.stringify(this.backupSummaryData)); // Restore original data
    this.dialogRef.close();
  }

  filterTemplate(event: any) {
    let value = event.target.value;
    if (value) {
      this.templateList = this.templateListBackup.filter((template: any) => template.name.toLowerCase().includes(value.toLowerCase()));
    } else {
      this.templateList = this.templateListBackup;
    }
  }

  postPatientHistory() {
    // Check admin setting before posting patient history
    this.conversationService.isMetaDataEnable().subscribe({
      next: (response: any) => {
        // Only proceed if value is 'yes' 
        if ((response?.data?.value || '').toLowerCase() !== 'yes') {
          // Do not hit patient history API if admin setting is not 'yes'
          return;
        }
        // If value is "yes", proceed to post patient history
        const consultation_id = this.encryptionService.getDecryptedData('last_consultation_id');
        if (consultation_id) {
          const payload = { id: consultation_id };
          this.patientService.postMedicalHistory(payload).subscribe({
            next: (response: any) => {
              if (response && response?.status === 200) {
                // Success logic if needed
              }
            }
          });
        }
      },
      error: (err) => {
      }
    });
  }


  editNotes() {
    this.is_addNote = true;
    this.originalNotesValue = this.notesValue;
    this.tempNotesValue = this.notesValue;
  }
  cancelNotes() {
    this.notesValue = this.originalNotesValue;
    this.tempNotesValue = '';
    this.is_addNote = false;
    if (!this.notesValue) {
      this.hideNotesButton = true;
    }
  }


  openFeedbackForm() {
    this.feedbackData = this.selectedSession?.id;
    this.dialogRef = this.modalService.open(this.feedbackForm, {
      width: '500px',
      disableClose: true,
      data: { feedbackData: this.feedbackData }
    });
  }


  closeFeedbackForm(): void {
    this.dialogRef.close();
  }


  // fetch audio url if getting null response from backend 
  fetchAudioUrl() {
    const payload = {
      task_id: this.taskId,
      fallback: false,
      type: this.recordingService.useChunkedRecording$() ? 'record' : 'upload'
    }
    this.conversationService.getResultBasedOnTaskId(payload).subscribe({
      next: (response: any) => {
        if (response) {
          if (this.wsService.socket) {
            this.wsService.closeWebSocket();
          }
          this.update_file_url(response?.data?.file_url);
        }
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 302) {
          this.toasterService.showToaster({
            title: "In Progress",
            message: error.error.message
          }, 'processing-light')
        } else {
          if (this.wsService.socket) {
            this.wsService.closeWebSocket();
          }
        }
      },
      complete: () => {
        this.conversationService.isGenerateTranscriptResponse$.update(() => false);
        this.conversationService.isSocketTranscriptResponse$.update(() => false);
      }
    })
  }
  ngOnDestroy() {
    if (this.typingTimeout) {
      clearTimeout(this.typingTimeout);
    }
    this.conversationService.isTranslate.update((prevValue) => prevValue = false);
    this.askAiService.askAIContext$.update((prevValue) => prevValue = this.askAiService.context.globalContext);
    this.askAiService.isTabEnable$.update((prevValue) => prevValue = false);
    this.chunkRecordingService.combineChunkArray.update(() => []);
    this.chunkRecordingService.singalToRunAPI.update(() => false);
    this.audioWebSocketService.transcriptionStatus$.update(() => null);
    this.chunkRecordingService.sessionId.update(() => '');
    this.recordingService.useChunkedRecording$.update(() => true);

    this.destroy$.next();
    this.destroy$.complete();

    if (this.wsService.socket && this.wsService.socket.connected) {
      this.wsService.closeWebSocket();
    }
    this.audioWebSocketService.clearSocketError();
  }

}
