import { Component, EventEmitter, inject, Output } from '@angular/core';
import { userOptions,optionValue } from '../../constant/options.modal';
import { ConversationService } from '../../services/conversation.service';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-suggestion-box',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './suggestion-box.component.html',
  styleUrl: './suggestion-box.component.scss'
})
export class SuggestionBoxComponent {


  isShowResult = false;
  isAddNewPatient = false;
  isUserFound = false;
  searchForm!:FormGroup;
  userFoundDetails:any;
  existingPatient!:any;

  @Output() emitoption: EventEmitter<string|null>  = new EventEmitter();
  @Output() close: EventEmitter<boolean>  = new EventEmitter(false);

  patientData = [
    {
      patientName:'Corbin Carroll',
      patientId:'GP-0162-HPRSC',
      patientDetails:'Male, 32 Yrs, California'
    },
    {
      patientName:'Corbin Carroll',
      patientId:'GP-0181-HPRSC',
      patientDetails:'Male, 32 Yrs, California'
    },
    {
      patientName:'Corbin Carroll',
      patientId:'GP-0111-HPRSC',
      patientDetails:'Male, 32 Yrs, California'
    },
    {
      patientName:'Corbin Carroll',
      patientId:'GP-0126-HPRSC',
      patientDetails:'Male, 32 Yrs, California'
    }
  ];

  filteredResult:any = [];

  patientId!:string;

   optionsList = [
    "Add patient personal details",
    "Add symptoms",
    "Add appointment detail",
    "Add Insurance policy",
   ];
   
   existingUserOptionsList = [

    {
      label:'No! Start New Consultation',
      value:'Start New Consultation',
    },
    {
      label:'Yes! Start the Followup Session',
      value:'Follow up Conversation'
    },
    
   ]


  conversationService = inject(ConversationService);

  ngOnInit(){
    this.initForm();
    this.searchForm.get('searchControl')?.valueChanges.pipe(debounceTime(1000)).subscribe({
      next:(searchValue:string)=>{
        if(searchValue){
          this.conversationService.patientId$.set(searchValue);
          this.fetchPatient(searchValue)
        }
      }
    })
  }

  initForm(){
    this.searchForm = new FormGroup({
      searchControl:new FormControl('')
    })
  }

  fetchPatient(searchValue:string){
    this.conversationService.searchPatient({search_key:searchValue}).subscribe({
      next:(response:any)=>{
        if(response){
          console.log(response,"response")
          if(!response?.data?.length){
            this.isAddNewPatient = true;
            this.isShowResult = true;
          }else{
            this.filteredResult = response?.data;
            console.log(this.filteredResult,"filteredResult")
            this.isShowResult = true;
          }
        }
      }
    })
  }

  showExistingPatient(patientDetails:any){
    console.log(patientDetails,"patient");
    this.isUserFound  = true;
    this.isShowResult = false; 
    this.existingPatient = patientDetails;
  }

  searchPatient(event:any){
    const patientId :string = event.target.value;
    if(patientId){
      this.patientId = patientId;
      console.log(patientId,"patientId");
      this.conversationService.patientId$.set(this.patientId);
      this.filteredResult = this.patientData.filter((patientData:any)=>{
        if((patientData.patientId as string).toLocaleLowerCase().includes(patientId.toLowerCase())){
          return patientData;
        }
      });
      if(this.filteredResult.length){
        this.isShowResult = true;
      }else{
        this.isAddNewPatient = true;
        this.isShowResult = true;
      }
    }else{
      this.isShowResult = false;
      this.isAddNewPatient = false;

    }
  }
  chooseOption(option:string){
    console.log(option)
    if(option === userOptions.Add_Patient){
      this.emitoption.emit(optionValue.Add_Patient_value);
    }else{
      this.emitoption.emit(option);
      
    }
  }

  closeSuggestionBox(){
    this.close.emit(false);
  }

  backtoSearch(){
    this.isUserFound = false;
    this.isShowResult= true;
  }
}
