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
import { SearchDropdownComponent } from '../../shared/components/search-dropdown/search-dropdown.component';
import { Subject, takeUntil } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { AddPaitent, ProcessStatus } from '../../shared/enum/addPatient';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-create-conversation',
  standalone: true,
  imports: [SharedModule, SuggestionBoxComponent, DrHistoryComponent, ConversationThreadComponent, ConversationMessageComponent, SearchDropdownComponent],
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
  activeIndex!: number | null;
  isFollowUpForm: boolean = false;
  followUpForm!: FormGroup;
  isHighlightOption :number[] = [];
  isFollowUpConversation: boolean = false;
  isShowForm = false;
  isShowResult = false;
  userSelectOption!:string;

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
  toasterService = inject(ToastrService);
  authService = inject(AuthService)

  dummyMessages: any[] = [];
  userSymtopms: any[] = [];

  userOption = [
    {
      label: "Add New Patient",
      description: 'Get started with daily patient consultations easily while our AI assistant will take notes'
    },
    {
      label: 'Start Consultation',
      description: 'Get started with daily patient consultations easily while our AI assistant will take notes',
      isComingSoon: false
    },
    {
      label: 'Quick Referral Letter',
      description: 'Our AI agent will help you generate a referral letter tailored to your needs in just about 3 clicks!',
      isComingSoon: true
    },
    {
      label: 'Nurse Copilot',
      description: 'Our AI agent will speak to your new patients and pre-fill all the data required to add a new patient',
      isComingSoon: true
    },
    {
      label: 'Clinical Trials',
      description: 'Get AI recommendations for the most recent research publications & clinical trials in your area',
      isComingSoon: true
    },
    {
      label: 'Summarize',
      description: 'Insights on the trends across patients that have visited you recently.',
      isComingSoon: true
    }
    // {
    //   label: 'Follow-Up Recommendations',
    //   description: 'Get AI recommendations for follow-up actions after consultations.'
    // }
  ];


  patientFormStatus!: string;
  processStatus!: string;
  private destroy$: Subject<void> = new Subject<void>();


  constructor() {
    this.resetConversation();
    // effect added to handle user option choice;
    this.setupUserOptionEffect();
    // effect to handle Conversation
    this.setupConversationEffect();
    this.conversationService.existingPatientDetails$.set(null);
  }


  setupUserOptionEffect() {
    effect(() => {
      const userSelectedOption = this.conversationService.userChoice$();
      if (!userSelectedOption) return;
      const textAreaElement = (document.querySelector('.promptinput') as HTMLDivElement);
      switch (userSelectedOption) {
        case userOptions.Add_Patient:
        case userOptions.Add_Symptoms:
        case userOptions.Add_Appointment:
          const optionValueMap = {
            [userOptions.Add_Patient]: optionValue.Add_Patient_value,
            [userOptions.Add_Symptoms]: optionValue.Add_Symtomps,
            [userOptions.Add_Appointment]: optionValue.Add_Appointment
          };
          if (textAreaElement) {
            textAreaElement.innerHTML = optionValueMap[userSelectedOption];
            this.adjustHeight(textAreaElement);
          }
          break;
        case userOptions.Show_HIstory:
          this.handleShowHistory();
          break;
        case userOptions.ADD_Patient_Details:
          this.isSessionStart = true;
          this.isShowForm = true;
          this.isShowResult = true;
          this.isHighlightOption = [];
          this.patientFormStatus = AddPaitent.PATIENT_DETAILS;
          this.processStatus = ProcessStatus.START_CONSULTATION;
          break;
        case userOptions.Follow_UP:
          this.delayUserResponse().then(() => {
            this.dummyMessages.push({
              sender: 'user',
              type: '',
              message: 'Start Followup Consultation for ' + this.conversationService.existingPatientDetails$()?.name
            });
            this.isFollowUpForm = true;

          }).then(() => this.scrollToBottom());
          break;
        case userOptions.Set_Appointment:
          this.conversationService.disableControl$();
          // this.delayBotResponse().then(() => {
          //   const decryptDoctorDetails = this.encryptionService.getDecryptedData('userData');
          //   const p_detail = this.conversationService.patientDetails$();
          //   const patientId = p_detail?.patientId;
          //   this.submitPatient = {
          //     patient_id: patientId,
          //     name: p_detail?.patientName,
          //     gender: p_detail?.gender,
          //     age: p_detail?.age,
          //     location: '',
          //     symptoms: p_detail?.symptoms ? p_detail?.symptoms.join(',') : null,
          //     patient_type: p_detail?.patientType,
          //     doctor_id: decryptDoctorDetails?.id,
          //     time_slot: '',
          //     height: p_detail?.height,
          //     weight: p_detail?.weight,
          //     blood: p_detail?.bloodGroup,
          //     avatar: null,
          //     current_medication: null,
          //     policy_enrolled: false,
          //     assign_to: null,
          //     session_type: this.conversationService.conversationType() === conversationOptions.Start_New_Conversation ? 1 : 2,
          //     disableValidation:1
          //   }
          //   if (patientId) {
          //     this.savePatientDetails(patientId);
          //   this.conversationService.selectedLangugae.update(prevValue => prevValue = 'en');
          //     this.submitPatientWithDetails(this.submitPatient);
          //     return;
          //   }
          // });
          this.isSessionStart = true;
          this.isShowForm = true;
          this.isShowResult = true;
          this.processStatus = ProcessStatus.START_CONSULTATION;
          this.patientFormStatus = AddPaitent.CONSULTATION;
          break;
        case userOptions.submit_Followup:
          this.delayBotResponse().then(() => {
            const decryptDoctorDetails = this.encryptionService.getDecryptedData('userData')
            const patientId = this.conversationService.existingPatientDetails$()?.patientId;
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
              session_type: this.conversationService.conversationType() === conversationOptions.Start_New_Conversation ? 1 : 2,
              disableValidation: 0
            }
            if (patientId) {
              this.savePatientDetails(patientId);
              this.submitPatientWithDetails(this.submitPatient);
              return;
            }
          });
          break;
        default:
          console.warn("Unexpected Error")
          break;
      }
    });
  }

  setupConversationEffect() {
    effect(() => {
      if (this.conversationService.startstep() && this.conversationService.conversationType() === conversationOptions.Start_New_Conversation) {
        this.startNewConversation();
      } else if (this.conversationService.startstep() && this.conversationService.conversationType() === conversationOptions.Follow_Up_Conversation) {
        this.followConversation();
      }
    });
  }


  savePatientDetails(patientId: number) {
    const encryptedPatientId = this.encryptionService.encrypt(patientId);
    localStorage.setItem('patientId', encryptedPatientId)
    const encryptedSessionType = this.encryptionService.encrypt(this.conversationService.conversationType());
    localStorage.setItem('session_type', encryptedSessionType)
  }

  handleShowHistory() {
    const dialogRef = this.modalService.open(DrConsultationComponent, {
      width: '80vw',
      height: '80vh',
      disableClose: true,
      data: { modalType: 'follow-up', id: this.conversationService.existingPatientDetails$()?.id }
    });
    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((res: any) => {
      this.conversationService.disableControl$.update(prevValue => prevValue = false)
      const patientId = this.conversationService.existingPatientDetails$()?.patient_id;
      this.conversationService.userChoice$.update((prevValue) => prevValue = '');
      if (res) {
        this.router.navigateByUrl(`/doctor/home/${patientId}`);
      }
    });
  }

  startNewConversation() {
    switch (this.conversationService.startstep()) {
      case 2:
        this.delayBotResponse().then(() => {
          this.dummyMessages.push({
            sender: 'bot',
            type: 'botSuccess',
            message: 'New patient is added successfully!'
          });
          this.conversationService.startstep.update((prevValue) => prevValue + 1);
          // const decryptDoctorDetails = this.encryptionService.getDecryptedData('userData');
          // const p_detail = this.conversationService.patientDetails$();
          // console.log(p_detail,"patient details")
          // this.dummyMessages.push({
          //   sender: 'bot',
          //   type: 'patientProfile',
          //   patientId: p_detail?.patientId,
          //   patientName: p_detail?.patientName,
          //   gender: p_detail?.gender,
          //   age: p_detail?.age,
          //   height: p_detail?.height,
          //   weight: p_detail?.weight,
          //   patientType: p_detail?.patientType,
          //   blood: p_detail?.bloodGroup,
          //   symptoms: p_detail?.symptoms,
          //   doctorName: decryptDoctorDetails?.full_name && decryptDoctorDetails?.full_name,
          //   doctorSpel: decryptDoctorDetails?.specialities && decryptDoctorDetails?.specialities.map((data: any) => data?.name),
          //   followUp: false,
          // });
        });
        this.scrollToBottom();
        break;
      case 3:
        this.delayBotResponse().then(() => {
          const decryptDoctorDetails = this.encryptionService.getDecryptedData('userData');
          const p_detail = this.conversationService.patientDetails$();
          this.dummyMessages.push({
            sender: 'bot',
            type: 'patientProfile',
            patientId: p_detail?.patient_id,
            patientName: p_detail?.name,
            gender: p_detail?.gender,
            age: p_detail?.age,
            height: p_detail?.height,
            weight: p_detail?.weight,
            patientType: p_detail?.patientType,
            blood: p_detail?.bloodGroup,
            symptoms: p_detail?.symptoms,
            doctorName: decryptDoctorDetails?.full_name && decryptDoctorDetails?.full_name,
            doctorSpel: decryptDoctorDetails?.specialities && decryptDoctorDetails?.specialities.map((data: any) => data?.name),
            followUp: false,
          });
          this.scrollToBottom();
        })
        // this.delayUserResponse().then(() => {
        //   this.dummyMessages.push({
        //     sender: 'user',
        //     type: '',
        //     message: this.retrievePatientDetails(),
        //   });
        //   this.resetTextArea();
        //   this.resetTextAreaHeight();
        //   this.conversationService.startstep.update((prevValue) => prevValue + 1);
        // })
        break;
      case 4:
        this.isSessionStart = false;
        this.isThreadStart = true;
        this.delayBotResponse().then(() => {
          this.dummyMessages.push({
            sender: 'bot',
            type: 'botSuccess',
            message: 'Patient Details  updated successfully!'
          });
          this.conversationService.startstep.update((prevValue) => prevValue + 1);
          this.scrollToBottom();
        })
        break;
      case 5:
        const decryptDoctorDetails = this.encryptionService.getDecryptedData('userData');
        const patientDetails = this.conversationService.patientDetails$();
        this.delayBotResponse().then(() => {
          this.dummyMessages.push({
            sender: 'bot',
            type: 'patientProfile',
            patientId: patientDetails?.patient_id,
            patientName: patientDetails?.name,
            gender: patientDetails?.gender,
            age: patientDetails?.age,
            height: patientDetails?.height,
            weight: patientDetails?.weight,
            patientType: patientDetails?.patientType,
            blood: patientDetails?.blood,
            symptoms: patientDetails?.symptoms,
            doctorName: decryptDoctorDetails?.full_name && decryptDoctorDetails?.full_name,
            doctorSpel: decryptDoctorDetails?.specialities && decryptDoctorDetails?.specialities.map((data: any) => data?.name),
            followUp: false,
            isEdited: true
          });
          this.scrollToBottom();
        });
        break;

      default:
        return;
    }
  }

  followConversation() {
    const existingPatientDetail = this.conversationService.existingPatientDetails$();
    if (existingPatientDetail) {
      switch (this.conversationService.startstep()) {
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
              height: existingPatientDetail?.height,
              weight: existingPatientDetail?.weight,
              blood: existingPatientDetail?.blood,
              symptoms: existingPatientDetail?.symptoms && existingPatientDetail?.symptoms?.split(','),
              lastvisit: existingPatientDetail?.lastvisit,
              followUp: true,
              profileOption: ["Show Consultation History", "Start Followup Consultation"]
            });
          }).then(() => this.scrollToBottom());;
          break;
        case 3:
          break;

      }
    }
  }

  ngOnInit(): void {
    this.doctorName = this.encryptionService.getDecryptedData('userData')?.full_name;
    this.isFollowUpForm = false;
    this.initFollowUpForm();
  }


  resetConversation() {
    this.conversationService.startstep.set(1);
    this.isFollowUpForm = false;
    this.dummyMessages = [];
    this.conversationService.startNewSession$.set('0');
    this.conversationService.disableControl$.set(false);
    this.conversationService.patientDetails$.set({});
    this.conversationService.conversationMessage$.set([]);
    this.conversationService.conversationType.set('');
    this.conversationService.showSummary$.set(false);
    this.conversationService.createSummary$.set(false);
    this.conversationService.selectedLangugae.set('en');
    this.conversationService.selectConversation$.set(1);
    this.conversationService.isTranslate.set(false);
    this.conversationService.isTranslate.set(true);
    this.conversationService.userChoice$.set(null);
    const encryptedSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation)
    localStorage.setItem('session_type', encryptedSession);
  }


  initFollowUpForm() {
    this.followUpForm = new FormGroup({
      patientType: new FormControl('', [Validators.required]),
      symptoms: new FormControl('', [Validators.required])
    })
  }
  startSession(index: number, optionType: string) {
    this.userSelectOption = optionType;
    if (optionType === 'Quick Referral Letter' || optionType === 'Nurse Copilot' || optionType === 'Clinical Trials' || optionType === 'Summarize') return;
    if (optionType === 'Add New Patient') {
      this.isSessionStart = true;
      this.isShowForm = true;
      this.isShowResult = true;
      this.isHighlightOption = [];
      this.activeIndex = index;
      this.patientFormStatus = AddPaitent.ADD_PATIENT;
      this.processStatus = ProcessStatus.ADD_NEW_PATIENT;

    } else {
      this.isSessionStart = true;
      this.activeIndex = index;
      this.isShowForm = false;
      this.isShowResult = false;
      this.isHighlightOption = [];
    }
  }


  closeSession(isClose: boolean) {
    this.isSessionStart = isClose;
    this.activeIndex = null;
  }

  selectOption(option: string | null) {
    if (option === conversationOptions.Start_New_Conversation) {
      this.conversationService.userChoice$.set(option);
      this.isSessionStart = false;
      this.isThreadStart = true;
      this.delayUserResponse().then(() => {
        this.dummyMessages.push({ sender: 'user', message: `Add patient Detail & Start New Consultation for Patient ID : ${this.conversationService.patientDetails$()?.patient_id}`, type: '' });
        this.conversationService.startstep.update((prevValue) => prevValue + 1);
      })
    } else if (option === conversationOptions.Follow_Up_Conversation) {
      // this.conversationService.userChoice$.set(option);
      // this.isSessionStart = false;
      // this.isThreadStart = true;
      // this.delayUserResponse().then(() => {
      //   this.dummyMessages.push({ sender: 'user', message: `Start New Consultation for ${this.conversationService.existingPatientDetails$()?.name}`, type: '' });
      //   this.conversationService.startstep.update((prevValue) => prevValue + 1);
      // })
    } else if (option === userOptions.Show_HIstory) {

    }
  }

  startConversation() {
    // this.conversationService.startstep.update((prevValue) => prevValue + 1);
    this.isHighlightOption = [0,1];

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


  submitPatientWithDetails(submitPatientPayload: ADD_PATIENT) {
    const patientId = this.encryptionService.getDecryptedData('patientId');
    this.conversationService.addPatient(this.submitPatient).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response: any) => {
        if (response) {
          if (response?.status === 200) {
            localStorage.removeItem('last_consultation_id');
            const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
            localStorage.setItem('last_consultation_id', last_consultation_id);

          }
        }
      },
      error: (error) => {
        console.error(error)
        this.toasterService.error(error?.error?.message)
        window.location.reload();
      },
      complete: () => {
        this.dummyMessages.push({
          sender: 'bot',
          type: 'success',
          message: '',
          patientName: this.patientDetails.patientName
        });
        // this.router.navigateByUrl('/doctor/home');
        this.router.navigateByUrl(`/doctor/home/${patientId}`);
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

  clearAll() {
    this.followUpForm.reset();
  }


  scrollToBottom() {
    this.ngZone.runOutsideAngular(() => {
      setTimeout(() => {
        const scrollWrapperHeight = (document.querySelector('.startWrapper') as HTMLDivElement)?.scrollHeight;
        const scrollWrapper = (document.querySelector('.startWrapper') as HTMLDivElement);
        if (scrollWrapperHeight && scrollWrapper) {
          scrollWrapper.scrollTop = scrollWrapperHeight;
          this.ngZone.run(() => { });
        }
      }, 500);
    })
  }


  createFollowUpCard() {
    if (this.followUpForm.valid) {
      this.isFollowUpConversation = true;
      this.conversationService.conversationType.update((prevValue) => prevValue = conversationOptions.Follow_Up_Conversation);
      const existingPatientDetails = this.conversationService.existingPatientDetails$();
      if (existingPatientDetails) {
        this.delayBotResponse().then(() => {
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
            height: existingPatientDetails?.height,
            weight: existingPatientDetails?.weight,
            blood: existingPatientDetails?.blood,
            symptoms: this.followUpForm.get('symptoms')?.value,
            followUp: true,
            submitFollowUp: true
          }
          this.dummyMessages.push(existingPatientCard);
          this.conversationService.existingPatientDetails$.update((prevValue) => prevValue = existingPatientCard)
          this.isFollowUpForm = false;
          this.scrollToBottom();
        });
      }
    }
  }


  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.destroy$.unsubscribe();
  }

}