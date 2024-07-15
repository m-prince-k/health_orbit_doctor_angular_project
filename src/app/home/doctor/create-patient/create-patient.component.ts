import { ChangeDetectorRef, Component, ElementRef, NgZone, Renderer2, TemplateRef, ViewChild, inject } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { CommonService } from '../../../shared/services/common.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { PatientService } from '../../../shared/services/patient.service';
import { debounceTime, Subject } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { GenerateCodes, GenericResponse, GenrateSummaryPayload, HistoryPayload, TrnascriptPayload } from '../../../shared/modal/payload.modal';
import { DecimalPipe, NgClass } from '@angular/common';
import { numNotAllowed, spaceNotAllowed, speCharNotAllowed } from '../../../shared/Validators/Validators';
import { MatRadioChange } from '@angular/material/radio';
import { ToastrService } from 'ngx-toastr';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AddCodesComponent } from '../../../shared/components/add-codes/add-codes.component';
import { TranslationService } from '../../../shared/services/translation.service';
import { TranscriptThredComponent } from '../../../shared/components/transcript-thred/transcript-thred.component';

@Component({
  selector: 'app-patient-details',
  standalone: true,
  imports: [SharedModule, TranscriptThredComponent],
  templateUrl: './create-patient.component.html',
  styleUrl: './create-patient.component.scss',
})
export class PatientDetailsComponent {
  commonService = inject(CommonService);
  changeDet = inject(ChangeDetectorRef);
  patientService = inject(PatientService);
  toasterService = inject(ToastrService)
  modalService = inject(MatDialog);
  ngZone = inject(NgZone)
  render2 = inject(Renderer2);
  translateService = inject(TranslationService);
  isRecording: boolean = false;
  isPaused: boolean = false;
  isStop: boolean = false;
  isAudioRecorded: boolean = false;
  isUploadFile: boolean = false;
  isGenerate: boolean = true;
  isGenerateSummary: boolean = true;
  isEditable: boolean = true;
  isTranscriptDisable: boolean = true;
  isDelete: boolean = false;
  isLoading: boolean = false;
  audioChunks: any[] = [];
  mediaRecorder!: MediaRecorder;
  audioURL: any = '';
  newText: string = '';
  uplodedFile!: File | null;
  stream!: MediaStream;
  promptTemplate!: Array<any>;
  patientId!: number;
  citation!: Array<{ start: string, text: string }>;
  factualError!: Array<{ error: string, correction: string }>;
  grammaticalError!: Array<{ error: string, correction: string }>;
  medTermError!: Array<{ error: string, correction: string }>;
  transcriptValue: string = "";
  factualErrorStates!: boolean[];
  grammaticalErrorStates!: boolean[];
  medTermErrorStates!: boolean[];
  isContentEditable: boolean = false;
  optimizedTranscriptValue: string = ''
  typingSpeed: number = 10;
  loop: boolean = true;
  uploadedFileUrl: any;
  userSelectedTranscript!: string;
  uploaded_data: any[] = [];
  private currentIndex: number = 0;
  private currentText: string = '';
  CPTCodes: [] = [];
  ICDCodes: [] = [];
  codesGeneratig:boolean = false;
  tableColumn = ['Sr no', 'Code', 'Description', 'Action', 'Review']
  transcriptArray: string[] = [];

  patientDetailsForm!: FormGroup;

  pagination: HistoryPayload = {
    search_key: '',
    search_column: '',
    // order:'',
    // order_by:'',
    page: 1,
    per_page: 10,
  }

  timer: any;
  elapsedTime: number = 0;

  fileOptions = [
    {
      value: '1',
      label: 'Record Audio'
    },
    {
      value: '2',
      label: 'Upload File'
    }
  ]

  accessibleFeature: any = {}

  translateLangugae: any;
  translatedTranscript!: string;
  translatesOptimizeTranscript!: string;
  transaltedSummary!: string;
  targetLanguage!: string;

  sessionType = [{
    id: 1,
    label: "New"
  },
  {
    id: 2,
    label: "Follow up"
  }]
  conversationType = [{
    id: 1,
    label: "Normal"
  },
  {
    id: 2,
    label: "Two way"
  }]
  payload = {
    target: '',
    q: ['']
  }

  optimizeAPiContent!: string | any;
  translatedAPIContent!: any;

  @ViewChild('citationsModal', { static: true }) citationsModal!: TemplateRef<any>;
  @ViewChild('addNotesModal', { static: true }) addNotesModal!: TemplateRef<any>;
  @ViewChild('summaryControl') summaryControl!: ElementRef<any>;
  private addNoteDialogRef!: MatDialogRef<any>;
  lastaddedNotes: string = '';
  private patientIdSubject = new Subject<string>();

