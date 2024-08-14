import { Component, NgZone, OnInit, effect, inject } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { SuggestionBoxComponent } from '../../shared/components/suggestion-box/suggestion-box.component';
import { DrHistoryComponent } from '../dr-history/dr.history.component';
import { ConversationThreadComponent } from '../conversation-thread/conversation-thread.component';
import { ConversationMessageComponent } from '../conversation-thread/conversation-message/conversation-message.component';
import { ConversationService } from '../../shared/services/conversation.service';
import { conversationOptions, optionValue, userOptions } from '../../shared/constant/options.modal';
import { ADD_PATIENT } from '../../shared/modal/newPayload.modal';
import { Router } from '@angular/router';
import { EncryptionService } from '../../shared/services/encryption-service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { DrConsultationComponent } from '../dr-consultation/dr-consultation.component';
import { ScrollDispatcher } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-create-conversation',
  standalone: true,
  imports: [SharedModule, SuggestionBoxComponent, DrHistoryComponent, ConversationThreadComponent, ConversationMessageComponent],
  templateUrl: './create-conversation.component.html',
  styleUrl: './create-conversation.component.scss'
})
export class CreateConversationComponent implements OnInit {

  doctorName: string = "Esther";
  isHistory: boolean = false;
  isSessionStart: boolean = false;
  isThreadStart: boolean = false;
  totalSteps = 10;
  startStep = 1;
  patientId!: string;
  patientDetails: any = {};
  submitPatient!: ADD_PATIENT;
  activeIndex!:number | null;
  isFollowUpForm:boolean = false;
  followUpForm!:FormGroup;
  isHighlightOption:boolean = false;

  symtomsArray = [
    "Acid and chemical burns",
    "Allergies",
    "Animal and human bites",
    "Ankle problems",
    "Back problems",
    "Blisters",
    "Bowel incontinence",
    "Breast pain",
    "Breast swelling in men",
    "Breathlessness and cancer",
    "Burns and scalds",
    "Calf problems",
    "Cancer-related fatigue",
    "Catarrh",
    "Chronic pain",
    "Constipation",
    "Cold sore",
    "Cough",
    "Cuts and grazes",
    "Chest pain",
    "Dehydration",
    "Diarrhoea",
    "Dizziness (lightheadedness)",
    "Dry mouth",
    "Earache",
    "Eating and digestion with cancer",
    "Elbow problems",
    "Farting",
    "Feeling of something in your throat (Globus)",
    "Fever in adults",
    "Fever in children",
    "Flu",
    "Foot problems",
    "Genital symptoms",
    "Hair loss and cancer",
    "Hay fever",
    "Headaches",
    "Hearing loss",
    "Hip problems",
    "Indigestion",
    "Insect bites and stings",
    "Itchy bottom",
    "Itching",
    "Knee problems",
    "Living well with COPD",
    "Living with chronic pain",
    "Migraine",
    "Mouth ulcer",
    "Neck problems",
    "Nipple discharge",
    "Nipple inversion (inside out nipple)",
    "Nosebleed",
    "Pain and cancer",
    "Skin rashes in children",
    "Shortness of breath",
    "Shoulder problems",
    "Skin rashes in children",
    "Soft tissue injury advice",
    "Sore throat",
    "Stomach ache and abdominal pain",
    "Sunburn",
    "Swollen glands",
    "Testicular lumps and swellings",
    "Thigh problems",
    "Tick bites",
    "Tinnitus",
    "Toothache",
    "Urinary incontinence",
    "Urinary incontinence in women",
    "Urinary tract infection (UTI)",
    "Urinary tract infection (UTI) in children",
    "Vaginal discharge",
    "Vertigo",
    "Vomiting in adults",
    "Vomiting in children and babies",
    "Warts and verrucas",
    "Warts and verrucas",
    "Wrist, hand and finger problems"
]


  // services 

  conversationService = inject(ConversationService);
  encryptionService = inject(EncryptionService);
  router = inject(Router);
  modalService = inject(MatDialog);
  ngZone = inject(NgZone);

  dummyMessages: any[] = [];
  userSymtopms: any[] = [];

  userOption = [
    {
      label: 'Start New Consultation?',
      description: 'Get started with daily patient consultations easily while our AI assistant will take notes'
    },
    // {
    //   label: 'Follow-Up Recommendations',
    //   description: 'Get AI recommendations for follow-up actions after consultations.'
    // }
  ];

