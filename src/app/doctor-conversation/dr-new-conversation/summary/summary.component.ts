import { Component, EventEmitter, Input, Output } from '@angular/core';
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

  @Output() emitHighlightedText = new EventEmitter();
  


  summaryKeys!:Array<string>;


  ngOnChanges(){
    this.summaryKeys = Object.keys(this.summaryData);
  }

  ngOnInit(){
    this.summaryKeys = Object.keys(this.summaryData);
  }

  emitHighlight(event:any){
    this.emitHighlightedText.emit(event);
  }
}
