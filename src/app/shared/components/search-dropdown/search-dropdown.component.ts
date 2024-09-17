import { LiveAnnouncer } from '@angular/cdk/a11y';
import { CommonModule, NgClass } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, input, Input, model, signal, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatChipInputEvent, MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { debounceTime, Subject } from 'rxjs';

@Component({
  selector: 'app-search-dropdown',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, MatAutocompleteModule, MatChipsModule, MatFormFieldModule, NgClass],
  templateUrl: './search-dropdown.component.html',
  styleUrl: './search-dropdown.component.scss',
})
export class SearchDropdownComponent {



  private inputChangeSubject = new Subject<string>();

  symptomsform!: FormGroup;

  control!: FormControl;


  @Input({required:true}) formgroup!: FormGroup;
  @Input({required:true}) formcontrolname!: string;
  @Input({required:true}) type!:string;
  @Input({required:true}) dataSource!:string[]; 
  @Input() placeholderText!:string;
  @Input() labelText!:string;

  @Input() selectedValues: string[] =[];


  changedetectionRef = inject(ChangeDetectorRef);

  @ViewChild('symptomInput') symptomInput!: any;
  readonly selectedSymptoms = model('');
  symptomsArrayselected: any = signal([]);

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
      this.filteredSymptoms = this.dataSource.filter((symptom) =>
        symptom.toLowerCase().includes(lastEnteredValue)
      );
    } else {
      this.filteredSymptoms = [...this.dataSource];
    }
  }

  ngOnInit() {
    this.getControl();
    this.filteredSymptoms = [...this.dataSource];
    if(this.selectedValues){
      this.symptomsArrayselected.update((symptom: string) => [...symptom, ...this.selectedValues]);
      this.control.setValue(this.selectedValues);
    }

  }

  add(event: MatChipInputEvent): void {
    console.log(event);
    const value = (event.value || '').trim();

    // Add our fruit
    if (value) {
      this.symptomsArrayselected.update((symptom: string) => [...symptom, value]);
    }

    // Clear the input value
    this.selectedSymptoms.set('');
    this.symptomInput.nativeElement.value = '';
  }

  remove(symptom: number): void {
    console.log(this.control, "remobe")
    this.symptomsArrayselected().splice(symptom, 1);
    if(!this.symptomsArrayselected().length) {
      this.control.setValue(null);
    }

  }

  selected(event: MatAutocompleteSelectedEvent): void {
    this.symptomsArrayselected.update((symptom: string) => [...symptom, event.option.viewValue]);
    event.option.deselect();
    this.symptomInput.nativeElement.value = '';
    this.control.setValue(this.symptomsArrayselected());
    console.log(this.control, "control");

  }

  getControl() {
    this.control = this.formgroup.get(this.formcontrolname) as FormControl;
  }

}