  constructor() {

    // effect added to handle user option choice;
    effect(() => {
      const userSelectedOption = this.conversationService.userChoice$();
      console.log(userSelectedOption, "userSelectedOPtion")
      if (userSelectedOption === userOptions.Add_Patient) {
        const textAreaElement = (document.querySelector('.promptinput') as HTMLDivElement);
        textAreaElement.innerHTML = optionValue.Add_Patient_value;
        this.adjustHeight(textAreaElement);
      } else if (userSelectedOption === userOptions.Add_Symptoms) {
        const textAreaElement = (document.querySelector('.promptinput') as HTMLDivElement);
        textAreaElement.innerHTML = optionValue.Add_Symtomps;
        this.adjustHeight(textAreaElement);
      } else if (userSelectedOption === userOptions.Add_Appointment) {
        const textAreaElement = (document.querySelector('.promptinput') as HTMLDivElement);
        textAreaElement.innerHTML = optionValue.Add_Appointment;
        this.adjustHeight(textAreaElement);
      }else if(userSelectedOption === userOptions.Show_HIstory){
        console.log(this.conversationService.existingPatientDetails$(),"aaaaaaaaaaa")
        const dialogRef = this.modalService.open(DrConsultationComponent, {
          width: '80vw',
          height: '80vh',
          disableClose: true,
          data: { type: 'follow-up', id: this.conversationService.existingPatientDetails$()?.id }
        });
        dialogRef.afterClosed().subscribe((res: any) => {
          const patientId = this.conversationService.existingPatientDetails$()?.patient_id;
          this.conversationService.userChoice$.update((prevValue)=>prevValue = '');
          if (res) {
            console.log(res, "from follow up")
            this.router.navigateByUrl(`/doctor/new-conversation/${patientId}`);
          }
        });
      } else if(userSelectedOption === userOptions.Follow_UP){
        this.delayUserResponse().then(()=>{
          this.dummyMessages.push({
            sender:'user',
            type:'',
            message:'Start Followup Consultation for ' + this.conversationService.existingPatientDetails$()?.name 
          });
          this.isFollowUpForm = true;
          
        }).then(()=>this.scrollToBottom());        
      }else if (userSelectedOption === userOptions.Set_Appointment) {
        this.delayBotResponse().then(() => {
          const decryptDoctorDetails = this.encryptionService.getDecryptedData('userData')
          const patientId   = this.conversationService.patientDetails$()?.patientId;
          this.submitPatient = {
            patient_id: patientId,
            name: this.conversationService.patientDetails$()?.patientName,
            gender: this.conversationService.patientDetails$()?.gender,
            age: this.conversationService.patientDetails$()?.age,
            location: '',
            symptoms: this.conversationService.patientDetails$()?.symptoms.join(','),
            patient_type: this.conversationService.patientDetails$()?.patientType,
            doctor_id: decryptDoctorDetails?.id,
            time_slot: '',
            height: this.conversationService.patientDetails$()?.height,
            weight: this.conversationService.patientDetails$()?.weight,
            blood: this.conversationService.patientDetails$()?.bloodGroup,
            avatar: null,
            current_medication: null,
            policy_enrolled: false,
            assign_to: null,
            session_type : this.conversationService.conversationType() === conversationOptions.Start_New_Conversation ? 1 : 2
          }
          console.log(this.submitPatient, "final payload");
          if(patientId){
            const encryptedPatientId =   this.encryptionService.encrypt(patientId);
            localStorage.setItem('patientId',encryptedPatientId)
            const encryptedSessionType  = this.encryptionService.encrypt(this.conversationService.conversationType());
            localStorage.setItem('session_type',encryptedSessionType)
            this.submitPatientWithDetails(this.submitPatient);
          }
        });

      }else if(userSelectedOption === userOptions.submit_Followup){
        console.log(this.conversationService.existingPatientDetails$(),"submit for followup")
        this.delayBotResponse().then(() => {
          console.log(this.patientDetails, "Final Patient Log");
          console.log(this.patientDetails, "patientDetails")
          const decryptDoctorDetails = this.encryptionService.getDecryptedData('userData')
          const patientId   = this.conversationService.existingPatientDetails$()?.patientId;
          this.submitPatient = {
            patient_id: patientId,
            name: this.conversationService.existingPatientDetails$()?.patientName,
            gender: this.conversationService.existingPatientDetails$()?.gender,
            age: this.conversationService.existingPatientDetails$()?.age,
            location: '',
            symptoms: this.conversationService.existingPatientDetails$()?.symptoms.join(','),
            patient_type: this.conversationService.existingPatientDetails$()?.patientType,
            doctor_id: decryptDoctorDetails?.id,
            time_slot: '',
            height: this.conversationService.existingPatientDetails$()?.height,
            weight: this.conversationService.existingPatientDetails$()?.weight,
            blood: this.conversationService.existingPatientDetails$()?.bloodGroup,
            avatar: null,
            current_medication: null,
            policy_enrolled: false,
            assign_to: null,
            session_type : this.conversationService.conversationType() === conversationOptions.Start_New_Conversation ? 1 : 2
          }
          console.log(this.submitPatient, "final payload");
          if(patientId){
            const encryptedPatientId =   this.encryptionService.encrypt(patientId);
            localStorage.setItem('patientId',encryptedPatientId)
            const encryptedSessionType  = this.encryptionService.encrypt(this.conversationService.conversationType());
            localStorage.setItem('session_type',encryptedSessionType)
            this.submitPatientWithDetails(this.submitPatient);
          }
        });
      }
    });

    // effect to handle Conversation
    effect(() => {
      if (this.conversationService.startstep() && this.conversationService.conversationType() === conversationOptions.Start_New_Conversation) {
        this.startNewConversation();
      }else if (this.conversationService.startstep() && this.conversationService.conversationType() === conversationOptions.Follow_Up_Conversation){
        this.followConversation();
      }
    });

    this.conversationService.existingPatientDetails$.set(null);
  }


