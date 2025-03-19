import { Component, Input } from '@angular/core';
import { DataNodeComponent } from './data-node/data-node.component';

@Component({
  selector: 'app-summary',
  imports: [DataNodeComponent],
  standalone:true,
  templateUrl: './summary.component.html',
  styleUrl: './summary.component.scss'
})
export class SummaryComponent {


  @Input() summaryData!:any;
  @Input() isEditable:boolean = false;


  summaryKeys!:Array<string>;



  ngOnInit(){
    console.log(this.summaryData, "this.summaryData");
    this.summaryKeys = Object.keys(this.summaryData);
    console.log(this.summaryKeys, "summary keys")
  }
}
