import { Component, EventEmitter, inject, Output } from '@angular/core';
import { userOptions, optionValue, conversationOptions } from '../../constant/options.modal';
import { ConversationService } from '../../services/conversation.service';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { SharedModule } from '../../shared.module';
import { MatMenuModule } from '@angular/material/menu';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { AsyncPipe, CommonModule, TitleCasePipe } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { EncryptionService } from '../../services/encryption-service';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerInputEvent, MatDatepickerModule } from '@angular/material/datepicker';
import { MaxLengthDirective } from '../../directives/max-length.directive';
import { InitialsPipe } from '../../pipe/initials.pipe';

@Component({
  selector: 'app-suggestion-box',
  standalone: true,
  imports: [CommonModule , ReactiveFormsModule, FormsModule, MatMenuModule, MatAutocompleteModule, AsyncPipe, MatSelectModule, TitleCasePipe, MatInputModule, MatDatepickerModule, MaxLengthDirective, InitialsPipe],
  templateUrl: './suggestion-box.component.html',
  styleUrl: './suggestion-box.component.scss'
})
export class SuggestionBoxComponent {


  isShowResult = false;
  isAddNewPatient = false;
  isUserFound = false;
  isShowForm = false;
  searchForm!: FormGroup;
  userFoundDetails: any;
  existingPatient!: any;
  age!:number;

  minDate!: Date | null;
  maxDate!: Date|null;
  bloodGroup = [

    "A+",
    "A-",
    "B+",
    "B-",
    "AB+",
    "AB-",
    "O+",
    "O-",
  ]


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
  @Output() emitoption: EventEmitter<string | null> = new EventEmitter();
  @Output() close: EventEmitter<boolean> = new EventEmitter(false);

  patientData = [
    {
      patientName: 'Corbin Carroll',
      patientId: 'GP-0162-HPRSC',
      patientDetails: 'Male, 32 Yrs, California'
    },
    {
      patientName: 'Corbin Carroll',
      patientId: 'GP-0181-HPRSC',
      patientDetails: 'Male, 32 Yrs, California'
    },
    {
      patientName: 'Corbin Carroll',
      patientId: 'GP-0111-HPRSC',
      patientDetails: 'Male, 32 Yrs, California'
    },
    {
      patientName: 'Corbin Carroll',
      patientId: 'GP-0126-HPRSC',
      patientDetails: 'Male, 32 Yrs, California'
    }
  ];

  filteredResult: any = [];

  patientId!: string;

  optionsList = [
    {
      label: 'Start New Consultation',
      value: 'Start New Consultation'
    },
    // {
    //   label: 'Add symptoms',
    //   value: 'Add symptoms'
    // }, {
    //   label: 'Add appointment detail',
    //   value: 'Add appointment detail'
    // },
    // {
    //   label:'Add Insurance policy',
    //   value:'Add Insurance policy'
    // }
  ];

  existingUserOptionsList = [

    {
      label: 'No! Start New Consultation',
      value: 'Start New Consultation',
    },
    // {
    //   label: 'Yes! Start the Followup Session',
    //   value: 'Follow up Conversation'
    // },

  ];


  addPatientForm!: FormGroup;


  conversationService = inject(ConversationService);
  router = inject(Router);
  encryptionService = inject(EncryptionService);

  constructor(){
  this.minDate = new Date(1900, 0, 1); 
  this.maxDate = new Date()
  }

  ngOnInit() {
    this.initForm();
    this.searchForm.get('searchControl')?.valueChanges.pipe(debounceTime(2000)).subscribe({
      next: (searchValue: string) => {
        if (searchValue) {
          this.conversationService.patientId$.set(searchValue);
          this.fetchPatient(searchValue)
        }
      }
    })
  }

  initForm() {
    this.searchForm = new FormGroup({
      searchControl: new FormControl('')
    });
    this.addPatientForm = new FormGroup({
      patientName: new FormControl('', [Validators.required]),
      patientId: new FormControl('',[Validators.required]),
      gender: new FormControl('',[Validators.required]),
      age: new FormControl('', [Validators.required]),
      height: new FormControl('',[Validators.required]),
      weight: new FormControl('',[Validators.required]),
      dob:new FormControl('',[Validators.required]),
      patientType:new FormControl('',[Validators.required]),
      bloodGroup: new FormControl('',[Validators.required]),
      symptoms: new FormControl('',[Validators.required]),
      searchSymptoms:new FormControl(''),
    })
  }

  onDateChange(event: MatDatepickerInputEvent<Date>): void {
    const selectedDate = event.value;
    console.log(selectedDate,"selectedDate")
    if (selectedDate) {
      this.age = this.calculateAge(selectedDate);
    }
  }

  calculateAge(birthDate: Date): number {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }
 

