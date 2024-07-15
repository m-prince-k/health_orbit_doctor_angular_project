import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'transcript-thred',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './transcript-thred.component.html',
  styleUrl: './transcript-thred.component.scss',
  providers:[DatePipe]
})
export class TranscriptThredComponent implements OnInit {

  @Input() optimizedTranscriptValue: string = '';
  @Input() isContentEditable: boolean = false;
  @Input() transcriptValue: string = "";
  @Input() isLoading: boolean = false;
  @Input() transcriptData: any;
  @Output() showCitations = new EventEmitter<any>();
  @Output() copyToClipBoard = new EventEmitter<any>();
  @Input() citation!: Array<{ start: string, text: string }>;

  constructor() {

  }

  ngOnChanges(){
    console.log(this.transcriptData,"this.transcriptData");
  }

  ngOnInit(): void {
    console.log(this.transcriptData,"this.transcriptData");
  }

  panelOpenState() { }

  showCitationsfn() {
    this.showCitations.emit();
  }

  copyToClipBoardfn(type: string) {
    this.copyToClipBoard.emit(type);
  }


}


