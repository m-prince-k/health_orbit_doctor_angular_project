import { Component, OnInit, effect, inject } from '@angular/core';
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


  // services 

  conversationService = inject(ConversationService);
  encryptionService = inject(EncryptionService);
  router = inject(Router)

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
      } else if (userSelectedOption === userOptions.Set_Appointment) {
        this.delayBotResponse().then(() => {
          console.log(this.patientDetails, "Final Patient Log");
          console.log(this.patientDetails, "patientDetails")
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

      }
    });

    // effect to handle Conversation
    effect(() => {
      if (this.conversationService.startstep() && this.conversationService.conversationType() === conversationOptions.Start_New_Conversation) {
        this.startNewConversation();
        console.log("Start new conversation");
      }else if (this.conversationService.startstep() && this.conversationService.conversationType() === conversationOptions.Follow_Up_Conversation){
        this.followConversation();
        console.log("Follow up conversation", this.conversationService.startstep(), this.conversationService.existingPatientDetails$());
      }
    });
  }


  startNewConversation(){
    switch (this.conversationService.startstep()) {
      case 2:
        this.delayBotResponse().then(() => {
          const decryptDoctorDetails = this.encryptionService.getDecryptedData('userData')
          console.log(this.conversationService.patientDetails$(),"patientDetails",decryptDoctorDetails,"decryptDoctorDetails")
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
            doctorSpel: decryptDoctorDetails?.specialities && decryptDoctorDetails?.specialities.map((data:any)=>data?.name).join(',') ,
          });
          console.log(this.dummyMessages)
        })
        break;
      case 3:
        this.delayUserResponse().then(() => {
          this.dummyMessages.push({
            sender: 'user',
            type: '',
            message: this.retrievePatientDetails(),
          });
          // this.convertPatientObject((document.querySelector('.promptinput') as HTMLTextAreaElement).value);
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
      // case 7:
      //   this.delayUserResponse().then(() => {
      //     this.dummyMessages.push({
      //       sender: 'user',
      //       type: '',
      //       message: this.retrieveDoctorDetails(),
      //     });
      //     this.resetTextArea();
      //     this.resetTextAreaHeight();
      //     this.conversationService.startstep.update((prevValue) => prevValue + 1);
      //   });
      //   break;
      // case 8:
      //   this.delayBotResponse().then(() => {
      //     this.dummyMessages.push({
      //       sender: 'bot',
      //       type: 'patientProfile',
      //       profileImg: '',
      //       patientName: this.patientDetails.patientName,
      //       gender: this.patientDetails.gender,
      //       age: this.patientDetails.age,
      //       location: this.patientDetails.location,
      //       patientId: this.conversationService.patientId$(),
      //       symptoms: this.userSymtopms,
      //       docterName: this.patientDetails.docterName,
      //       patientType: this.patientDetails.patientType,
      //       timeSlot: this.patientDetails.timeSlot,
      //       doctorSpel: 'Physical Medicine and Rehabilitation'
      //     })
      //   });
      //   // console.log(this.dummyMessages, "dummy message")
      //   break;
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
              docterName: existingPatientDetail?.doctor_name,
              patientType: existingPatientDetail?.patient_type,
              doctorSpel: existingPatientDetail?.specialization.join(""),
              profileOption: ["Add symptoms"]
            })
          });
          console.log(this.dummyMessages,"this.dummyMessage")
          break;
        case 3:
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
        case 4:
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
              docterName: existingPatientDetail?.doctor_name,
              patientType: existingPatientDetail?.patient_type,
              doctorSpel: existingPatientDetail?.specialization.join(""),
              symptoms: this.userSymtopms,
            })
            this.resetTextArea();
            this.resetTextAreaHeight();
            this.patientDetails.patientName = existingPatientDetail.name,
            this.patientDetails.gender = existingPatientDetail?.gender,
            this.patientDetails.age = existingPatientDetail?.age,
            this.patientDetails.location = existingPatientDetail?.location,
            this.patientDetails.symptoms = this.userSymtopms,
            this.patientDetails.patientType = existingPatientDetail?.patient_type,
            this.patientDetails.docterName = existingPatientDetail?.doctor_name,
            this.patientDetails.timeSlot = ''
          });
          break;
        case 5:

          break;
        
    }
    }
  }

  ngOnInit(): void {
    this.doctorName = this.encryptionService.getDecryptedData('userData')?.full_name;
    console.log(this.doctorName);
    this.conversationService.startstep.set(1);
  }
  startSession(index:number) {
    this.activeIndex = index;
    this.isSessionStart = true;
  }
  

  closeSession(isClose:boolean){
    this.isSessionStart = isClose;
    this.activeIndex = null;
  }

  selectOption(option: string | null) {
    console.log(option,"option");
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
        this.dummyMessages.push({ sender: 'user', message: 'Follow Up Consultation', type: '' });
        this.conversationService.startstep.update((prevValue) => prevValue + 1);
      })
    }
  }

  startConversation() {
    // console.log(this.startStep, this.conversationService.patientId$(), this.conversationService.startstep());
    // this.conversationService.startstep.update((prevValue) => prevValue + 1);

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
    // console.log(this.patientDetails, "this.patientDetailsgnnnb");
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
    // console.log(this.patientDetails, "After symptoms")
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
    // console.log(this.patientDetails, "After appointment")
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
          console.log(response)
          if(response?.status === 200){
            // this.router.navigateByUrl('/doctor/home')
            localStorage.removeItem('last_consultation_id');

          }
        }
      },
      error:(error)=>{
        console.error(error)
      },
      complete:()=>{
        console.log("Request Complete");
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
        this.conversationService.showSummary$.set(false)
      }
    })
  }
}
