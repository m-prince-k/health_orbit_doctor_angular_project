import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatSelectChange } from '@angular/material/select';

@Component({
  selector: 'app-dr-toolbar',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './dr-toolbar.component.html',
  styleUrl: './dr-toolbar.component.scss'
})
export class DrToolbarComponent implements OnInit {

  summary: boolean = false;
  templateList:any[]=[
    {id:1, selected:false, name:"CHAP"},
    {id:2, selected:false, name:"SOAP"}
  ];
  sessionList:any[]=[
    {id: 1, selected:false, name: "Session 1_GP-0103-HPRSC_0806"},
    {id: 2, selected:false, name: "Session 2_GP-0103-HPRSC_0807"},
    {id: 3, selected:false, name: "Session 3_GP-0103-HPRSC_0808"},
    {id: 4, selected:false, name: "Session 4_GP-0103-HPRSC_0809"},
  ];

  ngOnInit(): void {

  }
  


  getSummary(){
    this.summary = true;
  }

  cancelSummary(){
    this.summary = false;
  }

  getSelectedTemp(event:any){
    console.log(event)

    
  }
  
  getSelectedSess(event:any){
    console.log(event)
  }

  
  isIndeterminate(): boolean {
    // return this.model.value && this.values.length && this.model.value.length
    //   && this.model.value.length < this.values.length;
    return false;
  }

  isChecked(): boolean {
    // return this.model.value && this.values.length
    //   && this.model.value.length === this.values.length;
    return false;
  }

  toggleSelection(event: any): void {
    // if (change.checked) {
    //   this.model.update.emit(this.values);
    // } else {
    //   this.model.update.emit([]);
    // }
  }

}
