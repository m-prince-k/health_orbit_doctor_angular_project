import { Component, Inject } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-add-codes',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-codes.component.html',
  styleUrl: './add-codes.component.scss'
})
export class AddCodesComponent {

  addCodeForm!:FormGroup;


  patientId!:string;

  constructor(@Inject(MAT_DIALOG_DATA) private data:{patientId:string}){
    if(this.data.patientId){
      this.patientId = this.data.patientId;
    }
  }

  ngOnInit(){
    this.initForm();
    if(this.patientId){
      this.addCodeForm.get('patient_id')?.setValue(this.patientId)
    }
  }



  initForm(){
    this.addCodeForm = new FormGroup({
      patient_id:new FormControl('',[Validators.required]),
      code:new FormControl('',[Validators.required]),
      description:new FormControl('',[Validators.required]),
      type:new FormControl('',[Validators.required]),
      notes:new FormControl('')
    })
  }


  addCode(){
    if(this.addCodeForm.valid){

    }else{
      this.addCodeForm.markAsDirty();
      this.addCodeForm.markAllAsTouched()
    }
  }

}
