import { Component, EventEmitter, inject, Output } from '@angular/core';
import { userOptions,optionValue } from '../../constant/options.modal';
import { ConversationService } from '../../services/conversation.service';

@Component({
  selector: 'app-suggestion-box',
  standalone: true,
  imports: [],
  templateUrl: './suggestion-box.component.html',
  styleUrl: './suggestion-box.component.scss'
})
export class SuggestionBoxComponent {


  isShowResult = false;
  isAddNewPatient = false;

  @Output() emitoption: EventEmitter<string|null>  = new EventEmitter();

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


   conversationService = inject(ConversationService);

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
    if(option === userOptions.Add_Patient){
      this.emitoption.emit(optionValue.Add_Patient_value);

    }
  }
}
