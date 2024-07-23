import { Component } from '@angular/core';

@Component({
  selector: 'app-dr-transcript',
  standalone: true,
  imports: [],
  templateUrl: './dr-transcript.component.html',
  styleUrl: './dr-transcript.component.scss'
})
export class DrTranscriptComponent {


  optionsList = [
    "Add note",
    "Show/Create summary",
    "Start new session"
  ]
}
