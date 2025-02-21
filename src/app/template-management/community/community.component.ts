import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-community',
  standalone: true,
  imports: [],
  templateUrl: './community.component.html',
  styleUrl: './community.component.scss'
})
export class CommunityComponent {
  colorSet: string[] = ['#D7A6E3', '#A494F2', '#592DE8', '#FAE18C', '#B8858A'];
  patientGradients: string[] = [];
  selectedIndex!: number | null;
  communityList = [
    {
      type: "Document",
      createdBy: 'John Doe',
      details: 'Details about John Doe',
      speciallist: 'Cardiologist',
    },
    {
      type: "Note",
      createdBy: 'Jane Smith',
      details: 'Details about Jane Smith',
      speciallist: 'Allergist',
    },
    {
      type: "Document",
      createdBy: 'Alice Johnson',
      details: 'Details about Alice Johnson',
      speciallist: 'Pediatrician',
    }, {
      type: "Note",
      createdBy: 'John Doe',
      details: 'Details about John Doe',
      speciallist: 'Gynecologist',
    },
    {
      type: "Document",
      createdBy: 'Jane Smith',
      details: 'Details about Jane Smith',
      speciallist: 'Oncologist',
    },
    {
      type: "Note",
      createdBy: 'Alice Johnson',
      details: 'Details about Alice Johnson',
      speciallist: 'Psychiatrist',
    },
    {
      type: "Note",
      createdBy: 'John Doe',
      details: 'Details about John Doe',
      speciallist: 'Dermatologist',
    },
    {
      type:"Note",
      createdBy: 'Jane Smith',
      details: 'Details about Jane Smith',
      speciallist: 'Oncologist',
    },
    {
      type: "Note",
      createdBy: 'Alice Johnson',
      details: 'Details about Alice Johnson',
      speciallist: 'Neurologist',
    },
  ];

  constructor(private router: Router) { }
  showConsultation(patient: any): void {
    console.log(`Showing consultation history for ${patient.name}`);

  }
  ngOnInit(): void {
    if (this.communityList.length > 0) {
      this.communityList.forEach(() => this.patientGradients.push(this.randomGradient()));
    }
  }
  startNewConsultation(patient: any, index: number): void {
    console.log(`Starting a new consultation for ${patient.name} (Index: ${index})`);
    // Add your custom logic here
  }
  // Method to start a new recording
  startNewSession(patient: any): void {
    console.log(`Starting a new recording for ${patient.name}`);
    // Add your custom logic here
  }

  // Method to edit patient details
  editPatientDetails(index: number, patient: any): void {
    console.log(`Editing details for ${patient.name} (Index: ${index})`);
    // Add your custom logic here
  }

  // Method to remove a patient
  removePatient(patient: any): void {
    console.log(`Removing patient ${patient.name}`);
    // Add your custom logic here
  }
  randomGradient(): string {
    const color1 = this.getRandomColor();
    const color2 = this.getRandomColor();
    return `linear-gradient(45deg, ${color1}, ${color2})`;
  }
  getRandomColor(): string {
    const index = Math.floor(Math.random() * this.colorSet.length);
    return this.colorSet[index];
  }

  previewTemplate(community: any, index: number): void {
    this.selectedIndex = index;
    this.router.navigate(['/doctor/community-details', community.id]);
  }

}
