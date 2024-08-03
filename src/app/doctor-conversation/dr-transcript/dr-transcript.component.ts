import { Component, ElementRef, EventEmitter, inject, Input, OnInit, Output, Renderer2, ViewChild, OnChanges, SimpleChanges, NgZone, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatSelectChange } from '@angular/material/select';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ConversationService } from '../../shared/services/conversation.service';
import { get_session_dataRespone } from '../../shared/modal/newPayload.modal';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-dr-transcript',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './dr-transcript.component.html',
  styleUrls: ['./dr-transcript.component.scss'] // Fixed typo from 'styleUrl'
})
export class DrTranscriptComponent implements OnInit, OnChanges {

  @Output() startnewsession: EventEmitter<boolean> = new EventEmitter(false);
  optionsList: string[] = ["Add note", "Start new session"];
  @Input() transcript: string = '';
  @Input() optimizesTranscript: any = '';
  @Input() isOptimizeLoading: boolean = true;
  @Input() sessionList: any[] = [];

  optimizedTranscriptValue!: SafeHtml;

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
  toasterService = inject(ToastrService)
  ngZone = inject(NgZone)
  changeDetection = inject(ChangeDetectorRef)

  ngOnInit(): void {
    this.sessionList = this.sessionList.map((el: any) => ({
      id: el?.id,
      selected: false,
      name: el?.session_id,
      date: el?.created_at,
      transcription: { original: el?.transcription, optimised: '' }
    }));
    this.selectedSession = this.sessionList[0];
  }

  ngOnChanges(changes: SimpleChanges): void {
    try {
      debugger;
      console.log(this.optimizesTranscript, "dr-transcript", changes, "12w121wwsaaaaaaaa");
  
      if (this.optimizesTranscript) {
        this.transcriptOption = 'optimised';
        this.optimizedTranscriptValue = this.highlightTrancErr(this.transcript, this.optimizesTranscript);
      }
  
      console.log(this.sessionList, "selection list");
  
      // Manually trigger change detection if necessary
      this.changeDetection.detectChanges();
    } catch (error) {
      console.error('Error in ngOnChanges:', error);
    }
  }

  showSummary() {
    this.conversationService.showSummary$.set(true);
  }

  getSelected(event: any): void {
    if (event) {
      this.selectedSession = event;
      this.conversationService.getSessionData({ session_id: event?.name }).subscribe({
        next: (response: get_session_dataRespone) => {
          if (response?.status === 200) {
            this.transcript = response?.data[0]?.transcription;
            const parsedJson = JSON.parse(response?.data[0]?.optimized_transcript);
            console.log(parsedJson, "Aaaaaaaaaa")
            if (parsedJson) {
              this.optimizedTranscriptValue = this.highlightTrancErr(this.transcript, parsedJson);
            }
          }
        }
      })
    }
  }

  transcriptType(type: string): void {
    this.transcriptOption = type;
  }

  getOptions(type: string): void {
    if (type === 'Add note') {
      this.addNote = type;
    }
    if (type === 'Start new session') {
      this.startnewsession.emit(true);
      this.transcript = '';
      this.optimizedTranscriptValue = '';
      this.optimizesTranscript = ''
      localStorage.setItem('session_type', '2');
    }
  }

  ngDoCheck() {
    console.log("change detection running")
  }
  addNotes(event: Event): void {
    const inputElement = event.target as HTMLTextAreaElement;
    console.log(inputElement.value);
  }

  highlightTrancErr(transcript: any, optimizedTranscript: any): any {
    this.optimizesTranscript = optimizedTranscript;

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

    const highlightedTranscript = this.highlightErrors(transcript, this.errors);

    setTimeout(() => {
      this.addErrorEventListeners();
    });

    return this.domSanitizer.bypassSecurityTrustHtml(highlightedTranscript);
  }

  highlightErrors(transcript: string, errors: any[]): string {
    let highlightedTranscript = transcript;
    if (highlightedTranscript) {
      errors.forEach((error, index) => {
        const errorRegex = new RegExp(`\\b${error.error}\\b`, 'g');
        highlightedTranscript = highlightedTranscript.replace(errorRegex, (match) => {
          return `<span class="error-highlight" data-id="${index}" data-key="${error.key}">${match}</span>`;
        });
      });
    }
    return highlightedTranscript;
  }

