import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, inject, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges, ViewChild, viewChild } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatSelectChange } from '@angular/material/select';
import { ConversationService } from '../../shared/services/conversation.service';
import { PatientService } from '../../shared/services/patient.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { ToastrService } from 'ngx-toastr';
import { AddCodesComponent } from '../../shared/components/add-codes/add-codes.component';
import { MatDialog } from '@angular/material/dialog';
import { Subject, takeUntil } from 'rxjs';
import { MatRadioChange } from '@angular/material/radio';
import { CommonService } from '../../shared/services/common.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dr-summary',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './dr-summary.component.html',
  styleUrl: './dr-summary.component.scss',
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class DrSummaryComponent implements OnInit, OnChanges, OnDestroy {
  @Output() gotosummary: EventEmitter<boolean> = new EventEmitter(false);
  @Output() startNewSession: EventEmitter<boolean> = new EventEmitter(false);

  optionsList = [
    "Add note",
    "Show/Create summary",
    "Start new session"
  ];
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
  notesValue: string = '';
  selectedSession: any = this.sessionList[0];
  transcript: string = 'optimised';
  isCitation: boolean = false;
  isGenerating: boolean = true;
  isSummaryData: boolean = true;
  vitalSigns: any[] = [
    { name: "Temperature", value: "39°C" },
    { name: "Pulse", value: "120bmp" },
    { name: "BP", value: "110/70mmHg" },
    { name: "Respiratory", value: "24b/m" },
  ];
  appearanceData: any[] = [
    { id: 1, name: "Drowsy" },
    { id: 2, name: "Cold" },
    { id: 3, name: "Cough" },
    { id: 4, name: "Congestion" },
    { id: 5, name: "Conscious" },
  ]
  disabilityData: any[] = [
    { name: "Chest", value: "Bronchial breath sounds in right lower infrascapular area" },
    { name: "Cardiovascular", value: "Regular heart sounds, no murmurs" },
    { name: "Gastrointestinal", value: "Normal, liver and spleen not palpable" },
    { name: "Neurological", value: "Normal reflexes" },
  ];
  investigationData: any[] = [
    { id: 1, name: "Urine routine" },
    { id: 2, name: "CBC" },
    { id: 3, name: "HbA1c" },
    { id: 4, name: "Chest X-ray" },
    { id: 5, name: "BUN" },
  ];
  medicationData: any[] = [
    { id: 1, name: "Ceftriaxone 1g IV" },
    { id: 2, name: "Clarithromycin 500 mg" },
    { id: 3, name: "Bromhexine 10 ml" },
    { id: 4, name: "Paracetamol 1g" },
  ];
  citationData: any[] = [];
  actionMenuList: any[] = [
    { id: 1, name: "Regenerate summary" },
    { id: 2, name: "Change template" },
    { id: 3, name: "Add/remove sessions" },
    { id: 4, name: "Change language" },
    { id: 5, name: "Change all" },
  ]

  @Input() summary!: string;
  @Input() summaryData: any;
  @Input() codeData: any;
  @Input() reportUrl: any;
  patientService = inject(PatientService);
  encryptionService = inject(EncryptionService);
  toasterService = inject(ToastrService);
  router = inject(Router)
  CPTCodes: [] = [];
  ICDCodes: [] = [];
  modalService = inject(MatDialog);
  commonService = inject(CommonService);
  private $destroy = new Subject<void>();
  tableColumn = ['Code', 'Description']
  currentTime: string = '';
  @ViewChild('audioPlayer') audioPlayer!: ElementRef;
  isPlaying: boolean = false;

  constructor(public conversationService: ConversationService) { };

  ngOnInit(): void {
    this.citationData = JSON.parse(this.summaryData.citation);
    if(!this.citationData){
      this.router.navigateByUrl('/doctor/home');
    }
    this.currentTime = new Date().toISOString();
  }

  playCitation(type: string) {
    const audioPlayer = (this.audioPlayer.nativeElement as HTMLAudioElement);
    if (type === 'play') {
      if (audioPlayer) {
        audioPlayer.play();
      }
    }
    if (type === 'pause') {
      if (audioPlayer) {
        audioPlayer.pause();
      }
    }
    this.isPlaying = !this.isPlaying;
  }

  getSelected(event: MatSelectChange) {
    this.selectedSession = event;
  }

  transcriptType(type: string) {
    this.transcript = type;
  }

  getOptions(type: string) {
    if (type === 'Add note') {
      this.addNote = type;
    }
    if (type === 'start new session') {

    }
  }

  addNotes() {
    if (this.notesValue) {
      const payload = { id: +this.encryptionService.getDecryptedData('last_transcription_id'), text: this.notesValue };
      this.patientService.addNotes(payload).subscribe(
        {
          next: (response: any) => {
            if (response?.status === 200) {
              this.toasterService.success(response?.message);
            }
          },
          error: (err) => {
            this.toasterService.error(err?.error?.message);
          }
        });
    } else {
      this.toasterService.error('Please give some notes first!');
    }

  }

  getNotesvalue(event: Event) {
    const inputElement = event.target as HTMLTextAreaElement;
    this.notesValue = inputElement.value;
  }

  showCitation() {
    this.isCitation = true;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      this.CPTCodes = this.codeData?.cpt;
      this.ICDCodes = this.codeData?.icd;
      this.citationData = JSON.parse(this.summaryData.citation);
    }
  }

  addNewCodes(codeType: string) {
    const modalRef = this.modalService.open(AddCodesComponent, {
      maxWidth: '700px',
      data: {
        patientId: 'this.patientId',
        codeType: codeType
      }
    });
  }

  sendCodeReviewType(patientId: string, event: any) {
    const review = event.target.value;
    if (review && patientId) {
      const payload = {
        id: patientId,
        data: review,
        type: 'review'
      }
      this.patientService.reviewPatient(payload).pipe(takeUntil(this.$destroy)).subscribe({
        next: (response: any) => {
          if (response && response?.status === 200) {
          }
        }
      })
    }
  }

  ngOnDestroy() {
    this.$destroy.next();
    this.$destroy.complete();
  }

  sendCodeReview(patientId: string, event: MatRadioChange) {
    const selectedValue = event.value;
    if (selectedValue && patientId) {
      const payload = {
        id: patientId,
        data: selectedValue,
        type: ''
      }
      this.patientService.reviewPatient(payload).pipe(takeUntil(this.$destroy)).subscribe({
        next: (response: any) => {
          if (response && response?.status === 200) {
          }
        }
      })
    }
  }

  copyToClipboard(){
    const summary :HTMLParagraphElement = document.querySelector('.summary')!;
    if(summary){
      navigator.clipboard.writeText(summary.textContent!).then(()=>{
        this.toasterService.success("Copied")
      })
    }
  }

  regenerateSummary() {
    const selected_session_list = this.encryptionService.getDecryptedData('selected_session_list');
    const selected_template_list = this.encryptionService.getDecryptedData('selected_template_list');
    const paylod = {
      prompt_id: selected_template_list[0].id,
      // session_model_id: selected_session_list.map((el:any)=>el?.id),
      // transcription_id: selected_session_list.map((el:any)=>el?.transcrition_id),
      // optimized_transcript: "SOAP Note: Subjective: The patient's statement 'Somebody's down there.' is unclear in a medical context. More information is needed to understand the patient's symptoms or concerns. Objective: No objective data available due to lack of clarity in patient's statement. Assessment: Unable to make an assessment due to insufficient information from the patient's statement. Plan: Need to gather more information from the patient to understand their symptoms or concerns better. This will help in making a more accurate assessment and developing an appropriate treatment plan."
      session_model_id: selected_session_list.map((el: any) => el?.id)[0],
      transcription_id: selected_session_list.map((el: any) => el?.transcrition_id)[0],
      optimized_transcript:this.encryptionService.getDecryptedData('last_optmized_transcript')
    }
    this.conversationService.createSummary(paylod).subscribe({
      next: (response: any) => {
        if (response) {
          if (response && response?.status === 200) {
            this.summary = response.data.summary;
          }
        }
      },
      complete: () => {
        const payload = {
          transcription_id: selected_session_list.map((el: any) => el?.transcrition_id)[0],
          summary: this.summary
        }
        this.CPTCodes = [];
        this.ICDCodes = [];
        this.conversationService.generateCodes(payload).subscribe({
          next: (res: any) => {
            if (res?.status === 200) {
              this.CPTCodes = JSON.parse(res?.data?.raw_response?.cpt);
              this.ICDCodes = JSON.parse(res?.data?.raw_response?.icd);
            }
          }
        });
      }

    });
  }

}