  startNewConversation(){
    switch (this.conversationService.startstep()) {
      case 2:
        this.delayBotResponse().then(() => {
          const decryptDoctorDetails = this.encryptionService.getDecryptedData('userData')
          this.dummyMessages.push({
            sender: 'bot',
            type: 'patientProfile',
            patientId: this.conversationService.patientDetails$()?.patientId,
            patientName:this.conversationService.patientDetails$()?.patientName,
            gender:this.conversationService.patientDetails$()?.gender,
            age:this.conversationService.patientDetails$()?.age,
            height:this.conversationService.patientDetails$()?.height,
            weight:this.conversationService.patientDetails$()?.weight,
            patientType:this.conversationService.patientDetails$()?.patientType,
            blood:this.conversationService.patientDetails$()?.bloodGroup,
            symptoms:this.conversationService.patientDetails$()?.symptoms,
            doctorName:decryptDoctorDetails?.full_name && decryptDoctorDetails?.full_name,
            doctorSpel: decryptDoctorDetails?.specialities && decryptDoctorDetails?.specialities.map((data:any)=>data?.name) ,
            followUp:false,
          });
        })
        break;
      case 3:
        this.delayUserResponse().then(() => {
          this.dummyMessages.push({
            sender: 'user',
            type: '',
            message: this.retrievePatientDetails(),
          });
          this.resetTextArea();
          this.resetTextAreaHeight();
          this.conversationService.startstep.update((prevValue) => prevValue + 1);
        })
        break;
      case 4:
        this.delayBotResponse().then(() => {
          this.dummyMessages.push({
            sender: 'bot',
            type: 'patientProfile',
            profileImg: '',
            patientName: this.patientDetails.patientName,
            gender: this.patientDetails.gender,
            age: this.patientDetails.age,
            location: this.patientDetails.location,
            patientId: this.conversationService.patientId$(),
            profileOption: ["Add symptoms"]
          })
        })
        break;
      case 5:
        this.delayUserResponse().then(() => {
          this.dummyMessages.push({
            sender: 'user',
            type: '',
            message: this.retireveSympotms(),
          });
          this.resetTextArea();
          this.resetTextAreaHeight();
          this.conversationService.startstep.update((prevValue) => prevValue + 1);
        });
        break;
      case 6:
        this.delayBotResponse().then(() => {
          this.dummyMessages.push({
            sender: 'bot',
            type: 'patientProfile',
            profileImg: '',
            patientName: this.patientDetails.patientName,
            gender: this.patientDetails.gender,
            age: this.patientDetails.age,
            location: this.patientDetails.location,
            patientId: this.conversationService.patientId$(),
            symptoms: this.userSymtopms,
          })
          this.resetTextArea();
          this.resetTextAreaHeight();
        })
        break;
      default:
        return;
    }
  }
  