  constructor() {
    this.patientIdSubject.pipe(debounceTime(1000)).subscribe(patientId => {
      this.fetchPatient(patientId);
    });
  }

  ngOnInit() {
    this.initForm();
    this.retrievePromptList();
    this.generateCodes();
    this.getFeatureList();
    this.fetchSupportedLangugae();
    // this.patientDetailsForm.get('patientId')?.valueChanges.pipe(debounceTime(1000)).subscribe({
    //   next: (response: string) => {
    //     if (response) {
    //       this.fetchPatient(response);
    //     }
    //   }
    // })
  }

  initForm() {
    this.patientDetailsForm = new FormGroup({
      patientName: new FormControl('', [Validators.required, numNotAllowed, speCharNotAllowed]),
      patientId: new FormControl('', [Validators.required, speCharNotAllowed, spaceNotAllowed, Validators.maxLength(10)]),
      audioFile: new FormControl(),
      audioOption: new FormControl('1'),
      patientType: new FormControl('1', [Validators.required]),
      promptId: new FormControl(1, [Validators.required]),
      optimizedtranscript: new FormControl(''),
      summary: new FormControl(''),
      validChoice: new FormControl(''),
      chooseTranscript: new FormControl(''),
      language: new FormControl('en'),
      sessionType: new FormControl(1),
      conversationType:new FormControl(1),
    })
  }

  fetchSupportedLangugae() {
    this.translateService.getSupportedLangugae().subscribe({
      next: (response: any) => {
        if (response) {
          this.translateLangugae = response?.data;
        }
      }
    })
  }

  translate(objectsArray: any[], targetLanguage: string) {
    if (!objectsArray || objectsArray.length === 0) return;

    this.targetLanguage = targetLanguage;
    this.payload.target = this.targetLanguage;

    // Create an array to hold the translation promises
    const translationPromises = objectsArray.map(obj => {
        const payload = {
            target: this.targetLanguage,
            q: ['']
        };

        // Extract values to translate
        const valuesToPush = [
            obj.transcript,
            obj.optimized_transcript,
            this.patientDetailsForm.get('summary')?.value,
            ...obj.citation.map((citation:any)=>citation.text)
        ];
        console.log(obj.transcript,"jjjjjjjjjjjjjj")

        // Push non-empty values into the payload.q array
        payload.q = valuesToPush;

        // Return a promise for the translation service
        return this.translateService.translate(payload).toPromise().then((response: any) => {
            if (response) {
                const translations = response?.data?.translations;
                if (translations) {
                    obj.transcript = translations[0]?.translatedText || null;
                    obj.optimized_transcript = translations[1]?.translatedText || null;
                    obj.transaltedSummary = translations[2]?.translatedText || null;

                    // Update the citations with their translations
                    obj.citation.forEach((citation: any, index: number) => {
                      citation.text = translations[3 + index]?.translatedText || null;
                  });

                    // Update the original object
                    if (this.patientDetailsForm.get('summary')?.value) {
                      this.patientDetailsForm.get('summary')?.setValue(obj.transaltedSummary);
                    }
                }
            }
            return obj;
        }).catch(error => {
            console.error("Translation error:", error);
            return obj;
        });
    });

    // Handle all translation promises
    Promise.all(translationPromises).then(updatedObjects => {
        console.log("Translated objects:", updatedObjects);
        this.ngZone.runOutsideAngular(()=>this.suggesTionBox())
    }).catch(error => {
        console.error("Error in processing translations:", error);
    });
}

  translateErrorMessages(targetLanguage: string) {
    const errorsToTranslate = [
      ...this.factualError.map(error => error.error),
      ...this.grammaticalError.map(error => error.error),
      ...this.medTermError.map(error => error.error)
    ];

    if (errorsToTranslate.length > 0) {
      this.translateService.translate({
        target: targetLanguage, // Your target language code
        q: errorsToTranslate
      }).subscribe({
        next: (response: any) => {
          if (response && response.data && response.data.translations) {
            const translations = response.data.translations;

            // Map translated texts back to error objects
            this.factualError.forEach((error: any, index) => {
              error.errorTranslated = translations[index]?.translatedText || error.error;
            });

            this.grammaticalError.forEach((error: any, index) => {
              error.errorTranslated = translations[this.factualError.length + index]?.translatedText || error.error;
            });

            this.medTermError.forEach((error: any, index) => {
              error.errorTranslated = translations[this.factualError.length + this.grammaticalError.length + index]?.translatedText || error.error;
            });

            // Update optimized transcript with translated errors
            // this.optimizedTranscriptValue = this.highlightErrors();
          }
        },
        error: (err) => {
          console.error('Error translating errors:', err);
        }
      });
    }
  }

