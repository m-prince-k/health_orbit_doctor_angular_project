import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { SharedModule } from '../../shared.module';

@Component({
  selector: 'transcript-thred',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './transcript-thred.component.html',
  styleUrl: './transcript-thred.component.scss'
})
export class TranscriptThredComponent implements OnInit {

  @Input() optimizedTranscriptValue: string = '';
  @Input() isContentEditable: boolean = false;
  @Input() transcriptValue: string = "";
  @Input() isLoading: boolean = false;
  @Output() showCitations = new EventEmitter<any>();
  @Output() copyToClipBoard = new EventEmitter<any>();
  @Input() citation!: Array<{ start: string, text: string }>;

  constructor() {

  }

  ngOnInit(): void {

  }

  panelOpenState() { }

  showCitationsfn() {
    this.showCitations.emit();
  }

  copyToClipBoardfn(type: string) {
    this.copyToClipBoard.emit(type);
  }


}


