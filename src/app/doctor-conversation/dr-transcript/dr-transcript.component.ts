import {
  Component, ElementRef, EventEmitter, inject, Input, OnInit, Output,
  Renderer2, ViewChild, OnChanges, SimpleChanges, ChangeDetectionStrategy, ChangeDetectorRef, AfterViewInit,
  AfterViewChecked,
  NgZone
} from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatSelectChange } from '@angular/material/select';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ConversationService } from '../../shared/services/conversation.service';
import { get_session_dataRespone } from '../../shared/modal/newPayload.modal';
import { EncryptionService } from '../../shared/services/encryption-service';
import { ToastrService } from 'ngx-toastr';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-dr-transcript',
  standalone: true,
  imports: [SharedModule, NgIf],
  templateUrl: './dr-transcript.component.html',
  styleUrls: ['./dr-transcript.component.scss'],
})
export class DrTranscriptComponent implements OnInit, OnChanges {
  @Input() isOptimizeLoading: boolean = true;
  @Input() conversationType: number = 0;
  @Input() isSummaryCreated: boolean = false;
  @Input() transcriptValue: string = '';
  @Input() optimiseTranscriptValue: any;
  @Input() isOptimizeTranscript: boolean = true;
  @Input() fileURL!:string;
  @Input() sessionList: any[] = [];
  @Output() trascriptPageActive: EventEmitter<any> = new EventEmitter();

  @ViewChild('highlightboxWrapper') highlightboxWrapper!: ElementRef;

  optimizedTranscriptValue!: SafeHtml;
  twoTranscriptArray: any;
  errors: any[] = [];
  currentErrorIndex: number = 0;
  totalError!: number;
  addNote: string = '';
  selectedSession: any;
  transcriptOption: string = 'original';

  renderer = inject(Renderer2);
  domSanitizer = inject(DomSanitizer);
  conversationService = inject(ConversationService);
  encryptionService = inject(EncryptionService);
  changeDetection = inject(ChangeDetectorRef);
  toasterService = inject(ToastrService);
  ngZone = inject(NgZone)

  ngOnInit(): void {
    this.sessionList = this.sessionList.map((el: any) => ({
      ...el, selected: false,
      transcription: { original: el?.transcription, optimised: '' }
    }));
    const lastSession = this.encryptionService.getDecryptedData('last_session_modal_id');
    this.selectedSession = lastSession ?
      this.sessionList.find((el: any) => el.id === lastSession) :
      this.sessionList[this.sessionList.length - 1];
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.fileURL = this.fileURL;
    if (this.optimiseTranscriptValue && (this.conversationType === 1 || this.conversationType === 2)) {
      this.highlightTranscriptArrayErrors(this.transcriptValue, this.optimiseTranscriptValue).then((modifiedTranscript: Array<{ start: string, text: string }>) => {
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

    if (this.sessionList && this.sessionList.length) {
      this.selectedSession = this.sessionList[this.sessionList.length - 1];
      console.log(this.selectedSession, "this.selectedSession")
      this.fileURL  = this.selectedSession?.file_url;
    }
  }
  createSummary(): void {
    this.trascriptPageActive.emit('create_summary');
  }

  showSummary(): void {
    this.trascriptPageActive.emit('show_summary');
  }

  getSelected(event: any): void {
    this.fileURL = '';
    if (event) {
      this.selectedSession = event;
      this.conversationService.getSessionData({ session_id: event?.session_id, session_model_id: event?.id }).subscribe({
        next: (response: get_session_dataRespone) => {
          if (response?.status === 200) {
            this.transcriptOption = 'original';
            this.transcriptValue = response?.data[0]?.transcription;
            this.fileURL = response?.data[0]?.file_url;
            const parsedJson = JSON.parse(response?.data[0]?.optimized_transcript);
            if (parsedJson) {
              this.highlightTranscriptArrayErrors(this.transcriptValue, parsedJson).then((modifiedTranscript: Array<{ start: string, text: string }>) => {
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
              // this.setOptimizedTranscript();
            }
            this.changeDetection.detectChanges();
          }
        }
      });
    }
  }

  transcriptType(type: string): void {
    this.transcriptOption = type;
    if (this.transcriptOption === 'optimised') {
      this.highlightTranscriptArrayErrors(this.transcriptValue, this.optimiseTranscriptValue).then((modifiedTranscript: Array<{ start: string, text: string }>) => {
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
  }

  getOptions(type: string): void {
    if (type === 'Add note') {
      this.addNote = type;
    } else if (type === 'Start new session') {
      this.trascriptPageActive.emit('start_new_session');
      this.transcriptValue = '';
      this.optimizedTranscriptValue = '';
      // this.setOptimizedTranscript();
      this.optimiseTranscriptValue = '';
      localStorage.setItem('session_type', '2');
      this.conversationService.selectConversation$.set(1);
      this.conversationService.startNewSession$.update(() => '1');
      this.conversationService.isTranslate.update(() => false);
    }
  }

  addNotes(event: Event): void {
    const inputElement = event.target as HTMLTextAreaElement;
    this.addNote = inputElement.value;
  }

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

      console.log(this.errors,"Global errors")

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
    this.updateHighlightboxContent(error,errorKey);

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

  updateHighlightboxContent(error: any, errorKey:string) {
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
      this.updateHighlightboxContent(nextError,errorKey);
      this.moveSuggestionBoxToError(this.currentErrorIndex);
    }
  }

  prevError() {
    if (this.currentErrorIndex > 0) {
      this.currentErrorIndex--;
      const prevError = this.errors[this.currentErrorIndex];
      const errorKey = this.errors[this.currentErrorIndex]?.key;
      this.updateHighlightboxContent(prevError,errorKey);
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



  copyToClipboard() {
    let target: any
    if (this.transcriptOption === 'optimised' && this.conversationType === 1) {
      target = document.querySelector('.optmizedTranscript')!;
    } else if (this.transcriptOption === 'optimised' && this.conversationType === 2) {
      target = document.querySelector('.doctorPatientConversation')!;
    } else {
      target = document.querySelector('.Originaltranscript')!;
    }
    if (target) {
      navigator.clipboard.writeText(target.textContent!).then(() => {
        this.toasterService.success("Copied")
      })
    }
  }
}
