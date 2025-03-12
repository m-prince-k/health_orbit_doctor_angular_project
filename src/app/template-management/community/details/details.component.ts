import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [],
  templateUrl: './details.component.html',
  styleUrl: './details.component.scss'
})
export class DetailsComponent {
  communityId: string | null = null;
  selectedOption: string = '';
  showDetailedDescription: boolean = true;

  constructor(private ativatedroute: ActivatedRoute, private route: Router) { }

  ngOnInit(): void {
    this.exampleNote();
    this.communityId = this.ativatedroute.snapshot.paramMap.get('id');
    console.log('Community ID:', this.communityId);
  }

  backToAllTemplate() {
    this.route.navigate(['/doctor/community']);
  }
  addToLibrary() {

  }
  exampleNote() {
    this.showDetailedDescription = true;
    this.selectOption('exampleNote');
  }

  // Function to handle "Template Structure" button click
  template_structure() {
    this.showDetailedDescription = false;
    this.selectOption('templateStructure');
  }

  // Function to set the selected option
  selectOption(option: string) {
    this.selectedOption = option;
  }

}