  addErrorEventListeners() {
    this.ngZone.runOutsideAngular(() => {
      const errorElements = document.querySelectorAll('.error-highlight');

      errorElements.forEach((element: any) => {
        element.addEventListener('mouseover', (event: MouseEvent) => {
          const errorIndex = (event.target as HTMLElement).getAttribute('data-id');
          if (errorIndex !== null) {
            this.ngZone.run(() => this.showSuggestionBox(event, +errorIndex));
          }
        });

        element.addEventListener('mouseout', (event: MouseEvent) => {
          if (!this.highlightboxWrapper.nativeElement.contains(event.relatedTarget)) {
            this.ngZone.run(() => this.hideSuggestionBox());
          }
        });
      });

      this.highlightboxWrapper.nativeElement.addEventListener('mouseout', (event: MouseEvent) => {
        if (!Array.from(errorElements).some(el => el.contains(event.relatedTarget as Node))) {
          this.ngZone.run(() => this.hideSuggestionBox());
        }
      });

      this.highlightboxWrapper.nativeElement.addEventListener('mouseover', () => {
        this.ngZone.run(() => {
          this.highlightboxWrapper.nativeElement.style.display = 'block';
        });
      });
    });
  }

  showSuggestionBox(event: MouseEvent, errorIndex: number) {
    this.currentErrorIndex = errorIndex;
    const error = this.errors[errorIndex];
    this.updateHighlightboxContent(error);

    this.ngZone.runOutsideAngular(() => {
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
    });
  }

  hideSuggestionBox() {
    this.ngZone.runOutsideAngular(() => {
      const highlightbox = this.highlightboxWrapper.nativeElement;
      highlightbox.style.display = 'none';
    });
  }

  updateHighlightboxContent(error: any) {
    this.ngZone.runOutsideAngular(() => {
      const errorTextElement = this.highlightboxWrapper.nativeElement.querySelector('.errorText');
      const correctTextElement = this.highlightboxWrapper.nativeElement.querySelector('.correctText');
      const inputElement = this.highlightboxWrapper.nativeElement.querySelector('.changesentenceControl') as HTMLInputElement;
      if (errorTextElement && correctTextElement && inputElement) {
        errorTextElement.textContent = error.error;
        correctTextElement.textContent = error.correction || error.corrected;
        inputElement.value = '';

        // Add click event listener to correctText to replace error in optimized transcript
        correctTextElement.addEventListener('click', () => {
          this.ngZone.run(() => this.replaceErrorWithCorrection(error));
        });
      }
    });
  }

  replaceErrorWithCorrection(error: any) {
    const errorIndex = this.errors.indexOf(error);
    if (errorIndex !== -1) {
      const newSentence = error.correction || error.corrected;
      if (newSentence) {
        this.ngZone.runOutsideAngular(() => {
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

          this.ngZone.run(() => this.hideSuggestionBox());
        });
      }
    }
  }

  updateTranscriptWithCorrection() {
    this.ngZone.runOutsideAngular(() => {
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

        this.ngZone.run(() => this.hideSuggestionBox());
      }
    });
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
    this.ngZone.runOutsideAngular(() => {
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
    });
  }

  copyToClipboard() {
    this.ngZone.runOutsideAngular(() => {
      if (this.transcriptOption === 'optimised') {
        const optimiseTranscript: HTMLParagraphElement = document.querySelector('.optmizedTranscript')!;
        if (optimiseTranscript) {
          navigator.clipboard.writeText(optimiseTranscript.textContent!).then(() => {
            this.ngZone.run(() => this.toasterService.success("Copied"));
          });
        }
      } else {
        const transcript: HTMLParagraphElement = document.querySelector('.transcript')!;
        if (transcript) {
          navigator.clipboard.writeText(transcript.textContent!).then(() => {
            this.ngZone.run(() => this.toasterService.success("Copied"));
          });
        }
      }
    });
  }

  ngAfterViewInit() {
    this.addErrorEventListeners();
  }
}