  followConversation(){
    const existingPatientDetail = this.conversationService.existingPatientDetails$();
    if(existingPatientDetail){
      switch(this.conversationService.startstep()){
        case 2:
          this.delayBotResponse().then(() => {
            this.dummyMessages.push({
              sender: 'bot',
              type: 'patientProfile',
              profileImg: '',
              patientName: existingPatientDetail.name,
              gender: existingPatientDetail.gender,
              age: existingPatientDetail.age,
              location: existingPatientDetail.location,
              patientId: existingPatientDetail.patient_id,
              doctorName: existingPatientDetail?.doctor_name,
              patientType: existingPatientDetail?.patient_type,
              doctorSpel: existingPatientDetail?.specialization,
              height:existingPatientDetail?.height,
              weight:existingPatientDetail?.weight,
              blood:existingPatientDetail?.blood,
              symptoms:existingPatientDetail?.symptoms && existingPatientDetail?.symptoms.split(','),
              lastvisit:existingPatientDetail?.lastvisit,
              followUp:true,
              profileOption: ["Show Consultation History","Start Followup Consultation"]
            })
          }).then(()=>this.scrollToBottom());;
          break;
        case 3:
            console.log("Submit Patient exiting patient")
          break;
        
    }
    }
  }

  ngOnInit(): void {
    this.doctorName = this.encryptionService.getDecryptedData('userData')?.full_name;
    this.conversationService.startstep.set(1);
    this.initFollowUpForm();
    this.conversationService.startNewSession$.update((prevValue)=>prevValue ='0');
    localStorage.setItem('session_type', conversationOptions.Start_New_Conversation);
  }


  initFollowUpForm(){
    this.followUpForm = new FormGroup({
      patientType:new FormControl('',[Validators.required]),
      symptoms:new FormControl('',[Validators.required])
    })
  }
  startSession(index:number) {
    this.activeIndex = index;
    this.isSessionStart = true;
    this.isHighlightOption = false;
  }
  

  closeSession(isClose:boolean){
    this.isSessionStart = isClose;
    this.activeIndex = null;
  }

  selectOption(option: string | null) {
    console.log(option,"aaaaaaaaaa")
    if (option === conversationOptions.Start_New_Conversation) {
      this.conversationService.userChoice$.set(option);
      this.isSessionStart = false;
      this.isThreadStart = true;
      this.delayUserResponse().then(() => {
        this.dummyMessages.push({ sender: 'user', message: `Add patient Detail & Start New Consultation for Patient ID : ${this.conversationService.patientDetails$()?.patientId}`, type: '' });
        this.conversationService.startstep.update((prevValue) => prevValue + 1);
      })
    }else if(option === conversationOptions.Follow_Up_Conversation){
      this.conversationService.userChoice$.set(option);
      this.isSessionStart = false;
      this.isThreadStart = true;
      this.delayUserResponse().then(() => {
        this.dummyMessages.push({ sender: 'user', message: `Start New Consultation for ${this.conversationService.existingPatientDetails$()?.name}` , type: '' });
        this.conversationService.startstep.update((prevValue) => prevValue + 1);
      })
    }else if(option === userOptions.Show_HIstory){
    
    }
  }

  startConversation() {
    // this.conversationService.startstep.update((prevValue) => prevValue + 1);
    this.isHighlightOption = true;

  }

  // adjust scroll area height 

  adjustTextareaSize(event: any): void {
    const textarea = event.target as HTMLDivElement;
    this.adjustHeight(textarea);
  }

  adjustHeight(target: HTMLDivElement) {
    target.style.height = 'auto'; // Reset the height to auto to calculate the scroll height
    target.style.height = `${target.scrollHeight}px`; // Set the height to the scroll height
  }


  resetTextArea() {
    (document.querySelector('.promptinput') as HTMLDivElement).innerHTML = ''
  }

  resetTextAreaHeight() {
    (document.querySelector('.promptinput') as HTMLDivElement).style.height = 'auto';
  }


  retrievePatientDetails() {
    const formControl = document.querySelectorAll('.hiddenFormControl');
    formControl.forEach((control, index) => {
      const key = control.getAttribute('id');
      if (key) {
        this.patientDetails[key] = (control as HTMLInputElement)?.value
      }
    });
    return `
          Patient Personal details :
          Patient Name - ${this.patientDetails.patientName}\n
          Gender - ${this.patientDetails.gender}\n
          Age - ${this.patientDetails.age}\n
          Location - ${this.patientDetails.location}
          Patient Type - ${this.patientDetails.patientType}
    `;
  }

