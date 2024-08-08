import { ChangeDetectorRef, Component, inject, NgZone, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { DrPatientProfileComponent } from '../dr-patient-profile/dr.patient.profile.component';
import { DrPatientSessionComponent } from '../dr-patient-session/dr.patient.session.component';
import { DrTranscriptComponent } from '../dr-transcript/dr-transcript.component';
import { DrToolbarComponent } from '../dr-toolbar/dr-toolbar.component';
import { DrSummaryComponent } from '../dr-summary/dr-summary.component';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { Generate_transcript_Response, Optimize_Transcript_Response } from '../../shared/modal/newPayload.modal';
import { conversationOptions } from '../../shared/constant/options.modal';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute } from '@angular/router';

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
    templateUrl: './dr.home.component.html',
    styleUrl: './dr.home.component.scss',
})
export class DrHomeComponent implements OnInit {
    isTranscriptGenerated: boolean = false;
    transcriptView: boolean = true;
    summaryView: boolean = false;
    transcriptValue!: string;
    optimizedTranscript!: string;
    transcripttion_id!: number;
    optimiseTranscriptValue: any;
    isOptimizeTranscript: boolean = true;
    conversationType!: number;
    reportUrl!: string;
    summaryValue: string = '';
    changeDetection = inject(ChangeDetectorRef);
    conversationService = inject(ConversationService);
    encryptionService = inject(EncryptionService);
    ngZone = inject(NgZone);
    toasterService = inject(ToastrService);
    summaryData: any;
    codeData: any;
    sessionList: any[] = [];
    route: any = inject(ActivatedRoute);

    ngOnInit(): void {
        const payload = {
            consultation_model_id: +this.encryptionService.getDecryptedData('last_consultation_id')
        };
        this.conversationService.patientSession(payload).subscribe({
            next: (res: any) => {
                if (res) {
                    this.sessionList = res.data;
                }
            }
        });
        this.conversationService.currentActiveTab$.subscribe((res: any) => {
            if (res === 'summary') {
                const resvalue = this.conversationService.summaryCreatedData$();
                if (resvalue?.data) {
                    this.summaryData = resvalue?.data;
                    this.summaryValue = resvalue?.data?.summary;
                    this.reportUrl = resvalue?.data?.report_url;
                    this.summaryView = true;
                    this.transcriptView = false;
                    
                    
                    const last_consultation_id = this.encryptionService.encrypt(resvalue?.transcription_id);
                    localStorage.setItem('last_consultation_id', last_consultation_id);
                    this.codeData = JSON.parse(resvalue?.data?.codes);
                } else {
                    if(resvalue){
                        this.summaryData = resvalue;
                        this.summaryValue = resvalue?.summary?resvalue?.summary:'data not found';
                        this.reportUrl = resvalue?.report_url;
                        this.summaryView = true;
                        this.transcriptView = false;
                        const last_consultation_id = this.encryptionService.encrypt(resvalue?.transcription_id);
                        localStorage.setItem('last_consultation_id', last_consultation_id);
                        this.codeData = JSON.parse(resvalue?.codes);
                    }
                }
            }
        });

        this.conversationService.conversationType.set(conversationOptions.Start_New_Conversation);

        this.route.paramMap.subscribe((params: any) => {
            const patient_id = params.get('id');
        });

    }

    showTranscript(event: boolean) {
        this.transcriptView = event;
    }

    getCode(event: any) {
        if (event) {
            if (event?.status === 200) {
                this.codeData = JSON.parse(event?.data?.raw_response);
            }
        }
    }

    showSummary(event: any) {
        if (event) {
            this.summaryData = event;
            this.summaryValue = event?.summary;
            this.reportUrl = event?.report_url;
            this.summaryView = true;
        }
    }

    backToSummary(event: boolean) {
        this.summaryValue = '';
        this.summaryView = !event;
        this.transcriptView = event;
    }

