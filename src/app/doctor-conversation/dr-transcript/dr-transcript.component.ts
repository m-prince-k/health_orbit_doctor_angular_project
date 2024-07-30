import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatSelectChange } from '@angular/material/select';

@Component({
  selector: 'app-dr-transcript',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './dr-transcript.component.html',
  styleUrl: './dr-transcript.component.scss'
})
export class DrTranscriptComponent implements OnInit {

  @Output() startnewsession: EventEmitter<boolean> = new EventEmitter(false);
  optionsList = ["Add note", "Start new session"];
  @Input() transcript: string = '';
  @Input() optimizesTranscript: any = '';
  @Input() isOptimizeLoading: boolean = true;
  @Input() sessionList: any[] = [];
  optimizedTranscriptValue!: string;
  errors: any[] = [];
  currentErrorIndex: number = 0;
  errorStartStep = 1;
  totalError!: number;
  addNote: string = '';
  selectedSession: any;
  transcriptoption: string = 'original';

  ngOnInit(): void {
    this.sessionList = this.sessionList.map((el: any) => {
      return { id: el?.id, selected: false, name: el?.session_id, date: el?.created_at, transcription: { original: el?.transcription, optimised: '' } }
    });
    this.selectedSession = this.sessionList[0];
  }

  ngOnChanges() {
    if (this.optimizesTranscript) {
      this.optimizedTranscriptValue = this.highlightTrancErr(this.transcript, this.optimizesTranscript)
      this.transcriptoption = 'optimised'
    } else {
      this.optimizedTranscriptValue = this.optimizesTranscript
    }
  }

  getSelected(event: MatSelectChange) {
    this.selectedSession = event;
  }

  transcriptType(type: string) {
    this.transcriptoption = type;
  }

  getOptions(type: string) {
    if (type === 'Add note') {
      this.addNote = type;
    };
    if (type === 'Start new session') {
      this.startnewsession.emit(true);
    }
  }

  addNotes(event: Event) {
    const inputElement = event.target as HTMLTextAreaElement;
    const value = inputElement.value;
    console.log(value);
  }

  highlightTrancErr(transcript: any, optimizedTranscript: any): any {
    if (optimizedTranscript === null || optimizedTranscript === 'null') {
      return null;
    } else {
      // try {
      //   optimizedTranscript = JSON.parse(optimizedTranscript) || null;
      // } catch (e) {
      //   return transcript;
      // }
    }
    const jsonTextIndex = optimizedTranscript?.optimizedTranscription || optimizedTranscript?.OptimizedTranscription;
    if (!jsonTextIndex) {
      return transcript;
    }
    let errorData;
    try {
      errorData = optimizedTranscript['JSONText:'] || optimizedTranscript?.JSONText;
      console.log(errorData, errorData, length)
      this.totalError = errorData?.factual.length + errorData?.grammatical.length + errorData?.medTerm.length;
    } catch (e) {
      return transcript;
    }

    function highlightErrors(transcript: string, errors: any[]): string {
      let highlightedTranscript = transcript;
      if (highlightedTranscript) {
        errors.forEach((error, index) => {
          const errorRegex = new RegExp(`\\b${error.error}\\b`, 'g');
          highlightedTranscript = highlightedTranscript.replace(errorRegex, `<span class="error-highlight" data-error-key="${error.key}" id=${index}>${error.error}</span>`);
        });
      }
      return highlightedTranscript;
    }

    const highlightedTranscript = highlightErrors(transcript, [
      ...errorData.factual.map((err: any) => ({ ...err, key: 'factual' })),
      ...errorData.grammatical.map((err: any) => ({ ...err, key: 'grammatical' })),
      ...errorData.medTerm.map((err: any) => ({ ...err, key: 'medTerm' })),
    ]);

    console.log(highlightedTranscript, "highlightTranscript")
    return highlightedTranscript;
  }

  get currentError() {
    return this.errors[this.currentErrorIndex];
  }

  nextError() {
    if (this.currentErrorIndex < this.errors.length - 1) {
      this.currentErrorIndex++;
    }
  }

  prevError() {
    if (this.currentErrorIndex > 0) {
      this.currentErrorIndex--;
    }
  }

}
