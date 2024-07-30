import { Component, ElementRef, EventEmitter, inject, Input, OnInit, Output, Renderer2, ViewChild } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatSelectChange } from '@angular/material/select';
import { DomSanitizer } from '@angular/platform-browser';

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
  totalError!:number;

  @ViewChild('highlightboxWrapper') highlightboxWrapper!: ElementRef;
  sessionList: any[] = [
    {
      id: 1, name: "Session 1_GP-0103-HPRSC_0806", time: 'Mon, Jul 8th, 6:30pm',
      transcription: {
        original: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, a pulse rate of 120 beats per minute, a blood pressure of 110/70 mmHg, and a respiratory rate of 24 breaths per minute. He appeared unwell and reported experiencing dizziness. Chest examination revealed bronchial breath sounds in the right lower infrascapular area with numerous repetitions. The cardiovascular assessment demonstrated regular heart sounds without murmurs. The gastrointestinal system was also normal, with the liver and spleen not palpable. Neurologically, all reflexes were normal. Although the patient was drowsy, he was conscious and well-oriented. To further investigate and manage the patient’s condition, several tests have been recommended. These include a urine routine examination to check for possible infections or abnormalities, a complete blood count to assess for infection or anemia, and C-reactive protein (CRP) levels to evaluate the inflammatory response. Random blood sugar and glycosylated hemoglobin tests are suggested to evaluate the patient’s glucose metabolism and check for diabetes. A chest X-ray is advised to visualize the lung fields and identify any possible pneumonia or other lung pathology. ",
        optimised: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, "
      }
    },
    {
      id: 2, name: "Session 2_GP-0103-HPRSC_0807", time: 'Tue, Jul 9th, 6:30pm',
      transcription: {
        original: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, a pulse rate of 120 beats per minute, a blood pressure of 110/70 mmHg, and a respiratory rate of 24 breaths per minute. He appeared unwell and reported experiencing dizziness. Chest examination revealed bronchial breath sounds in the right lower infrascapular area with numerous repetitions. The cardiovascular assessment demonstrated regular heart sounds without murmurs. The gastrointestinal system was also normal, with the liver and spleen not palpable. Neurologically, all reflexes were normal. Although the patient was drowsy, he was conscious and well-oriented. To further investigate and manage the patient’s condition, several tests have been recommended. These include a urine routine examination to check for possible infections or abnormalities, a complete blood count to assess for infection or anemia, and C-reactive protein (CRP) levels to evaluate the inflammatory response. Random blood sugar and glycosylated hemoglobin tests are suggested to evaluate the patient’s glucose metabolism and check for diabetes. A chest X-ray is advised to visualize the lung fields and identify any possible pneumonia or other lung pathology. ",
        optimised: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, a pulse rate of 120 beats per minute, a blood pressure of 110/70 mmHg, and a respiratory rate of 24 breaths per minute. He appeared unwell and reported experiencing dizziness. Chest examination revealed bronchial breath sounds in the right lower infrascapular area with numerous repetitions. The cardiovascular assessment demonstrated regular heart sounds without murmurs. The gastrointestinal system was also normal, with the liver and spleen not palpable. Neurologically, all reflexes were normal. Although the patient was drowsy, he was conscious and well-oriented. To further investigate and manage the patient’s condition, several tests have been recommended. These include a urine routine examination to check for possible infections or abnormalities, a complete blood count to assess for infection or anemia, and C-reactive protein (CRP) levels to evaluate the inflammatory response. Random blood sugar and glycosylated hemoglobin tests are suggested to evaluate the patient’s glucose metabolism and check for diabetes. A chest X-ray is advised to visualize the lung fields and identify any possible pneumonia or other lung pathology. Additionally, serum creatinine and blood urea nitrogen tests are recommended to assess renal function, while liver function tests will help evaluate the liver’s health and rule out hepatic involvement. The treatment plan prescribed includes an injection of Ceftriaxone 1 gram daily for 5 days to address any bacterial infection, along with Clarithromycin 500 mg tablets twice daily for 5 days to provide additional antibacterial coverage. Additionally, the patient is advised to take mucolytics such as Bromhexine syrup, 10 ml three times daily, to help break down mucus in the respiratory tract. For managing fever, Paracetamol 1 gram is recommended every 6 hours or as needed. The patient is instructed to return for a follow-up appointment tomorrow to receive the injection and for further assessment. This follow-up will allow for monitoring of the patient's progress and adjustment of the treatment plan as necessary based on the clinical response and results of the investigations."
      }
    },
    {
      id: 3, name: "Session 3_GP-0103-HPRSC_0808", time: 'Wed, Jul 10th, 6:30pm',
      transcription: {
        original: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, a pulse rate of 120 beats per minute, a blood pressure of 110/70 mmHg, and a respiratory rate of 24 breaths per minute. He appeared unwell and reported experiencing dizziness. Chest examination revealed bronchial breath sounds in the right lower infrascapular area with numerous repetitions. The cardiovascular assessment demonstrated regular heart sounds without murmurs. The gastrointestinal system was also normal, with the liver and spleen not palpable. Neurologically, all reflexes were normal. Although the patient was drowsy, he was conscious and well-oriented. To further investigate and manage the patient’s condition, several tests have been recommended. These include a urine routine examination to check for possible infections or abnormalities, a complete blood count to assess for infection or anemia, and C-reactive protein (CRP) levels to evaluate the inflammatory response. Random blood sugar and glycosylated hemoglobin tests are suggested to evaluate the patient’s glucose metabolism and check for diabetes. A chest X-ray is advised to visualize the lung fields and identify any possible pneumonia or other lung pathology. ",
        optimised: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, a pulse rate of 120 beats per minute, a blood pressure of 110/70 mmHg, and a respiratory rate of 24 breaths per minute. He appeared unwell and reported experiencing dizziness. Chest examination revealed bronchial breath sounds in the right lower infrascapular area with numerous repetitions. The cardiovascular assessment demonstrated regular heart sounds without murmurs. The gastrointestinal system was also normal, with the liver and spleen not palpable. Neurologically, all reflexes were normal. Although the patient was drowsy, he was conscious and well-oriented. To further investigate and manage the patient’s condition, several tests have been recommended. These include a urine routine examination to check for possible infections or abnormalities, a complete blood count to assess for infection or anemia, and C-reactive protein (CRP) levels to evaluate the inflammatory response. Random blood sugar and glycosylated hemoglobin tests are suggested to evaluate the patient’s glucose metabolism and check for diabetes. A chest X-ray is advised to visualize the lung fields and identify any possible pneumonia or other lung pathology. Additionally, serum creatinine and blood urea nitrogen tests are recommended to assess renal function, while liver function tests will help evaluate the liver’s health and rule out hepatic involvement. The treatment plan prescribed includes an injection of Ceftriaxone 1 gram daily for 5 days to address any bacterial infection, along with Clarithromycin 500 mg tablets twice daily for 5 days to provide additional antibacterial coverage. Additionally, the patient is advised to take mucolytics such as Bromhexine syrup, 10 ml three times daily, to help break down mucus in the respiratory tract. For managing fever, Paracetamol 1 gram is recommended every 6 hours or as needed. The patient is instructed to return for a follow-up appointment tomorrow to receive the injection and for further assessment. This follow-up will allow for monitoring of the patient's progress and adjustment of the treatment plan as necessary based on the clinical response and results of the investigations."
      }
    },
    {
      id: 4, name: "Session 4_GP-0103-HPRSC_0809", time: 'Thu, Jul 11th, 6:30pm',
      transcription: {
        original: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, a pulse rate of 120 beats per minute, a blood pressure of 110/70 mmHg, and a respiratory rate of 24 breaths per minute. He appeared unwell and reported experiencing dizziness. Chest examination revealed bronchial breath sounds in the right lower infrascapular area with numerous repetitions. The cardiovascular assessment demonstrated regular heart sounds without murmurs. The gastrointestinal system was also normal, with the liver and spleen not palpable. Neurologically, all reflexes were normal. Although the patient was drowsy, he was conscious and well-oriented. To further investigate and manage the patient’s condition, several tests have been recommended. These include a urine routine examination to check for possible infections or abnormalities, a complete blood count to assess for infection or anemia, and C-reactive protein (CRP) levels to evaluate the inflammatory response. Random blood sugar and glycosylated hemoglobin tests are suggested to evaluate the patient’s glucose metabolism and check for diabetes. A chest X-ray is advised to visualize the lung fields and identify any possible pneumonia or other lung pathology. ",
        optimised: "Upon physical examination, the patient had a temperature of 39 degrees Celsius, a pulse rate of 120 beats per minute, a blood pressure of 110/70 mmHg, and a respiratory rate of 24 breaths per minute. He appeared unwell and reported experiencing dizziness. Chest examination revealed bronchial breath sounds in the right lower infrascapular area with numerous repetitions. The cardiovascular assessment demonstrated regular heart sounds without murmurs. The gastrointestinal system was also normal, with the liver and spleen not palpable. Neurologically, all reflexes were normal. Although the patient was drowsy, he was conscious and well-oriented. To further investigate and manage the patient’s condition, several tests have been recommended. These include a urine routine examination to check for possible infections or abnormalities, a complete blood count to assess for infection or anemia, and C-reactive protein (CRP) levels to evaluate the inflammatory response. Random blood sugar and glycosylated hemoglobin tests are suggested to evaluate the patient’s glucose metabolism and check for diabetes. A chest X-ray is advised to visualize the lung fields and identify any possible pneumonia or other lung pathology. Additionally, serum creatinine and blood urea nitrogen tests are recommended to assess renal function, while liver function tests will help evaluate the liver’s health and rule out hepatic involvement. The treatment plan prescribed includes an injection of Ceftriaxone 1 gram daily for 5 days to address any bacterial infection, along with Clarithromycin 500 mg tablets twice daily for 5 days to provide additional antibacterial coverage. Additionally, the patient is advised to take mucolytics such as Bromhexine syrup, 10 ml three times daily, to help break down mucus in the respiratory tract. For managing fever, Paracetamol 1 gram is recommended every 6 hours or as needed. The patient is instructed to return for a follow-up appointment tomorrow to receive the injection and for further assessment. This follow-up will allow for monitoring of the patient's progress and adjustment of the treatment plan as necessary based on the clinical response and results of the investigations."
      }
    },
  ]
  addNote: string = '';
  selectedSession: any;
  transcriptoption: string = 'original';

  renderer = inject(Renderer2);
  domSanitizer = inject(DomSanitizer)

  ngOnInit(): void {
    this.sessionList = this.sessionList.map((el: any) => {
      return { id: el?.id, selected: false, name: el?.session_id, date: el?.created_at, transcription: { original: el?.transcription, optimised: '' } }
    });
    this.selectedSession = this.sessionList[0];
  }

  ngOnChanges() {
    if (this.optimizesTranscript) {
      this.optimizedTranscriptValue = this.highlightTrancErr(this.transcript, this.optimizesTranscript)
      this.transcriptoption = 'optimised';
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
      let highlightedTranscript = transcript;
      if (highlightedTranscript) {
        errors.forEach((error, index) => {
          const errorRegex = new RegExp(`\\b${error.error}\\b`, 'g');
          highlightedTranscript = highlightedTranscript.replace(errorRegex, `<span class="error-highlight" data-error-key="${error.key}" data-error-index="${index}">${error.error}</span>`);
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

  addErrorEventListeners() {
    const errorElements = document.querySelectorAll('.error-highlight');

    console.log('Error Elements:', errorElements);

    errorElements.forEach((element:any) => {
      console.log('Attaching even t listener to element:', element);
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

  showSuggestionBox(event: MouseEvent, errorIndex: number) {
    this.currentErrorIndex = errorIndex;
    const error = this.errors[errorIndex];
    this.updateHighlightboxContent(error);

    const highlightbox = this.highlightboxWrapper.nativeElement;
    highlightbox.style.display = 'block';
    highlightbox.style.left = `${event.pageX}px`;
    highlightbox.style.top = `${event.pageY}px`;
  }

  hideSuggestionBox() {
    const highlightbox = this.highlightboxWrapper.nativeElement;
    highlightbox.style.display = 'none';
  }

  updateHighlightboxContent(error: any) {
    // Update the content of the highlight box with error details and corrections.
    const errorTextElement = this.highlightboxWrapper.nativeElement.querySelector('.errorText');
    const correctTextElement = this.highlightboxWrapper.nativeElement.querySelector('.correctText');
    const inputElement = this.highlightboxWrapper.nativeElement.querySelector('.changesentenceControl') as HTMLInputElement;
    if (errorTextElement && correctTextElement && inputElement) {
      errorTextElement.textContent = error.error;
      correctTextElement.textContent = error.correction;
      inputElement.value = '';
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
      const errorElements = document.querySelectorAll(`.error-highlight[data-error-index="${this.currentErrorIndex}"]`);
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
    const errorElement = document.querySelector(`.error-highlight[data-error-index="${errorIndex}"]`);
    if (errorElement) {
      const rect = errorElement.getBoundingClientRect();
      const highlightbox = this.highlightboxWrapper.nativeElement;
      highlightbox.style.display   = "block";
      highlightbox.style.left = `${rect.left + window.scrollX}px`;
      highlightbox.style.top = `${rect.bottom + window.scrollY}px`;
    }
  }
}


  

