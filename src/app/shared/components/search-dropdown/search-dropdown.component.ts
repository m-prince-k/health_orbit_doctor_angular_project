import { LiveAnnouncer } from '@angular/cdk/a11y';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, Input, model, signal, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatChipInputEvent, MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { debounceTime, Subject } from 'rxjs';

@Component({
  selector: 'app-search-dropdown',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, MatAutocompleteModule, MatChipsModule, MatFormFieldModule],
  templateUrl: './search-dropdown.component.html',
  styleUrl: './search-dropdown.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SearchDropdownComponent {



  private inputChangeSubject = new Subject<string>();

  symptomsform!:FormGroup;

  control!:FormControl;


  @Input() formgroup!:FormGroup;
  @Input() formcontrolname!:string;

  changedetectionRef = inject(  ChangeDetectorRef);

  @ViewChild('symptomInput') symptomInput!: any;

  symtomsArray = [
    "Acid and chemical burns",
    "Allergies",
    "Animal and human bites",
    "Ankle problems",
    "Back problems",
    "Blisters",
    "Bowel incontinence",
    "Breast pain",
    "Breast swelling in men",
    "Breathlessness and cancer",
    "Burns and scalds",
    "Calf problems",
    "Cancer related fatigue",
    "Catarrh",
    "Chronic pain",
    "Constipation",
    "Cold sore",
    "Cough",
    "Cuts and grazes",
    "Chest pain",
    "Dehydration",
    "Diarrhoea",
    "Dizziness (lightheadedness)",
    "Dry mouth",
    "Earache",
    "Eating and digestion with cancer",
    "Elbow problems",
    "Farting",
    "Feeling of something in your throat (Globus)",
    "Fever in adults",
    "Fever in children",
    "Flu",
    "Foot problems",
    "Genital symptoms",
    "Hair loss and cancer",
    "Hay fever",
    "Headaches",
    "Hearing loss",
    "Hip problems",
    "Indigestion",
    "Insect bites and stings",
    "Itchy bottom",
    "Itching",
    "Knee problems",
    "Living well with COPD",
    "Living with chronic pain",
    "Migraine",
    "Mouth ulcer",
    "Neck problems",
    "Nipple discharge",
    "Nipple inversion (inside out nipple)",
    "Nosebleed",
    "Pain and cancer",
    "Skin rashes in children",
    "Shortness of breath",
    "Shoulder problems",
    "Skin rashes in children",
    "Soft tissue injury advice",
    "Sore throat",
    "Stomach ache and abdominal pain",
    "Sunburn",
    "Swollen glands",
    "Testicular lumps and swellings",
    "Thigh problems",
    "Tick bites",
    "Tinnitus",
    "Toothache",
    "Urinary incontinence",
    "Urinary incontinence in women",
    "Urinary tract infection (UTI)",
    "Urinary tract infection (UTI) in children",
    "Vaginal discharge",
    "Vertigo",
    "Vomiting in adults",
    "Vomiting in children and babies",
    "Warts and verrucas",
    "Warts and verrucas",
    "Wrist, hand and finger problems"
  ]

  readonly selectedSymptoms = model('');
  readonly symptomsArrayselected: any = signal(['']);

  filteredSymptoms: any[] = [];
  constructor() {
    this.inputChangeSubject.pipe(debounceTime(300)).subscribe(value => this.filterSymptoms(value));
}

onInputChange(target: any) {
  const searchValue = target?.value || '';
  this.inputChangeSubject.next(searchValue);
}

filterSymptoms(searchValue: string) {
  const lastEnteredValue = searchValue.split(',').pop()?.trim().toLowerCase();

  if (lastEnteredValue) {
      this.filteredSymptoms = this.symtomsArray.filter((symptom) =>
          symptom.toLowerCase().includes(lastEnteredValue)
      );
      this.changedetectionRef.detectChanges();
  } else {
      this.filteredSymptoms = [...this.symtomsArray];
      this.changedetectionRef.detectChanges();
  }
}

  ngOnInit(){
    this.symptomsform = new FormGroup({
      symptoms: new FormControl('', [Validators.required])
    });
    this.filteredSymptoms  = [...this.symtomsArray];
  }

  add(event: MatChipInputEvent): void {
    console.log(event);
    const value = (event.value || '').trim();

    // Add our fruit
    if (value) {
      this.symptomsArrayselected.update((symptom: string) => [...symptom, value]);
      this.changedetectionRef.detectChanges();
    }

    // Clear the input value
    this.selectedSymptoms.set('');
    this.symptomInput.nativeElement.value = '';
    this.changedetectionRef.detectChanges();
  }

  remove(symptom: number): void {
    this.symptomsArrayselected().splice(symptom, 1);
    this.changedetectionRef.detectChanges();
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    this.symptomsArrayselected.update((symptom: string) => [...symptom, event.option.viewValue]);
    this.selectedSymptoms.set('');
    event.option.deselect();
    this.changedetectionRef.detectChanges();
    this.symptomInput.nativeElement.value = '';
    this.changedetectionRef.detectChanges();

  }

  getControl(){
    this.control = this.formgroup.get(this.formcontrolname) as FormControl; 
  }

}