  submitPatientDetails(){
    console.log(this.addPatientForm.value);
    if(this.addPatientForm.valid){
      // const payload = {
      //   patient_id: this.addPatientForm.get('patientId')?.value,
      //   name: this.addPatientForm.get('patientName')?.value,
      //   gender: this.addPatientForm.get('gender')?.value,
      //   age: this.addPatientForm.get('age')?.value,
      //   location: 'UAE',
      //   symptoms: this.addPatientForm.get('symptoms')?.value.join(','),
      //   patient_type: this.addPatientForm.get('patientType')?.value,
      //   height: this.addPatientForm.get('height')?.value,
      //   weight: this.addPatientForm.get('weight')?.value,
      //   blood: this.addPatientForm.get('bloodGroup')?.value,
      //   avatar: null,
      //   current_medication: null,
      //   policy_enrolled: false,
      //   assign_to: null,
      //   session_type : 1
      // };
      // console.log(payload,"payloadddddddddddddddddddddddddddddddddddddddddddddddd");
      // this.conversationService.addPatient(payload).subscribe({
      //   next:(response:any)=>{
      //     if(response){
      //       console.log(response)
      //       if(response?.status === 200){
      //         const encryptedPatientId =   this.encryptionService.encrypt(this.addPatientForm.get('patientId')?.value);
      //         localStorage.setItem('patientId',encryptedPatientId)
      //         const encryptedSessionType  = this.encryptionService.encrypt(1);
      //           localStorage.setItem('session_type',encryptedSessionType)
      //         this.router.navigateByUrl('/doctor/home')
      //       }
      //     }
      //   },
      //   error:(error)=>{
      //     console.error(error)
      //   },
      //   complete:()=>{
      //     console.log("Request Complete");
      //     // this.dummyMessages.push({
      //     //   sender: 'bot',
      //     //   type: 'success',
      //     //   message: '',
      //     //   patientName:this.patientDetails.patientName
      //     // });
      //     // this.router.navigateByUrl('/doctor/home')
      //   }
      // })
      this.emitoption.emit(conversationOptions.Start_New_Conversation);
      this.conversationService.conversationType.set(conversationOptions.Start_New_Conversation);
      this.conversationService.patientDetails$.set(this.addPatientForm.value);
    }else{
      this.addPatientForm.markAsDirty();
      this.addPatientForm.markAllAsTouched();
    }
  }


  fetchPatient(searchValue: string) {
    this.conversationService.searchPatient({ search_key: searchValue }).subscribe({
      next: (response: any) => {
        if (response) {
          console.log(response, "response")
          if (!response?.data?.length) {
            this.isAddNewPatient = true;
            this.isShowResult = true;
          } else {
            this.filteredResult = response?.data;
            console.log(this.filteredResult, "filteredResult")
            this.isShowResult = true;
          }
        }
      },
      error: (error: HttpErrorResponse) => {
        if (error) {
          this.filteredResult = [];
          console.log(this.filteredResult, "filteredResult")
          this.isShowResult = true;
        }
      }
    })
  }

  showExistingPatient(patientDetails: any) {
    console.log(patientDetails, "patient");
    this.existingPatient = patientDetails;
    this.conversationService.patientId$.set(this.existingPatient.patient_id);
    this.conversationService.existingPatientDetails$.set(this.existingPatient);
    this.emitoption.emit(conversationOptions.Follow_Up_Conversation);
    this.conversationService.conversationType.set(conversationOptions.Follow_Up_Conversation)
  }

  

  searchPatient(event: any) {
    const patientId: string = event.target.value;
    if (patientId) {
      this.patientId = patientId;
      console.log(patientId, "patientId");
      this.conversationService.patientId$.set(this.patientId);
      this.filteredResult = this.patientData.filter((patientData: any) => {
        if ((patientData.patientId as string).toLocaleLowerCase().includes(patientId.toLowerCase())) {
          return patientData;
        }
      });
      if (this.filteredResult.length) {
        this.isShowResult = true;
      } else {
        this.isAddNewPatient = true;
        this.isShowResult = true;
      }
    } else {
      this.isShowResult = false;
      this.isAddNewPatient = false;

    }
  }
  chooseOption(option: string) {
    console.log(option)
    if (option === conversationOptions.Start_New_Conversation) {
      this.isShowResult = true;
      this.isUserFound = false;
      this.filteredResult = []
      // this.emitoption.emit(conversationOptions.Start_New_Conversation);
      // this.conversationService.conversationType.set(conversationOptions.Start_New_Conversation)
    } else {
      this.emitoption.emit(option);
      this.conversationService.conversationType.set(conversationOptions.Follow_Up_Conversation)

    }
  }

  closeSuggestionBox() {
    this.close.emit(false);
    
  }

  backtoSearch() {
    this.isUserFound = false;
    this.isShowResult = true;
  }

  clearAll(){
    this.addPatientForm.reset();
  }
  

  showAddForm(){
    this.isShowForm = true;
    this.isUserFound = false;
  }

  hasAnyValue(): boolean {
    return Object.values(this.addPatientForm.controls).some(control => control.value);
  }

  checkHeight(event:any){
    
  }
}
  
 