  getFeatureList() {
    const doctorId = sessionStorage.getItem('doctorId')!;
    if (doctorId) {
      this.patientService.getFeaturesList(doctorId).pipe().subscribe({
        next: (response: any) => {
          if (response) {
            this.accessibleFeature = response?.data;
          }
        }
      })
    }
  }

  retrievePromptList() {
    const payload = { ...this.pagination, type: 1 }
    this.patientService.getPromptData(payload).pipe().subscribe({
      next: (response: any) => {
        if (response.data.length) {
          this.promptTemplate = response.data;
        }
      }
    })
  }

  enableOptions(event: MatRadioChange) {
    this.uplodedFile = null;
    this.audioURL = '';
    this.isRecording = false;
    this.isStop = false;
    this.patientDetailsForm.get('audioFile')?.setValue('');
    event.value === '2' ? this.isUploadFile = true : this.isUploadFile = false
  }


  onFileSelected(event: any) {
    this.uploadedFileUrl = null;
    const file = event.target.files[0];
    this.isGenerate = false;
    const maxSizeInBytes = 25 * 1024 * 1024; // 25 MB;
    const fileReader = new FileReader();
    if (file.size > maxSizeInBytes) {
      this.toasterService.error("File size exceeds 25 MB");
      this.deleteUploadedFile();
    } else {
      this.uplodedFile = file;
      fileReader.readAsDataURL(file);
      fileReader.onload = (event) => {
        this.uploadedFileUrl = event.target?.result;
      }
      this.patientDetailsForm.get('audioFile')?.setValue(this.uplodedFile);
    }
  }
  async startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.stream = stream;
      this.mediaRecorder = new MediaRecorder(stream);
      this.isRecording = true;
      this.isAudioRecorded = false;
      this.audioChunks = [];
      this.elapsedTime = 0;
      this.mediaRecorder.ondataavailable = event => {
        if (event.data.size > 0) {
          this.audioChunks.push(event.data);
        }
      };

      this.mediaRecorder.onstop = () => {
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/mpeg' });
        this.audioURL = URL.createObjectURL(audioBlob);
        this.isAudioRecorded = true;
        this.isGenerate = false;
        this.changeDet.detectChanges();
        this.convertAudioToMp3(audioBlob);
        clearInterval(this.timer);
      };

