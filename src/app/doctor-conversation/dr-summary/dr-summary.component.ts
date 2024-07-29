import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatSelectChange } from '@angular/material/select';
import { ConversationService } from '../../shared/services/conversation.service';

@Component({
  selector: 'app-dr-summary',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './dr-summary.component.html',
  styleUrl: './dr-summary.component.scss'
})
export class DrSummaryComponent implements OnInit {
  @Output() gotosummary: EventEmitter<boolean> = new EventEmitter(false);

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
  selectedSession: any = this.sessionList[0];
  transcript: string = 'optimised';
  isCitation: boolean = false;
  isGenerating: boolean = false;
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
  // citationData: any[] = [
  //   {
  //     session: "Session 2_GP-0103-HPRSC_0806",
  //     citation: [
  //       { time: "10:00 AM", text: "Good morning. How are you feeling today?" },
  //       { time: "10:00 AM", text: "Good morning, doctor. I'm not feeling well. I've been having a high fever and dizziness." },
  //       { time: "10:05 AM", text: "I see. Let's take a closer look. We'll start with a physical examination. Please have a seat." },
  //       { time: "10:07 AM", text: "Your temperature is 39 degrees Celsius, and your pulse rate is 120 beats per minute. Your blood pressure is 110/70 mmHg, and your respiratory rate is 24 breaths per minute. How long have you been feeling unwell?" },
  //       { time: "10:08 AM", text: "It's been about three days now. The fever started first, and then I started feeling dizzy." },
  //       { time: "10:10 AM", text: "I understand. Let me listen to your chest." },
  //       { time: "10:12 AM", text: "You have bronchial breath sounds in the right lower infrascapular area with numerous repetitions. Your cardiovascular and gastrointestinal systems are normal. Your liver and spleen are not palpable. Neurologically, all your reflexes are normal. Although you're drowsy, you're conscious and well-oriented" },
  //       { time: "10:13 AM", text: "Is it something serious, doctor?" },
  //       { time: "10:15 AM", text: " It appears you might have a respiratory infection. To confirm and understand the severity, I'll need you to undergo some investigations. We'll do a urine routine examination, complete blood count, C-reactive protein (CRP) test, random blood sugar, glycosylated hemoglobin, chest X-ray, serum creatinine, blood urea nitrogen, and liver function tests." }
  //     ]
  //   }, {
  //     session: "Session 3_GP-0103-HPRSC_0806",
  //     citation: [
  //       { time: "10:00 AM", text: "Good morning. How are you feeling today?" },
  //       { time: "10:00 AM", text: "Good morning, doctor. I'm not feeling well. I've been having a high fever and dizziness." },
  //       { time: "10:05 AM", text: "I see. Let's take a closer look. We'll start with a physical examination. Please have a seat." },
  //       { time: "10:07 AM", text: "Your temperature is 39 degrees Celsius, and your pulse rate is 120 beats per minute. Your blood pressure is 110/70 mmHg, and your respiratory rate is 24 breaths per minute. How long have you been feeling unwell?" },
  //       { time: "10:08 AM", text: "It's been about three days now. The fever started first, and then I started feeling dizzy." },
  //       { time: "10:10 AM", text: "I understand. Let me listen to your chest." },
  //       { time: "10:12 AM", text: "You have bronchial breath sounds in the right lower infrascapular area with numerous repetitions. Your cardiovascular and gastrointestinal systems are normal. Your liver and spleen are not palpable. Neurologically, all your reflexes are normal. Although you're drowsy, you're conscious and well-oriented" },
  //       { time: "10:13 AM", text: "Is it something serious, doctor?" },
  //       { time: "10:15 AM", text: " It appears you might have a respiratory infection. To confirm and understand the severity, I'll need you to undergo some investigations. We'll do a urine routine examination, complete blood count, C-reactive protein (CRP) test, random blood sugar, glycosylated hemoglobin, chest X-ray, serum creatinine, blood urea nitrogen, and liver function tests." }
  //     ]
  //   }
  // ];
  citationData:any[]=[];
  actionMenuList: any[] = [
    { id: 1, name: "Regenerate summary" },
    { id: 2, name: "Change template" },
    { id: 3, name: "Add/remove sessions" },
    { id: 4, name: "Change language" },
    { id: 5, name: "Change all" },
  ]

  @Input() summary!:string;
  @Input() summaryData:any;
  
  constructor(public conversationService:ConversationService){};
  
  ngOnInit(): void {
    this.citationData = JSON.parse(this.summaryData.citation);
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
  }

  addNotes(event: Event) {
    const inputElement = event.target as HTMLTextAreaElement;
    const value = inputElement.value;
    console.log(value);
  }


  showCitation() {
    this.isCitation = true;
  }

}
