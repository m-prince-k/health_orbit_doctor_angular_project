import { Component, ElementRef, EventEmitter, inject, Input, OnInit, Output, Renderer2, ViewChild, OnChanges, SimpleChanges, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatSelectChange } from '@angular/material/select';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ConversationService } from '../../shared/services/conversation.service';
import { get_session_dataRespone } from '../../shared/modal/newPayload.modal';
import { EncryptionService } from '../../shared/services/encryption-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-dr-transcript',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './dr-transcript.component.html',
  styleUrls: ['./dr-transcript.component.scss'], // Fixed typo from 'styleUrl'
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DrTranscriptComponent implements OnInit, OnChanges {

  @Output() startnewsession: EventEmitter<boolean> = new EventEmitter(false);
  optionsList: string[] = ["Add note", "Start new session"];
  @Input() transcript: string = '';
  @Input() optimizesTranscript: any = '';
  @Input() isOptimizeLoading: boolean = true;
  @Input() sessionList: any[] = [];
  @Input() conversationType!: number;
  optimizedTranscriptValue!: SafeHtml;
  twoTranscriptArray: any;

  errors: any[] = [];
  currentErrorIndex: number = 0;
  errorStartStep = 1;
  totalError!: number;

  @ViewChild('highlightboxWrapper') highlightboxWrapper!: ElementRef;
  addNote: string = '';
  selectedSession: any;
  transcriptOption: string = 'original';

  renderer = inject(Renderer2);
  domSanitizer = inject(DomSanitizer);
  conversationService = inject(ConversationService);
  encryptionService = inject(EncryptionService);
  changeDetection = inject(ChangeDetectorRef);
  toasterService = inject(ToastrService)

  ngOnInit(): void {
    this.sessionList = this.sessionList.map((el: any) => ({
      ...el, selected: false,
      transcription: { original: el?.transcription, optimised: '' }
    }));
    const last_session = this.encryptionService.getDecryptedData('last_session_modal_id');
    if (last_session) {
      this.selectedSession = this.sessionList.find((el: any) => el.id === last_session);
    } else {
      this.selectedSession = this.sessionList[0];
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.optimizesTranscript && this.conversationType === 1) {
      this.optimizedTranscriptValue = this.highlightTrancErr(this.transcript, this.optimizesTranscript);
      this.setOptimizedTranscript();
      this.transcriptOption = 'optimised';
    } else if (this.optimizesTranscript && this.conversationType === 2) {
      console.log(this.optimizesTranscript, "2 way conversation")
      this.twoTranscriptArray = this.highlightTranscriptArrayErrors(this.transcript, this.optimizesTranscript);;
      this.transcriptOption = 'optimised';
    }
  }

  setOptimizedTranscript() {
    const optranscript = document.getElementsByClassName('optmizedTranscript');
    const concatenatedText = Array.from(optranscript).map(element => (element as HTMLElement).innerText).join(' ');
    const last_optmized_transcript = this.encryptionService.encrypt(concatenatedText);
    localStorage.setItem('last_optmized_transcript', last_optmized_transcript);
  }

  createSummary() {
    this.conversationService.showSummary$.set(true);
    this.conversationService.currentActiveTab$.next('transcript');
  }

  showSummary() {
    this.conversationService.isSummaryCreated.set(true);
    this.conversationService.currentActiveTab$.next('summary');
    this.conversationService.showSummary$.update((prevValue)=>prevValue = true);

  }

  getSelected(event: any): void {
    if (event) {
      this.selectedSession = event;
      this.conversationService.getSessionData({ session_id: event?.name }).subscribe({
        next: (response: get_session_dataRespone) => {
          if (response?.status === 200) {
            this.transcript = response?.data[0]?.transcription;
            const parsedJson = JSON.parse(response?.data[0]?.optimized_transcript);
            if (parsedJson) {
              this.optimizedTranscriptValue = this.highlightTrancErr(this.transcript, parsedJson);
              this.setOptimizedTranscript();
              this.changeDetection.detectChanges();
            }
          }
        }
      })
    }
  }

  transcriptType(type: string): void {
    this.transcriptOption = type;
    if (this.transcriptOption === 'optimised') {
      this.optimizedTranscriptValue = this.highlightTrancErr(this.transcript, this.optimizesTranscript)
    }
  }

  getOptions(type: string): void {
    if (type === 'Add note') {
      this.addNote = type;
    }
    if (type === 'Start new session') {
      this.startnewsession.emit(true);
      this.transcript = '';
      this.optimizedTranscriptValue = '';
      this.setOptimizedTranscript();
      this.optimizesTranscript = ''
      localStorage.setItem('session_type', '2');
    }
  }

  addNotes(event: Event): void {
    const inputElement = event.target as HTMLTextAreaElement;
    console.log(inputElement.value);
  }

  highlightTrancErr(transcript: any, optimizedTranscript: any): any {
    if (optimizedTranscript === null || optimizedTranscript === 'null') {
      return null;
    }

    const jsonTextIndex = optimizedTranscript?.optimizedTranscription || optimizedTranscript?.OptimizedTranscription;
    if (!jsonTextIndex) {
      return transcript;
    }

    let errorData;
    try {
      errorData = optimizedTranscript['JSONText:'] || optimizedTranscript?.JSONText;
      this.totalError = errorData?.factual.length + errorData?.grammatical.length + errorData?.medTerm.length;
    } catch (e) {
      return transcript;
    }

    this.errors = [
      ...errorData.factual.map((err: any) => ({ ...err, key: 'factual' })),
      ...errorData.grammatical.map((err: any) => ({ ...err, key: 'grammatical' })),
      ...errorData.medTerm.map((err: any) => ({ ...err, key: 'medTerm' })),
    ];

    function highlightErrors(transcript: string, errors: any[]): string {
      let highlightedTranscript = jsonTextIndex;
      if (highlightedTranscript) {
        errors.forEach((error, index) => {
          const errorRegex = new RegExp(`\\b${error.correction}\\b`, 'g');
          highlightedTranscript = highlightedTranscript.replace(errorRegex, (match:any) => {
            return `<span class="error-highlight" data-id="${index}" data-key="${error.key}">${match}</span>`;
          });
        });
      }

      return highlightedTranscript;
    }

    const highlightedTranscript = highlightErrors(transcript, this.errors);

    setTimeout(() => {
      this.addErrorEventListeners();
    });

    return this.domSanitizer.bypassSecurityTrustHtml(highlightedTranscript);
  }

  highlightTranscriptArrayErrors(transcript: any, optimizedTranscript: any): any {
    if (optimizedTranscript === null || optimizedTranscript === 'null') {
      return null;
    }

    const jsonTextIndex = optimizedTranscript?.OptimizedTranscription;
    if (!jsonTextIndex) {
      return transcript;
    }

    // let errorData;
    // try {
    //   errorData = optimizedTranscript['JSONText'];
    //   this.totalError = errorData?.factual.length + errorData?.grammatical.length + errorData?.medTerm.length;
    // } catch (e) {
    //   return transcript;
    // }

    // this.errors = [
    //   ...errorData.factual.map((err: any) => ({ ...err, key: 'factual' })),
    //   ...errorData.grammatical.map((err: any) => ({ ...err, key: 'grammatical' })),
    //   ...errorData.medTerm.map((err: any) => ({ ...err, key: 'medTerm' })),
    // ];

    // function highlightErrors(transcript: any[], errors: any[]): string {
    //   let highlightedTranscript = JSON.parse(JSON.stringify(transcript));
    //   errors.forEach((error, index) => {
    //     const errorRegex = new RegExp(`\\b${error.error}\\b`, 'g');
    //     highlightedTranscript.forEach((sentence: any, i: number) => {
    //       if (sentence.Doctor) {
    //         sentence.Doctor = sentence.Doctor.replace(errorRegex, (match: string) => {
    //           return `<span class="error-highlight" data-id="${index}" data-key="${error.key}">${match}</span>`;
    //         });
    //       }
    //       if (sentence.Patient) {
    //         sentence.Patient = sentence.Patient.replace(errorRegex, (match: string) => {
    //           return `<span class="error-highlight" data-id="${index}" data-key="${error.key}">${match}</span>`;
    //         });
    //       }
    //     });
    //   });
    //   return highlightedTranscript;
    // }

    // const highlightedTranscript = highlightErrors(jsonTextIndex, this.errors);

    // setTimeout(() => {
    //   this.addErrorEventListeners();
    // });

    // console.log(highlightedTranscript, "For Array response");
    // return highlightedTranscript;
  }


  addErrorEventListeners() {
    const errorElements = document.querySelectorAll('.error-highlight');

    errorElements.forEach((element: any) => {
      element.addEventListener('mouseover', (event: MouseEvent) => {
        const errorIndex = (event.target as HTMLElement).getAttribute('data-id');
        if (errorIndex !== null) {
          this.showSuggestionBox(event, +errorIndex);
        }
      });

      element.addEventListener('mouseout', (event: MouseEvent) => {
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

  showSuggestionBox(event: MouseEvent, errorIndex: number) {
    this.currentErrorIndex = errorIndex;
    const error = this.errors[errorIndex];
    this.updateHighlightboxContent(error);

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

  updateHighlightboxContent(error: any) {
    const errorTextElement = this.highlightboxWrapper.nativeElement.querySelector('.errorText');
    const correctTextElement = this.highlightboxWrapper.nativeElement.querySelector('.correctText');
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector('.changesentenceControl') as HTMLInputElement;
    if (errorTextElement && correctTextElement && inputElement) {
      errorTextElement.textContent =  error.correction || error.corrected;
      correctTextElement.textContent = error.error;
      inputElement.value = '';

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
        if (this.optimizesTranscript) {
          const errorCategory = error.key;
          const errorList = this.optimizesTranscript['JSONText:'][errorCategory] || this.optimizesTranscript[errorCategory];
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
      if (this.optimizesTranscript) {
        const errorCategory = this.errors[this.currentErrorIndex].key;
        const errorList = this.optimizesTranscript['JSONText:'][errorCategory] || this.optimizesTranscript[errorCategory];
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
      this.updateHighlightboxContent(nextError);
      this.moveSuggestionBoxToError(this.currentErrorIndex);
    }
  }

  prevError() {
    if (this.currentErrorIndex > 0) {
      this.currentErrorIndex--;
      const prevError = this.errors[this.currentErrorIndex];
      this.updateHighlightboxContent(prevError);
      this.moveSuggestionBoxToError(this.currentErrorIndex);
    }
  }

  moveSuggestionBoxToError(errorIndex: number) {
    const errorElement = document.querySelector(`.error-highlight[data-id="${errorIndex}"]`);
    if (errorElement) {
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

      highlightbox.style.left = `${left}px`;
      highlightbox.style.top = `${top}px`;
    }
  }

  copyToClipboard() {
    console.log(this.transcriptOption, "ffffffffffffffff");
    let target:any
    if(this.transcriptOption === 'optimised' && this.conversationType === 1){
      target = document.querySelector('.optmizedTranscript')!;
    }else if(this.transcriptOption === 'optimised' && this.conversationType === 2){
      target = document.querySelector('.doctorPatientConversation')!;
    }else{
      target = document.querySelector('.transcript')!;
    }
    if(target){
      navigator.clipboard.writeText(target.textContent!).then(()=>{
        this.toasterService.success("Copied")
      })
    }
  }

  ngAfterViewInit() {
    this.addErrorEventListeners();
  }
}