    startNewSession(event: boolean) {
        this.isTranscriptGenerated = !event;
        this.transcriptValue = '';
        this.optimizedTranscript = '';
        this.optimiseTranscriptValue = ''
        this.transcriptView = true;
        this.summaryView = false;
        this.conversationService.isTranslate.set(true);
    }

    checkAudioRecorded(isAudioRecorded: any) {
        if (isAudioRecorded && isAudioRecorded instanceof File) {
            const formData = new FormData();
            formData.append('session_type', this.encryptionService.getDecryptedData('session_type') === conversationOptions.Start_New_Conversation ? '1' : '2');
            formData.append('session_model_id', this.encryptionService.getDecryptedData('last_session_modal_id'));
            formData.append('audio_file', isAudioRecorded);
            formData.append('type_id', '1');
            formData.append('language', this.conversationService.selectedLangugae());
            if (this.encryptionService.getDecryptedData('last_consultation_id')) {
                formData.append('last_consultation_id', this.encryptionService.getDecryptedData('last_consultation_id'));
            }
            formData.append('conversation_type', this.conversationService.selectConversation$().toString())
            this.conversationService.generateTranscript(formData).subscribe({
                next: (response: Generate_transcript_Response) => {
                    if (response.status === 200) {
                        this.transcriptValue = response?.data?.transcript;
                        this.transcripttion_id = response?.data?.id;
                        const encryptedTranscriptionId = this.encryptionService.encrypt(response?.data?.id);
                        localStorage.setItem('last_transcription_id', encryptedTranscriptionId);
                        const last_consultation_id = this.encryptionService.encrypt(response?.data?.last_consultation_id);
                        localStorage.setItem('last_consultation_id', last_consultation_id);
                        this.sessionList = [response?.data?.sessions[0]];
                        this.ngZone.run(() => {
                            this.isTranscriptGenerated = true;
                            this.conversationService.isTranslate.set(false)
                        })
                    }
                },
                error: (error: HttpErrorResponse) => {
                    if (error) {
                        this.toasterService.error(error?.message);
                    }
                },

                complete: () => {
                    this.conversationService.optimiseTranscript({
                        session_model_id: +this.encryptionService.getDecryptedData('last_session_modal_id'),
                        transcription_id: this.transcripttion_id
                    }).subscribe({
                        next: (response: Optimize_Transcript_Response) => {
                            if (response && response?.status === 200) {
                                this.optimiseTranscriptValue = JSON.parse(response?.data?.optimized_transcript);
                                console.table(this.optimiseTranscriptValue)
                                this.conversationType = response?.data?.conversation_type_id;
                                this.isOptimizeTranscript = false;
                                this.changeDetection.detectChanges()
                                // try {

                                // } catch (error) {
                                //     console.error(error);
                                //     this.optimiseTranscriptValue = this.transcriptValue;
                                //     console.table(this.optimiseTranscriptValue)
                                //     this.isOptimizeTranscript = false;
                                //     this.changeDetection.detectChanges()

                                // }
                            }
                        },
                        error: (error: HttpErrorResponse) => {
                            this.optimiseTranscriptValue = this.transcriptValue;
                            this.isOptimizeTranscript = false;
                            this.toasterService.error(error?.message);
                        }
                    })
                }
            })
        }
    }

    showCitaiton(event: any) {
        console.log(event);
    }

    showDetail(event: any) {
        // const session_id = this.encryptionService.getDecryptedData('last_session_modal_id');
        // const modelData = event?.sessions.find((el:any)=>el?.id===session_id);
        // this.transcriptValue = modelData?.transcript;

        this.isTranscriptGenerated = true;
        this.transcriptView = true;
        this.optimiseTranscriptValue = JSON.parse(event?.optimized_transcript);
        this.conversationType = Array.isArray(this.optimiseTranscriptValue.OptimizedTranscription) ? 2 : 1;
        this.transcriptValue = event?.transcript;
        const summary = event?.summary;
        if (summary) {
            this.conversationService.isSummaryCreated.set(true);
        } else {
            this.conversationService.isSummaryCreated.set(false);
        }
        this.isOptimizeTranscript = false;
    }
}
