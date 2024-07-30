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

  optionsList = [
    "Add note",
    "Start new session"
  ];

  @Input() transcript: string = '';
  @Input() optimizesTranscript: any = '';
  @Input() isOptimizeLoading: boolean = true;
  optimizedTranscriptValue!: string;
  errors: any[] = [];
  currentErrorIndex: number = 0;

  errorStartStep = 1;
  totalError!:number;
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
  selectedSession: any = this.sessionList[0];
  transcriptoption: string = 'original';

  ngOnInit(): void {

  }

  ngOnChanges() {
    console.log(this.transcript, "this.transcript")
    console.log(this.optimizesTranscript, "this.optimizesTranscript")
    console.log(this.isOptimizeLoading, "this.optimizesTranscript")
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
    if(type==='Start new session'){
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