  retireveSympotms() {
    const formValue = (document.querySelector('.hiddenFormControl') as HTMLInputElement)?.value;
    if (formValue) {
      this.userSymtopms = formValue.split(',');
    }
    this.patientDetails['symptoms'] = this.userSymtopms;
    return `Add symptoms (separated by comma) - ${formValue}`
  }

  retrieveDoctorDetails() {
    const formControl = document.querySelectorAll('.hiddenFormControl');
    formControl.forEach((control, index) => {
      const key = control.getAttribute('id');
      if (key) {
        this.patientDetails[key] = (control as HTMLInputElement)?.value
      }
    });
    return `
          Patient appointment details :
          Patient Type - ${this.patientDetails.patientType}\n
          Doctor Name - ${this.patientDetails.docterName}\n
          Time Slot - ${this.patientDetails.timeSlot}\n
    `;
  }


  showSuccessMsg() {
    this.conversationService.startstep.update((prevValue) => prevValue + 1);
  }


  // delayUserResponse
  delayUserResponse(): Promise<void> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve();
      }, 1000)
    })
  }
  // delay bot response

  delayBotResponse(): Promise<void> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve();
      }, 2000)
    })
  }


  // Submit Patient 


  submitPatientWithDetails(submitPatientPayload:ADD_PATIENT) {
    const patientId = this.encryptionService.getDecryptedData('patientId');
    this.conversationService.addPatient(this.submitPatient).subscribe({
      next:(response:any)=>{
        if(response){
          if(response?.status === 200){
            localStorage.removeItem('last_consultation_id');
            const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
            localStorage.setItem('last_consultation_id', last_consultation_id);

          }
        }
      },
      error:(error)=>{
        console.error(error)
      },
      complete:()=>{
        this.dummyMessages.push({
          sender: 'bot',
          type: 'success',
          message: '',
          patientName:this.patientDetails.patientName
        });
        // this.router.navigateByUrl('/doctor/home');
        this.router.navigateByUrl(`/doctor/new-conversation/${patientId}`);
        this.conversationService.startstep.set(1);
        this.conversationService.userChoice$.set('');
        this.conversationService.isTranslate.set(true);
        // this.conversationService.showSummary$.set(false)
        this.conversationService.disableControl$.set(false);
      }
    })
  }
  hasAnyValue(): boolean {
    return Object.values(this.followUpForm.controls).some(control => control.value);
  }

  clearAll(){
    this.followUpForm.reset();
  }


  scrollToBottom(){
    this.ngZone.runOutsideAngular(()=>{
      setTimeout(()=>{
        const scrollWrapperHeight = (document.querySelector('.startWrapper') as HTMLDivElement)?.scrollHeight;
        const scrollWrapper = (document.querySelector('.startWrapper') as HTMLDivElement);
        if(scrollWrapperHeight && scrollWrapper){
          scrollWrapper.scrollTop = scrollWrapperHeight;
          this.ngZone.run(()=>{});
        }
      },1000);
    })
  }


  createFollowUpCard(){
    if(this.followUpForm.valid){
      this.conversationService.conversationType.update((prevValue)=>prevValue = conversationOptions.Follow_Up_Conversation);
      console.log(this.followUpForm.value,"aaaaaa")
      const existingPatientDetails = this.conversationService.existingPatientDetails$();
      if(existingPatientDetails){
        this.delayBotResponse().then(()=>{
          const existingPatientCard = {
            sender: 'bot',
            type: 'patientProfile',
            profileImg: '',
            patientName: existingPatientDetails.name,
            gender: existingPatientDetails.gender,
            age: existingPatientDetails.age,
            location: existingPatientDetails.location,
            patientId: existingPatientDetails.patient_id,
            doctorName: existingPatientDetails?.doctor_name,
            patientType: this.followUpForm.get('patientType')?.value,
            doctorSpel: existingPatientDetails?.specialization,
            height:existingPatientDetails?.height,
            weight:existingPatientDetails?.weight,
            blood:existingPatientDetails?.blood,
            symptoms:this.followUpForm.get('symptoms')?.value,
            followUp:true,
            submitFollowUp:true
          }
          this.dummyMessages.push(existingPatientCard);
          this.conversationService.existingPatientDetails$.update((prevValue)=>prevValue = existingPatientCard)
          console.log(this.conversationService.existingPatientDetails$(), "after form submit")
          this.isFollowUpForm = false;
          this.scrollToBottom();
        });
      } 
    }
  }
  
}