      this.mediaRecorder.start();
      this.startTimer();
    } catch (error) {
      console.error("Error starting recording:", error);
    }
  }

  stopRecording() {
    if (this.isRecording) {
      this.isRecording = false;
      this.mediaRecorder.stop();
      this.stream.getTracks().forEach(track => track.stop()); // Stop all audio tracks
      this.isStop = true;
      this.isPaused = false;
      this.changeDet.detectChanges();
      clearInterval(this.timer);
    }
  }

  pauseRecording() {
    if (this.isRecording && this.mediaRecorder.state === 'recording') {
      this.mediaRecorder.pause();
      this.stream.getTracks().forEach(track => track.enabled = false); // Disable all audio tracks
      this.isPaused = true;
      this.changeDet.detectChanges();
      clearInterval(this.timer);
    }
  }

  resumeRecording() {
    if (this.isRecording && this.mediaRecorder.state === 'paused') {
      this.stream.getTracks().forEach(track => track.enabled = true); // Enable all audio tracks
      this.mediaRecorder.resume();
      this.isPaused = false;
      this.changeDet.detectChanges();
      this.startTimer();
    }
  }

  startTimer() {
    this.timer = setInterval(() => {
      this.elapsedTime++;
      this.changeDet.detectChanges();
    }, 1000);
  }

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${this.pad(minutes)}:${this.pad(secs)}`;
  }

  pad(value: number): string {
    return value < 10 ? '0' + value : value.toString();
  }


  convertAudioToMp3(blobData: Blob) {
    const audioFile = new File([blobData], 'recording.mp3', { type: 'audio/webm' });
    this.patientDetailsForm.get('audioFile')?.setValue(blobData);
    this.changeDet.detectChanges();
  }

  submitPatientDetails() {
    if (this.audioURL || this.uplodedFile) {
      if (this.patientDetailsForm.valid) {
        this.isDelete = true;
        if(this.fileOptions.length >= 2){
          if (this.audioURL) {
            this.fileOptions.splice(1, 1)
          } else if (this.uplodedFile) {
            this.fileOptions.splice(0, 1)
          }
        }
        this.transcriptArray = [];
        this.patientDetailsForm.get("transcript")?.reset()
        const payload = {
          patientName: this.patientDetailsForm.get('patientName')?.value,
          patientId: this.patientDetailsForm.get('patientId')?.value,
          audioFile: this.patientDetailsForm.get('audioFile')?.value || this.uplodedFile,
          type_id: this.patientDetailsForm.get('patientType')?.value,
          promptId: this.patientDetailsForm.get('promptId')?.value,
          language: this.patientDetailsForm.get('language')?.value || 'en',
          session_type:this.patientDetailsForm.get('sessionType')?.value || 1,
          conversation_type:this.patientDetailsForm.get('conversationType')?.value || 1
        };
        console.log(payload,"payload")
        this.commonService.loaderMessage.set('Loading...');
        this.patientDetailsForm.get('audioFile')?.disable();
        this.patientService.createPatient(payload).subscribe({
          next: (response: any) => {
            if (response) {
              const data = response;
              if (data.status === 200) {
                this.patientDetailsForm.get('transcript')?.setValue('');
                this.patientId = data.data.id;
                this.uploaded_data = data?.data?.uploaded_data?.map((el: any, index:number) => {
                  console.log(el?.optimized_transcript)
                  return {
                    ...el,
                    citation: JSON.parse(el?.citation),
                    loader: false,
                    optimized_transcript: this.highlightTrancErr(el?.transcript, el?.optimized_transcript),
                    index:index+1
                  }
                });
                console.log('this.uploaded_data:',this.uploaded_data);
                this.isGenerate = true;
                this.optimizeTranscript(this.patientId, data?.data?.last_processed_transcript?.last_processed_transcript_id);
                if (this.uploaded_data?.length > 0) {
                  this.patientDetailsForm.get('audioFile')?.enable();
                  this.patientDetailsForm.get('patientName')?.disable();
                  this.patientDetailsForm.get('patientId')?.disable();
                  this.patientDetailsForm.get('audioFile')?.reset();
                  this.uploadedFileUrl = null;
                }
              } else {
                this.toasterService.error('Error: ' + (data.message || 'An unexpected error occurred'));
              }
            }
          },
          error: (err) => {
            this.toasterService.success(err?.error?.message);
          },
          complete: () => {
            this.commonService.loaderMessage.set('');
            this.ngZone.runOutsideAngular(()=>this.suggesTionBox())
          }
        });
      } else {
        this.patientDetailsForm.markAllAsTouched();
        this.patientDetailsForm.markAsDirty();
        this.toasterService.error('Please fill out the form correctly before submitting.');
      }
    } else {
      this.toasterService.error("Audio File is Required")
    }

  }

  reGenerateSummary() {
    this.commonService.loaderMessage.set('Generating Summary');
    const summary = `${this.patientDetailsForm.get('summary')?.value} ${this.lastaddedNotes}`;
    const transcriptValue = this.uploaded_data.map((el) => el.transcript).join(' ');
    const optimizedTranscriptValue = this.getOptimizedTranscripts();
    const chooseTranscript = this.patientDetailsForm.get('chooseTranscript')?.value;
    if (this.patientDetailsForm.valid && transcriptValue) {
      const payload: any = {
        patient_id: this.patientId ? this.patientId : 0,
        transcript: chooseTranscript === '1' ? transcriptValue : chooseTranscript === '2' ? optimizedTranscriptValue : '',
        is_edited: this.isEditable,
        prompt_id: this.patientDetailsForm.get('promptId')?.value,
        selected_transcript_type: chooseTranscript,
        summary: summary
      };
      this.CPTCodes = [];
      this.ICDCodes = [];
      this.patientService.generateSummary(payload).subscribe({
        next: (response: any) => {
          if (response) {
            this.patientDetailsForm.get('summary')?.setValue(response?.data?.summary)
          }
        },
        error: (err) => {
          this.toasterService.success(err?.error?.message);
          this.commonService.loaderMessage.set('');
        },
        complete: () => {
          this.isGenerateSummary = true;
          this.commonService.loaderMessage.set('');
          this.generateCodes();
          this.ngZone.runOutsideAngular(()=>this.suggesTionBox());
           this.codesGeneratig = true;
         
        }
      });
    } else {
      this.toasterService.error('Transcript is empty ')
    }
  }

  addNewNotes(text: any) {
    if (this.patientId && text) {
      const payload = {
        id: this.patientId ? this.patientId : 0,
        text: text
      }
      this.patientService.addNotes(payload).subscribe({
        next: (response: any) => {
          if (response?.status === 200) {
            this.lastaddedNotes = response?.note;
            this.toasterService.success(response?.message);
            this.addNoteDialogRef.close();
          }
        },
        error: (err) => {
          this.toasterService.error(err?.error?.message);
        }
      });
    }
  }

  openAddnotes() {
    this.addNoteDialogRef = this.modalService.open(this.addNotesModal, {
      width: '600px',
      disableClose: true
    });
    this.addNoteDialogRef.afterClosed().subscribe((res: any) => {
    });
  }

  generateSummary() {
    this.commonService.loaderMessage.set('Generating Summary');
    // const transcriptValue = document.querySelector('.original-transcript')!.textContent!;
    const transcriptValue = this.uploaded_data.map((el) => el.transcript).join(' ');
    const optimizedTranscriptValue = this.getOptimizedTranscripts();
    const chooseTranscript = this.patientDetailsForm.get('chooseTranscript')?.value;
    if (this.patientDetailsForm.valid && transcriptValue) {
      const payload: GenrateSummaryPayload = {
        patient_id: this.patientId ? this.patientId : 0,
        transcript: chooseTranscript === '1' ? transcriptValue : chooseTranscript === '2' ? optimizedTranscriptValue : '',
        is_edited: this.isEditable,
        prompt_id: this.patientDetailsForm.get('promptId')?.value,
        selected_transcript_type: chooseTranscript
      };
      this.patientService.generateSummary(payload).subscribe({
        next: (response: any) => {
          if (response) {
            this.patientDetailsForm.get('summary')?.setValue(response?.data?.summary)
          }
        },
        error: (err) => {
          this.toasterService.success(err?.error?.message);
          this.commonService.loaderMessage.set('');
        },
        complete: () => {
          this.isGenerateSummary = true;
          this.commonService.loaderMessage.set('');
          this.generateCodes();
          this.ngZone.runOutsideAngular(()=>this.suggesTionBox())

        }
      });
    } else {
      this.toasterService.error('Transcript is empty ')
    }

  }

  typingAnimation() {
    this.isGenerate = true;
    if (this.transcriptArray.length) {
      const currentIndex = this.currentIndex % this.transcriptArray.length;
      const fullText = this.transcriptArray[currentIndex];
      if (this.currentIndex >= this.transcriptArray.length) {
        this.isEditable = false;
        this.isTranscriptDisable = false;
        this.transcriptArray = [];
        this.currentText = ''
        return;
      }
      this.currentIndex++;
      this.currentText += fullText + ' ';
      this.transcriptValue = this.currentText
      this.isContentEditable = true;
      setTimeout(() => {
        this.typingAnimation();
      }, this.typingSpeed);
    }
  }

  deleteRecording() {
    this.audioURL = null;
    this.audioChunks = [];
    this.isStop = false;
    this.isPaused = false;
    this.patientDetailsForm.get('audioFile')?.setValue('');
    this.changeDet.detectChanges();
  }

  deleteUploadedFile() {
    this.uploadedFileUrl = null;
  }

  optimizeTranscript(patientId: number, optiId: string | number) {
    const payload = {
      patient_id: patientId,
      transcription_id: optiId
    }
    this.uploaded_data.forEach((el: any) => { if (el?.key == optiId) { el.loader = true; } });
    this.patientService.optimiseTranscript(payload).subscribe({
      next: (response: any) => {
        if (response) {
          const optimizedtrncp = response?.data?.last_processed_transcript?.optimized_transcript;
          const transcript = response?.data?.uploaded_data?.find((el: any) => el?.key === optiId)?.transcript;
          if (optimizedtrncp && transcript) {
              try {
              this.uploaded_data.forEach((el: any) => { if (el?.key == optiId) { el.optimized_transcript = this.highlightTrancErr(transcript, optimizedtrncp) ; el.loader = false; } });
            } catch (error) {
              this.uploaded_data.forEach((el: any) => { if (el?.key == optiId) { el.optimized_transcript = el?.transcript; el.loader = false; } });
  
            }
            }
        }
      }, error: (err) => {
        this.toasterService.success(err?.error?.message);
        this.commonService.loaderMessage.set('');
      },
      complete:()=>{
        this.ngZone.runOutsideAngular(()=>this.suggesTionBox());
        this.isContentEditable = true;
        this.isGenerateSummary = false;
      }
    });
  }

  highlightTrancErr(transcript: any, optimizedTranscript: any): any {
    console.log(optimizedTranscript,"optimizedTranscript")
    if (optimizedTranscript === null || optimizedTranscript === 'null') {
      return null;
    }else{
      try{
        optimizedTranscript = JSON.parse(optimizedTranscript) || null;
      }catch (e){
        return transcript;
      }
    }
    const jsonTextIndex = optimizedTranscript?.optimizedTranscription || optimizedTranscript?.OptimizedTranscription;
    if (!jsonTextIndex) {
      return transcript;
    }
    let errorData;
    try {
        errorData = optimizedTranscript['JSONText:'] || optimizedTranscript?.JSONText;
    } catch (e) {
      return transcript;
    }
    function highlightErrors(transcript: string, errors: any[]): string {
      let highlightedTranscript = transcript;
      errors.forEach(error => {
        const errorRegex = new RegExp(`\\b${error.error}\\b`, 'g');
        highlightedTranscript = highlightedTranscript.replace(errorRegex, `<span class="error-highlight">
          ${error.error}
          <div class='hover-box'>
            <span class="error">${error.error}</span><span class="correction">${error.correction}</span></span></span>
          </div>
          </span>`);
      });
      return highlightedTranscript;
    }
    const highlightedTranscript = highlightErrors(transcript, [
      ...errorData.factual,
      ...errorData.grammatical,
      ...errorData.medTerm
    ]);
    return highlightedTranscript;
  }


  get transcriptChoice() {
    return this.patientDetailsForm.get('chooseTranscript')?.value
  }

  copyToClipBoard(controlValue: any) {
    let value;
    if (controlValue === 'transcript') {
      value = document.querySelector('.original-transcript')!.textContent!;
    } else {
      value = this.patientDetailsForm.get(controlValue)?.value
    }
    if (value) {
      navigator.clipboard.writeText(value).then(() => {
        this.toasterService.success("Copied")
      }).catch((error) => {
        this.toasterService.error("Failed to Copy");
      })
    } else {
      this.toasterService.error("No Value to copy")
    }
  }

  selectTranscript(radioControl: MatRadioChange) {
    if (radioControl.value === '1') {
      const value = document.querySelector('.original-transcript')?.textContent!;
      if (value) {
        this.userSelectedTranscript = value;
      }
    } else {
      const value = document.querySelector('.optimized-transcript')?.textContent!;
      if (value) {
        this.userSelectedTranscript = value;
      }
    }
    this.isGenerateSummary = false;
  }

  copySummary() {
    const value = this.summaryControl.nativeElement.innerText;
    if (value) {
      navigator.clipboard.writeText(value).then(() => {
        this.toasterService.success("Copied")
      }).catch((error) => {
        this.toasterService.error("Failed to Copy");
      })
    } else {
      this.toasterService.error("No Value to copy")
    }
  }

  showCitations(citation: any) {
    this.citation = citation;
    this.modalService.open(this.citationsModal, {
      width: '600px',
    });
  }

  generateCodes() {
    if (this.patientId) {
      const payload = {
        patient_id: this.patientId
      }
      this.codesGeneratig = true;
      this.CPTCodes = [];
      this.ICDCodes = [];
      this.patientService.generateCode(payload).subscribe({
        next: (response: any) => {
          if (response) {
            const data = response as GenerateCodes;
            if (data.status === 200) {
              this.ICDCodes = data.data.mcd_code.filter((code: any) => code.type === 'icd')
              this.CPTCodes = data.data.mcd_code.filter((code: any) => code.type === 'cpt')
              this.codesGeneratig = false;
            }
          }
        },
        error: (err) => {
          this.toasterService.success(err?.error?.message);
          this.commonService.loaderMessage.set('');
          this.codesGeneratig = false;
        },
        complete:()=>{
          this.codesGeneratig = false;
        }
      });
    }
  }

  sendCodeReview(patientId: string, event: MatRadioChange) {
    const selectedValue = event.value;
    if (selectedValue && patientId) {
      const payload = {
        id: patientId,
        data: selectedValue,
        type: ''
      }
      this.patientService.reviewPatient(payload).pipe().subscribe({
        next: (response: any) => {
          if (response && response?.status === 200) {
          }
        }
      })
    }
  }


  sendCodeReviewType(patientId: string, event: any) {
    const review = event.target.value;
    if (review && patientId) {
      const payload = {
        id: patientId,
        data: review,
        type: 'review'
      }
      this.patientService.reviewPatient(payload).pipe().subscribe({
        next: (response: any) => {
          if (response && response?.status === 200) {
          }
        }
      })
    }
  }

  addNewCodes(codeType: string) {
    const modalRef = this.modalService.open(AddCodesComponent, {
      maxWidth: '700px',
      data: {
        patientId: this.patientId,
        codeType: codeType
      }
    });
    modalRef.afterClosed().subscribe(()=>this.generateCodes())
  }

  toggleCorrection(index: number, type: string) {
    switch (type) {
      case 'factualError':
        this.factualErrorStates[index] = !this.factualErrorStates[index];
        if (this.factualErrorStates[index]) {
          this.applyCorrection(this.factualError[index].error, this.factualError[index].correction);
        } else {
          this.undoChange(this.factualError[index].correction, this.factualError[index].error);
        }
        break;
      case 'grammaticalError':
        this.grammaticalErrorStates[index] = !this.grammaticalErrorStates[index];
        if (this.grammaticalErrorStates[index]) {
          this.applyCorrection(this.grammaticalError[index].error, this.grammaticalError[index].correction);
        } else {
          this.undoChange(this.grammaticalError[index].correction, this.grammaticalError[index].error);
        }
        break;
      case 'medTermError':
        this.medTermErrorStates[index] = !this.medTermErrorStates[index];
        if (this.medTermErrorStates[index]) {
          this.applyCorrection(this.medTermError[index].error, this.medTermError[index].correction);
        } else {
          this.undoChange(this.medTermError[index].correction, this.medTermError[index].error);
        }
        break;
    }
  }

  applyCorrection(error: string, correction: string) {
    this.transcriptValue = this.transcriptValue.replace(`<span class="error-highlight">${error}</span>`, `<span class="fix-highlight">${correction}</span>`);
  }

  undoChange(correction: string, error: string) {
    this.transcriptValue = this.transcriptValue.replace(`<span class="fix-highlight">${correction}</span>`, `<span class="error-highlight">${error}</span>`)
  }


  // highlightErrors(): string {
  //   let modifiedTranscript = this.transcriptValue;
  //   const createTooltipSpan = (errorText: string, translatedErrorText: string, translatedCorrectionText: string, index: number) => {
  //     return `<span class="error-highlight error-at-${index}" data-error="${translatedErrorText}" data-correction="${translatedCorrectionText}">${errorText}</span>`;
  //   };
  //   this.factualError.forEach((error: any, index: number) => {
  //     const translatedErrorText = error.errorTranslated || error.error;
  //     const translatedCorrectionText = error.correctionTranslated || error.correction;
  //     modifiedTranscript = modifiedTranscript.replace(
  //       new RegExp(`\\b${error.error}\\b`, 'g'),
  //       createTooltipSpan(error.error, translatedErrorText, translatedCorrectionText, index)
  //     );
  //   });

  //   // Highlight grammatical errors
  //   this.grammaticalError.forEach((error: any, index: number) => {
  //     const translatedErrorText = error.errorTranslated || error.error;
  //     const translatedCorrectionText = error.correctionTranslated || error.correction;
  //     modifiedTranscript = modifiedTranscript.replace(
  //       new RegExp(`\\b${error.error}\\b`, 'g'),
  //       createTooltipSpan(error.error, translatedErrorText, translatedCorrectionText, index)
  //     );
  //   });

  //   // Highlight medical term errors
  //   this.medTermError.forEach((error: any, index: number) => {
  //     const translatedErrorText = error.errorTranslated || error.error;
  //     const translatedCorrectionText = error.correctionTranslated || error.correction;
  //     modifiedTranscript = modifiedTranscript.replace(
  //       new RegExp(`\\b${error.error}\\b`, 'g'),
  //       createTooltipSpan(error.error, translatedErrorText, translatedCorrectionText, index)
  //     );
  //   });

  //   setTimeout(() => {
  //     const elements: any = document.querySelectorAll('.error-highlight')!;
  //     elements.forEach((element: any) => {
  //       element.addEventListener('mouseover', (event: any) => this.showTooltip(event));
  //       element.addEventListener('mouseleave', this.hideTooltip);
  //     });
  //   }, 2000);

  //   return modifiedTranscript;
  // }

  showTooltip(event: MouseEvent) {
    const target: any = event.target as HTMLElement;
    const tooltip = document.createElement('div');
    tooltip.classList.add('hover-box');
    tooltip.innerHTML = `<span class="error">${target.getAttribute('data-error')}</span> <span class="correction">${target.getAttribute('data-correction')}</span>`;
    document.body.appendChild(tooltip);
    const { clientX: mouseX, clientY: mouseY } = event;
    tooltip.style.position = 'fixed';
    tooltip.style.top = `${mouseY + 5}px`;
    tooltip.style.left = `${mouseX + 5}px`;

    target.tooltip = tooltip;
  }

  hideTooltip(event: MouseEvent) {
    const target: any = (event.target as HTMLElement);
    if (target.tooltip) {
      document.body.removeChild(target.tooltip);
      target.tooltip = null;
    }
  }


  suggesTionBox(){
    setTimeout(()=>{
      document.querySelectorAll('.error-highlight').forEach((elem:any)=>{
        if(elem){
          elem.addEventListener('mouseover',(target:MouseEvent)=>{
            const spanElement = (target?.target as HTMLDivElement)
            const hoverBox:HTMLDivElement = spanElement.querySelector('.hover-box')!;
            if(hoverBox){
              const { clientX: mouseX, clientY: mouseY } = target;
                hoverBox.style.display = 'block';
                hoverBox.style.top = `${mouseY + 5}px`;
                hoverBox.style.left = `${mouseX + 5}px`;
            }

          })

          elem.addEventListener('mouseleave',(target:MouseEvent)=>{
            const spanElement = (target?.target as HTMLDivElement)
            const hoverBox:HTMLDivElement = spanElement.querySelector('.hover-box')!;
            if(hoverBox){
              hoverBox.style.display = 'none';
            }

          })
        }
      });
    },2000);
    this.ngZone.run(()=>console.log("Back inside to zone"))
  }


  trackByFn(index: number, upload: any) {
    return upload.key;
  }

  fetchPatient(patientId: string) {
    const payload = {
      patient_id: patientId
    };
    this.patientService.fetchPatientData(payload).subscribe({
      next: (res: any) => {
        if (res.status === 200) {
          this.patientId = res.data.id;
          this.uploaded_data = res?.data?.uploaded_data?.map((el: any, index: number) => {
            return {
              ...el,
              citation: JSON.parse(el?.citation),
              loader: false,
              optimized_transcript: this.highlightTrancErr(el?.transcript, el?.optimized_transcript),
              index: index + 1
            }
          });
          this.patientDetailsForm.get('summary')?.setValue(res?.data?.summary);
          this.ICDCodes = res?.data.mcd_code.filter((code: any) => code.type === 'icd');
          this.CPTCodes = res?.data.mcd_code.filter((code: any) => code.type === 'cpt');
          this.toasterService.success(res?.message);
          this.patientDetailsForm.patchValue({
            patientName: res?.data?.patient_name,
            patientType: `${res?.data?.type_id}`,
            language: res?.data?.selected_language||'en',
            sessionType: res?.data?.session_type,
            conversationType: res?.data?.conversation_type,
          });
          this.patientDetailsForm.get('patientName')?.disable();
          this.patientDetailsForm.get('patientType')?.disable();
          this.patientDetailsForm.get('language')?.disable();
          this.patientDetailsForm.get('sessionType')?.disable();
          this.patientDetailsForm.get('sessionType')?.setValue(2)
        } else {
          this.patientDetailsForm.get('patientName')?.enable();
          this.patientDetailsForm.get('patientType')?.enable();
          this.patientDetailsForm.get('language')?.enable();
          this.patientDetailsForm.get('sessionType')?.enable();
          this.patientDetailsForm.get('conversationType')?.enable();
          this.uploaded_data = [];
          this.patientDetailsForm.get('summary')?.setValue('');
          this.ICDCodes = [];
          this.CPTCodes = [];
        }
      },
      error: (err) => {
        this.toasterService.error(err?.error?.message);
        this.patientDetailsForm.get('patientName')?.enable();
        this.patientDetailsForm.get('patientType')?.enable();
        this.patientDetailsForm.get('language')?.enable();
        this.patientDetailsForm.get('sessionType')?.enable();
        this.patientDetailsForm.get('conversationType')?.enable();
        this.uploaded_data = [];
        this.patientDetailsForm.get('summary')?.setValue('');
        this.ICDCodes = [];
        this.CPTCodes = [];
      }
    });
  }

  onPatientIdInput(event: Event) {
    const patientId = (event.target as HTMLInputElement)?.value;
    this.patientIdSubject.next(patientId);
  }

  getOptimizedTranscripts(): string {
    let optimizedtranscriptValue = "";
    const optimizedtranscript = document?.querySelectorAll('.optimized-transcript.suggestionBox');
    if (optimizedtranscript?.length) {
      optimizedtranscript?.forEach((el: any) => {
        optimizedtranscriptValue = optimizedtranscriptValue + el?.innerText;
      });
    }
    return optimizedtranscriptValue;
  };

}


