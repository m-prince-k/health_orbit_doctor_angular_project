import { Component, ElementRef, EventEmitter, inject, Input, OnInit, Output, Renderer2, ViewChild, OnChanges, SimpleChanges } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatSelectChange } from '@angular/material/select';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ConversationService } from '../../shared/services/conversation.service';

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
  conversationService = inject(ConversationService)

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
    if (this.optimizesTranscript) {
      this.optimizedTranscriptValue = this.highlightTranscriptErrors(this.transcript, this.optimizesTranscript)
      this.transcriptOption = 'optimised';
    }
    console.log(this.sessionList, "selection list");
  }

  showSummary(){
    this.conversationService.showSummary$.set(true);
  }

  getSelected(event: MatSelectChange): void {
    console.log(event)
    this.selectedSession = event.value;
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
      localStorage.setItem('session_type','2');
    }
  }

  addNotes(event: Event): void {
    const inputElement = event.target as HTMLTextAreaElement;
    console.log(inputElement.value);
  }

  highlightTranscriptErrors(transcript: string, optimizedTranscript: any): SafeHtml {
    if (!optimizedTranscript || optimizedTranscript === 'null') {
      return this.domSanitizer.bypassSecurityTrustHtml(transcript);
    }

    const jsonTextIndex = optimizedTranscript?.optimizedTranscription || optimizedTranscript?.OptimizedTranscription;
    if (!jsonTextIndex) {
      return this.domSanitizer.bypassSecurityTrustHtml(transcript);
    }

    let errorData;
    try {
      errorData = optimizedTranscript['JSONText:'] || optimizedTranscript?.JSONText;
      this.totalError = errorData?.factual.length + errorData?.grammatical.length + errorData?.medTerm.length;
    } catch (e) {
      return this.domSanitizer.bypassSecurityTrustHtml(transcript);
    }

    this.errors = [
      ...errorData.factual.map((err: any) => ({ ...err, key: 'factual' })),
      ...errorData.grammatical.map((err: any) => ({ ...err, key: 'grammatical' })),
      ...errorData.medTerm.map((err: any) => ({ ...err, key: 'medTerm' })),
    ];

    const highlightedTranscript = this.highlightErrorsInTranscript(transcript, this.errors);

    setTimeout(() => {
      this.addErrorEventListeners();
    });

    return this.domSanitizer.bypassSecurityTrustHtml(highlightedTranscript);
  }

  private highlightErrorsInTranscript(transcript: string, errors: any[]): string {
    let highlightedTranscript = transcript;
    if (highlightedTranscript) {
      errors.forEach((error, index) => {
        const errorRegex = new RegExp(`\\b${error.error}\\b`, 'g');
        highlightedTranscript = highlightedTranscript.replace(errorRegex, `<span class="error-highlight" data-error-key="${error.key}" data-error-index="${index}">${error.error}</span>`);
      });
    }
    return highlightedTranscript;
  }

  private addErrorEventListeners(): void {
    const errorElements = document.querySelectorAll('.error-highlight');

    console.log('Error Elements:', errorElements);

    errorElements.forEach((element: any) => {
      console.log('Attaching event listener to element:', element);
      element.addEventListener('mouseover', (event: MouseEvent) => {
        const errorIndex = (event.target as HTMLElement).getAttribute('data-error-index');
        console.log('Mouseover event triggered:', errorIndex);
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

  private showSuggestionBox(event: MouseEvent, errorIndex: number): void {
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

  private hideSuggestionBox(): void {
    const highlightbox = this.highlightboxWrapper.nativeElement;
    highlightbox.style.display = 'none';
  }

  private replaceErrorWithCorrection(error: any) {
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

  private updateHighlightboxContent(error: any): void {
    const errorTextElement = this.highlightboxWrapper.nativeElement.querySelector('.errorText');
    const correctTextElement = this.highlightboxWrapper.nativeElement.querySelector('.correctText');
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector('.changesentenceControl') as HTMLInputElement;
    if (errorTextElement && correctTextElement && inputElement) {
      errorTextElement.textContent = error.error;
      correctTextElement.textContent = error.correction;
      inputElement.value = '';

      correctTextElement.addEventListener('click', () => {
        this.replaceErrorWithCorrection(error);
      });
    }
  }

  updateTranscriptWithCorrection(): void {
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector('.changesentenceControl') as HTMLInputElement;
    const newSentence = inputElement.value;
    if (newSentence) {
      const error = this.errors[this.currentErrorIndex];
      const errorRegex = new RegExp(`\\b${error.error}\\b`, 'g');

      this.errors[this.currentErrorIndex].correction = newSentence;

      const errorElements = document.querySelectorAll(`.error-highlight[data-error-index="${this.currentErrorIndex}"]`);
      errorElements.forEach((element) => {
        element.textContent = newSentence;
      });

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

  nextError(): void {
    if (this.currentErrorIndex < this.totalError - 1) {
      this.currentErrorIndex++;
      const nextError = this.errors[this.currentErrorIndex];
      this.updateHighlightboxContent(nextError);
      this.moveSuggestionBoxToError(this.currentErrorIndex);
    }
  }

  prevError(): void {
    if (this.currentErrorIndex > 0) {
      this.currentErrorIndex--;
      const prevError = this.errors[this.currentErrorIndex];
      this.updateHighlightboxContent(prevError);
      this.moveSuggestionBoxToError(this.currentErrorIndex);
    }
  }

  private moveSuggestionBoxToError(errorIndex: number): void {
    const errorElement = document.querySelector(`.error-highlight[data-error-index="${errorIndex}"]`);
    if (errorElement) {
      const rect = errorElement.getBoundingClientRect();
      const highlightbox = this.highlightboxWrapper.nativeElement;
      highlightbox.style.display = 'block';
      highlightbox.style.left = `${rect.left + window.scrollX}px`;
      highlightbox.style.top = `${rect.bottom + window.scrollY}px`;
    }
  }
}
